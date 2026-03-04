import type { GhostGuidePosition } from '../types';
import { get_viewport } from '../utils/position';

const EDGE_PADDING = 24;

export function snap_to_edge(x: number, y: number, size: number): GhostGuidePosition {
  const vp = get_viewport();

  const dist_left = x;
  const dist_right = vp.width - x - size;
  const dist_top = y;
  const dist_bottom = vp.height - y - size;

  const min = Math.min(dist_left, dist_right, dist_top, dist_bottom);

  const pad = `${EDGE_PADDING}px`;

  if (min === dist_left) {
    return { left: pad, top: `${y}px` };
  }
  if (min === dist_right) {
    return { right: pad, top: `${y}px` };
  }
  if (min === dist_top) {
    return { top: pad, left: `${x}px` };
  }
  return { bottom: pad, left: `${x}px` };
}
