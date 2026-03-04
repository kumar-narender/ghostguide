export const ENTRANCE_CSS = `
@keyframes gg-enter-fade-kf {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes gg-exit-fade-kf {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes gg-enter-scale-kf {
  from { transform: scale(0); }
  to { transform: scale(1); }
}

@keyframes gg-exit-scale-kf {
  from { transform: scale(1); }
  to { transform: scale(0); }
}

@keyframes gg-enter-bounce-kf {
  0% { transform: translateY(40px); opacity: 0; }
  60% { transform: translateY(-6px); opacity: 1; }
  80% { transform: translateY(3px); }
  100% { transform: translateY(0); }
}

@keyframes gg-exit-bounce-kf {
  0% { transform: translateY(0); opacity: 1; }
  40% { transform: translateY(-6px); opacity: 1; }
  100% { transform: translateY(40px); opacity: 0; }
}

@keyframes gg-enter-slide-up-kf {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes gg-exit-slide-up-kf {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(20px); opacity: 0; }
}

.gg-enter-fade {
  animation: gg-enter-fade-kf 0.3s ease-out both;
}

.gg-exit-fade {
  animation: gg-exit-fade-kf 0.3s ease-out both;
}

.gg-enter-scale {
  animation: gg-enter-scale-kf 0.3s ease-out both;
}

.gg-exit-scale {
  animation: gg-exit-scale-kf 0.3s ease-out both;
}

.gg-enter-bounce {
  animation: gg-enter-bounce-kf 0.3s ease-out both;
}

.gg-exit-bounce {
  animation: gg-exit-bounce-kf 0.3s ease-out both;
}

.gg-enter-slide-up {
  animation: gg-enter-slide-up-kf 0.3s ease-out both;
}

.gg-exit-slide-up {
  animation: gg-exit-slide-up-kf 0.3s ease-out both;
}

@media (prefers-reduced-motion: reduce) {
  .gg-enter-fade,
  .gg-exit-fade,
  .gg-enter-scale,
  .gg-exit-scale,
  .gg-enter-bounce,
  .gg-exit-bounce,
  .gg-enter-slide-up,
  .gg-exit-slide-up {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}
`;
