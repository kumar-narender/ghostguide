export const CONFETTI_CSS = `
.gg-confetti-particle {
  position: fixed;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  pointer-events: none;
  z-index: calc(var(--gg-z-index, 1040) + 5);
  opacity: 1;
  transition: transform 1s ease-out, opacity 0.8s ease-out;
}

.gg-confetti-particle.gg-confetti-active {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .gg-confetti-particle {
    transition-duration: 0.01ms !important;
  }
}
`;
