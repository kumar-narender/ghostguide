import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ReactionsEngine } from '../../src/modules/reactions';

describe('ReactionsEngine', () => {
  let on_reaction: ReturnType<typeof vi.fn>;
  let engine: ReactionsEngine;

  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();
    vi.useFakeTimers();

    on_reaction = vi.fn();
    engine = new ReactionsEngine({ on_reaction });
  });

  afterEach(() => {
    engine.stop();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('should fire dizzy reaction on large scroll delta (>800px)', () => {
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    engine.start();
    engine.stop();
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 1000, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));

    vi.advanceTimersByTime(100);
    expect(on_reaction).toHaveBeenCalledWith('dizzy');
  });

  it('should reset to default after dizzy reaction timeout', () => {
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    engine.stop();
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 1000, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));

    vi.advanceTimersByTime(100);
    expect(on_reaction).toHaveBeenCalledWith('dizzy');

    vi.advanceTimersByTime(2000);
    expect(on_reaction).toHaveBeenCalledWith('default');
  });

  it('should fire sad reaction on ErrorEvent', () => {
    engine.start();
    window.dispatchEvent(new ErrorEvent('error', { message: 'Something failed' }));
    expect(on_reaction).toHaveBeenCalledWith('sad');
  });

  it('should reset to default after error reaction timeout', () => {
    engine.start();
    window.dispatchEvent(new ErrorEvent('error', { message: 'Test error' }));
    expect(on_reaction).toHaveBeenCalledWith('sad');

    vi.advanceTimersByTime(3000);
    expect(on_reaction).toHaveBeenCalledWith('default');
  });

  it('should not fire reactions when scroll delta is small', () => {
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    engine.stop();
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 100, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));

    vi.advanceTimersByTime(200);
    expect(on_reaction).not.toHaveBeenCalled();
  });

  it('should remove all listeners on stop()', () => {
    engine.start();
    engine.stop();

    window.dispatchEvent(new ErrorEvent('error', { message: 'After stop' }));
    expect(on_reaction).not.toHaveBeenCalled();

    Object.defineProperty(window, 'scrollY', { value: 2000, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(200);
    expect(on_reaction).not.toHaveBeenCalled();
  });

  it('should be safe to call start() while already started', () => {
    engine.start();
    engine.start();

    window.dispatchEvent(new ErrorEvent('error', { message: 'Test' }));
    expect(on_reaction).toHaveBeenCalledTimes(1);
  });

  it('should be safe to call stop() multiple times', () => {
    engine.start();
    engine.stop();
    engine.stop();
    expect(true).toBe(true);
  });

  it('should be safe to call stop() without start()', () => {
    engine.stop();
    expect(true).toBe(true);
  });

  it('should handle restart after stop', () => {
    engine.start();
    engine.stop();
    engine.start();

    window.dispatchEvent(new ErrorEvent('error', { message: 'After restart' }));
    expect(on_reaction).toHaveBeenCalledWith('sad');
  });

  it('should update last_scroll_y after each scroll to track delta', () => {
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    engine.stop();
    engine.start();

    Object.defineProperty(window, 'scrollY', { value: 400, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(200);
    expect(on_reaction).not.toHaveBeenCalled();

    Object.defineProperty(window, 'scrollY', { value: 1300, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(100);
    expect(on_reaction).toHaveBeenCalledWith('dizzy');
  });
});
