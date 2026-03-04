export interface ReactionCallbacks {
  on_reaction: (type: string) => void;
}

export class ReactionsEngine {
  private _callbacks: ReactionCallbacks;
  private _enabled = false;
  private _scroll_timer: ReturnType<typeof setTimeout> | null = null;
  private _last_scroll_y = 0;
  private _bound_scroll: () => void;
  private _bound_error: (e: ErrorEvent) => void;

  constructor(callbacks: ReactionCallbacks) {
    this._callbacks = callbacks;
    this._bound_scroll = this._on_scroll.bind(this);
    this._bound_error = this._on_error.bind(this);
  }

  start(): void {
    if (this._enabled) return;
    this._enabled = true;
    this._last_scroll_y = window.scrollY;
    window.addEventListener('scroll', this._bound_scroll, { passive: true });
    window.addEventListener('error', this._bound_error);
  }

  stop(): void {
    this._enabled = false;
    window.removeEventListener('scroll', this._bound_scroll);
    window.removeEventListener('error', this._bound_error);
    if (this._scroll_timer) {
      clearTimeout(this._scroll_timer);
      this._scroll_timer = null;
    }
  }

  private _on_scroll(): void {
    const delta = Math.abs(window.scrollY - this._last_scroll_y);
    if (delta > 800) {
      if (this._scroll_timer) clearTimeout(this._scroll_timer);
      this._scroll_timer = setTimeout(() => {
        this._callbacks.on_reaction('dizzy');
        this._scroll_timer = setTimeout(() => {
          this._callbacks.on_reaction('default');
        }, 2000);
      }, 100);
    }
    this._last_scroll_y = window.scrollY;
  }

  private _on_error(): void {
    this._callbacks.on_reaction('sad');
    setTimeout(() => {
      this._callbacks.on_reaction('default');
    }, 3000);
  }
}
