import type { GhostGuideOptions, GhostGuidePosition, SpeechAction, WanderOptions } from '../types';
import type { GhostGuideEventMap } from '../types/events';
import type { TourStep } from '../modules/tour';
import type { QueuedMessage } from '../modules/message_queue';
import { EventEmitter } from './event_emitter';
import { resolve_options } from './options';
import { is_browser } from '../utils/ssr_guard';
import { inject_styles } from '../styles/inject';
import { create_fab, set_fab_svg, set_fab_emotion, set_fab_color } from '../modules/mascot';
import { WanderEngine } from '../modules/wander';
import { DragHandler } from '../modules/drag';
import { SpeechBubble } from '../modules/speech_bubble';
import { PersistenceManager } from '../modules/persistence';
import { TourEngine } from '../modules/tour';
import { MessageQueue } from '../modules/message_queue';
import { IdleDetector } from '../modules/idle_detector';
import { ReactionsEngine } from '../modules/reactions';
import { ClickHandler } from '../modules/click_handler';
import { KeyboardHandler } from '../modules/keyboard';
import { ResizeHandler } from '../modules/resize_handler';
import { snap_to_edge } from '../modules/position_snap';
import { Badge } from '../modules/badge';
import { EntranceAnimator } from '../modules/entrance';
import { AutoShowTimer } from '../modules/auto_show';
import { TypewriterEffect } from '../modules/typewriter';
import { ConfettiEffect } from '../modules/confetti';
import { ProgressRing } from '../modules/progress';
import { get_character, register_custom_character, COLOR_PRESETS } from '../characters';
import type { GhostColor } from '../characters';
import type { CharacterDefinition } from '../types/character';

export class GhostGuide extends EventEmitter<GhostGuideEventMap> {
  private _opts: GhostGuideOptions;
  private _fab: HTMLButtonElement | null = null;
  private _speech: SpeechBubble | null = null;
  private _wander: WanderEngine | null = null;
  private _drag: DragHandler | null = null;
  private _persistence: PersistenceManager;
  private _tour: TourEngine | null = null;
  private _queue: MessageQueue | null = null;
  private _idle: IdleDetector | null = null;
  private _reactions: ReactionsEngine | null = null;
  private _click: ClickHandler | null = null;
  private _keyboard: KeyboardHandler | null = null;
  private _resize: ResizeHandler | null = null;
  private _badge: Badge | null = null;
  private _entrance: EntranceAnimator | null = null;
  private _auto_show: AutoShowTimer | null = null;
  private _typewriter: TypewriterEffect | null = null;
  private _confetti: ConfettiEffect | null = null;
  private _progress: ProgressRing | null = null;
  private _destroyed = false;
  private _current_character: string;
  private _current_emotion = 'default';
  private _speech_dismissed = false;

  constructor(opts: GhostGuideOptions = {}) {
    super();
    this._opts = resolve_options(opts);
    this._current_character = this._opts.character ?? 'ghost';
    this._persistence = new PersistenceManager(this._opts.persistence);

    if (!is_browser()) return;
    this._init();
  }

