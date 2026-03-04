import type { CharacterDefinition } from '../types';

let _id_counter = 0;

function make_id(): string {
  return `gg-robot-${++_id_counter}-${Math.random().toString(36).slice(2, 6)}`;
}

function build_robot_svg(grad_id: string): string {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="100%" stop-color="#2563eb"/>
    </linearGradient>
  </defs>
  <line x1="50" y1="8" x2="50" y2="18" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
  <circle cx="50" cy="6" r="4" fill="#60a5fa"/>
  <rect x="22" y="18" width="56" height="48" rx="12" fill="url(#${grad_id})"/>
  <rect x="30" y="30" width="14" height="10" rx="3" fill="#fff"/>
  <circle cx="37" cy="35" r="3" fill="#1e3a5f"/>
  <rect x="56" y="30" width="14" height="10" rx="3" fill="#fff"/>
  <circle cx="63" cy="35" r="3" fill="#1e3a5f"/>
  <rect x="38" y="50" width="24" height="6" rx="3" fill="#1e3a5f"/>
  <rect x="10" y="30" width="10" height="20" rx="5" fill="url(#${grad_id})"/>
  <rect x="80" y="30" width="10" height="20" rx="5" fill="url(#${grad_id})"/>
  <rect x="28" y="70" width="16" height="18" rx="6" fill="url(#${grad_id})"/>
  <rect x="56" y="70" width="16" height="18" rx="6" fill="url(#${grad_id})"/>
</svg>`;
}

export const robot_character: CharacterDefinition = {
  name: 'robot',
  get svg() { return build_robot_svg(make_id()); },
};
