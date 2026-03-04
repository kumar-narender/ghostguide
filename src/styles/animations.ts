export const ANIMATION_CSS = `
@keyframes gg-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes gg-breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); }
}

@keyframes gg-fade-in {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes gg-pulse-ring {
  0% { box-shadow: 0 0 0 0 rgba(124, 58, 237, 0.4); }
  70% { box-shadow: 0 0 0 12px rgba(124, 58, 237, 0); }
  100% { box-shadow: 0 0 0 0 rgba(124, 58, 237, 0); }
}

.gg-emotion-sad {
  animation: gg-breathe 4s ease-in-out infinite !important;
  opacity: 0.75;
}

.gg-emotion-dizzy {
  animation: gg-breathe 1.5s ease-in-out infinite !important;
}

.gg-emotion-sleeping {
  animation: gg-breathe 5s ease-in-out infinite !important;
  opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
  .gg-fab,
  .gg-emotion-sad,
  .gg-emotion-dizzy,
  .gg-emotion-sleeping {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}
`;
