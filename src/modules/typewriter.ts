const DEFAULT_SPEED_MS = 40;

export class TypewriterEffect {
  private _cancelled = false;
  private _timer: ReturnType<typeof setTimeout> | null = null;

  type(element: HTMLElement, text: string, speed_ms: number = DEFAULT_SPEED_MS): Promise<void> {
    this.cancel();
    this._cancelled = false;
    element.textContent = '';

    return new Promise<void>((resolve) => {
      let index = 0;

      const step = (): void => {
        if (this._cancelled || index >= text.length) {
          this._timer = null;
          resolve();
          return;
        }
        element.textContent += text[index];
        index++;
        this._timer = setTimeout(step, speed_ms);
      };

      step();
    });
  }

  cancel(): void {
    this._cancelled = true;
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }
}
