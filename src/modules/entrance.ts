type AnimationType = 'fade' | 'scale' | 'bounce' | 'slide-up';

const VALID_ANIMATIONS: AnimationType[] = ['fade', 'scale', 'bounce', 'slide-up'];

export class EntranceAnimator {
  enter(el: HTMLElement, animation: AnimationType = 'fade'): Promise<void> {
    return this._animate(el, animation, 'enter');
  }

  exit(el: HTMLElement, animation: AnimationType = 'fade'): Promise<void> {
    return this._animate(el, animation, 'exit');
  }

  private _animate(el: HTMLElement, animation: AnimationType, direction: 'enter' | 'exit'): Promise<void> {
    if (!VALID_ANIMATIONS.includes(animation)) {
      animation = 'fade';
    }

    const class_name = `gg-${direction}-${animation}`;

    return new Promise<void>((resolve) => {
      const on_end = (): void => {
        el.removeEventListener('animationend', on_end);
        el.classList.remove(class_name);
        resolve();
      };

      el.addEventListener('animationend', on_end);
      el.classList.add(class_name);
    });
  }
}
