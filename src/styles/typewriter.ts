export const TYPEWRITER_CSS = `
@keyframes gg-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.gg-typewriter-cursor {
  border-right: 1px solid var(--gg-typewriter-cursor-color, currentColor);
  animation: gg-blink 0.7s step-end infinite;
}

@media (prefers-reduced-motion: reduce) {
  .gg-typewriter-cursor {
    animation: none !important;
  }
}
`;
