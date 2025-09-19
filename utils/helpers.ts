export const isCollision = (
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
  inside: boolean = false
) => {
  const rA = a.width / 2;
  const rB = b.width / 2;

  const leftA = a.x - rA;
  const rightA = a.x + rA;
  const topA = a.y - rA;
  const bottomA = a.y + rA;

  const leftB = b.x - rB;
  const rightB = b.x + rB;
  const topB = b.y - rB;
  const bottomB = b.y + rB;

  if (inside) {
    return leftA > leftB && rightA < rightB && topA > topB && bottomA < bottomB;
  } else
    return (
      leftA > leftB - a.width &&
      rightA < rightB + a.width &&
      topA > topB - a.height &&
      bottomA < bottomB + a.width
    );
};
