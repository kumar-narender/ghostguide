import { describe, it, expect, beforeEach } from 'vitest';
import { PersistenceManager } from '../../src/modules/persistence';

describe('PersistenceManager', () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
  });

  it('should store and retrieve values from sessionStorage', () => {
    const pm = new PersistenceManager({ storage: 'session', key: 'test' });
    pm.set('foo', 'bar');
    expect(pm.get<string>('foo')).toBe('bar');
  });

  it('should store and retrieve values from localStorage', () => {
    const pm = new PersistenceManager({ storage: 'local', key: 'test' });
    pm.set('num', 42);
    expect(pm.get<number>('num')).toBe(42);
  });

  it('should return null for missing keys', () => {
    const pm = new PersistenceManager({ key: 'test' });
    expect(pm.get('missing')).toBeNull();
  });

  it('should remove values', () => {
    const pm = new PersistenceManager({ key: 'test' });
    pm.set('x', true);
    pm.remove('x');
    expect(pm.get('x')).toBeNull();
  });

  it('should clear all values with matching prefix', () => {
    const pm = new PersistenceManager({ key: 'test' });
    pm.set('a', 1);
    pm.set('b', 2);
    pm.clear();
    expect(pm.get('a')).toBeNull();
    expect(pm.get('b')).toBeNull();
  });

  it('should use default key when not specified', () => {
    const pm = new PersistenceManager();
    pm.set('val', 'hello');
    expect(sessionStorage.getItem('ghostguide_val')).toBe('"hello"');
  });
});
