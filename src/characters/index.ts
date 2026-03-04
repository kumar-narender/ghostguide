import type { CharacterDefinition } from '../types';
import { ghost_character, build_custom_ghost_svg, build_custom_ghost_emotions } from './ghost';
import type { GhostColor } from './ghost';
import { robot_character } from './robot';
import { cat_character } from './cat';
import { owl_character } from './owl';

const registry = new Map<string, CharacterDefinition>();

function register_character(char: CharacterDefinition): void {
  registry.set(char.name, char);
}

register_character(ghost_character);
register_character(robot_character);
register_character(cat_character);
register_character(owl_character);

export function get_character(name: string): CharacterDefinition | undefined {
  return registry.get(name);
}

export function register_custom_character(char: CharacterDefinition): void {
  register_character(char);
}

export { ghost_character, robot_character, cat_character, owl_character };
export { build_custom_ghost_svg, build_custom_ghost_emotions };
export type { GhostColor };
export { COLOR_PRESETS } from './color_presets';
export type { ColorPresetName } from './color_presets';