  private _init(): void {
    if (this._opts.inject_styles !== false) {
      inject_styles();
    }

    this._speech_dismissed = this._persistence.get<boolean>('dismissed') === true;

    const container = this._opts.container ?? document.body;
    this._fab = create_fab(this._opts);
    container.appendChild(this._fab);

    if (this._opts.color && this._current_character === 'ghost') {
      set_fab_color(this._fab, this._opts.color);
    }

    this._apply_theme(this._opts.theme ?? 'light');

    this._speech = new SpeechBubble(this._fab, (action, index) => {
      this.emit('speech:action', { action, index });
      if (action.on_click) action.on_click(this);
      if (action.dismiss) this.dismiss_speech();
    });

    if (this._opts.speech && !this._speech_dismissed) {
      this._speech.show(this._opts.speech.text, this._opts.speech.actions);
      this.emit('speech:show', { text: this._opts.speech.text });
    }

    if (this._opts.draggable !== false) {
      this._drag = new DragHandler(this._fab, this._opts.size ?? 52, {
        on_start: (x, y) => {
          this._wander?.stop();
          this._speech?.hide();
          this.emit('drag:start', { x, y });
        },
        on_move: (x, y) => {
          this.emit('drag:move', { x, y });
        },
        on_end: (x, y) => {
          const snapped = snap_to_edge(x, y, this._opts.size ?? 52);
          this._move_fab_to(snapped);
          if (!this._speech_dismissed && this._opts.speech) {
            this._speech?.show(this._opts.speech.text, this._opts.speech.actions);
          }
          this._wander?.start();
          this.emit('drag:end', { x, y });
        },
      });
      this._drag.enable();
    }

    // Click handler — disambiguates clicks from drags
    this._click = new ClickHandler(this._fab, {
      on_click: () => {
        if (this._speech?.is_visible) {
          this._speech.hide();
        } else if (this._opts.speech && !this._speech_dismissed) {
          this._speech?.show(this._opts.speech.text, this._opts.speech.actions);
        }
      },
    });
    this._click.enable();

    // Keyboard navigation
    this._keyboard = new KeyboardHandler(this._fab, {
      on_toggle_speech: () => {
        if (this._speech?.is_visible) {
          this._speech.hide();
        } else if (this._opts.speech) {
          this._speech?.show(this._opts.speech.text, this._opts.speech.actions);
        }
      },
      on_dismiss_speech: () => {
        this.dismiss_speech();
      },
      on_move: (dx, dy) => {
        const rect = this._fab!.getBoundingClientRect();
        this._fab!.style.left = `${rect.left + dx}px`;
        this._fab!.style.top = `${rect.top + dy}px`;
        this._fab!.style.right = 'auto';
        this._fab!.style.bottom = 'auto';
      },
    });
    this._keyboard.enable();

    // Resize handler
    this._resize = new ResizeHandler(this._opts.size ?? 52, {
      on_reposition: () => this._speech?.reposition(),
      get_fab_rect: () => this._fab?.getBoundingClientRect() ?? null,
      set_fab_position: (x, y) => {
        if (!this._fab) return;
        this._fab.style.left = `${x}px`;
        this._fab.style.top = `${y}px`;
        this._fab.style.right = 'auto';
        this._fab.style.bottom = 'auto';
      },
    });
    this._resize.start();

    const wander_enabled = this._opts.wander !== false;
    if (wander_enabled) {
      const wander_opts: WanderOptions | undefined =
        typeof this._opts.wander === 'object' ? this._opts.wander : undefined;
      this._wander = new WanderEngine(wander_opts, (pos) => {
        if (this._drag?.is_dragging) return;
        this._move_fab_to(pos);
        this.emit('wander', { position: pos });
      });
      this._wander.start();
      this.emit('wander:start');
    }

    this._tour = new TourEngine({
      on_start: (steps) => this.emit('tour:start', { steps }),
      on_step: (index, total) => this.emit('tour:step', { index, total }),
      on_end: () => this.emit('tour:end'),
    });

    this._queue = new MessageQueue({
      on_show: (text) => this._speech?.show(text),
      on_hide: () => this._speech?.hide(),
      on_start: () => this.emit('queue:start'),
      on_end: () => this.emit('queue:end'),
    });

    this._reactions = new ReactionsEngine({
      on_reaction: (type) => {
        this.set_emotion(type);
        this.emit('reaction', { type });
      },
    });

    this._badge = new Badge(this._fab);
    this._entrance = new EntranceAnimator();
    this._typewriter = new TypewriterEffect();
    this._confetti = new ConfettiEffect();
    this._progress = new ProgressRing(this._fab);

    this.emit('show');
  }

  // --- Public API ---

  show(): this {
    if (this._fab) {
      this._fab.classList.remove('gg-hidden');
      this.emit('show');
    }
    return this;
  }

  hide(): this {
    if (this._fab) {
      this._fab.classList.add('gg-hidden');
      this._speech?.hide();
      this.emit('hide');
    }
    return this;
  }

  destroy(): this {
    if (this._destroyed) return this;
    this._destroyed = true;
    this._wander?.stop();
    this._idle?.stop();
    this._reactions?.stop();
    this._resize?.stop();
    this._auto_show?.stop();
    this._click?.disable();
    this._keyboard?.disable();
    this._queue?.clear();
    this._confetti?.clear();
    this._progress?.hide();
    if (this._tour?.is_active) this._tour.end();
    this._speech?.destroy();
    this._fab?.remove();
    this.emit('destroy');
    this.remove_all_listeners();
    return this;
  }

  say(text: string, actions?: SpeechAction[]): this {
    this._speech?.show(text, actions);
    this.emit('speech:show', { text });
    return this;
  }

  say_typed(text: string, speed_ms?: number): this {
    if (this._speech) {
      this._speech.show('');
      const p = this._speech.element.querySelector('p');
      if (p) this._typewriter?.type(p, text, speed_ms);
      this.emit('speech:show', { text });
    }
    return this;
  }

  dismiss_speech(): this {
    this._speech_dismissed = true;
    this._persistence.set('dismissed', true);
    this._speech?.hide();
    this.emit('speech:dismiss');
    return this;
  }

  reset_dismissal(): this {
    this._speech_dismissed = false;
    this._persistence.remove('dismissed');
    return this;
  }

  move_to(position: GhostGuidePosition): this {
    this._move_fab_to(position);
    return this;
  }

  start_wander(): this {
    this._wander?.start();
    this.emit('wander:start');
    return this;
  }

  stop_wander(): this {
    this._wander?.stop();
    this.emit('wander:stop');
    return this;
  }

  set_theme(theme: 'light' | 'dark' | 'auto'): this {
    this._opts.theme = theme;
    this._apply_theme(theme);
    this.emit('theme:change', { theme });
    return this;
  }

  set_character(name: string): this {
    if (!get_character(name)) return this;
    this._current_character = name;
    this._current_emotion = 'default';
    if (this._fab) set_fab_svg(this._fab, name);
    this.emit('character:change', { character: name });
    return this;
  }

