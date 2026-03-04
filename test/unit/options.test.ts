import { describe, it, expect } from 'vitest';
import { deep_merge, resolve_options } from '../../src/core/options';

describe('deep_merge', () => {
  it('should merge flat objects', () => {
    const result = deep_merge({ a: 1, b: 2 }, { b: 3 });
    expect(result).toEqual({ a: 1, b: 3 });
  });

  it('should deep merge nested objects', () => {
    const result = deep_merge(
      { pos: { top: '0', left: '0' }, size: 52 },
      { pos: { top: '10px' } },
    );
    expect(result).toEqual({ pos: { top: '10px', left: '0' }, size: 52 });
  });

  it('should not mutate the target', () => {
    const target = { a: 1 };
    deep_merge(target, { a: 2 });
    expect(target.a).toBe(1);
  });
});

describe('resolve_options', () => {
  it('should provide defaults', () => {
    const opts = resolve_options();
    expect(opts.character).toBe('ghost');
    expect(opts.theme).toBe('light');
    expect(opts.size).toBe(52);
    expect(opts.z_index).toBe(1040);
    expect(opts.draggable).toBe(true);
  });

  it('should merge user overrides', () => {
    const opts = resolve_options({ size: 80, theme: 'dark' });
    expect(opts.size).toBe(80);
    expect(opts.theme).toBe('dark');
    expect(opts.character).toBe('ghost');
  });
});
