import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { WanderEngine } from '../../src/modules/wander';

describe('WanderEngine', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should call on_move after an interval', () => {
    const on_move = vi.fn();
    const engine = new WanderEngine({ min_interval: 1000, max_interval: 1000 }, on_move);
    engine.start();
    vi.advanceTimersByTime(1100);
    expect(on_move).toHaveBeenCalled();
    engine.stop();
  });

  it('should stop wandering', () => {
    const on_move = vi.fn();
    const engine = new WanderEngine({ min_interval: 500, max_interval: 500 }, on_move);
    engine.start();
    engine.stop();
    vi.advanceTimersByTime(2000);
    expect(on_move).not.toHaveBeenCalled();
  });

  it('should report running state', () => {
    const engine = new WanderEngine(undefined, vi.fn());
    expect(engine.is_running).toBe(false);
    engine.start();
    expect(engine.is_running).toBe(true);
    engine.stop();
    expect(engine.is_running).toBe(false);
  });

  it('should use custom positions', () => {
    const positions = [{ top: '10px', left: '10px' }];
    const on_move = vi.fn();
    const engine = new WanderEngine({ positions, min_interval: 100, max_interval: 100 }, on_move);
    engine.start();
    vi.advanceTimersByTime(200);
    expect(on_move).toHaveBeenCalledWith(positions[0]);
    engine.stop();
  });
});
