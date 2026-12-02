class Crumb {
  x: number;
  y: number;
  radius: number;
  color: string;
  alpha = 1;
  sizeFactor: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;

  constructor(x: number, y: number, size: number, color: string, sizeFactor: number) {
    this.x = x;
    this.y = y;
    this.radius = size / 2;
    this.color = color;
    this.sizeFactor = Math.log(Math.max(sizeFactor, 0.2)) + 1;
    this.speedX = ((Math.random() * 0.5 + 0.5) * 3 * this.sizeFactor) / 2;
    this.speedY = -1 * (Math.random() * 0.5 + 0.5) * 4 * this.sizeFactor;
    this.rotation = Math.random() * 2 * Math.PI;
    this.rotationSpeed = (Math.random() * 2 * Math.PI) / 60;
  }

  update() {
    const delta = 1 / 60;
    const gravityDelta = 0.249;
    this.alpha = Math.max(0, this.alpha - delta);
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    this.speedY += gravityDelta * this.sizeFactor;
    this.speedX = Math.max(this.speedX - gravityDelta / 8, 0.6);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.radius * this.alpha, this.radius * this.alpha);
    ctx.rotate(this.rotation);
    ctx.translate(-this.x, -this.y);
    ctx.beginPath();
    ctx.moveTo(this.x - 0.7636, this.y - 0.4727);
    ctx.quadraticCurveTo(this.x - 0.5091, this.y - 0.9818, this.x + 0.6182, this.y - 0.4727);
    ctx.quadraticCurveTo(this.x + 1.1091, this.y - 0.1818, this.x + 0.5818, this.y + 0.4727);
    ctx.quadraticCurveTo(this.x + 0.2545, this.y + 0.8, this.x - 0.7636, this.y + 0.5636);
    ctx.quadraticCurveTo(this.x - 1, this.y + 0.4545, this.x - 0.7636, this.y - 0.4727);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

class CrumbCanvas {
  ctx: CanvasRenderingContext2D;
  crumbs: Crumb[] = [];
  then = Date.now();
  rafId = 0;

  constructor(canvas: HTMLCanvasElement) {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("2D context unavailable");
    this.ctx = context;
    this.resize(canvas);
    this.loop();
  }

  resize(canvas: HTMLCanvasElement) {
    this.ctx.canvas.width = window.innerWidth;
    this.ctx.canvas.height = window.innerHeight;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  }

  generateCrumbs(x: number, y: number, size: number, color: string) {
    const minSize = size / 7;
    const maxSize = size / 4;
    const count = 3;
    for (let i = 0; i < count; i++) {
      const randomSize = Math.random() * (maxSize - minSize) + minSize;
      this.crumbs.push(
        new Crumb(
          x + (i * minSize) / 2,
          y - (minSize * count) / 4 + (i * minSize) / 2,
          randomSize,
          color,
          size / 48
        )
      );
    }
  }

  loop = () => {
    const now = Date.now();
    const elapsed = now - this.then;
    const fpsInterval = 1000 / 60;
    if (elapsed > fpsInterval) {
      this.then = now - (elapsed % fpsInterval);
      this.crumbs = this.crumbs.filter((c) => {
        c.update();
        return c.alpha > 0 && c.y <= this.ctx.canvas.height + 50;
      });
      this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
      this.crumbs.forEach((c) => c.draw(this.ctx));
    }
    this.rafId = requestAnimationFrame(this.loop);
  };

  destroy() {
    cancelAnimationFrame(this.rafId);
  }
}

let activeCanvas: CrumbCanvas | null = null;

export function mountCrumbCanvas(canvas: HTMLCanvasElement) {
  activeCanvas = new CrumbCanvas(canvas);
  const onResize = () => activeCanvas?.resize(canvas);
  window.addEventListener("resize", onResize);
  return () => {
    window.removeEventListener("resize", onResize);
    activeCanvas?.destroy();
    activeCanvas = null;
  };
}

export function spawnCrumbsFromElement(el: HTMLElement) {
  if (!activeCanvas) return;
  const bound = el.getBoundingClientRect();
  const color = window.getComputedStyle(el).getPropertyValue("background-color") || "#ffa7ee";
  const padding = (bound.width * 2) / 3;
  const x = bound.left + padding;
  const y = bound.top + bound.height - padding;
  activeCanvas.generateCrumbs(x, y, bound.width, color);
}
