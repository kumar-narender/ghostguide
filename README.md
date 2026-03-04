# GhostGuide

A lightweight, zero-dependency, framework-agnostic floating assistant mascot for any website. Add an interactive, draggable character that wanders around the screen, shows speech bubbles, guides users through tours, and reacts to user behavior — all in under 13KB gzipped.

![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)
![Bundle Size](https://img.shields.io/badge/gzip-~13KB-brightgreen)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

## Features

- **4 Built-in Characters** — Ghost, Robot, Cat, Owl with emotion variants (happy, sad, dizzy, sleeping)
- **21 Color Presets** — Match your brand: purple, blue, green, teal, rose, and more. Or use any custom hex/gradient
- **Draggable** — Mouse and touch drag with edge-snapping
- **Wandering** — Auto-wanders to random edge positions
- **Speech Bubbles** — Smart arrow positioning with action buttons
- **Guided Tours** — Spotlight elements, step through highlights with tooltips
- **Message Queue** — Sequential timed messages
- **Idle Detection** — Show the mascot after user inactivity
- **Scroll/Error Reactions** — Ghost gets dizzy on fast scroll, sad on JS errors
- **Entrance Animations** — Fade, scale, bounce, slide-up
- **Badge Notifications** — Show counts on the mascot
- **Progress Ring** — Circular progress indicator overlay
- **Confetti** — Celebratory particle burst
- **Typewriter Effect** — Character-by-character text reveal
- **Keyboard Accessible** — Full keyboard navigation (Enter, Escape, Arrow keys)
- **Dark/Light/Auto Theme** — CSS custom properties for easy theming
- **SSR Safe** — No-ops gracefully when `window` is undefined
- **TypeScript** — Full type definitions included
- **Tiny** — ~13KB gzipped, zero dependencies

## Quick Start

### CDN (simplest)

```html
<script src="https://cdn.jsdelivr.net/npm/ghostguide@latest/dist/ghostguide.iife.js"></script>
<script>
  const guide = new GhostGuide.GhostGuide({
    speech: { text: 'Need help? 👻' }
  });
</script>
```

### npm

```bash
npm install ghostguide
```

```typescript
import { GhostGuide } from 'ghostguide';

const guide = new GhostGuide({
  character: 'ghost',
  theme: 'light',
  color: 'blue',
  speech: {
    text: 'Welcome! Need help getting started?',
    actions: [
      { label: 'Show me around', on_click: (g) => g.start_tour(tourSteps) },
      { label: 'No thanks', dismiss: true }
    ]
  }
});
```

## Configuration

```typescript
const guide = new GhostGuide({
  character: 'ghost',           // 'ghost' | 'robot' | 'cat' | 'owl' | custom
  theme: 'light',               // 'light' | 'dark' | 'auto'
  size: 52,                     // FAB size in px
  position: { bottom: '24px', right: '24px' },
  z_index: 1040,
  color: 'teal',                // Preset name, hex string, or { from, to } gradient
  wander: true,                 // true | false | { min_interval, max_interval }
  draggable: true,
  speech: {
    text: 'Hello!',
    actions: [
      { label: 'OK', on_click: (guide) => {} },
      { label: 'Dismiss', dismiss: true }
    ]
  },
  persistence: {
    storage: 'session',         // 'session' | 'local'
    key: 'ghostguide'
  },
  inject_styles: true,          // Auto-inject CSS (default: true)
  a11y: {
    label: 'Assistant',
    reduced_motion: true
  }
});
```

## API

### Core

| Method | Description |
|--------|-------------|
| `guide.show()` | Show the mascot |
| `guide.hide()` | Hide the mascot |
| `guide.destroy()` | Remove everything and clean up |
| `guide.say(text, actions?)` | Show a speech bubble |
| `guide.say_typed(text, speed?)` | Typewriter speech effect |
| `guide.dismiss_speech()` | Dismiss and persist dismissal |
| `guide.reset_dismissal()` | Reset speech dismissal state |

### Movement

| Method | Description |
|--------|-------------|
| `guide.move_to(position)` | Move to `{ top, bottom, left, right }` |
| `guide.start_wander()` | Start random wandering |
| `guide.stop_wander()` | Stop wandering |

### Appearance

| Method | Description |
|--------|-------------|
| `guide.set_theme('dark')` | Switch theme |
| `guide.set_character('robot')` | Switch character |
| `guide.set_emotion('happy')` | Set emotion: happy, sad, dizzy, sleeping |
| `guide.set_color('teal')` | Change ghost color (preset name or hex or gradient) |
| `guide.register_character(def)` | Register a custom character |

### Tour

```typescript
guide.start_tour([
  { target: '#step1', title: 'Welcome', text: 'This is the first step', position: 'bottom' },
  { target: '.feature', text: 'Check out this feature' },
  { target: '#done', text: 'All done!' }
]);

guide.next_tour_step();
guide.prev_tour_step();
guide.end_tour();
```

### Extras

| Method | Description |
|--------|-------------|
| `guide.enqueue_messages(msgs)` | Queue sequential messages |
| `guide.enable_idle_detection(ms)` | Detect user inactivity |
| `guide.enable_reactions()` | React to scroll and errors |
| `guide.show_badge(count?)` | Show notification badge |
| `guide.confetti(count?)` | Burst confetti from mascot |
| `guide.show_progress(value?)` | Show progress ring |
| `guide.enter('bounce')` | Animated entrance |
| `guide.exit('fade')` | Animated exit |

### Events

```typescript
guide.on('show', () => {});
guide.on('hide', () => {});
guide.on('speech:show', ({ text }) => {});
guide.on('speech:action', ({ action, index }) => {});
guide.on('speech:dismiss', () => {});
guide.on('drag:start', ({ x, y }) => {});
guide.on('drag:end', ({ x, y }) => {});
guide.on('wander', ({ position }) => {});
guide.on('tour:start', ({ steps }) => {});
guide.on('tour:step', ({ index, total }) => {});
guide.on('tour:end', () => {});
guide.on('idle:detected', ({ duration }) => {});
guide.on('reaction', ({ type }) => {});
guide.on('color:change', ({ color }) => {});
guide.on('emotion:change', ({ emotion }) => {});
guide.on('character:change', ({ character }) => {});
guide.on('theme:change', ({ theme }) => {});
guide.on('destroy', () => {});
```

## Color Customization

```typescript
import { GhostGuide, COLOR_PRESETS } from 'ghostguide';

// Use a preset
const guide = new GhostGuide({ color: 'rose' });

// Use a hex color
guide.set_color('#ff6600');

// Use a gradient
guide.set_color({ from: '#60a5fa', to: '#2563eb' });

// Available presets: purple, blue, green, red, orange, pink, teal,
// amber, indigo, emerald, rose, sky, violet, cyan, lime, slate,
// zinc, neutral, stone, white, black
console.log(Object.keys(COLOR_PRESETS));
```

## Custom Characters

```typescript
guide.register_character({
  name: 'fox',
  svg: '<svg viewBox="0 0 100 100">...</svg>',
  emotions: {
    default: '<svg>...</svg>',
    happy: '<svg>...</svg>'
  }
});

guide.set_character('fox');
```

## CSS Customization

All styles use CSS custom properties with the `--gg-` prefix:

```css
:root {
  --gg-bg: #ffffff;
  --gg-text: #1f2937;
  --gg-primary: #7c3aed;
  --gg-shadow: 0 4px 24px rgba(0,0,0,0.15);
  --gg-radius: 50%;
  --gg-bubble-bg: #ffffff;
  --gg-bubble-radius: 16px;
}
```

## Build Outputs

| Format | File | Use Case |
|--------|------|----------|
| ESM | `ghostguide.esm.js` | Bundlers (Vite, Webpack, Rollup) |
| UMD | `ghostguide.umd.js` | Node.js / RequireJS |
| IIFE | `ghostguide.iife.js` | CDN `<script>` tag |

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Respects `prefers-reduced-motion` for accessibility.

## Development

```bash
git clone https://github.com/user/ghostguide.git
cd ghostguide
npm install
npm run dev      # Dev server
npm test         # Run 194 tests
npm run build    # Build all formats
```

## License

MIT
