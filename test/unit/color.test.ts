import { describe, it, expect, beforeEach } from 'vitest';
import { GhostGuide } from '../../src/core/ghost_guide';
import { build_custom_ghost_svg, build_custom_ghost_emotions } from '../../src/characters';
import { COLOR_PRESETS } from '../../src/characters/color_presets';

describe('Ghost Color Customization', () => {
  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();
  });

  it('should build custom ghost SVG with a single color string', () => {
    const svg = build_custom_ghost_svg('#ff0000');
    expect(svg).toContain('<svg');
    expect(svg).toContain('stop-color="#ff0000"');
  });

  it('should build custom ghost SVG with a gradient object', () => {
    const svg = build_custom_ghost_svg({ from: '#60a5fa', to: '#2563eb' });
    expect(svg).toContain('stop-color="#60a5fa"');
    expect(svg).toContain('stop-color="#2563eb"');
  });

  it('should build custom ghost SVG from a preset name', () => {
    const svg = build_custom_ghost_svg('blue');
    expect(svg).toContain('stop-color="#60a5fa"');
    expect(svg).toContain('stop-color="#2563eb"');
  });

  it('should build custom ghost emotions with custom color', () => {
    const emotions = build_custom_ghost_emotions({ from: '#fb923c', to: '#ea580c' });
    expect(emotions.default).toContain('stop-color="#fb923c"');
    expect(emotions.happy).toContain('stop-color="#fb923c"');
    expect(emotions.dizzy).toContain('stop-color="#fb923c"');
    expect(emotions.sleeping).toContain('stop-color="#fb923c"');
  });

  it('should use desaturated color for sad emotion', () => {
    const emotions = build_custom_ghost_emotions({ from: '#fb923c', to: '#ea580c' });
    expect(emotions.sad).toContain('stop-color="#94a3b8"');
    expect(emotions.sad).toContain('stop-color="#64748b"');
  });

  it('should apply initial color from constructor options', () => {
    const guide = new GhostGuide({ color: { from: '#f87171', to: '#dc2626' } });
    const svg = document.querySelector('.gg-fab svg');
    expect(svg).not.toBeNull();
    const stops = svg!.querySelectorAll('stop');
    expect(stops[0]?.getAttribute('stop-color')).toBe('#f87171');
    expect(stops[1]?.getAttribute('stop-color')).toBe('#dc2626');
    guide.destroy();
  });

  it('should change color at runtime with set_color using gradient object', () => {
    const guide = new GhostGuide();
    guide.set_color({ from: '#4ade80', to: '#16a34a' });
    const svg = document.querySelector('.gg-fab svg');
    const stops = svg!.querySelectorAll('stop');
    expect(stops[0]?.getAttribute('stop-color')).toBe('#4ade80');
    expect(stops[1]?.getAttribute('stop-color')).toBe('#16a34a');
    guide.destroy();
  });

  it('should change color at runtime with set_color using single color string', () => {
    const guide = new GhostGuide();
    guide.set_color('#ff6600');
    const svg = document.querySelector('.gg-fab svg');
    const stops = svg!.querySelectorAll('stop');
    expect(stops[0]?.getAttribute('stop-color')).toBe('#ff6600');
    expect(stops[1]?.getAttribute('stop-color')).toBe('#ff6600');
    guide.destroy();
  });

  it('should accept a preset name in set_color', () => {
    const guide = new GhostGuide();
    guide.set_color('teal');
    const svg = document.querySelector('.gg-fab svg');
    const stops = svg!.querySelectorAll('stop');
    expect(stops[0]?.getAttribute('stop-color')).toBe(COLOR_PRESETS.teal.from);
    expect(stops[1]?.getAttribute('stop-color')).toBe(COLOR_PRESETS.teal.to);
    guide.destroy();
  });

  it('should preserve custom color when emotion is set', () => {
    const guide = new GhostGuide({ color: { from: '#fb923c', to: '#ea580c' } });
    guide.set_emotion('happy');
    const svg = document.querySelector('.gg-fab svg');
    const stops = svg!.querySelectorAll('stop');
    expect(stops[0]?.getAttribute('stop-color')).toBe('#fb923c');
    expect(stops[1]?.getAttribute('stop-color')).toBe('#ea580c');
    guide.destroy();
  });

  it('should apply custom color to current emotion when set_color is called mid-emotion', () => {
    const guide = new GhostGuide();
    guide.set_emotion('dizzy');
    guide.set_color({ from: '#22d3ee', to: '#0891b2' });
    const svg = document.querySelector('.gg-fab svg');
    const stops = svg!.querySelectorAll('stop');
    expect(stops[0]?.getAttribute('stop-color')).toBe('#22d3ee');
    expect(stops[1]?.getAttribute('stop-color')).toBe('#0891b2');
    guide.destroy();
  });

  it('should emit color:change event', () => {
    const guide = new GhostGuide();
    let emitted_color: unknown = null;
    guide.on('color:change', (data) => { emitted_color = data.color; });
    guide.set_color({ from: '#a78bfa', to: '#7c3aed' });
    expect(emitted_color).toEqual({ from: '#a78bfa', to: '#7c3aed' });
    guide.destroy();
  });

  it('should return this for chaining from set_color', () => {
    const guide = new GhostGuide();
    const result = guide.set_color('blue');
    expect(result).toBe(guide);
    guide.destroy();
  });

  it('should have unique gradient IDs in custom SVGs', () => {
    const svg1 = build_custom_ghost_svg('#ff0000');
    const svg2 = build_custom_ghost_svg('#ff0000');
    const id1 = svg1.match(/id="(gg-ghost-[^"]+)"/)?.[1];
    const id2 = svg2.match(/id="(gg-ghost-[^"]+)"/)?.[1];
    expect(id1).not.toBe(id2);
  });
});
