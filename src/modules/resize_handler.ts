import { clamp, get_viewport } from '../utils/position';

export interface ResizeCallbacks {
  on_reposition: () => void;
  get_fab_rect: () => DOMRect | null;
  set_fab_position: (x: number, y: number) => void;
}

const DEBOUNCE_MS = 150;

export class ResizeHandler {
  private _callbacks: ResizeCallbacks;
  private _size: number;
  private _bound_resize: () => void;
  private _timer: ReturnType<typeof setTimeout> | null = null;
  private _running = false;

  constructor(size: number, callbacks: ResizeCallbacks) {
    this._size = size;
    this._callbacks = callbacks;
    this._bound_resize = this._on_resize.bind(this);
  }

  start(): void {
    if (this._running) return;
    this._running = true;
    window.addEventListener('resize', this._bound_resize, { passive: true });
  }

  stop(): void {
    if (!this._running) return;
    this._running = false;
    window.removeEventListener('resize', this._bound_resize);
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }

  private _on_resize(): void {
    if (this._timer) clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this._clamp_position();
      this._callbacks.on_reposition();
    }, DEBOUNCE_MS);
  }

  private _clamp_position(): void {
    const rect = this._callbacks.get_fab_rect();
    if (!rect) return;

    const vp = get_viewport();
    const x = clamp(rect.left, 0, vp.width - this._size);
    const y = clamp(rect.top, 0, vp.height - this._size);

    if (x !== rect.left || y !== rect.top) {
      this._callbacks.set_fab_position(x, y);
    }
  }
}
