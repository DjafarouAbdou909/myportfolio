import { useEffect, useRef } from 'react';

const DOT = 3;
const STEP = 6;
const HEIGHT = 110;
const SNAKE_LENGTH = 26;
const SNAKE_SPEED = 55; // ms
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

export default function SnakeBand() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cols, rows, dots, snake, dir, frame, lastMove = 0, lastFlicker = 0;

    const wrap = (v, max) => (v + max) % max;
    const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    function init() {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      canvas.width = w * dpr;
      canvas.height = HEIGHT * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / STEP);
      rows = Math.ceil(HEIGHT / STEP);
      dots = Array.from({ length: cols * rows }, () => Math.random() * 0.3);
      const c0 = Math.floor(cols / 3), r0 = Math.floor(rows / 3);
      dir = 0;
      snake = Array.from({ length: SNAKE_LENGTH }, (_, i) => ({ c: wrap(c0 - i, cols), r: r0 }));
    }

    function moveSnake() {
      const head = snake[0];
      const occupied = new Set(snake.slice(0, -1).map(p => p.c + ',' + p.r));
      const options = DIRS.map((_, i) => i).filter(i => {
        if (i === (dir + 2) % 4) return false;
        const [dc, dr] = DIRS[i];
        const r = head.r + dr;
        if (r < 0 || r >= Math.floor(rows * 0.75)) return false;
        return !occupied.has(wrap(head.c + dc, cols) + ',' + r);
      });
      if (!options.includes(dir) || Math.random() < 0.12) {
        if (options.length) dir = options[Math.floor(Math.random() * options.length)];
      }
      const [dc, dr] = DIRS[dir];
      const next = { c: wrap(head.c + dc, cols), r: Math.min(Math.max(head.r + dr, 0), rows - 1) };
      snake.unshift(next);
      snake.pop();
      dots[next.r * cols + next.c] = 0;
    }

    function draw(time) {
      if (time - lastFlicker > 90) {
        for (let i = 0; i < dots.length; i++) if (Math.random() < 0.04) dots[i] = Math.random() * 0.3;
        lastFlicker = time;
      }
      if (time - lastMove > SNAKE_SPEED) { moveSnake(); lastMove = time; }

      const ink = cssVar('--dot-rgb') || '255,255,255';
      const green = cssVar('--snake') || '#22c55e';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.fillStyle = `rgba(${ink},${dots[r * cols + c]})`;
          ctx.fillRect(c * STEP, r * STEP, DOT, DOT);
        }
      }
      ctx.fillStyle = green;
      snake.forEach((p, i) => {
        ctx.globalAlpha = 1 - (i / snake.length) * 0.8;
        if (i === 0) { ctx.shadowColor = green; ctx.shadowBlur = 8; }
        ctx.fillRect(p.c * STEP, p.r * STEP, DOT, DOT);
        ctx.shadowBlur = 0;
      });
      ctx.globalAlpha = 1;

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    }

    const onResize = () => { init(); if (reduceMotion) draw(performance.now()); };

    init();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas className="snake-band" ref={canvasRef} aria-hidden="true" />;
}
