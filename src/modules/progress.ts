const SVG_NS = 'http://www.w3.org/2000/svg';
const STROKE_WIDTH = 3;
const PADDING = 4;

export class ProgressRing {
  private _fab: HTMLElement;
  private _svg: SVGSVGElement | null = null;
  private _circle: SVGCircleElement | null = null;
  private _circumference = 0;
  private _is_spinner = false;

  constructor(fab: HTMLElement) {
    this._fab = fab;
  }

  show(progress?: number): void {
    if (!this._svg) {
      this._create_ring();
    }
    if (!this._svg || !this._circle) return;

    this._svg.style.display = '';

    if (progress === undefined) {
      this._is_spinner = true;
      this._circle.style.strokeDasharray = `${this._circumference * 0.25} ${this._circumference * 0.75}`;
      this._circle.style.strokeDashoffset = '0';
      this._svg.classList.add('gg-progress-spinner');
    } else {
      this._is_spinner = false;
      this._svg.classList.remove('gg-progress-spinner');
      this._set_progress(progress);
    }
  }

  hide(): void {
    if (this._svg) {
      this._svg.style.display = 'none';
      this._svg.classList.remove('gg-progress-spinner');
    }
  }

  set_progress(n: number): void {
    if (!this._circle || !this._svg) return;
    if (this._is_spinner) {
      this._is_spinner = false;
      this._svg.classList.remove('gg-progress-spinner');
    }
    this._set_progress(n);
  }

  private _set_progress(n: number): void {
    if (!this._circle) return;
    const clamped = Math.max(0, Math.min(100, n));
    const offset = this._circumference - (clamped / 100) * this._circumference;
    this._circle.style.strokeDasharray = String(this._circumference);
    this._circle.style.strokeDashoffset = String(offset);
  }

  private _create_ring(): void {
    const rect = this._fab.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) + PADDING * 2;
    const radius = (size - STROKE_WIDTH) / 2;
    this._circumference = 2 * Math.PI * radius;

    this._svg = document.createElementNS(SVG_NS, 'svg');
    this._svg.setAttribute('width', String(size));
    this._svg.setAttribute('height', String(size));
    this._svg.setAttribute('class', 'gg-progress-ring');
    this._svg.style.cssText = [
      'position:absolute',
      'pointer-events:none',
      `top:${-PADDING}px`,
      `left:${-PADDING}px`,
    ].join(';');

    this._circle = document.createElementNS(SVG_NS, 'circle');
    this._circle.setAttribute('cx', String(size / 2));
    this._circle.setAttribute('cy', String(size / 2));
    this._circle.setAttribute('r', String(radius));
    this._circle.setAttribute('fill', 'none');
    this._circle.setAttribute('stroke', 'currentColor');
    this._circle.setAttribute('stroke-width', String(STROKE_WIDTH));
    this._circle.setAttribute('stroke-linecap', 'round');
    this._circle.style.transition = 'stroke-dashoffset 0.3s ease';
    this._circle.style.transform = 'rotate(-90deg)';
    this._circle.style.transformOrigin = '50% 50%';

    this._svg.appendChild(this._circle);
    this._fab.style.position = 'relative';
    this._fab.appendChild(this._svg);
  }
}
