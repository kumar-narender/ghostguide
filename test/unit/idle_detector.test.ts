import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { IdleDetector } from '../../src/modules/idle_detector';

describe('IdleDetector', () => {
  let on_idle: ReturnType<typeof vi.fn>;
  let on_active: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();
    vi.useFakeTimers();

    on_idle = vi.fn();
    on_active = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('should fire on_idle after timeout expires', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(5000);
    expect(on_idle).toHaveBeenCalledTimes(1);
    expect(on_idle).toHaveBeenCalledWith(5000);

    detector.stop();
  });

  it('should not fire on_idle before timeout', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(4999);
    expect(on_idle).not.toHaveBeenCalled();

    detector.stop();
  });

  it('should set is_idle to true after timeout', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();

    expect(detector.is_idle).toBe(false);
    vi.advanceTimersByTime(3000);
    expect(detector.is_idle).toBe(true);

    detector.stop();
  });

  it('should reset timer on mousemove activity', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(3000);
    document.dispatchEvent(new MouseEvent('mousemove'));
    vi.advanceTimersByTime(3000);
    expect(on_idle).not.toHaveBeenCalled();

    vi.advanceTimersByTime(2000);
    expect(on_idle).toHaveBeenCalledTimes(1);

    detector.stop();
  });

  it('should reset timer on mousedown activity', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(4000);
    document.dispatchEvent(new MouseEvent('mousedown'));
    vi.advanceTimersByTime(4000);
    expect(on_idle).not.toHaveBeenCalled();

    detector.stop();
  });

  it('should reset timer on keydown activity', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(4000);
    document.dispatchEvent(new KeyboardEvent('keydown'));
    vi.advanceTimersByTime(4000);
    expect(on_idle).not.toHaveBeenCalled();

    detector.stop();
  });

  it('should reset timer on scroll activity', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(4000);
    document.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(4000);
    expect(on_idle).not.toHaveBeenCalled();

    detector.stop();
  });

  it('should prevent further callbacks after stop()', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();
    detector.stop();

    vi.advanceTimersByTime(10000);
    expect(on_idle).not.toHaveBeenCalled();
  });

  it('should set is_idle to false after stop()', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();
    vi.advanceTimersByTime(3000);
    expect(detector.is_idle).toBe(true);

    detector.stop();
    expect(detector.is_idle).toBe(false);
  });

  it('should fire on_active when user returns from idle', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(3000);
    expect(detector.is_idle).toBe(true);

    document.dispatchEvent(new MouseEvent('mousemove'));
    expect(on_active).toHaveBeenCalledTimes(1);
    expect(detector.is_idle).toBe(false);

    detector.stop();
  });

  it('should not fire on_active if user is not idle', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(2000);
    document.dispatchEvent(new MouseEvent('mousemove'));
    expect(on_active).not.toHaveBeenCalled();

    detector.stop();
  });

  it('should not double-bind listeners on multiple start() calls', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();
    detector.start();
    detector.start();

    vi.advanceTimersByTime(3000);
    expect(on_idle).toHaveBeenCalledTimes(1);

    detector.stop();
  });

  it('should allow restart after stop', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();
    detector.stop();
    detector.start();

    vi.advanceTimersByTime(3000);
    expect(on_idle).toHaveBeenCalledTimes(1);

    detector.stop();
  });

  it('should re-enter idle after returning from idle and waiting', () => {
    const detector = new IdleDetector(3000, on_idle, on_active);
    detector.start();

    vi.advanceTimersByTime(3000);
    expect(on_idle).toHaveBeenCalledTimes(1);

    document.dispatchEvent(new MouseEvent('mousemove'));
    expect(on_active).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(3000);
    expect(on_idle).toHaveBeenCalledTimes(2);

    detector.stop();
  });

  it('should handle rapid activity events without error', () => {
    const detector = new IdleDetector(5000, on_idle, on_active);
    detector.start();

    for (let i = 0; i < 100; i++) {
      document.dispatchEvent(new MouseEvent('mousemove'));
      vi.advanceTimersByTime(10);
    }

    expect(on_idle).not.toHaveBeenCalled();
    vi.advanceTimersByTime(5000);
    expect(on_idle).toHaveBeenCalledTimes(1);

    detector.stop();
  });
});
