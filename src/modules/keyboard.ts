export interface KeyboardCallbacks {
  on_toggle_speech: () => void;
  on_dismiss_speech: () => void;
  on_move: (dx: number, dy: number) => void;
}

const MOVE_STEP = 20;

export class KeyboardHandler {
  private _el: HTMLElement;
  private _callbacks: KeyboardCallbacks;
  private _bound_keydown: (e: KeyboardEvent) => void;
  private _enabled = false;

  constructor(el: HTMLElement, callbacks: KeyboardCallbacks) {
    this._el = el;
    this._callbacks = callbacks;
    this._bound_keydown = this._on_keydown.bind(this);
  }

  enable(): void {
    if (this._enabled) return;
    this._enabled = true;
    this._el.addEventListener('keydown', this._bound_keydown);
  }

  disable(): void {
    if (!this._enabled) return;
    this._enabled = false;
    this._el.removeEventListener('keydown', this._bound_keydown);
  }

  private _on_keydown(e: KeyboardEvent): void {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        this._callbacks.on_toggle_speech();
        break;
      case 'Escape':
        e.preventDefault();
        this._callbacks.on_dismiss_speech();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this._callbacks.on_move(0, -MOVE_STEP);
        break;
      case 'ArrowDown':
        e.preventDefault();
        this._callbacks.on_move(0, MOVE_STEP);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        this._callbacks.on_move(-MOVE_STEP, 0);
        break;
      case 'ArrowRight':
        e.preventDefault();
        this._callbacks.on_move(MOVE_STEP, 0);
        break;
    }
  }
}
