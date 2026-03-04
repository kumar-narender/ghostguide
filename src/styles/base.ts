export const BASE_CSS = `
.gg-fab {
  position: fixed;
  width: var(--gg-size, 52px);
  height: var(--gg-size, 52px);
  border-radius: 50%;
  background: var(--gg-fab-bg, #fff);
  border: 1.5px solid var(--gg-fab-border, #e9e0fb);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  box-shadow: 0 4px 16px var(--gg-fab-shadow, rgba(167, 139, 250, 0.3));
  z-index: var(--gg-z-index, 1040);
  transition: left 2s ease, right 2s ease, top 2s ease, bottom 2s ease, transform 0.15s ease, box-shadow 0.15s ease;
  animation: gg-float 3s ease-in-out infinite;
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
  padding: 0;
  margin: 0;
  outline: none;
}

.gg-fab svg {
  width: calc(var(--gg-size, 52px) * 0.615);
  height: calc(var(--gg-size, 52px) * 0.615);
  display: block;
}

.gg-fab:hover {
  transform: translateY(-4px) scale(1.1);
  box-shadow: 0 6px 24px var(--gg-fab-hover-shadow, rgba(124, 58, 237, 0.4));
  animation: none;
}

.gg-fab:focus-visible {
  outline: 2px solid var(--gg-focus-ring, #7c3aed);
  outline-offset: 2px;
}

.gg-fab.gg-active {
  background: var(--gg-fab-active-bg, #faf5ff);
  border-color: var(--gg-fab-active-border, #7c3aed);
  box-shadow: 0 4px 20px var(--gg-fab-active-shadow, rgba(124, 58, 237, 0.35));
}

.gg-dragging {
  cursor: grabbing !important;
  transition: none !important;
  animation: none !important;
  transform: scale(1.15);
  box-shadow: 0 8px 28px var(--gg-fab-drag-shadow, rgba(124, 58, 237, 0.45));
}

.gg-hidden {
  display: none !important;
}
`;
