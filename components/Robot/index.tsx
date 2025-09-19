import { Circle } from '@shopify/react-native-skia';

interface RobotProps {
  position: { x: number; y: number };
  radius: number;
}

export default function Robot({ position, radius }: Readonly<RobotProps>) {
  return (
    <Circle
      cx={position.x}
      cy={position.y}
      r={radius}
      color="#e2065aff"
      opacity={0.8}
    />
  );
}
