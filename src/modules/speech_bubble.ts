import type { SpeechAction } from '../types';
import { create_element } from '../utils/dom';

export class SpeechBubble {
  private _el: HTMLDivElement;
  private _anchor: HTMLElement;
  private _on_action: (action: SpeechAction, index: number) => void;
  private _visible = false;

  constructor(anchor: HTMLElement, on_action: (action: SpeechAction, index: number) => void) {
    this._anchor = anchor;
    this._on_action = on_action;
    this._el = create_element('div', { class: 'gg-speech-bubble', role: 'status', 'aria-live': 'polite' });
    (anchor.parentElement ?? document.body).appendChild(this._el);

    anchor.addEventListener('transitionend', (e: TransitionEvent) => {
      if (['left', 'right', 'top', 'bottom'].includes(e.propertyName)) {
        this.reposition();
      }
    });
  }

  show(text: string, actions?: SpeechAction[]): void {
    this._el.replaceChildren();

    const p = create_element('p');
    p.textContent = text;
    this._el.appendChild(p);

    if (actions?.length) {
      const actions_div = create_element('div', { class: 'gg-speech-actions' });
      actions.forEach((action, i) => {
        const is_primary = i === 0 && !action.dismiss;
        const btn = create_element('button', {
          class: `gg-speech-btn ${is_primary ? 'gg-speech-btn-primary' : 'gg-speech-btn-secondary'}`,
          type: 'button',
        });
        btn.textContent = action.label;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._on_action(action, i);
        });
        actions_div.appendChild(btn);
      });
      this._el.appendChild(actions_div);
    }

    this._el.style.display = 'block';
    this._visible = true;
    this.reposition();
  }

  hide(): void {
    this._el.style.display = 'none';
    this._visible = false;
  }

  get is_visible(): boolean {
    return this._visible;
  }

  reposition(): void {
    if (this._el.style.display === 'none') return;

    const rect = this._anchor.getBoundingClientRect();
    const center_y = rect.top + rect.height / 2;
    const bubble_rect = this._el.getBoundingClientRect();
    const bh = bubble_rect.height || 80;
    const bw = bubble_rect.width || 160;
    const gap = 4;
    const space_left = rect.left;
    const space_right = window.innerWidth - rect.right;

    this._el.classList.remove('gg-arrow-left', 'gg-arrow-right', 'gg-arrow-bottom', 'gg-arrow-top');

    if (space_left > bw + gap + 10) {
      this._el.style.top = `${Math.max(4, center_y - bh / 2)}px`;
      this._el.style.left = `${rect.left - bw - gap}px`;
      this._el.style.right = 'auto';
      this._el.style.bottom = 'auto';
      this._el.classList.add('gg-arrow-right');
    } else if (space_right > bw + gap + 10) {
      this._el.style.top = `${Math.max(4, center_y - bh / 2)}px`;
      this._el.style.left = `${rect.right + gap}px`;
      this._el.style.right = 'auto';
      this._el.style.bottom = 'auto';
      this._el.classList.add('gg-arrow-left');
    } else {
      this._el.style.top = `${rect.top - bh - gap}px`;
      this._el.style.left = `${rect.left + rect.width / 2 - bw / 2}px`;
      this._el.style.right = 'auto';
      this._el.style.bottom = 'auto';
      this._el.classList.add('gg-arrow-bottom');
    }
  }

  destroy(): void {
    this._el.remove();
  }

  get element(): HTMLDivElement {
    return this._el;
  }
}
