import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { WEDDING_INFO } from '../../data/wedding';
import { OrnamentalDivider } from '../motion/CinematicPrimitives';

const TOTAL_FRAMES = 119;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const [BRIDE = WEDDING_INFO.bride, GROOM = WEDDING_INFO.groom] =
  WEDDING_INFO.coupleDisplay.split('&').map((s) => s.trim());

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `/media/frames/frame_${num}.webp`;
}

/**
 * Draws an image onto a canvas using CSS `object-fit: cover` geometry.
 */
function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number
): void {
  const iw = img.naturalWidth || 1280;
  const ih = img.naturalHeight || 720;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;
  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, dx, dy, dw, dh);
}

// Scroll-driven hero — 119-frame WebP canvas sequence scrubbed smoothly at 60fps.
export const Scene01TempleHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = !!useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas || reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const q = (s: string) => section.querySelector<HTMLElement>(s);
    const eyebrow = q('[data-eyebrow]');
    const names = q('[data-names]');
    const divider = q('[data-divider]');
    const date = q('[data-date]');
    const welcome = q('[data-welcome]');
    const bride = q('[data-bride]');
    const groom = q('[data-groom]');
    const shade = q('[data-shade]');
    const hint = q('[data-hint]');

    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    let lastDrawnIdx = -1;
    let needsRedraw = true;
    let disposed = false;

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        needsRedraw = true;
      }
    };
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize, { passive: true });
    window.visualViewport?.addEventListener('resize', syncCanvasSize, { passive: true });

    // Load frame 0 immediately, then coarse keyframes (every 4th), then remaining frames
    const loadOrder: number[] = [0];
    for (let i = 4; i < TOTAL_FRAMES; i += 4) loadOrder.push(i);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (i % 4 !== 0) loadOrder.push(i);
    }

    let cursor = 0;
    const CONCURRENCY = 6;
    const pumpQueue = () => {
      if (disposed || cursor >= loadOrder.length) return;
      const idx = loadOrder[cursor++];
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (disposed) return;
        frames[idx] = img;
        if (idx === 0 || Math.abs(idx - Math.max(0, lastDrawnIdx)) <= 4) {
          needsRedraw = true;
        }
        pumpQueue();
      };
      img.onerror = () => {
        if (!disposed) pumpQueue();
      };
      img.src = getFrameUrl(idx);
    };

    for (let c = 0; c < CONCURRENCY; c++) {
      pumpQueue();
    }

    const findNearestLoaded = (targetIdx: number): HTMLImageElement | null => {
      if (frames[targetIdx]) return frames[targetIdx];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (targetIdx - offset >= 0 && frames[targetIdx - offset]) {
          return frames[targetIdx - offset];
        }
        if (targetIdx + offset < TOTAL_FRAMES && frames[targetIdx + offset]) {
          return frames[targetIdx + offset];
        }
      }
      return null;
    };

    let current = 0;
    let frame = 0;

    const tick = () => {
      const rect = section.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const target = range > 0 ? clamp(-rect.top / range) : 0;
      current += (target - current) * 0.14;
      const p = current;

      const frameProgress = ramp(p, 0, 0.85);
      const targetIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(frameProgress * (TOTAL_FRAMES - 1)))
      );

      if (targetIdx !== lastDrawnIdx || needsRedraw) {
        const img = findNearestLoaded(targetIdx);
        if (img) {
          drawCoverFrame(ctx, img, canvas.width, canvas.height);
          lastDrawnIdx = targetIdx;
          needsRedraw = false;
        }
      }

      const reveal = (el: Element | null, a: number, b: number, dist: number) => {
        if (!el) return;
        const prog = ramp(p, a, b);
        (el as HTMLElement).style.opacity = String(clamp(prog * 2));
        (el as HTMLElement).style.transform = `translateY(${(1 - prog) * dist}px)`;
      };

      reveal(eyebrow, 0.02, 0.2, 24);
      reveal(names, 0.06, 0.28, 40);
      reveal(divider, 0.16, 0.36, 16);
      reveal(date, 0.24, 0.44, 20);
      reveal(welcome, 0.34, 0.6, 24);

      const personProgress = 1 - Math.pow(1 - ramp(p, 0.5, 0.9), 3);
      if (bride) {
        bride.style.transform = `translate3d(${(1 - personProgress) * -28}px, ${(1 - personProgress) * 60}px, 0)`;
        bride.style.opacity = String(clamp(personProgress * 2));
      }
      if (groom) {
        groom.style.transform = `translate3d(${(1 - personProgress) * 28}px, ${(1 - personProgress) * 60}px, 0)`;
        groom.style.opacity = String(clamp(personProgress * 2));
      }
      if (shade) shade.style.opacity = String(clamp(ramp(p, 0.5, 0.9) * 0.6));
      if (hint) hint.style.opacity = String(1 - ramp(p, 0.01, 0.06));

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', syncCanvasSize);
      window.visualViewport?.removeEventListener('resize', syncCanvasSize);
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      aria-label="Opening Temple Scene"
      className={reduced ? 'hero hero-static' : 'hero'}
    >
      <div className="hero-stage">
        {/* Instant first-paint poster behind canvas */}
        <img className="hero-media" src="/media/hero-poster.jpg" alt="" aria-hidden="true" />
        {!reduced && <canvas ref={canvasRef} className="hero-media" aria-hidden="true" />}

        <div className="hero-tint" />
        <div data-shade className="hero-shade" />

        {/* Bride on the left, Groom on the right in Añjali Mudrā */}
        <img
          data-bride
          className="hero-person hero-bride"
          src="/images/bride.webp"
          alt={`${WEDDING_INFO.bride} in traditional Añjali Mudrā wedding pose`}
        />
        <img
          data-groom
          className="hero-person hero-groom"
          src="/images/groom.webp"
          alt={`${WEDDING_INFO.groom} in traditional Añjali Mudrā wedding pose`}
        />

        {/* Invitation card — layered, centered column */}
        <div className="hero-content">
          <p data-eyebrow className="hero-eyebrow">
            The Wedding Of
          </p>

          <h1 data-names className="hero-names">
            <span className="hero-name">{BRIDE}</span>
            <span className="hero-amp" aria-hidden="true">&amp;</span>
            <span className="hero-name">{GROOM}</span>
          </h1>

          <div data-divider className="hero-divider" aria-hidden="true">
            <OrnamentalDivider tone="light" />
          </div>

          <p data-date className="hero-date">
            Sunday, 13 December 2026
          </p>

          <p data-welcome className="hero-welcome">
            {WEDDING_INFO.welcomeBody}
          </p>
        </div>

        <button
          type="button"
          data-hint
          className="hero-hint"
          onClick={() =>
            window.scrollTo({
              top: window.innerHeight * 0.9,
              behavior: reduced ? 'auto' : 'smooth',
            })
          }
          aria-label="Scroll down to view wedding invitation"
        >
          <span>{WEDDING_INFO.scrollPrompt}</span>
          <span className="hero-hint-arrow" aria-hidden="true">
            &#8595;
          </span>
        </button>
      </div>
    </section>
  );
};

export default Scene01TempleHero;
