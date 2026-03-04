import type { CharacterDefinition } from '../types';

let _id_counter = 0;

function make_id(): string {
  return `gg-cat-${++_id_counter}-${Math.random().toString(36).slice(2, 6)}`;
}

function build_cat_svg(grad_id: string): string {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fb923c"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </linearGradient>
  </defs>
  <polygon points="22,40 30,12 42,35" fill="url(#${grad_id})"/>
  <polygon points="78,40 70,12 58,35" fill="url(#${grad_id})"/>
  <ellipse cx="50" cy="52" rx="34" ry="30" fill="url(#${grad_id})"/>
  <ellipse cx="38" cy="46" r="6" fill="#fff"/>
  <ellipse cx="62" cy="46" r="6" fill="#fff"/>
  <circle cx="38" cy="46" r="3.5" fill="#1e1b4b"/>
  <circle cx="62" cy="46" r="3.5" fill="#1e1b4b"/>
  <ellipse cx="50" cy="56" rx="3" ry="2" fill="#f9a8d4"/>
  <path d="M44 60 Q50 66 56 60" stroke="#1e1b4b" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <line x1="10" y1="50" x2="30" y2="52" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="10" y1="56" x2="30" y2="56" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="70" y1="52" x2="90" y2="50" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="70" y1="56" x2="90" y2="56" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M50 82 Q55 92 60 82" stroke="#ea580c" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;
}

export const cat_character: CharacterDefinition = {
  name: 'cat',
  get svg() { return build_cat_svg(make_id()); },
};
