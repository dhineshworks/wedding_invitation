import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { WEDDING_INFO } from '../../data/wedding';
import { OrnamentalDivider } from '../motion/CinematicPrimitives';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

// Split the couple display into bride / groom so we can style the "&" separately.
const [BRIDE = WEDDING_INFO.bride, GROOM = WEDDING_INFO.groom] =
  WEDDING_INFO.coupleDisplay.split('&').map((s) => s.trim());

// Scroll-driven hero — temple video background, couple in namaste pose.
// Layered invitation-card composition that reveals as you scroll.
export const Scene01TempleHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = !!useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;
    const video = videoRef.current;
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
    let current = 0;
    let frame = 0;

    const tick = () => {
      const rect = section.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const target = range > 0 ? clamp(-rect.top / range) : 0;
      current += (target - current) * 0.12; // eased smoothing
      const p = current;

      // Scrub the temple video with the scroll (0 → 85% of duration)
      if (video && video.duration && !video.seeking) {
        const t = ramp(p, 0, 0.85) * (video.duration - 0.05);
        if (Math.abs(video.currentTime - t) > 0.03) {
          try {
            video.currentTime = t;
          } catch {
            /* seeking not ready yet */
          }
        }
      }

      // Staggered reveal: eyebrow → names → divider → date → welcome → couple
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

    // iOS only allows seeking after the video has been started once
    const unlock = () => video?.play()?.then(() => video.pause()).catch(() => {});
    window.addEventListener('touchstart', unlock, { once: true, passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('touchstart', unlock);
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} aria-label="Opening Temple Scene" className={reduced ? 'hero hero-static' : 'hero'}>
      <div className="hero-stage">
        {reduced ? (
          <img className="hero-media" src="/media/hero-poster.jpg" alt="" />
        ) : (
          <video ref={videoRef} className="hero-media" src="/media/hero-scrub.mp4" poster="/media/hero-poster.jpg" muted playsInline preload="metadata" aria-hidden="true" />
        )}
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

        <div data-hint className="hero-hint">{WEDDING_INFO.scrollPrompt}</div>
      </div>
    </section>
  );
};

export default Scene01TempleHero;
