import { useState } from 'react';
import { Position, Size } from '../../interfaces';

export const useHole = (radius: number, canvasSize: Size) => {
  const [position, setposition] = useState<Position | null>(null);

  const initHole = () => {
    const newHolePosition = {
      x: Math.random() * (canvasSize.width - radius * 2) + radius,
      y: Math.random() * (canvasSize.height - radius * 2) + radius,
    };

    setposition(newHolePosition);
  };

  return { initHole, position };
};
