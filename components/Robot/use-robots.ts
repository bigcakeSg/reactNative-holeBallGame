import { useState } from 'react';
import { Position, Size } from '../../interfaces';
import { TIME_INIT } from '../../App';

type Direction = 'down' | 'up' | 'left' | 'right';

const VITESSE = 4;

export const useRobot = (canvasSize: Size) => {
  const [position, setPosition] = useState<Position[]>([]);
  const [direction, setDirection] = useState<Direction[]>([]);

  const intRobot = (initPosition: Position[], initDirection: Direction[]) => {
    setDirection(initDirection);
    setTimeout(() => setPosition(initPosition), TIME_INIT);
  };

  const changeDirection = (
    position: Position,
    direction: Direction
  ): Direction | void => {
    if (position.x < 0 && direction === 'left') return 'right';
    if (position.x > canvasSize.width && direction === 'right') return 'left';
    if (position.y > canvasSize.height && direction === 'down') return 'up';
    if (position.y < 0 && direction === 'up') return 'down';
    else return direction;
  };

  const moveRobot = (indexRobot: number) => {
    setPosition((prevPosition) => {
      if (prevPosition[indexRobot]) {
        const newDirection =
          changeDirection(prevPosition[indexRobot], direction[indexRobot]) ||
          direction[indexRobot];

        direction[indexRobot] = newDirection;

        const newPositionRobot = { ...prevPosition[indexRobot] };
        if (newDirection === 'down') newPositionRobot.y += VITESSE;
        if (newDirection === 'up') newPositionRobot.y -= VITESSE;
        if (newDirection === 'right') newPositionRobot.x += VITESSE;
        if (newDirection === 'left') newPositionRobot.x -= VITESSE;

        const newPosition = [...prevPosition];
        newPosition[indexRobot] = newPositionRobot;

        return newPosition;
      } else return prevPosition;
    });
  };

  const removeRobot = () => {
    setDirection([]);
    setPosition([]);
  };

  return { intRobot, moveRobot, removeRobot, position };
};
