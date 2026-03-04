type Handler<T = unknown> = (data: T) => void;

export class EventEmitter<EventMap extends { [K: string]: unknown }> {
  private _listeners = new Map<keyof EventMap, Set<Handler>>();

  on<K extends keyof EventMap>(event: K, handler: Handler<EventMap[K]>): this {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, new Set());
    }
    this._listeners.get(event)!.add(handler as Handler);
    return this;
  }

  off<K extends keyof EventMap>(event: K, handler: Handler<EventMap[K]>): this {
    this._listeners.get(event)?.delete(handler as Handler);
    return this;
  }

  emit<K extends keyof EventMap>(event: K, data?: EventMap[K]): this {
    const handlers = this._listeners.get(event);
    if (handlers) {
      for (const handler of handlers) {
        handler(data);
      }
    }
    if (typeof document !== 'undefined') {
      document.dispatchEvent(new CustomEvent(`ghostguide:${String(event)}`, { detail: data }));
    }
    return this;
  }

  remove_all_listeners(): this {
    this._listeners.clear();
    return this;
  }
}
