import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { SpeechBubble } from '../../src/modules/speech_bubble';
import type { SpeechAction } from '../../src/types/options';

describe('SpeechBubble', () => {
  let anchor: HTMLDivElement;
  let on_action: ReturnType<typeof vi.fn>;
  let bubble: SpeechBubble;

  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();

    anchor = document.createElement('div');
    anchor.style.width = '52px';
    anchor.style.height = '52px';
    document.body.appendChild(anchor);

    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 100, right: 152, bottom: 152,
      width: 52, height: 52, x: 100, y: 100, toJSON: () => {},
    });

    on_action = vi.fn();
    bubble = new SpeechBubble(anchor, on_action);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create a .gg-speech-bubble element in DOM', () => {
    const el = document.querySelector('.gg-speech-bubble');
    expect(el).not.toBeNull();
  });

  it('should set role and aria-live attributes', () => {
    const el = bubble.element;
    expect(el.getAttribute('role')).toBe('status');
    expect(el.getAttribute('aria-live')).toBe('polite');
  });

  it('should show text in a p element', () => {
    bubble.show('Hello world');
    const p = bubble.element.querySelector('p');
    expect(p).not.toBeNull();
    expect(p!.textContent).toBe('Hello world');
  });

  it('should set display to block on show()', () => {
    bubble.show('Hello');
    expect(bubble.element.style.display).toBe('block');
  });

  it('should create action buttons when actions are provided', () => {
    const actions: SpeechAction[] = [
      { label: 'OK' },
      { label: 'Cancel', dismiss: true },
    ];
    bubble.show('Pick one', actions);

    const buttons = bubble.element.querySelectorAll('button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent).toBe('OK');
    expect(buttons[1].textContent).toBe('Cancel');
  });

  it('should mark first non-dismiss action as primary', () => {
    const actions: SpeechAction[] = [
      { label: 'Go' },
      { label: 'Stop' },
    ];
    bubble.show('Test', actions);

    const buttons = bubble.element.querySelectorAll('button');
    expect(buttons[0].classList.contains('gg-speech-btn-primary')).toBe(true);
    expect(buttons[1].classList.contains('gg-speech-btn-secondary')).toBe(true);
  });

  it('should mark first action as secondary when it has dismiss flag', () => {
    const actions: SpeechAction[] = [
      { label: 'Dismiss', dismiss: true },
    ];
    bubble.show('Test', actions);

    const btn = bubble.element.querySelector('button')!;
    expect(btn.classList.contains('gg-speech-btn-secondary')).toBe(true);
  });

  it('should fire on_action callback with correct action and index on button click', () => {
    const action: SpeechAction = { label: 'Click me' };
    bubble.show('Test', [action]);

    const btn = bubble.element.querySelector('button')!;
    btn.click();

    expect(on_action).toHaveBeenCalledWith(action, 0);
  });

  it('should fire on_action with correct index for second button', () => {
    const actions: SpeechAction[] = [
      { label: 'First' },
      { label: 'Second' },
    ];
    bubble.show('Test', actions);

    const buttons = bubble.element.querySelectorAll('button');
    buttons[1].click();

    expect(on_action).toHaveBeenCalledWith(actions[1], 1);
  });

  it('should hide by setting display to none', () => {
    bubble.show('Visible');
    bubble.hide();
    expect(bubble.element.style.display).toBe('none');
  });

  it('should report is_visible correctly', () => {
    expect(bubble.is_visible).toBe(false);
    bubble.show('Test');
    expect(bubble.is_visible).toBe(true);
    bubble.hide();
    expect(bubble.is_visible).toBe(false);
  });

  it('should replace content on multiple show() calls', () => {
    bubble.show('First message');
    expect(bubble.element.querySelector('p')!.textContent).toBe('First message');

    bubble.show('Second message');
    expect(bubble.element.querySelector('p')!.textContent).toBe('Second message');

    const paragraphs = bubble.element.querySelectorAll('p');
    expect(paragraphs.length).toBe(1);
  });

  it('should show text without actions div when actions is empty array', () => {
    bubble.show('No actions', []);
    expect(bubble.element.querySelector('.gg-speech-actions')).toBeNull();
    expect(bubble.element.querySelector('p')!.textContent).toBe('No actions');
  });

  it('should show text without actions div when actions is undefined', () => {
    bubble.show('No actions');
    expect(bubble.element.querySelector('.gg-speech-actions')).toBeNull();
  });

  it('should remove element from DOM on destroy()', () => {
    expect(document.querySelector('.gg-speech-bubble')).not.toBeNull();
    bubble.destroy();
    expect(document.querySelector('.gg-speech-bubble')).toBeNull();
  });

  it('should expose element via getter', () => {
    expect(bubble.element).toBeInstanceOf(HTMLDivElement);
    expect(bubble.element.classList.contains('gg-speech-bubble')).toBe(true);
  });

  it('should add gg-arrow-right when anchor has enough space to the left', () => {
    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 500, right: 552, bottom: 152,
      width: 52, height: 52, x: 500, y: 100, toJSON: () => {},
    });
    vi.spyOn(bubble.element, 'getBoundingClientRect').mockReturnValue({
      top: 0, left: 0, right: 160, bottom: 80,
      width: 160, height: 80, x: 0, y: 0, toJSON: () => {},
    });

    bubble.show('Arrow test');
    bubble.reposition();
    expect(bubble.element.classList.contains('gg-arrow-right')).toBe(true);
  });

  it('should add gg-arrow-left when anchor is on the left side', () => {
    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 10, right: 62, bottom: 152,
      width: 52, height: 52, x: 10, y: 100, toJSON: () => {},
    });
    vi.spyOn(bubble.element, 'getBoundingClientRect').mockReturnValue({
      top: 0, left: 0, right: 160, bottom: 80,
      width: 160, height: 80, x: 0, y: 0, toJSON: () => {},
    });

    Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true });

    bubble.show('Arrow test');
    bubble.reposition();
    expect(bubble.element.classList.contains('gg-arrow-left')).toBe(true);
  });

  it('should add gg-arrow-bottom when not enough horizontal space', () => {
    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
      top: 300, left: 50, right: 102, bottom: 352,
      width: 52, height: 52, x: 50, y: 300, toJSON: () => {},
    });
    vi.spyOn(bubble.element, 'getBoundingClientRect').mockReturnValue({
      top: 0, left: 0, right: 160, bottom: 80,
      width: 160, height: 80, x: 0, y: 0, toJSON: () => {},
    });

    Object.defineProperty(window, 'innerWidth', { value: 200, configurable: true });

    bubble.show('Arrow test');
    bubble.reposition();
    expect(bubble.element.classList.contains('gg-arrow-bottom')).toBe(true);
  });

  it('should not reposition when hidden', () => {
    bubble.hide();
    const style_top_before = bubble.element.style.top;
    bubble.reposition();
    expect(bubble.element.style.top).toBe(style_top_before);
  });

  it('should remove old arrow classes on reposition', () => {
    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 500, right: 552, bottom: 152,
      width: 52, height: 52, x: 500, y: 100, toJSON: () => {},
    });
    vi.spyOn(bubble.element, 'getBoundingClientRect').mockReturnValue({
      top: 0, left: 0, right: 160, bottom: 80,
      width: 160, height: 80, x: 0, y: 0, toJSON: () => {},
    });

    bubble.show('Test');
    bubble.reposition();
    expect(bubble.element.classList.contains('gg-arrow-right')).toBe(true);

    vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 10, right: 62, bottom: 152,
      width: 52, height: 52, x: 10, y: 100, toJSON: () => {},
    });
    Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true });

    bubble.reposition();
    expect(bubble.element.classList.contains('gg-arrow-right')).toBe(false);
  });
});
