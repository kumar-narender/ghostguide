export const PROGRESS_CSS = `
@keyframes gg-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.gg-progress-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  animation: gg-spin 1.2s linear infinite;
}

.gg-progress-ring circle {
  fill: none;
  stroke: var(--gg-progress-color, #7c3aed);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 80 200;
}

.gg-progress-ring.gg-progress-determinate {
  animation: none;
  transform: rotate(-90deg);
}

.gg-progress-ring.gg-progress-determinate circle {
  stroke-dasharray: 251;
  transition: stroke-dashoffset 0.3s ease;
}

.gg-progress-track circle {
  stroke: var(--gg-progress-track, rgba(0, 0, 0, 0.1));
  stroke-dasharray: none;
}

@media (prefers-reduced-motion: reduce) {
  .gg-progress-ring {
    animation: none !important;
  }

  .gg-progress-ring.gg-progress-determinate circle {
    transition-duration: 0.01ms !important;
  }
}
`;
