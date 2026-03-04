import type { GhostGuidePosition, WanderOptions } from '../types';

const DEFAULT_POSITIONS: GhostGuidePosition[] = [
  { bottom: '24px', right: '24px' },
  { bottom: '24px', left: '24px' },
  { top: '24px', right: '24px' },
  { top: '24px', left: '24px' },
  { bottom: '100px', right: '24px' },
  { top: '80px', right: '24px' },
  { bottom: '24px', right: '120px' },
];

export class WanderEngine {
  private _timer: ReturnType<typeof setTimeout> | null = null;
  private _positions: GhostGuidePosition[];
  private _min_interval: number;
  private _max_interval: number;
  private _on_move: (pos: GhostGuidePosition) => void;
  private _running = false;

  constructor(opts: WanderOptions | undefined, on_move: (pos: GhostGuidePosition) => void) {
    this._positions = opts?.positions ?? DEFAULT_POSITIONS;
    this._min_interval = opts?.min_interval ?? 15000;
    this._max_interval = opts?.max_interval ?? 20000;
    this._on_move = on_move;
  }

  start(): void {
    if (this._running) return;
    this._running = true;
    this._schedule();
  }

  stop(): void {
    this._running = false;
    if (this._timer !== null) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }

  get is_running(): boolean {
    return this._running;
  }

  private _schedule(): void {
    if (!this._running) return;
    const delay = Math.random() * (this._max_interval - this._min_interval) + this._min_interval;
    this._timer = setTimeout(() => {
      this._wander();
      this._schedule();
    }, delay);
  }

  private _wander(): void {
    const idx = Math.floor(Math.random() * this._positions.length);
    this._on_move(this._positions[idx]);
  }
}
