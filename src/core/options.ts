import type { GhostGuideOptions } from '../types';

export const DEFAULT_OPTIONS: Required<Pick<GhostGuideOptions,
  'character' | 'theme' | 'size' | 'z_index' | 'draggable' | 'inject_styles'
>> & Partial<GhostGuideOptions> = {
  character: 'ghost',
  theme: 'light',
  size: 52,
  z_index: 1040,
  wander: true,
  draggable: true,
  inject_styles: true,
  position: { bottom: '24px', right: '24px' },
  persistence: { storage: 'session', key: 'ghostguide' },
  a11y: { label: 'Assistant', reduced_motion: true },
};

function is_plain_object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function deep_merge<T extends Record<string, unknown>>(target: T, source: Partial<T>): T {
  const result = { ...target };
  for (const key of Object.keys(source) as (keyof T)[]) {
    const src = source[key];
    const tgt = target[key];
    if (is_plain_object(src) && is_plain_object(tgt)) {
      (result as Record<string, unknown>)[key as string] = deep_merge(
        tgt as Record<string, unknown>,
        src as Record<string, unknown>,
      );
    } else if (src !== undefined) {
      (result as Record<string, unknown>)[key as string] = src;
    }
  }
  return result;
}

export function resolve_options(user_opts: GhostGuideOptions = {}): GhostGuideOptions {
  return deep_merge(DEFAULT_OPTIONS as unknown as Record<string, unknown>, user_opts as Record<string, unknown>) as GhostGuideOptions;
}
