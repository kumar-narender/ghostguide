export const SPEECH_BUBBLE_CSS = `
.gg-speech-bubble {
  display: none;
  position: fixed;
  z-index: calc(var(--gg-z-index, 1040) + 2);
  background: var(--gg-bubble-bg, #fff);
  color: var(--gg-bubble-color, #333);
  border-radius: 10px;
  padding: 10px 14px;
  box-shadow: 0 4px 16px var(--gg-bubble-shadow, rgba(0, 0, 0, 0.18));
  min-width: 140px;
  max-width: 280px;
  text-align: center;
  font-size: 0.85rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  animation: gg-fade-in 0.2s ease;
}

.gg-speech-bubble p {
  margin: 0 0 8px;
  font-weight: 600;
  line-height: 1.3;
}

.gg-speech-bubble p:last-child {
  margin-bottom: 0;
}

.gg-speech-actions {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
}

.gg-speech-btn {
  font-size: 0.75rem;
  padding: 3px 14px;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  font-weight: 500;
  line-height: 1.5;
  transition: background 0.15s, border-color 0.15s;
}

.gg-speech-btn-primary {
  background: var(--gg-btn-primary-bg, #7c3aed);
  color: var(--gg-btn-primary-color, #fff);
  border-color: var(--gg-btn-primary-border, #7c3aed);
}

.gg-speech-btn-primary:hover {
  background: var(--gg-btn-primary-hover-bg, #6d28d9);
}

.gg-speech-btn-secondary {
  background: var(--gg-btn-secondary-bg, #f3f4f6);
  color: var(--gg-btn-secondary-color, #374151);
  border-color: var(--gg-btn-secondary-border, #d1d5db);
}

.gg-speech-btn-secondary:hover {
  background: var(--gg-btn-secondary-hover-bg, #e5e7eb);
}

.gg-speech-bubble::after {
  content: '';
  position: absolute;
  width: 0;
  height: 0;
  border: 8px solid transparent;
}

.gg-speech-bubble.gg-arrow-right::after {
  right: -16px;
  top: 50%;
  transform: translateY(-50%);
  border-left-color: var(--gg-bubble-bg, #fff);
}

.gg-speech-bubble.gg-arrow-left::after {
  left: -16px;
  top: 50%;
  transform: translateY(-50%);
  border-right-color: var(--gg-bubble-bg, #fff);
}

.gg-speech-bubble.gg-arrow-bottom::after {
  bottom: -16px;
  left: 50%;
  transform: translateX(-50%);
  border-top-color: var(--gg-bubble-bg, #fff);
}

.gg-speech-bubble.gg-arrow-top::after {
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  border-bottom-color: var(--gg-bubble-bg, #fff);
}
`;
