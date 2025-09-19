import { useState } from 'react';
import { Position, Size, Speed } from '../../interfaces';
import { AccelerometerMeasurement } from 'expo-sensors';
import * as Haptics from 'expo-haptics';

export const useBall = (
  radius: number,
  mass: number,
  friction: number,
  canvasSize: Size
) => {
  const [position, setPosition] = useState<Position | null>(null);
  const [speed, setSpeed] = useState<Speed | null>(null);

  const initBall = () => {
    setSpeed({ x: 0, y: 0 });
    setPosition({
      x: canvasSize.width / 2,
      y: canvasSize.height / 2,
    });
  };

  const moveBall = (accelerometerData: AccelerometerMeasurement) => {
    setSpeed((prevSpeed) => {
      if (!prevSpeed) return null;

      const newSpeed = {
        x: (prevSpeed.x + mass * accelerometerData.x) / friction,
        y: (prevSpeed.y + mass * accelerometerData.y) / friction,
      };

      setPosition((prevPosition) => {
        if (!prevPosition) return null;

        const newPos = {
          x: prevPosition.x - newSpeed.x,
          y: prevPosition.y + newSpeed.y,
        };

        if (canvasSize.width && canvasSize.height) {
          if (newPos.x - radius < 0) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
            newPos.x = radius;
            newSpeed.x = -newSpeed.x;
          } else if (newPos.x + radius > canvasSize.width) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
            newPos.x = canvasSize.width - radius;
            newSpeed.x = -newSpeed.x;
          }
          if (newPos.y - radius < 0) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
            newPos.y = radius;
            newSpeed.y = -newSpeed.y;
          } else if (newPos.y + radius > canvasSize.height) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
            newPos.y = canvasSize.height - radius;
            newSpeed.y = -newSpeed.y;
          }
        }
        return newPos;
      });
      return newSpeed;
    });
  };

  return {
    position,
    speed,
    initBall,
    moveBall,
  };
};