  register_character(char: CharacterDefinition): this {
    register_custom_character(char);
    return this;
  }

  set_emotion(emotion: string): this {
    this._current_emotion = emotion;
    if (this._fab) set_fab_emotion(this._fab, this._current_character, emotion, this._opts.color);
    this.emit('emotion:change', { emotion });
    return this;
  }

  set_color(color: GhostColor): this {
    if (typeof color === 'string' && color in COLOR_PRESETS) {
      this._opts.color = COLOR_PRESETS[color as keyof typeof COLOR_PRESETS];
    } else {
      this._opts.color = color;
    }
    if (this._fab && this._current_character === 'ghost') {
      if (this._current_emotion !== 'default') {
        set_fab_emotion(this._fab, 'ghost', this._current_emotion, this._opts.color);
      } else {
        set_fab_color(this._fab, this._opts.color);
      }
    }
    this.emit('color:change', { color: this._opts.color });
    return this;
  }

  // --- Tour ---

  start_tour(steps: TourStep[]): this {
    this._tour?.start(steps);
    return this;
  }

  next_tour_step(): this {
    this._tour?.next();
    return this;
  }

  prev_tour_step(): this {
    this._tour?.prev();
    return this;
  }

  end_tour(): this {
    this._tour?.end();
    return this;
  }

  // --- Message Queue ---

  enqueue_messages(messages: QueuedMessage[]): this {
    this._queue?.enqueue(messages);
    return this;
  }

  clear_messages(): this {
    this._queue?.clear();
    return this;
  }

  // --- Idle Detection ---

  enable_idle_detection(timeout_ms = 30000): this {
    this._idle?.stop();
    this._idle = new IdleDetector(
      timeout_ms,
      (duration) => {
        this.emit('idle:detected', { duration });
      },
      () => {
        this.set_emotion('default');
      },
    );
    this._idle.start();
    return this;
  }

  disable_idle_detection(): this {
    this._idle?.stop();
    this._idle = null;
    return this;
  }

  // --- Reactions ---

  enable_reactions(): this {
    this._reactions?.start();
    return this;
  }

  disable_reactions(): this {
    this._reactions?.stop();
    return this;
  }

  // --- Badge ---

  show_badge(count?: number): this {
    this._badge?.show(count);
    return this;
  }

  hide_badge(): this {
    this._badge?.hide();
    return this;
  }

  increment_badge(): this {
    this._badge?.increment();
    return this;
  }

  clear_badge(): this {
    this._badge?.clear();
    return this;
  }

  // --- Entrance Animations ---

  async enter(animation?: 'fade' | 'scale' | 'bounce' | 'slide-up'): Promise<this> {
    if (this._fab) {
      this._fab.classList.remove('gg-hidden');
      await this._entrance?.enter(this._fab, animation);
      this.emit('show');
    }
    return this;
  }

  async exit(animation?: 'fade' | 'scale' | 'bounce' | 'slide-up'): Promise<this> {
    if (this._fab) {
      await this._entrance?.exit(this._fab, animation);
      this._fab.classList.add('gg-hidden');
      this._speech?.hide();
      this.emit('hide');
    }
    return this;
  }

  // --- Auto Show ---

  enable_auto_show(delay_ms = 5000, max_count = Infinity): this {
    this._auto_show?.stop();
    this._auto_show = new AutoShowTimer(delay_ms, () => {
      this.show();
      if (this._opts.speech && !this._speech_dismissed) {
        this._speech?.show(this._opts.speech.text, this._opts.speech.actions);
      }
    }, max_count);
    this._auto_show.start();
    return this;
  }

  disable_auto_show(): this {
    this._auto_show?.stop();
    this._auto_show = null;
    return this;
  }

  // --- Confetti ---

  confetti(count?: number): this {
    if (this._fab) {
      const rect = this._fab.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      this._confetti?.burst(cx, cy, count);
    }
    return this;
  }

  // --- Progress ---

  show_progress(progress?: number): this {
    this._progress?.show(progress);
    return this;
  }

  set_progress(value: number): this {
    this._progress?.set_progress(value);
    return this;
  }

  hide_progress(): this {
    this._progress?.hide();
    return this;
  }

  // --- Getters ---

  get element(): HTMLButtonElement | null {
    return this._fab;
  }

  get is_visible(): boolean {
    return !!this._fab && !this._fab.classList.contains('gg-hidden');
  }

  get current_character(): string {
    return this._current_character;
  }

  get current_emotion(): string {
    return this._current_emotion;
  }

  // --- Private ---

  private _move_fab_to(pos: GhostGuidePosition): void {
    if (!this._fab) return;
    this._fab.style.bottom = pos.bottom ?? 'auto';
    this._fab.style.top = pos.top ?? 'auto';
    this._fab.style.left = pos.left ?? 'auto';
    this._fab.style.right = pos.right ?? 'auto';
  }

  private _apply_theme(theme: string): void {
    this._fab?.setAttribute('data-gg-theme', theme);
    this._speech?.element.setAttribute('data-gg-theme', theme);
  }
}
