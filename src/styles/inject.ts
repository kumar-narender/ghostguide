import { is_browser } from '../utils/ssr_guard';
import { BASE_CSS } from './base';
import { ANIMATION_CSS } from './animations';
import { SPEECH_BUBBLE_CSS } from './speech_bubble';
import { THEME_CSS } from './themes';
import { TOUR_CSS } from './tour';
import { BADGE_CSS } from './badge';
import { ENTRANCE_CSS } from './entrance';
import { PROGRESS_CSS } from './progress';
import { CONFETTI_CSS } from './confetti';
import { TYPEWRITER_CSS } from './typewriter';

const STYLE_ID = 'data-ghostguide';
let _injected = false;

export function inject_styles(): void {
  if (!is_browser() || _injected) return;
  if (document.querySelector(`style[${STYLE_ID}]`)) {
    _injected = true;
    return;
  }

  const style = document.createElement('style');
  style.setAttribute(STYLE_ID, '');
  style.textContent = [
    THEME_CSS, BASE_CSS, ANIMATION_CSS, SPEECH_BUBBLE_CSS, TOUR_CSS,
    BADGE_CSS, ENTRANCE_CSS, PROGRESS_CSS, CONFETTI_CSS, TYPEWRITER_CSS,
  ].join('\n');
  document.head.appendChild(style);
  _injected = true;
}

export function remove_styles(): void {
  if (!is_browser()) return;
  const el = document.querySelector(`style[${STYLE_ID}]`);
  if (el) el.remove();
  _injected = false;
}
