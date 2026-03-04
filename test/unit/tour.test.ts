import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { TourEngine } from '../../src/modules/tour';
import type { TourStep, TourCallbacks } from '../../src/modules/tour';

describe('TourEngine', () => {
  let on_start: ReturnType<typeof vi.fn>;
  let on_step: ReturnType<typeof vi.fn>;
  let on_end: ReturnType<typeof vi.fn>;
  let tour: TourEngine;

  function create_target(selector: string): HTMLDivElement {
    const el = document.createElement('div');
    el.id = selector.replace('#', '');
    el.style.width = '100px';
    el.style.height = '50px';
    document.body.appendChild(el);

    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
      top: 100, left: 100, right: 200, bottom: 150,
      width: 100, height: 50, x: 100, y: 100, toJSON: () => {},
    });
    el.scrollIntoView = vi.fn();

    return el;
  }

  beforeEach(() => {
    document.body.replaceChildren();
    sessionStorage.clear();

    on_start = vi.fn();
    on_step = vi.fn();
    on_end = vi.fn();

    tour = new TourEngine({ on_start, on_step, on_end });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fire on_start callback with step count', () => {
    create_target('#step1');
    const steps: TourStep[] = [
      { target: '#step1', text: 'First step' },
    ];
    tour.start(steps);
    expect(on_start).toHaveBeenCalledWith(1);
  });

  it('should set is_active to true when started', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Step 1' }]);
    expect(tour.is_active).toBe(true);
  });

  it('should automatically advance to first step on start', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Step 1' }]);
    expect(tour.current_index).toBe(0);
  });

  it('should create highlight and tooltip elements in DOM', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Step 1' }]);
    expect(document.querySelector('.gg-tour-highlight-ring')).not.toBeNull();
    expect(document.querySelector('.gg-tour-tooltip')).not.toBeNull();
  });

  it('should advance steps with next()', () => {
    create_target('#step1');
    create_target('#step2');
    const steps: TourStep[] = [
      { target: '#step1', text: 'First' },
      { target: '#step2', text: 'Second' },
    ];
    tour.start(steps);
    expect(tour.current_index).toBe(0);

    tour.next();
    expect(tour.current_index).toBe(1);
  });

  it('should go back with prev()', () => {
    create_target('#step1');
    create_target('#step2');
    const steps: TourStep[] = [
      { target: '#step1', text: 'First' },
      { target: '#step2', text: 'Second' },
    ];
    tour.start(steps);
    tour.next();
    expect(tour.current_index).toBe(1);

    tour.prev();
    expect(tour.current_index).toBe(0);
  });

  it('should not go before index 0 on prev()', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Only step' }]);
    tour.prev();
    expect(tour.current_index).toBe(0);
  });

  it('should end tour when advancing past last step', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Only step' }]);
    tour.next();
    expect(tour.is_active).toBe(false);
    expect(on_end).toHaveBeenCalled();
  });

  it('should clean up DOM elements on end()', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Step 1' }]);
    tour.end();
    expect(document.querySelector('.gg-tour-highlight-ring')).toBeNull();
    expect(document.querySelector('.gg-tour-tooltip')).toBeNull();
  });

  it('should set is_active to false on end()', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Step 1' }]);
    tour.end();
    expect(tour.is_active).toBe(false);
  });

  it('should fire on_end callback on end()', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Step 1' }]);
    tour.end();
    expect(on_end).toHaveBeenCalledTimes(1);
  });

  it('should auto-skip steps when target element is not found', () => {
    create_target('#step1');
    const steps: TourStep[] = [
      { target: '#missing', text: 'Missing element' },
      { target: '#step1', text: 'Visible step' },
    ];
    tour.start(steps);
    expect(tour.current_index).toBe(1);
  });

  it('should end tour if all targets are missing', () => {
    const steps: TourStep[] = [
      { target: '#missing1', text: 'Missing 1' },
      { target: '#missing2', text: 'Missing 2' },
    ];
    tour.start(steps);
    expect(tour.is_active).toBe(false);
    expect(on_end).toHaveBeenCalled();
  });

  it('should end previous tour when starting a new one while active', () => {
    create_target('#step1');
    create_target('#step2');

    tour.start([{ target: '#step1', text: 'Tour 1' }]);
    expect(on_end).not.toHaveBeenCalled();

    tour.start([{ target: '#step2', text: 'Tour 2' }]);
    expect(on_end).toHaveBeenCalledTimes(1);
    expect(on_start).toHaveBeenCalledTimes(2);
    expect(tour.is_active).toBe(true);
  });

  it('should render tooltip with title when provided', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', title: 'Title Here', text: 'Body text' }]);
    const title_el = document.querySelector('.gg-tour-tooltip-title');
    expect(title_el).not.toBeNull();
    expect(title_el!.textContent).toBe('Title Here');
  });

  it('should render tooltip text content', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Tooltip body' }]);
    const text_el = document.querySelector('.gg-tour-tooltip-text');
    expect(text_el).not.toBeNull();
    expect(text_el!.textContent).toBe('Tooltip body');
  });

  it('should render step indicator', () => {
    create_target('#step1');
    create_target('#step2');
    tour.start([
      { target: '#step1', text: 'Step 1' },
      { target: '#step2', text: 'Step 2' },
    ]);
    const indicator = document.querySelector('.gg-tour-step-indicator');
    expect(indicator).not.toBeNull();
    expect(indicator!.textContent).toBe('1 / 2');
  });

  it('should show Done button on last step', () => {
    create_target('#step1');
    tour.start([{ target: '#step1', text: 'Only step' }]);
    const buttons = document.querySelectorAll('.gg-tour-tooltip-actions button');
    const last_btn = buttons[buttons.length - 1];
    expect(last_btn.textContent).toBe('Done');
  });

  it('should show Next button on non-last steps', () => {
    create_target('#step1');
    create_target('#step2');
    tour.start([
      { target: '#step1', text: 'Step 1' },
      { target: '#step2', text: 'Step 2' },
    ]);
    const buttons = document.querySelectorAll('.gg-tour-tooltip-actions button');
    const last_btn = buttons[buttons.length - 1];
    expect(last_btn.textContent).toBe('Next');
  });

  it('should not show Back button on first step', () => {
    create_target('#step1');
    create_target('#step2');
    tour.start([
      { target: '#step1', text: 'Step 1' },
      { target: '#step2', text: 'Step 2' },
    ]);
    const buttons = document.querySelectorAll('.gg-tour-tooltip-actions button');
    expect(buttons.length).toBe(1);
    expect(buttons[0].textContent).toBe('Next');
  });

  it('should accept HTMLElement as target', () => {
    const el = create_target('#direct-el');
    tour.start([{ target: el, text: 'Direct element' }]);
    expect(tour.is_active).toBe(true);
    expect(tour.current_index).toBe(0);
  });

  it('should report correct current_index through the tour', () => {
    create_target('#s1');
    create_target('#s2');
    create_target('#s3');
    tour.start([
      { target: '#s1', text: 'One' },
      { target: '#s2', text: 'Two' },
      { target: '#s3', text: 'Three' },
    ]);
    expect(tour.current_index).toBe(0);
    tour.next();
    expect(tour.current_index).toBe(1);
    tour.next();
    expect(tour.current_index).toBe(2);
  });
});
