import React, { useEffect, useState } from 'react';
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

export const Scene04DateReveal: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownParts>(() => getWeddingCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getWeddingCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: padTwoDigits(countdown.hours) },
    { label: 'Minutes', value: padTwoDigits(countdown.minutes) },
    { label: 'Seconds', value: padTwoDigits(countdown.seconds) },
  ];

  return (
    <>
      <section
        aria-label="Wedding Date and Countdown"
        className="chapter-stone"
        style={{
          position: 'relative',
          padding: 'clamp(4rem, 9vw, 7rem) 1.25rem clamp(3.5rem, 8vw, 6rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <SacredMandala size="min(520px, 94vw)" opacity={0.09} tone="light" />

        {/* Ornate Baroque Oval Medallion Frame (zero rectangular boxes!) */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: CINEMATIC_EASE }}
          style={{
            position: 'relative',
            zIndex: 2,
            width: 'min(480px, 92vw)',
            padding: 'clamp(3rem, 7.5vw, 4.75rem) clamp(1.75rem, 6vw, 3.5rem)',
            borderRadius: '50%',
            border: '2px solid rgba(231, 201, 106, 0.78)',
            boxShadow:
              '0 24px 60px rgba(20, 24, 30, 0.35), inset 0 0 0 8px rgba(124, 128, 134, 0.55), inset 0 0 0 10px rgba(255, 253, 248, 0.55)',
            background:
              'radial-gradient(circle at 50% 45%, rgba(92, 96, 104, 0.72) 0%, rgba(72, 76, 82, 0.88) 100%)',
          }}
        >
          <MaskedLineReveal>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-aboreto)',
                fontSize: 'clamp(0.82rem, 2.2vw, 1rem)',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#F5E3A8',
              }}
            >
              {WEDDING_INFO.dateLabel}
            </p>
          </MaskedLineReveal>

          <div style={{ margin: '1rem auto' }}>
            <OrnamentalDivider tone="light" />
          </div>

          <MaskedLineReveal delay={0.1}>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-sans)',
                fontSize: '0.84rem',
                fontWeight: 500,
                letterSpacing: '0.32em',
                color: 'rgba(255, 255, 255, 0.88)',
              }}
            >
              {WEDDING_INFO.dayOfWeek}
            </p>
          </MaskedLineReveal>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.15, ease: CINEMATIC_EASE }}
            className="gold-foil-light"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(5.25rem, 17vw, 8.5rem)',
              fontWeight: 700,
              lineHeight: 0.95,
              margin: '0.35rem 0',
            }}
          >
            {WEDDING_INFO.dayNumber}
          </motion.div>

          <MaskedLineReveal delay={0.18}>
            <p
              style={{
                margin: '0.35rem 0 0',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.25rem, 3vw, 1.65rem)',
                fontWeight: 600,
                letterSpacing: '0.22em',
                color: '#FFFFFF',
              }}
            >
              {WEDDING_INFO.monthYear}
            </p>
          </MaskedLineReveal>

          <div style={{ margin: '1.25rem auto' }}>
            <OrnamentalDivider tone="light" />
          </div>

          <p
            style={{
              margin: '0 0 0.35rem',
              fontFamily: 'var(--font-aboreto)',
              fontSize: '0.78rem',
              letterSpacing: '0.24em',
              color: '#F5E3A8',
            }}
          >
            {WEDDING_INFO.ceremonyLabel}
          </p>

          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.35rem, 3.2vw, 1.85rem)',
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            {WEDDING_INFO.timeRange}
          </p>
        </motion.div>

        {/* Live Countdown (Asia/Kolkata) */}
        <div
          aria-live="polite"
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            marginTop: 'clamp(2.25rem, 5vw, 3.25rem)',
          }}
        >
          {countdown.isComplete ? (
            <p
              className="gold-foil-light"
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.45rem, 3.5vw, 2rem)',
                fontWeight: 600,
                letterSpacing: '0.08em',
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
                    borderRadius: '9999px',
                    border: '1px solid rgba(255, 255, 255, 0.38)',
                    backgroundColor: 'rgba(42, 46, 52, 0.35)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.4rem, 4.2vw, 2.2rem)',
                      fontWeight: 600,
                      lineHeight: 1.1,
                      color: '#FFFDF8',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {unit.value}
                  </div>
                  <div
                    style={{
                      marginTop: '0.3rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(0.54rem, 1.7vw, 0.68rem)',
                      fontWeight: 500,
                      letterSpacing: 'clamp(0.05em, 0.28vw, 0.16em)',
                      textTransform: 'uppercase',
                      color: '#F5E3A8',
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

      {/* Boundary Glider #2 (Replaces Ship #2): Silver-Engraved Thanjavur Chariot bridging Slate Stone -> Deep Teakwood */}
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
