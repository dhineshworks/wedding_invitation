import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_INFO } from '../../data/wedding';
import {
  BoundaryGlider,
  MaskedLineReveal,
  OrnamentalDivider,
  ThanjavurCrest,
} from '../motion/CinematicPrimitives';

export const Scene05VenueReveal: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <section
        id="scene-venue"
        aria-label="Wedding Venue"
        className="chapter-teakwood"
        style={{
          position: 'relative',
          color: 'var(--color-warm-white)',
          padding: 'clamp(4.5rem, 10vw, 8rem) 1.25rem clamp(3.5rem, 8vw, 6.5rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Thanjavur Chola Mandapam Pillars & Vimana Atmospheric Backdrop */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
          }}
        >
          <picture style={{ display: 'block', width: '100%', height: '100%' }}>
            <source
              media="(max-width: 768px)"
              srcSet="/images/thanjavur-pillars-mobile.webp"
              type="image/webp"
            />
            <img
              src="/images/thanjavur-pillars.webp"
              alt=""
              loading="lazy"
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                opacity: 0.34,
              }}
            />
          </picture>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 42%, rgba(112, 45, 50, 0.68) 0%, rgba(44, 24, 9, 0.92) 78%)',
            }}
          />
        </div>

        <div
          style={{ position: 'relative', zIndex: 2, maxWidth: '740px', width: '100%' }}
        >
          <ThanjavurCrest tone="light" />

          <MaskedLineReveal>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-secondary)',
                fontSize: 'clamp(0.88rem, 2.2vw, 1.1rem)',
                fontWeight: 600,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#d9b66a',
              }}
            >
              {WEDDING_INFO.venueHeading}
            </p>
          </MaskedLineReveal>

          {/* Animated Location Pin */}
          <div
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '72px',
              height: '72px',
              margin: '1.75rem auto 1.35rem',
            }}
          >
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.55, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '9999px',
                  border: '1px solid rgba(176, 138, 74, 0.55)',
                }}
              />
            )}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '9999px',
                background: 'rgba(56, 32, 12, 0.72)',
                border: '1px solid rgba(176, 138, 74, 0.65)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#d9b66a',
              }}
            >
              <MapPin size={24} strokeWidth={1.75} aria-hidden="true" />
            </motion.div>
          </div>

          {/* Venue Title */}
          <MaskedLineReveal delay={0.1}>
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-primary)',
                fontSize: 'clamp(1.65rem, 4.6vw, 3.1rem)',
                fontWeight: 600,
                lineHeight: 1.24,
                color: '#fffcf6',
                textShadow: '0 2px 16px rgba(24, 12, 4, 0.55)',
              }}
            >
              {WEDDING_INFO.venueNameLine1}
              <br />
              <span style={{ color: '#d9b66a' }}>{WEDDING_INFO.venueNameLine2}</span>
            </h2>
          </MaskedLineReveal>

          <MaskedLineReveal delay={0.18}>
            <p
              style={{
                margin: '0.9rem 0 0',
                fontFamily: 'var(--font-secondary)',
                fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                fontWeight: 500,
                letterSpacing: '0.06em',
                color: 'rgba(255, 253, 248, 0.92)',
              }}
            >
              {WEDDING_INFO.venueLocation}
            </p>
          </MaskedLineReveal>

          <div style={{ margin: '1.65rem auto' }}>
            <OrnamentalDivider tone="light" />
          </div>

          <p
            style={{
              margin: '0 0 2.25rem',
              fontFamily: 'var(--font-secondary)',
              fontSize: 'clamp(0.84rem, 2vw, 0.94rem)',
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(245, 227, 168, 0.95)',
            }}
          >
            {WEDDING_INFO.timeRange}
          </p>

          {/* Concentric Double-Circle Target Ring CTA + Exact Location Link */}
          <a
            href={WEDDING_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="concentric-cta"
          >
            <span className="concentric-cta-rings" aria-hidden="true">
              <MapPin size={20} strokeWidth={1.6} color="#d9b66a" />
            </span>
            <span className="concentric-cta-pill">
              <span>{WEDDING_INFO.mapsCta}</span>
              <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {/* Boundary Glider #3: Golden Thanjavur Chariot bridging Deep Teakwood -> Midnight Starry Night */}
      <BoundaryGlider
        src="/images/thanjavur-chariot.webp"
        alt=""
        topClass="chapter-teakwood"
        bottomClass="chapter-starry-night"
        width={750}
        height={1000}
        maxWidth="clamp(220px, 50vw, 325px)"
      />
    </>
  );
};