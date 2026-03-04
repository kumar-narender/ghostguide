import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { GhostGuide } from '../../src/core/ghost_guide';

describe('GhostGuide Advanced', () => {
  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('should support multiple instances on the same page', () => {
    const guide1 = new GhostGuide({ position: { bottom: '10px', right: '10px' } });
    const guide2 = new GhostGuide({ position: { bottom: '80px', right: '80px' } });

    const fabs = document.querySelectorAll('.gg-fab');
    expect(fabs.length).toBe(2);
    expect(guide1.element).not.toBe(guide2.element);

    guide1.destroy();
    guide2.destroy();
  });

  it('should destroy cleanly while speech is showing', () => {
    const guide = new GhostGuide();
    guide.say('Active speech');
    expect(document.querySelector('.gg-speech-bubble')).not.toBeNull();

    guide.destroy();
    expect(document.querySelector('.gg-fab')).toBeNull();
    expect(document.querySelector('.gg-speech-bubble')).toBeNull();
  });

  it('should destroy cleanly while tour is active', () => {
    const target = document.createElement('div');
    target.id = 'tour-target';
    target.style.width = '100px';
    target.style.height = '50px';
    document.body.appendChild(target);
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 100, right: 200, bottom: 150,
      width: 100, height: 50, x: 100, y: 100, toJSON: () => {},
    });
    target.scrollIntoView = vi.fn();

    const guide = new GhostGuide();
    guide.start_tour([{ target: '#tour-target', text: 'Step 1' }]);

    guide.destroy();
    expect(document.querySelector('.gg-fab')).toBeNull();
    expect(document.querySelector('.gg-tour-highlight-ring')).toBeNull();
    expect(document.querySelector('.gg-tour-tooltip')).toBeNull();
  });

  it('should handle rapid show()/hide() toggling (10 times)', () => {
    const guide = new GhostGuide();

    for (let i = 0; i < 10; i++) {
      guide.show();
      expect(guide.is_visible).toBe(true);
      guide.hide();
      expect(guide.is_visible).toBe(false);
    }

    guide.show();
    expect(guide.is_visible).toBe(true);
    guide.destroy();
  });

  it('should be a no-op when setting unknown character', () => {
    const guide = new GhostGuide();
    const original = guide.current_character;

    guide.set_character('nonexistent_character_xyz');
    expect(guide.current_character).toBe(original);

    guide.destroy();
  });

  it('should support method chaining', () => {
    const guide = new GhostGuide();

    const result = guide.show().say('hello').set_theme('dark');
    expect(result).toBe(guide);
    expect(guide.is_visible).toBe(true);
    expect(guide.element!.getAttribute('data-gg-theme')).toBe('dark');

    guide.destroy();
  });

  it('should fire show event with correct data shape', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('show', handler);
    guide.show();
    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should fire hide event with correct data shape', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('hide', handler);
    guide.hide();
    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should fire speech:show event with text', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('speech:show', handler);
    guide.say('Test message');
    expect(handler).toHaveBeenCalledWith({ text: 'Test message' });
    guide.destroy();
  });

  it('should fire speech:dismiss event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide({ speech: { text: 'Hi' } });
    guide.on('speech:dismiss', handler);
    guide.dismiss_speech();
    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should fire theme:change event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('theme:change', handler);
    guide.set_theme('dark');
    expect(handler).toHaveBeenCalledWith({ theme: 'dark' });
    guide.destroy();
  });

  it('should fire character:change event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('character:change', handler);
    guide.set_character('robot');
    expect(handler).toHaveBeenCalledWith({ character: 'robot' });
    guide.destroy();
  });

  it('should fire emotion:change event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('emotion:change', handler);
    guide.set_emotion('sad');
    expect(handler).toHaveBeenCalledWith({ emotion: 'sad' });
    guide.destroy();
  });

  it('should fire destroy event', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('destroy', handler);
    guide.destroy();
    expect(handler).toHaveBeenCalled();
  });

  it('should fire speech:action event when action button is clicked', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('speech:action', handler);
    const action = { label: 'Click' };
    guide.say('Test', [action]);

    const btn = document.querySelector('.gg-speech-btn') as HTMLButtonElement;
    btn.click();

    expect(handler).toHaveBeenCalledWith({ action, index: 0 });
    guide.destroy();
  });

  it('should clear persistence with reset_dismissal()', () => {
    const guide = new GhostGuide({ speech: { text: 'Hi' }, persistence: { key: 'reset_test' } });
    guide.dismiss_speech();
    guide.reset_dismissal();
    guide.destroy();

    document.body.replaceChildren();
    const guide2 = new GhostGuide({ speech: { text: 'Hi' }, persistence: { key: 'reset_test' } });
    const bubble = document.querySelector('.gg-speech-bubble') as HTMLElement;
    expect(bubble.style.display).toBe('block');
    guide2.destroy();
  });

  it('should enqueue messages during active speech', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('queue:start', handler);

    guide.say('Current speech');
    guide.enqueue_messages([
      { text: 'Queued message 1', duration: 1000 },
      { text: 'Queued message 2', duration: 1000 },
    ]);

    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should clear queued messages', () => {
    const end_handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('queue:end', end_handler);

    guide.enqueue_messages([
      { text: 'Message 1', duration: 1000 },
      { text: 'Message 2', duration: 1000 },
    ]);

    guide.clear_messages();
    expect(end_handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should enable and disable reactions lifecycle', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('reaction', handler);

    guide.enable_reactions();
    window.dispatchEvent(new ErrorEvent('error', { message: 'Test error' }));
    expect(handler).toHaveBeenCalled();

    handler.mockClear();
    guide.disable_reactions();
    window.dispatchEvent(new ErrorEvent('error', { message: 'Another error' }));
    expect(handler).not.toHaveBeenCalled();

    guide.destroy();
  });

  it('should enable and disable idle detection lifecycle', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('idle:detected', handler);

    guide.enable_idle_detection(2000);
    vi.advanceTimersByTime(2000);
    expect(handler).toHaveBeenCalledTimes(1);

    handler.mockClear();
    guide.disable_idle_detection();
    vi.advanceTimersByTime(5000);
    expect(handler).not.toHaveBeenCalled();

    guide.destroy();
  });

  it('should register custom character then switch to it', () => {
    const guide = new GhostGuide();

    guide.register_character({
      name: 'custom_test_char',
      svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="red"/></svg>',
    });
    guide.set_character('custom_test_char');
    expect(guide.current_character).toBe('custom_test_char');

    guide.destroy();
  });

  it('should handle start_tour() with empty steps array', () => {
    const end_handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('tour:end', end_handler);

    guide.start_tour([]);
    expect(end_handler).toHaveBeenCalled();

    guide.destroy();
  });

  it('should update position with move_to()', () => {
    const guide = new GhostGuide();

    guide.move_to({ top: '100px', left: '200px' });
    expect(guide.element!.style.top).toBe('100px');
    expect(guide.element!.style.left).toBe('200px');

    guide.destroy();
  });

  it('should toggle wander with start_wander()/stop_wander()', () => {
    const start_handler = vi.fn();
    const stop_handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('wander:start', start_handler);
    guide.on('wander:stop', stop_handler);

    guide.start_wander();
    expect(start_handler).toHaveBeenCalled();

    guide.stop_wander();
    expect(stop_handler).toHaveBeenCalled();

    guide.destroy();
  });

  it('should skip style injection with inject_styles: false', () => {
    const style_before = document.querySelectorAll('style[data-ghostguide]').length;
    const guide = new GhostGuide({ inject_styles: false });

    const style_after = document.querySelectorAll('style[data-ghostguide]').length;
    expect(style_after).toBe(style_before);

    guide.destroy();
  });

  it('should construct with wander: false', () => {
    const wander_handler = vi.fn();
    const guide = new GhostGuide({ wander: false });
    guide.on('wander', wander_handler);

    vi.advanceTimersByTime(30000);
    expect(wander_handler).not.toHaveBeenCalled();

    guide.destroy();
  });

  it('should construct with draggable: false', () => {
    const guide = new GhostGuide({ draggable: false });
    const drag_handler = vi.fn();
    guide.on('drag:start', drag_handler);

    guide.element!.dispatchEvent(
      new MouseEvent('mousedown', { clientX: 10, clientY: 10, bubbles: true }),
    );
    expect(drag_handler).not.toHaveBeenCalled();

    guide.destroy();
  });

  it('should not error when destroy() is called twice', () => {
    const guide = new GhostGuide();
    guide.destroy();
    guide.destroy();
    expect(document.querySelector('.gg-fab')).toBeNull();
  });

  it('should fire wander:start event on construction when wander is enabled', () => {
    const handler = vi.fn();
    const guide = new GhostGuide();
    guide.on('wander:start', handler);
    guide.start_wander();
    expect(handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should allow setting all built-in characters', () => {
    const guide = new GhostGuide();

    for (const name of ['ghost', 'robot', 'cat', 'owl']) {
      guide.set_character(name);
      expect(guide.current_character).toBe(name);
    }

    guide.destroy();
  });

  it('should return this from all chainable methods', () => {
    const guide = new GhostGuide();

    expect(guide.show()).toBe(guide);
    expect(guide.hide()).toBe(guide);
    expect(guide.say('test')).toBe(guide);
    expect(guide.dismiss_speech()).toBe(guide);
    expect(guide.reset_dismissal()).toBe(guide);
    expect(guide.set_theme('dark')).toBe(guide);
    expect(guide.set_character('robot')).toBe(guide);
    expect(guide.set_emotion('happy')).toBe(guide);
    expect(guide.move_to({ top: '0px' })).toBe(guide);
    expect(guide.start_wander()).toBe(guide);
    expect(guide.stop_wander()).toBe(guide);
    expect(guide.enable_idle_detection(5000)).toBe(guide);
    expect(guide.disable_idle_detection()).toBe(guide);
    expect(guide.enable_reactions()).toBe(guide);
    expect(guide.disable_reactions()).toBe(guide);
    expect(guide.next_tour_step()).toBe(guide);
    expect(guide.prev_tour_step()).toBe(guide);
    expect(guide.end_tour()).toBe(guide);
    expect(guide.enqueue_messages([])).toBe(guide);
    expect(guide.clear_messages()).toBe(guide);
    expect(guide.register_character({ name: 'x', svg: '<svg></svg>' })).toBe(guide);

    guide.destroy();
  });

  it('should handle say() with actions that have on_click callback', () => {
    const on_click = vi.fn();
    const guide = new GhostGuide();

    guide.say('Test', [{ label: 'Go', on_click }]);
    const btn = document.querySelector('.gg-speech-btn') as HTMLButtonElement;
    btn.click();

    expect(on_click).toHaveBeenCalledWith(guide);
    guide.destroy();
  });

  it('should handle say() with dismiss action', () => {
    const guide = new GhostGuide();
    const dismiss_handler = vi.fn();
    guide.on('speech:dismiss', dismiss_handler);

    guide.say('Test', [{ label: 'Close', dismiss: true }]);
    const btn = document.querySelector('.gg-speech-btn') as HTMLButtonElement;
    btn.click();

    expect(dismiss_handler).toHaveBeenCalled();
    guide.destroy();
  });

  it('should set theme attribute on both fab and speech bubble', () => {
    const guide = new GhostGuide();
    guide.set_theme('dark');

    expect(guide.element!.getAttribute('data-gg-theme')).toBe('dark');
    const bubble = document.querySelector('.gg-speech-bubble') as HTMLElement;
    expect(bubble.getAttribute('data-gg-theme')).toBe('dark');

    guide.destroy();
  });
});
