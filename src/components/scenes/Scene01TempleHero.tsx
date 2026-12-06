import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_INFO } from '../../data/wedding';
import {
  CINEMATIC_EASE,
  FloatingPetals,
  StaggeredLetters,
} from '../motion/CinematicPrimitives';
import { HeroVideoBackdrop } from './HeroVideoBackdrop';

/**
 * Cinematic scroll-driven temple opening.
 * GSAP ScrollTrigger pins the hero and scrubs the 15s temple video through
 * its camera journey (approach → enter → pillars → courtyard → sky reveal),
 * while framer-motion overlays handle the 4-phase text reveals.
 *
 * If the browser can't smoothly seek (e.g. Safari quirks), we fall back to
 * normal video playback with scroll-triggered text animations only.
 */
export const Scene01TempleHero: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [scrubbingReady, setScrubbingReady] = useState(false);
  const [phase, setPhase] = useState(0);

  // GSAP ScrollTrigger setup (loaded dynamically to avoid bundle bloat on
  // the test path and to keep the build green when GSAP isn't needed).
  useEffect(() => {
    if (shouldReduceMotion) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      try {
        const gsapMod = await import('gsap');
        const stMod = await import('gsap/ScrollTrigger');
        const gsap = gsapMod.gsap ?? gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
        if (cancelled || !gsap || !ScrollTrigger) return;
        gsap.registerPlugin(ScrollTrigger);

        const container = containerRef.current;
        const video = videoRef.current;
        if (!container || !video) return;

        // Wait for metadata so duration is known.
        const ensureMetadata = () =>
          new Promise<void>((resolve) => {
            if (video.readyState >= 1 && video.duration) {
              resolve();
              return;
            }
            const onLoaded = () => {
              video.removeEventListener('loadedmetadata', onLoaded);
              resolve();
            };
            video.addEventListener('loadedmetadata', onLoaded);
            video.load();
          });

        await ensureMetadata();
        if (cancelled) return;
        const duration = video.duration || 15;
        // Mute + disable native looping; we drive currentTime manually.
        video.pause();
        video.loop = false;
        video.muted = true;

        // Detect whether seeking is smooth enough to use.
        let canScrub = true;
        try {
          const t0 = performance.now();
          video.currentTime = Math.min(1, duration * 0.5);
          // Wait a frame for the seek to settle.
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
          if (performance.now() - t0 > 250) canScrub = false;
        } catch {
          canScrub = false;
        }
        if (cancelled) return;
        setScrubbingReady(canScrub);

        if (!canScrub) {
          // Fallback: normal autoplay, text phases driven by scroll progress only.
          video.loop = true;
          try {
            void video.play();
          } catch {
            /* autoplay blocked; poster remains */
          }
        }

        const trigger = ScrollTrigger.create({
          trigger: container,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: canScrub ? 0.6 : false,
          onUpdate: (self) => {
            const p = self.progress;
            // Scrub video
            if (canScrub && video.duration) {
              const target = p * (video.duration || duration);
              if (Math.abs(video.currentTime - target) > 0.05) {
                video.currentTime = target;
              }
            }
            // Phase thresholds
            if (p < 0.22) setPhase(0);
            else if (p < 0.48) setPhase(1);
            else if (p < 0.74) setPhase(2);
            else setPhase(3);
          },
        });

        cleanup = () => {
          trigger.kill();
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      } catch {
        // GSAP failed to load (offline / network) — degrade gracefully.
        const video = videoRef.current;
        if (video) {
          video.loop = true;
          try {
            void video.play();
          } catch {
            /* noop */
          }
        }
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [shouldReduceMotion]);

  // Reduced motion: render static picture, no scrubbing.
  const reduced = !!shouldReduceMotion;

  return (
    <section
      ref={containerRef}
      aria-label="Opening Temple Scene"
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: '580px',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: '#15589c',
      }}
    >
      {/* Pinned video backdrop (scrubbed by GSAP; static fallback when reduced motion) */}
      {!reduced && (
        <div style={{ position: 'absolute', inset: 0 }}>
          <video
            ref={videoRef}
            src="/media/hero.webm"
            poster="/media/hero-poster.jpg"
            autoPlay
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 40%',
            }}
          >
            <source src="/media/hero.webm" type="video/webm" />
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
        </div>
      )}

      {/* Reduced-motion static fallback (hidden when motion allowed) */}
      {reduced && <HeroVideoBackdrop reducedMotion />}

      {/* Atmospheric gradients + petals */}
      <FloatingPetals />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(16,44,84,0.62) 0%, rgba(16,44,84,0.08) 28%, rgba(16,44,84,0.04) 65%, rgba(14,28,52,0.74) 100%)',
        }}
      />

      {/* Phase-driven text overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 1.5rem',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        {phase === 0 && (
          <motion.div
            key="phase0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-aboreto)',
                fontSize: 'clamp(1rem, 3vw, 1.6rem)',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: '#F5E3A8',
                textShadow: '0 2px 18px rgba(13,32,61,0.78)',
              }}
            >
              A JOURNEY THROUGH TIMELESS TRADITION
            </p>
            <p
              style={{
                margin: '1rem 0 0',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1rem, 2.4vw, 1.4rem)',
                fontStyle: 'italic',
                color: '#FFFDF8',
                textShadow: '0 2px 14px rgba(13,32,61,0.7)',
              }}
            >
              {WEDDING_INFO.heroSubtitle}
            </p>
          </motion.div>
        )}

        {phase === 1 && (
          <motion.div
            key="phase1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 4.6vw, 3rem)',
                fontWeight: 600,
                color: '#FFFDF8',
                textShadow: '0 2px 22px rgba(13,32,61,0.78)',
              }}
            >
              WHERE HERITAGE MEETS HAPPINESS
            </p>
          </motion.div>
        )}

        {phase === 2 && (
          <motion.div
            key="phase2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 4.6vw, 3rem)',
                fontWeight: 600,
                color: '#F5E3A8',
                textShadow: '0 2px 22px rgba(13,32,61,0.78)',
              }}
            >
              A BEAUTIFUL NEW BEGINNING
            </p>
          </motion.div>
        )}

        {phase === 3 && (
          <motion.div
            key="phase3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
            style={{ maxWidth: '720px' }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-aboreto)',
                fontSize: 'clamp(1.1rem, 3vw, 1.7rem)',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#F5E3A8',
                textShadow: '0 2px 18px rgba(13,32,61,0.78)',
              }}
            >
              {WEDDING_INFO.blessingHeading}
            </p>
            <p
              style={{
                margin: '1.25rem 0 0',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.1rem, 2.6vw, 1.6rem)',
                fontStyle: 'italic',
                color: '#FFFDF8',
                textShadow: '0 2px 14px rgba(13,32,61,0.7)',
              }}
            >
              {WEDDING_INFO.blessingBody}
            </p>
            <div style={{ margin: '1.75rem auto 0' }}>
              <StaggeredLetters
                as="h1"
                text={WEDDING_INFO.coupleDisplay}
                delay={0.15}
                stagger={0.028}
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.1rem, 7vw, 4.6rem)',
                  fontWeight: 600,
                  color: '#F5E3A8',
                  textShadow: '0 2px 22px rgba(13,32,61,0.78)',
                }}
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Reduced-motion fallback static image */}
      {reduced && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <HeroVideoBackdrop reducedMotion />
        </div>
      )}

      {/* Scroll prompt */}
      <motion.button
        type="button"
        onClick={() => {
          const next = document.getElementById('scene-scroll-reveal');
          if (next) next.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }}
        aria-label="Scroll to discover the wedding invitation"
        style={{
          position: 'absolute',
          bottom: 'clamp(1.5rem, 4.5vh, 3rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 12,
          background: 'transparent',
          border: 'none',
          color: '#FFFDF8',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.5rem 1.25rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.68rem, 2vw, 0.74rem)',
            fontWeight: 500,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: '#F5E3A8',
            textShadow: '0 1px 10px rgba(0,0,0,0.65)',
          }}
        >
          {WEDDING_INFO.scrollPrompt}
        </span>
      </motion.button>

      {/* scrubbing status (dev aid, hidden) */}
      {scrubbingReady && (
        <span aria-hidden="true" style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}>
          scrub-ready
        </span>
      )}
    </section>
  );
};

export default Scene01TempleHero;