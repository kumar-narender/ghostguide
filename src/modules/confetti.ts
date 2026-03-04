import { create_element } from '../utils/dom';

const DEFAULT_COUNT = 30;
const PARTICLE_SIZE = 8;
const SPREAD = 120;
const DURATION_MS = 800;
const COLORS = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];

export class ConfettiEffect {
  private _particles: HTMLElement[] = [];

  burst(x: number, y: number, count: number = DEFAULT_COUNT): void {
    for (let i = 0; i < count; i++) {
      const particle = create_element('div', { class: 'gg-confetti-particle' });
      const color = COLORS[i % COLORS.length];
      const angle = (Math.PI * 2 * i) / count;
      const velocity = SPREAD * (0.5 + Math.random() * 0.5);
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;

      particle.style.cssText = [
        'position:fixed',
        `width:${PARTICLE_SIZE}px`,
        `height:${PARTICLE_SIZE}px`,
        `background:${color}`,
        'border-radius:50%',
        'pointer-events:none',
        `left:${x}px`,
        `top:${y}px`,
        `transition:transform ${DURATION_MS}ms ease-out, opacity ${DURATION_MS}ms ease-out`,
        'opacity:1',
        'z-index:999999',
      ].join(';');

      document.body.appendChild(particle);
      this._particles.push(particle);

      requestAnimationFrame(() => {
        particle.style.transform = `translate(${tx}px, ${ty}px)`;
        particle.style.opacity = '0';
      });

      setTimeout(() => {
        particle.remove();
        const idx = this._particles.indexOf(particle);
        if (idx !== -1) this._particles.splice(idx, 1);
      }, DURATION_MS + 50);
    }
  }

  clear(): void {
    for (const p of this._particles) {
      p.remove();
    }
    this._particles = [];
  }
}
