const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'] as const;

export class IdleDetector {
  private _timeout_ms: number;
  private _timer: ReturnType<typeof setTimeout> | null = null;
  private _on_idle: (duration: number) => void;
  private _on_active: () => void;
  private _is_idle = false;
  private _idle_start = 0;
  private _bound_reset: () => void;
  private _enabled = false;

  constructor(timeout_ms: number, on_idle: (duration: number) => void, on_active: () => void) {
    this._timeout_ms = timeout_ms;
    this._on_idle = on_idle;
    this._on_active = on_active;
    this._bound_reset = this._reset.bind(this);
  }

  start(): void {
    if (this._enabled) return;
    this._enabled = true;
    for (const event of ACTIVITY_EVENTS) {
      document.addEventListener(event, this._bound_reset, { passive: true });
    }
    this._schedule();
  }

  stop(): void {
    this._enabled = false;
    for (const event of ACTIVITY_EVENTS) {
      document.removeEventListener(event, this._bound_reset);
    }
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
    this._is_idle = false;
  }

  get is_idle(): boolean {
    return this._is_idle;
  }

  private _schedule(): void {
    if (this._timer) clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this._is_idle = true;
      this._idle_start = Date.now();
      this._on_idle(this._timeout_ms);
    }, this._timeout_ms);
  }

  private _reset(): void {
    if (this._is_idle) {
      this._is_idle = false;
      this._on_active();
    }
    this._schedule();
  }
}
