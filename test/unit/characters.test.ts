import { describe, it, expect } from 'vitest';
import { get_character, register_custom_character } from '../../src/characters';

describe('Character Registry', () => {
  it('should have ghost character', () => {
    const ghost = get_character('ghost');
    expect(ghost).toBeDefined();
    expect(ghost!.name).toBe('ghost');
    expect(ghost!.svg).toContain('<svg');
  });

  it('should have robot character', () => {
    const robot = get_character('robot');
    expect(robot).toBeDefined();
    expect(robot!.svg).toContain('<svg');
  });

  it('should have cat character', () => {
    const cat = get_character('cat');
    expect(cat).toBeDefined();
    expect(cat!.svg).toContain('<svg');
  });

  it('should have owl character', () => {
    const owl = get_character('owl');
    expect(owl).toBeDefined();
    expect(owl!.svg).toContain('<svg');
  });

  it('should return undefined for unknown characters', () => {
    expect(get_character('unknown')).toBeUndefined();
  });

  it('ghost should have emotions', () => {
    const ghost = get_character('ghost');
    expect(ghost!.emotions).toBeDefined();
    expect(ghost!.emotions!.sad).toContain('<svg');
    expect(ghost!.emotions!.happy).toContain('<svg');
    expect(ghost!.emotions!.dizzy).toContain('<svg');
    expect(ghost!.emotions!.sleeping).toContain('<svg');
  });

  it('should generate unique gradient IDs', () => {
    const ghost = get_character('ghost');
    const svg1 = ghost!.svg;
    const svg2 = ghost!.svg;
    const id1 = svg1.match(/id="(gg-ghost-[^"]+)"/)?.[1];
    const id2 = svg2.match(/id="(gg-ghost-[^"]+)"/)?.[1];
    expect(id1).not.toBe(id2);
  });

  it('should register custom characters', () => {
    register_custom_character({
      name: 'custom',
      svg: '<svg><circle r="10"/></svg>',
    });
    const custom = get_character('custom');
    expect(custom).toBeDefined();
    expect(custom!.svg).toContain('circle');
  });
});
