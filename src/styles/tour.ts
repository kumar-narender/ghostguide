export const TOUR_CSS = `
.gg-tour-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: calc(var(--gg-z-index, 1040) + 5);
  pointer-events: none;
  background: var(--gg-tour-overlay-bg, rgba(0, 0, 0, 0.5));
  transition: opacity 0.3s ease;
}

.gg-tour-highlight-ring {
  position: fixed;
  z-index: calc(var(--gg-z-index, 1040) + 6);
  border-radius: 8px;
  box-shadow: 0 0 0 4px var(--gg-tour-highlight, rgba(124, 58, 237, 0.3)),
              0 0 0 9999px var(--gg-tour-overlay-bg, rgba(0, 0, 0, 0.5));
  pointer-events: none;
  transition: top 0.3s ease, left 0.3s ease, width 0.3s ease, height 0.3s ease;
}

.gg-tour-tooltip {
  position: fixed;
  z-index: calc(var(--gg-z-index, 1040) + 7);
  background: var(--gg-tour-tooltip-bg, #fff);
  color: var(--gg-tour-tooltip-color, #333);
  border-radius: 10px;
  padding: 14px 18px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  max-width: 320px;
  font-size: 0.85rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  animation: gg-fade-in 0.2s ease;
}

.gg-tour-tooltip-title {
  font-weight: 700;
  margin: 0 0 6px;
  font-size: 0.95rem;
}

.gg-tour-tooltip-text {
  margin: 0 0 10px;
  line-height: 1.4;
}

.gg-tour-tooltip-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.gg-tour-step-indicator {
  font-size: 0.7rem;
  color: #9ca3af;
}

.gg-tour-tooltip-actions {
  display: flex;
  gap: 6px;
}

.gg-tour-tooltip::after {
  content: '';
  position: absolute;
  width: 0;
  height: 0;
  border: 8px solid transparent;
}

.gg-tour-tooltip.gg-tooltip-bottom::after {
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  border-bottom-color: var(--gg-tour-tooltip-bg, #fff);
}

.gg-tour-tooltip.gg-tooltip-top::after {
  bottom: -16px;
  left: 50%;
  transform: translateX(-50%);
  border-top-color: var(--gg-tour-tooltip-bg, #fff);
}

.gg-tour-tooltip.gg-tooltip-left::after {
  right: -16px;
  top: 50%;
  transform: translateY(-50%);
  border-left-color: var(--gg-tour-tooltip-bg, #fff);
}

.gg-tour-tooltip.gg-tooltip-right::after {
  left: -16px;
  top: 50%;
  transform: translateY(-50%);
  border-right-color: var(--gg-tour-tooltip-bg, #fff);
}
`;
