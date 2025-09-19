import { Circle } from '@shopify/react-native-skia';
import { Position } from '../../interfaces';
import { useEffect } from 'react';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';

interface BallProps {
  position: Position;
  radius: number;
  status: 'playing' | 'won' | 'lost' | 'stopped';
}

export default function Ball({
  position,
  radius,
  status,
}: Readonly<BallProps>) {
  const r = useSharedValue(radius * 10);
  const c = useSharedValue('#000000ff');

  useEffect(() => {
    if (status === 'playing') {
      r.set(radius * 30);
      c.set('#000000ff');
      r.set(withTiming(radius, { easing: Easing.bounce, duration: 1000 }));
      c.set(withTiming('#e9a20aff', { easing: Easing.bounce, duration: 1000 }));
    } else if (status === 'won') {
      r.set(withTiming(radius * 0.2, { easing: Easing.ease, duration: 200 }));
      c.set(withTiming('#e9a20a00', { easing: Easing.ease, duration: 200 }));
    } else if (status === 'lost') {
      c.set(withTiming('#6e074fff', { easing: Easing.bounce, duration: 1000 }));
    } else {
      r.set(radius * 10);
    }
  }, [status, radius]);

  return <Circle cx={position.x} cy={position.y} r={r} color={c} />;
}
