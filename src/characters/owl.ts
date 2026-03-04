import type { CharacterDefinition } from '../types';

let _id_counter = 0;

function make_id(): string {
  return `gg-owl-${++_id_counter}-${Math.random().toString(36).slice(2, 6)}`;
}

function build_owl_svg(grad_id: string): string {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#a3e635"/>
      <stop offset="100%" stop-color="#65a30d"/>
    </linearGradient>
  </defs>
  <polygon points="24,38 18,14 36,30" fill="#65a30d"/>
  <polygon points="76,38 82,14 64,30" fill="#65a30d"/>
  <ellipse cx="50" cy="54" rx="34" ry="32" fill="url(#${grad_id})"/>
  <circle cx="36" cy="44" r="12" fill="#fff"/>
  <circle cx="64" cy="44" r="12" fill="#fff"/>
  <circle cx="36" cy="44" r="6" fill="#1e1b4b"/>
  <circle cx="64" cy="44" r="6" fill="#1e1b4b"/>
  <circle cx="38" cy="42" r="2" fill="#fff"/>
  <circle cx="66" cy="42" r="2" fill="#fff"/>
  <polygon points="46,54 50,62 54,54" fill="#f59e0b"/>
  <path d="M30 70 Q50 82 70 70" stroke="#4d7c0f" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M16 54 Q12 60 20 60" fill="#65a30d"/>
  <path d="M84 54 Q88 60 80 60" fill="#65a30d"/>
</svg>`;
}

export const owl_character: CharacterDefinition = {
  name: 'owl',
  get svg() { return build_owl_svg(make_id()); },
};
