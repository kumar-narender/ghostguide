export class AutoShowTimer {
  private _delay_ms: number;
  private _on_show: () => void;
  private _show_count_limit: number;
  private _show_count = 0;
  private _timer: ReturnType<typeof setTimeout> | null = null;
  private _running = false;

  constructor(delay_ms: number, on_show: () => void, show_count_limit = Infinity) {
    this._delay_ms = delay_ms;
    this._on_show = on_show;
    this._show_count_limit = show_count_limit;
  }

  start(): void {
    if (this._running) return;
    if (this._show_count >= this._show_count_limit) return;
    this._running = true;
    this._schedule();
  }

  stop(): void {
    this._running = false;
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }

  reset(): void {
    this.stop();
    this._show_count = 0;
  }

  get show_count(): number {
    return this._show_count;
  }

  private _schedule(): void {
    this._timer = setTimeout(() => {
      if (!this._running) return;
      if (this._show_count >= this._show_count_limit) {
        this._running = false;
        return;
      }
      this._show_count++;
      this._on_show();
      this._schedule();
    }, this._delay_ms);
  }
}
