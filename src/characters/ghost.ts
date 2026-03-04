import type { CharacterDefinition } from '../types';
import { COLOR_PRESETS } from './color_presets';
import type { ColorPresetName } from './color_presets';

let _id_counter = 0;

function make_id(): string {
  return `gg-ghost-${++_id_counter}-${Math.random().toString(36).slice(2, 6)}`;
}

export type GhostColor = string | { from: string; to: string };

function resolve_color(color: GhostColor): { from: string; to: string } {
  if (typeof color === 'object') return color;
  if (color in COLOR_PRESETS) return COLOR_PRESETS[color as ColorPresetName];
  return { from: color, to: color };
}

function desaturate_color(color: { from: string; to: string }): { from: string; to: string } {
  return { from: '#94a3b8', to: '#64748b' };
}

function build_ghost_svg(grad_id: string, color?: GhostColor): string {
  const c = color ? resolve_color(color) : { from: '#a78bfa', to: '#7c3aed' };
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.from}"/>
      <stop offset="100%" stop-color="${c.to}"/>
    </linearGradient>
  </defs>
  <ellipse cx="50" cy="45" rx="35" ry="32" fill="url(#${grad_id})"/>
  <path d="M15 45 Q15 82 22 92 Q28 84 34 90 Q40 98 50 92 Q60 98 66 90 Q72 84 78 92 Q85 82 85 45" fill="url(#${grad_id})"/>
  <circle cx="38" cy="40" r="7" fill="#fff"/><circle cx="38" cy="38" r="3" fill="#1e1b4b"/>
  <circle cx="62" cy="40" r="7" fill="#fff"/><circle cx="62" cy="38" r="3" fill="#1e1b4b"/>
  <circle cx="33" cy="50" r="4" fill="#f9a8d4" opacity="0.6"/>
  <circle cx="67" cy="50" r="4" fill="#f9a8d4" opacity="0.6"/>
  <path d="M42 58 Q50 66 58 58" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`;
}

function build_sad_svg(grad_id: string, color?: GhostColor): string {
  const c = color ? desaturate_color(resolve_color(color)) : { from: '#94a3b8', to: '#64748b' };
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.from}"/>
      <stop offset="100%" stop-color="${c.to}"/>
    </linearGradient>
  </defs>
  <ellipse cx="50" cy="45" rx="35" ry="32" fill="url(#${grad_id})"/>
  <path d="M15 45 Q15 82 22 92 Q28 84 34 90 Q40 98 50 92 Q60 98 66 90 Q72 84 78 92 Q85 82 85 45" fill="url(#${grad_id})"/>
  <circle cx="38" cy="40" r="7" fill="#fff"/><circle cx="38" cy="40" r="3" fill="#1e1b4b"/>
  <circle cx="62" cy="40" r="7" fill="#fff"/><circle cx="62" cy="40" r="3" fill="#1e1b4b"/>
  <circle cx="33" cy="50" r="4" fill="#bfdbfe" opacity="0.5"/>
  <circle cx="67" cy="50" r="4" fill="#bfdbfe" opacity="0.5"/>
  <path d="M42 62 Q50 56 58 62" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`;
}

function build_happy_svg(grad_id: string, color?: GhostColor): string {
  const c = color ? resolve_color(color) : { from: '#c084fc', to: '#7c3aed' };
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.from}"/>
      <stop offset="100%" stop-color="${c.to}"/>
    </linearGradient>
  </defs>
  <ellipse cx="50" cy="45" rx="35" ry="32" fill="url(#${grad_id})"/>
  <path d="M15 45 Q15 82 22 92 Q28 84 34 90 Q40 98 50 92 Q60 98 66 90 Q72 84 78 92 Q85 82 85 45" fill="url(#${grad_id})"/>
  <circle cx="38" cy="38" r="7" fill="#fff"/><circle cx="38" cy="36" r="3" fill="#1e1b4b"/>
  <circle cx="62" cy="38" r="7" fill="#fff"/><circle cx="62" cy="36" r="3" fill="#1e1b4b"/>
  <circle cx="33" cy="50" r="5" fill="#f9a8d4" opacity="0.7"/>
  <circle cx="67" cy="50" r="5" fill="#f9a8d4" opacity="0.7"/>
  <path d="M38 58 Q50 72 62 58" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`;
}

function build_dizzy_svg(grad_id: string, color?: GhostColor): string {
  const c = color ? resolve_color(color) : { from: '#a78bfa', to: '#7c3aed' };
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.from}"/>
      <stop offset="100%" stop-color="${c.to}"/>
    </linearGradient>
  </defs>
  <ellipse cx="50" cy="45" rx="35" ry="32" fill="url(#${grad_id})"/>
  <path d="M15 45 Q15 82 22 92 Q28 84 34 90 Q40 98 50 92 Q60 98 66 90 Q72 84 78 92 Q85 82 85 45" fill="url(#${grad_id})"/>
  <line x1="32" y1="34" x2="44" y2="46" stroke="#1e1b4b" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="44" y1="34" x2="32" y2="46" stroke="#1e1b4b" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="56" y1="34" x2="68" y2="46" stroke="#1e1b4b" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="68" y1="34" x2="56" y2="46" stroke="#1e1b4b" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="50" cy="62" r="5" fill="#fff" stroke="#1e1b4b" stroke-width="1.5"/>
</svg>`;
}

function build_sleeping_svg(grad_id: string, color?: GhostColor): string {
  const c = color ? resolve_color(color) : { from: '#a78bfa', to: '#7c3aed' };
  const z_fill = color ? c.from : '#c084fc';
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${grad_id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.from}"/>
      <stop offset="100%" stop-color="${c.to}"/>
    </linearGradient>
  </defs>
  <ellipse cx="50" cy="45" rx="35" ry="32" fill="url(#${grad_id})"/>
  <path d="M15 45 Q15 82 22 92 Q28 84 34 90 Q40 98 50 92 Q60 98 66 90 Q72 84 78 92 Q85 82 85 45" fill="url(#${grad_id})"/>
  <path d="M31 40 Q38 36 45 40" stroke="#1e1b4b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M55 40 Q62 36 69 40" stroke="#1e1b4b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <circle cx="33" cy="50" r="4" fill="#f9a8d4" opacity="0.6"/>
  <circle cx="67" cy="50" r="4" fill="#f9a8d4" opacity="0.6"/>
  <path d="M44 60 Q50 64 56 60" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
  <text x="72" y="28" font-size="14" font-weight="bold" fill="${z_fill}">z</text>
  <text x="80" y="18" font-size="10" font-weight="bold" fill="${z_fill}" opacity="0.7">z</text>
</svg>`;
}

export function build_custom_ghost_svg(color: GhostColor): string {
  return build_ghost_svg(make_id(), color);
}

export function build_custom_ghost_emotions(color: GhostColor): Record<string, string> {
  return {
    default: build_ghost_svg(make_id(), color),
    sad: build_sad_svg(make_id(), color),
    happy: build_happy_svg(make_id(), color),
    dizzy: build_dizzy_svg(make_id(), color),
    sleeping: build_sleeping_svg(make_id(), color),
  };
}

export const ghost_character: CharacterDefinition = {
  name: 'ghost',
  get svg() { return build_ghost_svg(make_id()); },
  get emotions() {
    return {
      default: build_ghost_svg(make_id()),
      sad: build_sad_svg(make_id()),
      happy: build_happy_svg(make_id()),
      dizzy: build_dizzy_svg(make_id()),
      sleeping: build_sleeping_svg(make_id()),
    };
  },
};
