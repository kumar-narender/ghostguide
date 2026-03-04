import { create_element } from '../utils/dom';

export interface TourStep {
  target: string | HTMLElement;
  title?: string;
  text: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export interface TourCallbacks {
  on_start: (steps: number) => void;
  on_step: (index: number, total: number) => void;
  on_end: () => void;
}

export class TourEngine {
  private _steps: TourStep[] = [];
  private _current = -1;
  private _highlight: HTMLDivElement | null = null;
  private _tooltip: HTMLDivElement | null = null;
  private _callbacks: TourCallbacks;
  private _active = false;

  constructor(callbacks: TourCallbacks) {
    this._callbacks = callbacks;
  }

  start(steps: TourStep[]): void {
    if (this._active) this.end();
    this._steps = steps;
    this._current = -1;
    this._active = true;

    this._highlight = create_element('div', { class: 'gg-tour-highlight-ring' });
    this._tooltip = create_element('div', { class: 'gg-tour-tooltip' });
    document.body.appendChild(this._highlight);
    document.body.appendChild(this._tooltip);

    this._callbacks.on_start(steps.length);
    this.next();
  }

  next(): void {
    this._current++;
    if (this._current >= this._steps.length) {
      this.end();
      return;
    }
    this._render_step();
  }

  prev(): void {
    if (this._current <= 0) return;
    this._current--;
    this._render_step();
  }

  end(): void {
    this._active = false;
    this._highlight?.remove();
    this._tooltip?.remove();
    this._highlight = null;
    this._tooltip = null;
    this._callbacks.on_end();
  }

  get is_active(): boolean {
    return this._active;
  }

  get current_index(): number {
    return this._current;
  }

  private _resolve_target(target: string | HTMLElement): HTMLElement | null {
    return typeof target === 'string' ? document.querySelector(target) : target;
  }

  private _render_step(): void {
    const step = this._steps[this._current];
    if (!step || !this._highlight || !this._tooltip) return;

    const target_el = this._resolve_target(step.target);
    if (!target_el) {
      this.next();
      return;
    }

    target_el.scrollIntoView({ behavior: 'smooth', block: 'center' });

    this._position_highlight(target_el);
    this._render_tooltip(step, target_el);
    this._callbacks.on_step(this._current, this._steps.length);
  }

  private _position_highlight(el: HTMLElement): void {
    if (!this._highlight) return;
    const rect = el.getBoundingClientRect();
    const pad = 6;
    this._highlight.style.top = `${rect.top - pad}px`;
    this._highlight.style.left = `${rect.left - pad}px`;
    this._highlight.style.width = `${rect.width + pad * 2}px`;
    this._highlight.style.height = `${rect.height + pad * 2}px`;
  }

  private _render_tooltip(step: TourStep, target_el: HTMLElement): void {
    if (!this._tooltip) return;

    this._tooltip.replaceChildren();
    this._tooltip.className = 'gg-tour-tooltip';

    if (step.title) {
      const title = create_element('div', { class: 'gg-tour-tooltip-title' });
      title.textContent = step.title;
      this._tooltip.appendChild(title);
    }

    const text = create_element('div', { class: 'gg-tour-tooltip-text' });
    text.textContent = step.text;
    this._tooltip.appendChild(text);

    const footer = create_element('div', { class: 'gg-tour-tooltip-footer' });

    const indicator = create_element('span', { class: 'gg-tour-step-indicator' });
    indicator.textContent = `${this._current + 1} / ${this._steps.length}`;
    footer.appendChild(indicator);

    const actions = create_element('div', { class: 'gg-tour-tooltip-actions' });

    if (this._current > 0) {
      const prev_btn = create_element('button', { class: 'gg-speech-btn gg-speech-btn-secondary', type: 'button' });
      prev_btn.textContent = 'Back';
      prev_btn.addEventListener('click', () => this.prev());
      actions.appendChild(prev_btn);
    }

    const is_last = this._current === this._steps.length - 1;
    const next_btn = create_element('button', { class: 'gg-speech-btn gg-speech-btn-primary', type: 'button' });
    next_btn.textContent = is_last ? 'Done' : 'Next';
    next_btn.addEventListener('click', () => is_last ? this.end() : this.next());
    actions.appendChild(next_btn);

    footer.appendChild(actions);
    this._tooltip.appendChild(footer);

    this._position_tooltip(step, target_el);
  }

  private _position_tooltip(step: TourStep, el: HTMLElement): void {
    if (!this._tooltip) return;
    const rect = el.getBoundingClientRect();
    const gap = 16;
    const pos = step.position ?? this._auto_position(rect);

    this._tooltip.classList.add(`gg-tooltip-${pos}`);

    requestAnimationFrame(() => {
      if (!this._tooltip) return;
      const tr = this._tooltip.getBoundingClientRect();

      switch (pos) {
        case 'bottom':
          this._tooltip.style.top = `${rect.bottom + gap}px`;
          this._tooltip.style.left = `${rect.left + rect.width / 2 - tr.width / 2}px`;
          break;
        case 'top':
          this._tooltip.style.top = `${rect.top - tr.height - gap}px`;
          this._tooltip.style.left = `${rect.left + rect.width / 2 - tr.width / 2}px`;
          break;
        case 'left':
          this._tooltip.style.top = `${rect.top + rect.height / 2 - tr.height / 2}px`;
          this._tooltip.style.left = `${rect.left - tr.width - gap}px`;
          break;
        case 'right':
          this._tooltip.style.top = `${rect.top + rect.height / 2 - tr.height / 2}px`;
          this._tooltip.style.left = `${rect.right + gap}px`;
          break;
      }
    });
  }

  private _auto_position(rect: DOMRect): 'top' | 'bottom' | 'left' | 'right' {
    const space_below = window.innerHeight - rect.bottom;
    const space_above = rect.top;
    if (space_below > 200) return 'bottom';
    if (space_above > 200) return 'top';
    if (rect.left > window.innerWidth / 2) return 'left';
    return 'right';
  }
}
