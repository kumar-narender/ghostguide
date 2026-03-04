import { clamp, get_viewport } from '../utils/position';

export interface DragCallbacks {
  on_start: (x: number, y: number) => void;
  on_move: (x: number, y: number) => void;
  on_end: (x: number, y: number) => void;
}

export class DragHandler {
  private _el: HTMLElement;
  private _is_dragging = false;
  private _did_move = false;
  private _offset_x = 0;
  private _offset_y = 0;
  private _size: number;
  private _callbacks: DragCallbacks;
  private _bound_move: (e: MouseEvent | TouchEvent) => void;
  private _bound_end: (e: MouseEvent | TouchEvent) => void;

  constructor(el: HTMLElement, size: number, callbacks: DragCallbacks) {
    this._el = el;
    this._size = size;
    this._callbacks = callbacks;
    this._bound_move = this._on_move.bind(this);
    this._bound_end = this._on_end.bind(this);
  }

  enable(): void {
    this._el.addEventListener('mousedown', this._on_start.bind(this));
    this._el.addEventListener('touchstart', this._on_start.bind(this), { passive: false });
  }

  disable(): void {
    this._cleanup_listeners();
  }

  get is_dragging(): boolean {
    return this._is_dragging;
  }

  get did_move(): boolean {
    return this._did_move;
  }

  private _get_coords(e: MouseEvent | TouchEvent): { x: number; y: number } {
    if ('touches' in e && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };
  }

  private _on_start(e: MouseEvent | TouchEvent): void {
    if ((e.target as HTMLElement)?.closest('.gg-speech-actions')) return;

    this._is_dragging = true;
    this._did_move = false;

    const coords = this._get_coords(e);
    const rect = this._el.getBoundingClientRect();
    this._offset_x = coords.x - rect.left;
    this._offset_y = coords.y - rect.top;

    this._el.classList.add('gg-dragging');
    this._el.style.left = `${rect.left}px`;
    this._el.style.top = `${rect.top}px`;
    this._el.style.right = 'auto';
    this._el.style.bottom = 'auto';

    this._callbacks.on_start(coords.x, coords.y);

    document.addEventListener('mousemove', this._bound_move);
    document.addEventListener('mouseup', this._bound_end);
    document.addEventListener('touchmove', this._bound_move, { passive: false });
    document.addEventListener('touchend', this._bound_end);
    e.preventDefault();
  }

  private _on_move(e: MouseEvent | TouchEvent): void {
    if (!this._is_dragging) return;
    this._did_move = true;
    const coords = this._get_coords(e);
    const vp = get_viewport();
    const x = clamp(coords.x - this._offset_x, 0, vp.width - this._size);
    const y = clamp(coords.y - this._offset_y, 0, vp.height - this._size);
    this._el.style.left = `${x}px`;
    this._el.style.top = `${y}px`;
    this._callbacks.on_move(x, y);
    e.preventDefault();
  }

  private _on_end(): void {
    this._is_dragging = false;
    this._el.classList.remove('gg-dragging');
    this._cleanup_listeners();

    const rect = this._el.getBoundingClientRect();
    this._callbacks.on_end(rect.left, rect.top);
  }

  private _cleanup_listeners(): void {
    document.removeEventListener('mousemove', this._bound_move);
    document.removeEventListener('mouseup', this._bound_end);
    document.removeEventListener('touchmove', this._bound_move);
    document.removeEventListener('touchend', this._bound_end);
  }
}
