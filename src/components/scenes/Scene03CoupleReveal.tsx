import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_INFO } from '../../data/wedding';
import {
  BoundaryGlider,
  CINEMATIC_EASE,
  MaskedLineReveal,
  OrnamentalDivider,
  SacredMandala,
  StaggeredLetters,
  ThanjavurCrest,
} from '../motion/CinematicPrimitives';

export const Scene03CoupleReveal: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <section
        aria-label="Divine Blessings and Couple Reveal"
        className="chapter-ochre"
        style={{
          position: 'relative',
          padding: 'clamp(4rem, 9vw, 7.5rem) 1.25rem clamp(3.5rem, 8vw, 6.5rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <SacredMandala size="min(560px, 95vw)" opacity={0.075} tone="ink" />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '820px', width: '100%' }}>
          <ThanjavurCrest tone="ink" />

          {/* Divine Blessings Heading */}
          <MaskedLineReveal>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-aboreto)',
                fontSize: 'clamp(0.88rem, 2.2vw, 1.25rem)',
                fontWeight: 400,
                letterSpacing: 'clamp(0.18em, 0.5vw, 0.3em)',
                textTransform: 'uppercase',
                color: '#1C150D',
              }}
            >
              {WEDDING_INFO.blessingHeading}
            </p>
          </MaskedLineReveal>

          <div style={{ margin: '1.35rem auto' }}>
            <OrnamentalDivider tone="ink" />
          </div>

          <MaskedLineReveal delay={0.14}>
            <p
              style={{
                margin: '0 auto clamp(2.5rem, 6vw, 4.25rem)',
                maxWidth: '620px',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.3rem, 3vw, 2rem)',
                fontWeight: 500,
                lineHeight: 1.45,
                color: '#2A1F14',
              }}
            >
              {WEDDING_INFO.blessingBody}
            </p>
          </MaskedLineReveal>

          {/* BRIDE */}
          <MaskedLineReveal delay={0.18}>
            <p
              style={{
                margin: '0 0 0.5rem',
                fontFamily: 'var(--font-aboreto)',
                fontSize: '0.82rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: '#3B2814',
              }}
            >
              BRIDE
            </p>
          </MaskedLineReveal>

          <StaggeredLetters
            as="h1"
            text={WEDDING_INFO.bride}
            delay={0.12}
            stagger={0.03}
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.45rem, 7.2vw, 5.2rem)',
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: '0.01em',
              color: '#1C150D',
              textShadow: '0 1px 0 rgba(255, 240, 200, 0.45)',
            }}
          />

          {/* Ornamental AND */}
          <div
            style={{
              margin: 'clamp(1.5rem, 4vw, 2.5rem) auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.1rem',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                height: '1px',
                width: 'clamp(36px, 10vw, 100px)',
                background: 'linear-gradient(90deg, transparent, #2A1F14)',
              }}
            />
            <motion.span
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.8 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.2, ease: CINEMATIC_EASE }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.25rem, 2.6vw, 1.75rem)',
                fontStyle: 'italic',
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: '#2A1F14',
              }}
            >
              AND
            </motion.span>
            <span
              aria-hidden="true"
              style={{
                height: '1px',
                width: 'clamp(36px, 10vw, 100px)',
                background: 'linear-gradient(90deg, #2A1F14, transparent)',
              }}
            />
          </div>

          {/* GROOM */}
          <MaskedLineReveal delay={0.15}>
            <p
              style={{
                margin: '0 0 0.5rem',
                fontFamily: 'var(--font-aboreto)',
                fontSize: '0.82rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: '#3B2814',
              }}
            >
              GROOM
            </p>
          </MaskedLineReveal>

          <StaggeredLetters
            as="h2"
            text={WEDDING_INFO.groom}
            delay={0.22}
            stagger={0.038}
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.45rem, 7.2vw, 5.2rem)',
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: '0.02em',
              color: '#1C150D',
              textShadow: '0 1px 0 rgba(255, 240, 200, 0.45)',
            }}
          />
        </div>
      </section>

      {/* Boundary Glider #1 (Replaces Ship #1): Thanjavur Temple Chariot bridging Ochre -> Cool Slate Stone */}
      <BoundaryGlider
        src="/images/thanjavur-chariot.webp"
        alt="Carved wooden and antique-gold Thanjavur Temple Chariot adorned with jasmine and marigold garlands"
        topClass="chapter-ochre"
        bottomClass="chapter-stone"
        width={750}
        height={1000}
        maxWidth="clamp(230px, 52vw, 340px)"
      />
    </>
  );
};
