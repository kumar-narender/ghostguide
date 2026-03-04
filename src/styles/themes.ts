export const THEME_CSS = `
:root, [data-gg-theme="light"] {
  --gg-character-color-from: #a78bfa;
  --gg-character-color-to: #7c3aed;
  --gg-fab-bg: #fff;
  --gg-fab-border: #e9e0fb;
  --gg-fab-shadow: rgba(167, 139, 250, 0.3);
  --gg-fab-hover-shadow: rgba(124, 58, 237, 0.4);
  --gg-fab-active-bg: #faf5ff;
  --gg-fab-active-border: #7c3aed;
  --gg-fab-active-shadow: rgba(124, 58, 237, 0.35);
  --gg-fab-drag-shadow: rgba(124, 58, 237, 0.45);
  --gg-focus-ring: #7c3aed;
  --gg-bubble-bg: #fff;
  --gg-bubble-color: #333;
  --gg-bubble-shadow: rgba(0, 0, 0, 0.18);
  --gg-btn-primary-bg: #7c3aed;
  --gg-btn-primary-color: #fff;
  --gg-btn-primary-border: #7c3aed;
  --gg-btn-primary-hover-bg: #6d28d9;
  --gg-btn-secondary-bg: #f3f4f6;
  --gg-btn-secondary-color: #374151;
  --gg-btn-secondary-border: #d1d5db;
  --gg-btn-secondary-hover-bg: #e5e7eb;
  --gg-tour-overlay-bg: rgba(0, 0, 0, 0.5);
  --gg-tour-highlight: rgba(124, 58, 237, 0.3);
  --gg-tour-tooltip-bg: #fff;
  --gg-tour-tooltip-color: #333;
}

[data-gg-theme="dark"] {
  --gg-character-color-from: #c084fc;
  --gg-character-color-to: #8b5cf6;
  --gg-fab-bg: #1e1b2e;
  --gg-fab-border: #4c1d95;
  --gg-fab-shadow: rgba(124, 58, 237, 0.35);
  --gg-fab-hover-shadow: rgba(167, 139, 250, 0.45);
  --gg-fab-active-bg: #2d2640;
  --gg-fab-active-border: #a78bfa;
  --gg-fab-active-shadow: rgba(167, 139, 250, 0.4);
  --gg-fab-drag-shadow: rgba(167, 139, 250, 0.5);
  --gg-focus-ring: #a78bfa;
  --gg-bubble-bg: #1e1b2e;
  --gg-bubble-color: #e2e8f0;
  --gg-bubble-shadow: rgba(0, 0, 0, 0.4);
  --gg-btn-primary-bg: #7c3aed;
  --gg-btn-primary-color: #fff;
  --gg-btn-primary-border: #7c3aed;
  --gg-btn-primary-hover-bg: #8b5cf6;
  --gg-btn-secondary-bg: #2d2640;
  --gg-btn-secondary-color: #e2e8f0;
  --gg-btn-secondary-border: #4c1d95;
  --gg-btn-secondary-hover-bg: #3b3260;
  --gg-tour-overlay-bg: rgba(0, 0, 0, 0.7);
  --gg-tour-highlight: rgba(167, 139, 250, 0.35);
  --gg-tour-tooltip-bg: #1e1b2e;
  --gg-tour-tooltip-color: #e2e8f0;
}

@media (prefers-color-scheme: dark) {
  [data-gg-theme="auto"] {
    --gg-character-color-from: #c084fc;
    --gg-character-color-to: #8b5cf6;
    --gg-fab-bg: #1e1b2e;
    --gg-fab-border: #4c1d95;
    --gg-fab-shadow: rgba(124, 58, 237, 0.35);
    --gg-fab-hover-shadow: rgba(167, 139, 250, 0.45);
    --gg-fab-active-bg: #2d2640;
    --gg-fab-active-border: #a78bfa;
    --gg-fab-active-shadow: rgba(167, 139, 250, 0.4);
    --gg-fab-drag-shadow: rgba(167, 139, 250, 0.5);
    --gg-focus-ring: #a78bfa;
    --gg-bubble-bg: #1e1b2e;
    --gg-bubble-color: #e2e8f0;
    --gg-bubble-shadow: rgba(0, 0, 0, 0.4);
    --gg-btn-primary-bg: #7c3aed;
    --gg-btn-primary-color: #fff;
    --gg-btn-primary-border: #7c3aed;
    --gg-btn-primary-hover-bg: #8b5cf6;
    --gg-btn-secondary-bg: #2d2640;
    --gg-btn-secondary-color: #e2e8f0;
    --gg-btn-secondary-border: #4c1d95;
    --gg-btn-secondary-hover-bg: #3b3260;
    --gg-tour-overlay-bg: rgba(0, 0, 0, 0.7);
    --gg-tour-highlight: rgba(167, 139, 250, 0.35);
    --gg-tour-tooltip-bg: #1e1b2e;
    --gg-tour-tooltip-color: #e2e8f0;
  }
}
`;
