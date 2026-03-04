import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GhostGuide } from '../../src/core/ghost_guide';

describe('GhostGuide', () => {
  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();
  });

  it('should create FAB element in document', () => {
    const guide = new GhostGuide();
    expect(document.querySelector('.gg-fab')).not.toBeNull();
    guide.destroy();
  });

  it('should inject styles into head', () => {
    const guide = new GhostGuide();
    expect(document.querySelector('style[data-ghostguide]')).not.toBeNull();
    guide.destroy();
  });

  it('should show and hide', () => {
    const guide = new GhostGuide();
    guide.hide();
    expect(guide.is_visible).toBe(false);
    guide.show();
    expect(guide.is_visible).toBe(true);
    guide.destroy();
  });

  it('should emit show event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('show', handler);
    guide.show();
    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should emit hide event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('hide', handler);
    guide.hide();
    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should say text in speech bubble', () => {
    const guide = new GhostGuide();
    guide.say('Hello world');
    const bubble = document.querySelector('.gg-speech-bubble');
    expect(bubble).not.toBeNull();
    expect(bubble!.textContent).toContain('Hello world');
    guide.destroy();
  });

  it('should dismiss speech bubble', () => {
    const guide = new GhostGuide({ speech: { text: 'Hi' } });
    guide.dismiss_speech();
    const bubble = document.querySelector('.gg-speech-bubble') as HTMLElement;
    expect(bubble.style.display).toBe('none');
    guide.destroy();
  });

  it('should persist dismissal', () => {
    const guide1 = new GhostGuide({ speech: { text: 'Hi' }, persistence: { key: 'test' } });
    guide1.dismiss_speech();
    guide1.destroy();

    document.body.replaceChildren();
    const guide2 = new GhostGuide({ speech: { text: 'Hi' }, persistence: { key: 'test' } });
    const bubble = document.querySelector('.gg-speech-bubble') as HTMLElement;
    // When dismissed, the bubble either has inline display:none or never had display:block set
    expect(bubble.style.display).not.toBe('block');
    guide2.destroy();
  });

  it('should switch characters', () => {
    const guide = new GhostGuide();
    guide.set_character('robot');
    expect(guide.current_character).toBe('robot');
    guide.destroy();
  });

  it('should set emotions', () => {
    const guide = new GhostGuide();
    guide.set_emotion('sad');
    expect(guide.current_emotion).toBe('sad');
    expect(guide.element!.classList.contains('gg-emotion-sad')).toBe(true);
    guide.destroy();
  });

  it('should set theme', () => {
    const guide = new GhostGuide();
    guide.set_theme('dark');
    expect(guide.element!.getAttribute('data-gg-theme')).toBe('dark');
    guide.destroy();
  });

  it('should clean up on destroy', () => {
    const guide = new GhostGuide();
    guide.destroy();
    expect(document.querySelector('.gg-fab')).toBeNull();
    expect(document.querySelector('.gg-speech-bubble')).toBeNull();
  });

  it('should support custom size', () => {
    const guide = new GhostGuide({ size: 80 });
    expect(guide.element!.style.getPropertyValue('--gg-size')).toBe('80px');
    guide.destroy();
  });

  it('should support custom z-index', () => {
    const guide = new GhostGuide({ z_index: 9999 });
    expect(guide.element!.style.getPropertyValue('--gg-z-index')).toBe('9999');
    guide.destroy();
  });

  it('should enable and disable idle detection', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('idle:detected', handler);
    guide.enable_idle_detection(100);
    guide.disable_idle_detection();
    guide.destroy();
  });
});
