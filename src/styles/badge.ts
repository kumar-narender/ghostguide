export const BADGE_CSS = `
@keyframes gg-badge-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.gg-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--gg-badge-bg, #ef4444);
  color: var(--gg-badge-color, #fff);
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
  padding: 0 4px;
  box-sizing: border-box;
  pointer-events: none;
  animation: gg-badge-pulse 1.5s ease-in-out infinite;
}

.gg-badge-dot {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--gg-badge-bg, #ef4444);
  pointer-events: none;
  animation: gg-badge-pulse 1.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .gg-badge,
  .gg-badge-dot {
    animation: none !important;
  }
}
`;
