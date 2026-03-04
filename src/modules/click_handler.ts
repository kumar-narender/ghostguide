export interface ClickHandlerCallbacks {
  on_click: () => void;
}

const MAX_DISTANCE = 5;
const MAX_DURATION = 300;

export class ClickHandler {
  private _el: HTMLElement;
  private _callbacks: ClickHandlerCallbacks;
  private _start_x = 0;
  private _start_y = 0;
  private _start_time = 0;
  private _bound_down: (e: MouseEvent | TouchEvent) => void;
  private _bound_up: (e: MouseEvent | TouchEvent) => void;
  private _enabled = false;

  constructor(el: HTMLElement, callbacks: ClickHandlerCallbacks) {
    this._el = el;
    this._callbacks = callbacks;
    this._bound_down = this._on_down.bind(this);
    this._bound_up = this._on_up.bind(this);
  }

  enable(): void {
    if (this._enabled) return;
    this._enabled = true;
    this._el.addEventListener('mousedown', this._bound_down);
    this._el.addEventListener('touchstart', this._bound_down, { passive: true });
  }

  disable(): void {
    if (!this._enabled) return;
    this._enabled = false;
    this._el.removeEventListener('mousedown', this._bound_down);
    this._el.removeEventListener('touchstart', this._bound_down);
    document.removeEventListener('mouseup', this._bound_up);
    document.removeEventListener('touchend', this._bound_up);
  }

  private _get_coords(e: MouseEvent | TouchEvent): { x: number; y: number } {
    if ('touches' in e && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if ('changedTouches' in e && e.changedTouches.length > 0) {
      return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
    }
    return { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };
  }

  private _on_down(e: MouseEvent | TouchEvent): void {
    const coords = this._get_coords(e);
    this._start_x = coords.x;
    this._start_y = coords.y;
    this._start_time = Date.now();
    document.addEventListener('mouseup', this._bound_up);
    document.addEventListener('touchend', this._bound_up);
  }

  private _on_up(e: MouseEvent | TouchEvent): void {
    document.removeEventListener('mouseup', this._bound_up);
    document.removeEventListener('touchend', this._bound_up);

    const coords = this._get_coords(e);
    const dx = coords.x - this._start_x;
    const dy = coords.y - this._start_y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const duration = Date.now() - this._start_time;

    if (distance < MAX_DISTANCE && duration < MAX_DURATION) {
      this._callbacks.on_click();
    }
  }
}
