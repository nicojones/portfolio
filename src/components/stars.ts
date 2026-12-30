/** The stars behind every dark page. They drift towards you, and follow the pointer. */

interface Star {
  x: number;
  y: number;
  z: number;
  color: string;
}

const STORAGE_KEY = "stars";
const DENSITY = 0.05;
const SIZE = 3;
const MIN_SCALE = 0.1;
/** How far outside the screen a star may go before it starts again. */
const OVERFLOW = 100;
const DRIFT = 0.0005;

export function startStars(): void {
  const canvas = document.querySelector<HTMLCanvasElement>("#stars")!;
  const button = document.querySelector<HTMLButtonElement>("#toggle-stars")!;
  const context = canvas.getContext("2d")!;
  const stillImage = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /** On the "not found" page the stars fall into the black hole. */
  const reverse = document.querySelector("[data-black-hole]") !== null;
  const stiffness = reverse ? 500 : 70;
  const velocity = { x: 0, y: 0, xMomentum: 0, yMomentum: 0 };
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;
  let scale = 1;
  let width = 0;
  let height = 0;

  const randomDepth = () => (MIN_SCALE + Math.random()) * (1 - MIN_SCALE);
  const stars: Star[] = Array.from({ length: Math.ceil((innerWidth + innerHeight) * DENSITY) }, () => ({
    x: 0,
    y: 0,
    z: randomDepth(),
    color: randomColor()
  }));

  function resize(): void {
    // Phones resize when the address bar hides. The stars stay where they are then.
    const sameWidth = width === innerWidth * (devicePixelRatio || 1);
    scale = devicePixelRatio || 1;
    width = innerWidth * scale;
    height = innerHeight * scale;
    canvas.width = width;
    canvas.height = height;
    if (!sameWidth) {
      for (const star of stars) {
        star.x = Math.random() * width;
        star.y = Math.random() * height;
      }
    }
    if (stillImage) {
      draw();
    }
  }

  function recycle(star: Star): void {
    const vx = Math.abs(velocity.x);
    const vy = Math.abs(velocity.y);

    star.x = Math.random() * width;
    star.y = Math.random() * height;
    if (vx <= 1 && vy <= 1) {
      star.z = MIN_SCALE;
      return;
    }

    // Moving fast: come back from the side the stars are flying in from.
    star.z = randomDepth();
    if (Math.random() < vx / (vx + vy)) {
      star.x = velocity.x > 0 ? -OVERFLOW : width + OVERFLOW;
    } else {
      star.y = velocity.y > 0 ? -OVERFLOW : height + OVERFLOW;
    }
  }

  function move(star: Star): void {
    star.x += velocity.x * star.z;
    star.y += velocity.y * star.z;
    const dx = star.x - width / 2;
    const dy = star.y - height / 2;

    if (reverse) {
      star.x -= dx * DRIFT * star.z * 10;
      star.y -= dy * DRIFT * star.z * 10;
      if (Math.abs(dx) + Math.abs(dy) < 50) {
        star.z = 0;
      }
      return;
    }

    star.x += dx * DRIFT * star.z;
    star.y += dy * DRIFT * star.z;
    star.z += DRIFT;
    if (star.x < -OVERFLOW || star.x > width + OVERFLOW || star.y < -OVERFLOW || star.y > height + OVERFLOW) {
      recycle(star);
    }
  }

  function draw(): void {
    context.clearRect(0, 0, width, height);
    context.lineCap = "round";
    // A line without length is not drawn at all, hence the 0.5.
    const tailX = Math.abs(velocity.x * 2) < 0.1 ? 0.5 : velocity.x * 2;
    const tailY = Math.abs(velocity.y * 2) < 0.1 ? 0.5 : velocity.y * 2;

    for (const star of stars) {
      context.lineWidth = SIZE * star.z * scale;
      context.strokeStyle = `rgba(${star.color},${0.5 + 0.5 * Math.random()})`;
      context.beginPath();
      context.moveTo(star.x, star.y);
      context.lineTo(star.x + tailX, star.y + tailY);
      context.stroke();
    }
  }

  function step(): void {
    velocity.xMomentum *= 0.96;
    velocity.yMomentum *= 0.96;
    velocity.x += (velocity.xMomentum - velocity.x) * 0.8;
    velocity.y += (velocity.yMomentum - velocity.y) * 0.8;
    stars.forEach(move);
    draw();
    frame = requestAnimationFrame(step);
  }

  function follow(x: number, y: number, direction: 1 | -1): void {
    if (pointer) {
      velocity.xMomentum += ((x - pointer.x) / stiffness) * scale * direction;
      velocity.yMomentum += ((y - pointer.y) / stiffness) * scale * direction;
    }
    pointer = { x, y };
  }

  function show(visible: boolean): void {
    cancelAnimationFrame(frame);
    canvas.hidden = !visible;
    button.setAttribute("aria-pressed", String(visible));
    if (visible && !stillImage) {
      frame = requestAnimationFrame(step);
    }
  }

  resize();
  addEventListener("resize", resize);
  addEventListener("mousemove", (event) => follow(event.clientX, event.clientY, -1), { passive: true });
  addEventListener("touchmove", (event) => follow(event.touches[0].clientX, event.touches[0].clientY, 1), { passive: true });
  document.addEventListener("mouseleave", () => (pointer = null));
  addEventListener("touchend", () => (pointer = null));
  button.addEventListener("click", () => {
    const visible = canvas.hidden !== false;
    save(visible);
    show(visible);
  });
  show(load());
}

/** Private windows can refuse storage. The stars are then shown. */
function load(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

function save(visible: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(visible));
  } catch {
    // Not remembered, nothing else to do.
  }
}

/** Mostly white stars, some blue and some orange. */
function randomColor(): string {
  const r = 50 + Math.floor(200 * Math.random());
  let g = 30 + Math.floor(170 * Math.random());
  if (g * 1.3 > r) {
    g = r / 3;
  }
  const b = g / 5;
  if (r + g + b >= 400) {
    return `${r},${g},${b}`;
  }
  const random = Math.random();
  return random > 0.7 ? `${random * 255},${random * 255},255` : "255,255,255";
}
