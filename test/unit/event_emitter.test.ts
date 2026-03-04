import { describe, it, expect, vi } from 'vitest';
import { EventEmitter } from '../../src/core/event_emitter';

interface TestEvents {
  'click': { x: number };
  'show': void;
}

describe('EventEmitter', () => {
  it('should call registered handlers', () => {
    const emitter = new EventEmitter<TestEvents>();
    const handler = vi.fn();
    emitter.on('click', handler);
    emitter.emit('click', { x: 42 });
    expect(handler).toHaveBeenCalledWith({ x: 42 });
  });

  it('should support multiple handlers on same event', () => {
    const emitter = new EventEmitter<TestEvents>();
    const h1 = vi.fn();
    const h2 = vi.fn();
    emitter.on('click', h1);
    emitter.on('click', h2);
    emitter.emit('click', { x: 1 });
    expect(h1).toHaveBeenCalled();
    expect(h2).toHaveBeenCalled();
  });

  it('should remove handler with off()', () => {
    const emitter = new EventEmitter<TestEvents>();
    const handler = vi.fn();
    emitter.on('click', handler);
    emitter.off('click', handler);
    emitter.emit('click', { x: 1 });
    expect(handler).not.toHaveBeenCalled();
  });

  it('should emit events with no data', () => {
    const emitter = new EventEmitter<TestEvents>();
    const handler = vi.fn();
    emitter.on('show', handler);
    emitter.emit('show');
    expect(handler).toHaveBeenCalledWith(undefined);
  });

  it('should clear all listeners', () => {
    const emitter = new EventEmitter<TestEvents>();
    const handler = vi.fn();
    emitter.on('click', handler);
    emitter.on('show', handler);
    emitter.remove_all_listeners();
    emitter.emit('click', { x: 1 });
    emitter.emit('show');
    expect(handler).not.toHaveBeenCalled();
  });

  it('should dispatch CustomEvent on document', () => {
    const emitter = new EventEmitter<TestEvents>();
    const handler = vi.fn();
    document.addEventListener('ghostguide:click', handler);
    emitter.emit('click', { x: 10 });
    document.removeEventListener('ghostguide:click', handler);
    expect(handler).toHaveBeenCalled();
  });

  it('should return this for chaining', () => {
    const emitter = new EventEmitter<TestEvents>();
    const result = emitter.on('show', () => {}).emit('show');
    expect(result).toBe(emitter);
  });
});
