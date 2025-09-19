import { Circle } from '@shopify/react-native-skia';
import { Position } from '../../interfaces';

interface HoleProps {
  position: Position;
  radius: number;
}

export default function Hole({ position, radius }: Readonly<HoleProps>) {
  return <Circle cx={position.x} cy={position.y} r={radius} color="#0d1511" />;
}
