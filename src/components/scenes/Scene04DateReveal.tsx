import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_INFO } from '../../data/wedding';
import {
  CountdownParts,
  getWeddingCountdown,
  padTwoDigits,
} from '../../utils/countdown';
import {
  BoundaryGlider,
  CINEMATIC_EASE,
  MaskedLineReveal,
  OrnamentalDivider,
  SacredMandala,
} from '../motion/CinematicPrimitives';

/**
 * Wedding date reveal — cinematic paper calendar drop.
 *
 * When the section enters the viewport, an ivory paper calendar sheet falls
 * from above, lands gently, and reveals SUNDAY / 13 / DECEMBER / 2026 with
 * the wedding time below. Plays once (ScrollTrigger, once, no reverse).
 */
export const Scene04DateReveal: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const timeRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [played, setPlayed] = useState(false);

  const [countdown, setCountdown] = useState<CountdownParts>(() => getWeddingCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getWeddingCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // GSAP one-shot drop-in
  useEffect(() => {
    if (shouldReduceMotion || played) return;
    const section = sectionRef.current;
    const sheet = sheetRef.current;
    const shadow = shadowRef.current;
    const num = numRef.current;
    const time = timeRef.current;
    if (!section || !sheet || !shadow || !num || !time) return;

    let cancelled = false;
    (async () => {
      try {
        const mod = await import('gsap');
        const gsap = mod.default ?? mod;
        const ScrollTrigger = (gsap as any).ScrollTrigger;
        if (!gsap || !ScrollTrigger || cancelled) return;

        const tl = (gsap as any).timeline({ paused: true });

        gsap.set(sheet, { y: '-140vh', rotation: -4, opacity: 0 });
        gsap.set(shadow, { opacity: 0, scale: 0.6 });
        gsap.set(num, { opacity: 0, scale: 0.6 });
        gsap.set(time, { opacity: 0, y: 16 });

        tl.to(sheet, { duration: 1.3, y: 0, rotation: 0, opacity: 1, ease: 'bounce.out' })
          .to(shadow, { duration: 0.6, opacity: 0.5, scale: 1, ease: 'power2.out' }, '<0.4')
          .to(num, { duration: 0.7, opacity: 1, scale: 1, ease: 'back.out(1.4)' }, '-=0.3')
          .to(time, { duration: 0.7, opacity: 1, y: 0, ease: 'power2.out' }, '-=0.2');

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            tl.play();
            setPlayed(true);
          },
        });

        return () => trigger.kill();
      } catch {
        /* fallback: show everything via framer-motion */
        setPlayed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [shouldReduceMotion, played]);

  const units = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: padTwoDigits(countdown.hours) },
    { label: 'Minutes', value: padTwoDigits(countdown.minutes) },
    { label: 'Seconds', value: padTwoDigits(countdown.seconds) },
  ];

  return (
    <>
      <section
        id="scene-date"
        ref={sectionRef}
        aria-label="Wedding Date and Countdown"
        className="chapter-stone"
        style={{
          position: 'relative',
          padding: 'clamp(4rem, 9vw, 7rem) clamp(1rem, 4vw, 1.25rem) clamp(3.5rem, 8vw, 6rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          color: '#fffcf6',
          overflow: 'hidden',
        }}
      >
        <SacredMandala size="min(520px, 94vw)" opacity={0.09} tone="light" />

        {/* Paper calendar sheet */}
        <div
          ref={sheetRef}
          style={{
            position: 'relative',
            zIndex: 2,
            width: 'min(480px, 90vw)',
            padding: 'clamp(3rem, 7.5vw, 4.75rem) clamp(1.75rem, 6vw, 3.5rem)',
            borderRadius: '12px',
            border: '2px solid rgba(176, 138, 74, 0.78)',
            boxShadow:
              '0 24px 60px rgba(24, 58, 89, 0.35), inset 0 0 0 8px rgba(124, 128, 134, 0.55), inset 0 0 0 10px rgba(255, 253, 248, 0.55)',
            background:
              'radial-gradient(circle at 50% 45%, rgba(250, 246, 238, 0.92) 0%, rgba(240, 228, 200, 0.88) 100%)',
            opacity: shouldReduceMotion ? 1 : undefined,
          }}
        >
          {/* Drop shadow that grows as sheet lands */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 'auto 8% -12px 8%',
              height: '24px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, transparent 70%)',
              filter: 'blur(6px)',
              pointerEvents: 'none',
              zIndex: -1,
            }}
          />

          <MaskedLineReveal>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-aboreto)',
                fontSize: 'clamp(0.84rem, 2.2vw, 1.05rem)',
                fontWeight: 600,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#702d32',
              }}
            >
              {WEDDING_INFO.dateLabel}
            </p>
          </MaskedLineReveal>

          <div style={{ margin: '1rem auto' }}>
            <OrnamentalDivider tone="gold" />
          </div>

          <MaskedLineReveal delay={0.1}>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-aboreto)',
                fontSize: 'clamp(0.9rem, 2.2vw, 1.08rem)',
                fontWeight: 600,
                letterSpacing: '0.32em',
                color: '#3b2c1a',
              }}
            >
              {WEDDING_INFO.dayOfWeek}
            </p>
          </MaskedLineReveal>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.15, ease: CINEMATIC_EASE }}
          >
            <span
              ref={numRef}
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(5.25rem, 17vw, 8.5rem)',
                fontWeight: 700,
                lineHeight: 0.95,
                margin: '0.35rem 0',
                background:
                  'linear-gradient(135deg, #6e4e0a 0%, #9b7016 32%, #d4ab3d 52%, #8e6410 78%, #5e4106 100%)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 2px 10px rgba(110, 78, 10, 0.18))',
              }}
            >
              {WEDDING_INFO.dayNumber}
            </span>
          </motion.div>

          <MaskedLineReveal delay={0.18}>
            <p
              style={{
                margin: '0.35rem 0 0',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 3vw, 1.65rem)',
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: '#221a11',
              }}
            >
              {WEDDING_INFO.monthYear}
            </p>
          </MaskedLineReveal>

          <div style={{ margin: '1.25rem auto' }}>
            <OrnamentalDivider tone="ink" />
          </div>

          <p
            style={{
              margin: '0 0 0.35rem',
              fontFamily: 'var(--font-secondary)',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#702d32',
            }}
          >
            {WEDDING_INFO.ceremonyLabel}
          </p>

          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-primary)',
              fontSize: 'clamp(1.35rem, 3.2vw, 1.85rem)',
              fontWeight: 600,
              color: '#302a23',
            }}
          >
            {WEDDING_INFO.timeRange}
          </p>
        </div>

        {/* Live Countdown (Asia/Kolkata) — updated once per second; not exposed as a live region so screen readers do not re-announce every tick. */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            marginTop: 'clamp(2.25rem, 5vw, 3.25rem)',
          }}
        >
          {countdown.isComplete ? (
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-primary)',
                fontSize: 'clamp(1.45rem, 3.5vw, 2rem)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#b08a4a',
              }}
            >
              {WEDDING_INFO.countdownCompleteText}
            </p>
          ) : (
            <div className="countdown-grid">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  style={{
                    padding: 'clamp(0.7rem, 2vw, 1rem) 0.25rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(176, 138, 74, 0.38)',
                    backgroundColor: 'rgba(245, 235, 221, 0.85)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-primary)',
                      fontSize: 'clamp(1.4rem, 4.2vw, 2.2rem)',
                      fontWeight: 600,
                      lineHeight: 1.1,
                      color: '#302a23',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {unit.value}
                  </div>
                  <div
                    style={{
                      marginTop: '0.3rem',
                      fontFamily: 'var(--font-secondary)',
                      fontSize: 'clamp(0.54rem, 1.7vw, 0.68rem)',
                      fontWeight: 600,
                      letterSpacing: 'clamp(0.05em, 0.28vw, 0.16em)',
                      textTransform: 'uppercase',
                      color: '#702d32',
                    }}
                  >
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Boundary Glider #2: Silver-Engraved Thanjavur Chariot bridging Slate Stone -> Deep Teakwood */}
      <BoundaryGlider
        src="/images/thanjavur-chariot-silver.webp"
        alt=""
        topClass="chapter-stone"
        bottomClass="chapter-teakwood"
        width={750}
        height={1000}
        maxWidth="clamp(220px, 50vw, 325px)"
      />
    </>
  );
};