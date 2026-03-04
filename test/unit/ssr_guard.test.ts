import { describe, it, expect } from 'vitest';
import { is_browser } from '../../src/utils/ssr_guard';

describe('SSR Guard', () => {
  it('should export is_browser as a function', () => {
    expect(typeof is_browser).toBe('function');
  });

  it('should return a boolean value', () => {
    const result = is_browser();
    expect(typeof result).toBe('boolean');
  });

  it('should return true in happy-dom environment', () => {
    expect(is_browser()).toBe(true);
  });

  it('should detect window is defined', () => {
    expect(typeof window).not.toBe('undefined');
    expect(is_browser()).toBe(true);
  });

  it('should detect document is defined', () => {
    expect(typeof document).not.toBe('undefined');
    expect(is_browser()).toBe(true);
  });
});
