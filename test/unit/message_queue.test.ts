import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MessageQueue } from '../../src/modules/message_queue';

describe('MessageQueue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should process messages sequentially', () => {
    const on_show = vi.fn();
    const on_hide = vi.fn();
    const on_start = vi.fn();
    const on_end = vi.fn();

    const queue = new MessageQueue({ on_show, on_hide, on_start, on_end });
    queue.enqueue([
      { text: 'First', duration: 1000 },
      { text: 'Second', duration: 1000 },
    ]);

    vi.advanceTimersByTime(1);
    expect(on_start).toHaveBeenCalledTimes(1);
    expect(on_show).toHaveBeenCalledWith('First');

    vi.advanceTimersByTime(1100);
    expect(on_show).toHaveBeenCalledWith('Second');

    vi.advanceTimersByTime(1100);
    expect(on_end).toHaveBeenCalledTimes(1);
  });

  it('should clear the queue', () => {
    const on_show = vi.fn();
    const on_end = vi.fn();

    const queue = new MessageQueue({ on_show, on_hide: vi.fn(), on_start: vi.fn(), on_end });
    queue.enqueue([
      { text: 'A', duration: 5000 },
      { text: 'B', duration: 5000 },
    ]);

    queue.clear();
    expect(queue.is_running).toBe(false);
    expect(on_end).toHaveBeenCalled();
  });
});
