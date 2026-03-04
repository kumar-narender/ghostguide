export interface QueuedMessage {
  text: string;
  delay?: number;
  duration?: number;
}

export interface MessageQueueCallbacks {
  on_show: (text: string) => void;
  on_hide: () => void;
  on_start: () => void;
  on_end: () => void;
}

export class MessageQueue {
  private _queue: QueuedMessage[] = [];
  private _running = false;
  private _timer: ReturnType<typeof setTimeout> | null = null;
  private _callbacks: MessageQueueCallbacks;

  constructor(callbacks: MessageQueueCallbacks) {
    this._callbacks = callbacks;
  }

  enqueue(messages: QueuedMessage[]): void {
    this._queue.push(...messages);
    if (!this._running) this._process();
  }

  clear(): void {
    this._queue = [];
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
    if (this._running) {
      this._running = false;
      this._callbacks.on_hide();
      this._callbacks.on_end();
    }
  }

  get is_running(): boolean {
    return this._running;
  }

  private _process(): void {
    if (this._queue.length === 0) {
      this._running = false;
      this._callbacks.on_hide();
      this._callbacks.on_end();
      return;
    }

    if (!this._running) {
      this._running = true;
      this._callbacks.on_start();
    }

    const msg = this._queue.shift()!;
    const delay = msg.delay ?? 0;

    this._timer = setTimeout(() => {
      this._callbacks.on_show(msg.text);
      const duration = msg.duration ?? 3000;

      this._timer = setTimeout(() => {
        this._process();
      }, duration);
    }, delay);
  }
}
