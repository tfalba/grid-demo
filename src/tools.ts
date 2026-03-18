export type Point = [number, number];

// Uses Bresenham’s algorithm
export function getLinePoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): Point[] {
  const points: Point[] = [];

  const dx = Math.abs(x2 - x1);
  const dy = Math.abs(y2 - y1);

  const sx = x1 < x2 ? 1 : -1;
  const sy = y1 < y2 ? 1 : -1;

  let x = x1;
  let y = y1;

  if (dx >= dy) {
    let error = 0;

    for (let i = 0; i <= dx; i++) {
      points.push([x, y]);

      x += sx;
      error += dy;

      if (error * 2 >= dx) {
        y += sy;
        error -= dx;
      }
    }
  } else {
    let error = 0;

    for (let i = 0; i <= dy; i++) {
      points.push([x, y]);

      y += sy;
      error += dx;

      if (error * 2 >= dy) {
        x += sx;
        error -= dy;
      }
    }
  }

  return points;
}
