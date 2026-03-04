import type { GhostGuideOptions } from '../types';
import { get_character, build_custom_ghost_svg, build_custom_ghost_emotions } from '../characters';
import type { GhostColor } from '../characters';
import { create_element } from '../utils/dom';

function set_trusted_svg(el: HTMLElement, svg: string): void {
  // SVG sourced from internal character registry — not user input
  const wrapper = document.createElement('div');
  wrapper.insertAdjacentHTML('afterbegin', svg);
  const svg_el = wrapper.firstElementChild;
  el.replaceChildren();
  if (svg_el) el.appendChild(svg_el);
}

export function create_fab(opts: GhostGuideOptions): HTMLButtonElement {
  const size = opts.size ?? 52;
  const character = get_character(opts.character ?? 'ghost');
  const svg_html = character?.svg ?? get_character('ghost')!.svg;
  const a11y_label = opts.a11y?.label ?? 'Assistant';

  const fab = create_element('button', {
    class: 'gg-fab',
    'aria-label': a11y_label,
    title: a11y_label,
  });

  fab.style.setProperty('--gg-size', `${size}px`);
  fab.style.setProperty('--gg-z-index', String(opts.z_index ?? 1040));
  set_trusted_svg(fab, svg_html);

  const pos = opts.position ?? { bottom: '24px', right: '24px' };
  fab.style.bottom = pos.bottom ?? 'auto';
  fab.style.top = pos.top ?? 'auto';
  fab.style.left = pos.left ?? 'auto';
  fab.style.right = pos.right ?? 'auto';

  return fab;
}

export function set_fab_svg(fab: HTMLButtonElement, character_name: string): void {
  const character = get_character(character_name);
  if (character) {
    set_trusted_svg(fab, character.svg);
  }
}

export function set_fab_emotion(fab: HTMLButtonElement, character_name: string, emotion: string, color?: GhostColor): void {
  if (color && character_name === 'ghost') {
    const emotions = build_custom_ghost_emotions(color);
    const svg = emotions[emotion] ?? emotions['default'];
    set_trusted_svg(fab, svg);
  } else {
    const character = get_character(character_name);
    if (!character?.emotions) return;
    const svg = character.emotions[emotion] ?? character.svg;
    set_trusted_svg(fab, svg);
  }

  fab.classList.remove('gg-emotion-sad', 'gg-emotion-dizzy', 'gg-emotion-sleeping');
  if (emotion === 'sad') fab.classList.add('gg-emotion-sad');
  if (emotion === 'dizzy') fab.classList.add('gg-emotion-dizzy');
  if (emotion === 'sleeping') fab.classList.add('gg-emotion-sleeping');
}

export function set_fab_color(fab: HTMLButtonElement, color: GhostColor): void {
  set_trusted_svg(fab, build_custom_ghost_svg(color));
}
