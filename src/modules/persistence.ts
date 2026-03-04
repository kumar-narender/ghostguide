import type { PersistenceOptions } from '../types';
import { is_browser } from '../utils/ssr_guard';

export class PersistenceManager {
  private _storage: Storage | null = null;
  private _key: string;

  constructor(opts?: PersistenceOptions) {
    this._key = opts?.key ?? 'ghostguide';
    if (is_browser()) {
      this._storage = opts?.storage === 'local' ? localStorage : sessionStorage;
    }
  }

  get<T>(field: string): T | null {
    if (!this._storage) return null;
    try {
      const raw = this._storage.getItem(`${this._key}_${field}`);
      return raw !== null ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  set(field: string, value: unknown): void {
    if (!this._storage) return;
    try {
      this._storage.setItem(`${this._key}_${field}`, JSON.stringify(value));
    } catch {
      // storage full or unavailable
    }
  }

  remove(field: string): void {
    this._storage?.removeItem(`${this._key}_${field}`);
  }

  clear(): void {
    if (!this._storage) return;
    const keys_to_remove: string[] = [];
    for (let i = 0; i < this._storage.length; i++) {
      const key = this._storage.key(i);
      if (key?.startsWith(`${this._key}_`)) {
        keys_to_remove.push(key);
      }
    }
    keys_to_remove.forEach((k) => this._storage!.removeItem(k));
  }
}
