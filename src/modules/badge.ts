import { create_element } from '../utils/dom';

export class Badge {
  private _fab: HTMLElement;
  private _el: HTMLSpanElement;
  private _count = 0;

  constructor(fab: HTMLElement) {
    this._fab = fab;
    this._el = create_element('span', { class: 'gg-badge' });
    this._el.style.display = 'none';
    this._fab.appendChild(this._el);
  }

  show(count?: number): void {
    if (count !== undefined) {
      this._count = count;
    }
    this._render();
    this._el.style.display = '';
  }

  hide(): void {
    this._el.style.display = 'none';
  }

  set_count(n: number): void {
    this._count = n;
    this._render();
  }

  increment(): void {
    this._count++;
    this._render();
    this._el.style.display = '';
  }

  clear(): void {
    this._count = 0;
    this._el.style.display = 'none';
    this._el.textContent = '';
  }

  private _render(): void {
    if (this._count > 0) {
      this._el.textContent = this._count > 99 ? '99+' : String(this._count);
    } else {
      this._el.textContent = '';
    }
  }
}
