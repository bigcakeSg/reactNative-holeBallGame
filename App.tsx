import { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Canvas, Size } from '@shopify/react-native-skia';
import Ball from './components/Ball';
import { isCollision } from './utils/helpers';
import { useBall } from './components/Ball/use-ball';
import { useHole } from './components/Hole/use-hole';
import Hole from './components/Hole';
import * as Haptics from 'expo-haptics';
import Robot from './components/Robot';
import { useRobot } from './components/Robot/use-robots';

export const TIME_INIT = 1500;

const ballRadius = 20;
const holeRadius = ballRadius * 1.3;
const robotRadius = ballRadius * 0.5;
const mass = 6;
const friction = 1.1;

export default function App() {
  const [canvasSize, setCanvasSize] = useState<Size>({ width: 0, height: 0 });
  const [ballStatus, setBallStatus] = useState<
    'playing' | 'won' | 'lost' | 'stopped'
  >('playing');
  const [subscription, setSubscription] = useState<null | {
    remove: () => void;
  }>(null);

  const {
    position: ballPosition,
    initBall,
    moveBall,
  } = useBall(ballRadius, mass, friction, canvasSize);
  const { initHole, position: holePosition } = useHole(holeRadius, canvasSize);
  const {
    intRobot,
    moveRobot,
    removeRobot,
    position: robotPosition,
  } = useRobot(canvasSize);

  Accelerometer.setUpdateInterval(10);

  const _subscribe = () => {
    if (!canvasSize.width || !canvasSize.height) return;

    setBallStatus('playing');
    initBall();
    initHole();

    setSubscription(
      Accelerometer.addListener((accelerometerData) => {
        if (!(canvasSize.width && canvasSize.height)) return;

        moveBall(accelerometerData);
      })
    );
  };

  const _unsubscribe = (status: 'playing' | 'won' | 'lost' | 'stopped') => {
    subscription?.remove();
    setSubscription(null);
    setBallStatus(status);
    removeRobot();
  };

  useEffect(() => {
    if (!holePosition || !ballPosition) return;

    const isHoleCollision = isCollision(
      { ...ballPosition, width: ballRadius * 2, height: ballRadius * 2 },
      { ...holePosition, width: holeRadius * 2, height: holeRadius * 2 },
      true
    );

    const isRobotCollision = robotPosition.some((pos) =>
      isCollision(
        { ...ballPosition, width: ballRadius * 2, height: ballRadius * 2 },
        { ...pos, width: robotRadius * 2, height: robotRadius * 2 },
        false
      )
    );

    if (isHoleCollision) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      _unsubscribe('won');
    }
    if (isRobotCollision) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      _unsubscribe('lost');
    }
  }, [ballPosition, holePosition]);

  useEffect(() => {
    return () => _unsubscribe('stopped');
  }, []);

  useEffect(() => {
    if (holePosition) {
      intRobot(
        [
          { x: holePosition.x + 50, y: holePosition.y + 50 },
          { x: holePosition.x - 50, y: holePosition.y - 50 },
          { x: holePosition.x + 50, y: holePosition.y - 50 },
          { x: holePosition.x - 50, y: holePosition.y + 50 },
        ],
        ['up', 'down', 'left', 'right']
      );
    }
  }, [holePosition]);

  useEffect(() => {
    if (robotPosition.length) {
      robotPosition.forEach((_, index) => {
        moveRobot(index);
      });
    }
  }, [ballPosition]);

  return (
    <>
      <View style={styles.container}>
        {/* <Text style={styles.text}>
          x: {x.toFixed(2)} / {ballSpeed?.x.toFixed(2)} /{' '}
          {ballPosition?.x.toFixed(2)}
        </Text>
        <Text style={styles.text}>
          y: {y.toFixed(2)} / {ballSpeed?.y.toFixed(2)} /{' '}
          {ballPosition?.y.toFixed(2)}
        </Text> */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={() => {
              subscription ? _unsubscribe('stopped') : _subscribe();
            }}
            style={styles.button}
          >
            <Text>{subscription ? 'Stop' : 'Start'}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={{ flex: 0.8 }}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setCanvasSize({ width, height });
        }}
      >
        <Canvas style={{ flex: 1, backgroundColor: '#355544' }}>
          {holePosition && ballStatus !== 'stopped' && (
            <Hole position={holePosition} radius={holeRadius} />
          )}
          {robotPosition.map((pos, index) => (
            <Robot key={`robot-${index}`} position={pos} radius={robotRadius} />
          ))}
          {ballPosition && ballStatus !== 'stopped' && (
            <Ball
              position={ballPosition}
              radius={ballRadius}
              status={ballStatus}
            />
          )}
        </Canvas>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0.2,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  text: {
    textAlign: 'center',
    fontSize: 30,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginTop: 15,
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
    padding: 10,
  },
  middleButton: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#ccc',
  },
});
