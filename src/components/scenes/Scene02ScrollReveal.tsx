import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CINEMATIC_EASE,
  DeckledParchmentEdge,
  MaskedLineReveal,
  OrnamentalDivider,
} from '../motion/CinematicPrimitives';

export const Scene02ScrollReveal: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="scene-scroll-reveal"
      aria-label="Invitation Reveal"
      style={{
        position: 'relative',
        backgroundColor: '#f7f3ea',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Hanging marigold garland across the top */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 'clamp(120px, 18vw, 220px)',
          zIndex: 4,
          pointerEvents: 'none',
        }}
      >
        {shouldReduceMotion ? (
          <div
            style={{
              width: '100%',
              height: '100%',
              background:
                'url("/images/floral-garland.webp") repeat-x center / contain',
            }}
          />
        ) : (
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '100%',
              height: '100%',
              background:
                'url("/images/floral-garland.webp") repeat-x center / contain',
            }}
          />
        )}
      </div>

      {/* Lush botanical garden backdrop — hanging garlands, kalasam, uruli, peacock */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 'clamp(520px, 72vw, 820px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <picture
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        >
          <source
            media="(max-width: 768px)"
            srcSet="/images/meenaya-meadow-mobile.webp"
            type="image/webp"
          />
          <img
            src="/images/meenaya-meadow.webp"
            alt="Vintage painterly botanical garden with blossom trees, hanging marigold garlands, sacred brass kalasam, uruli with lotus blossoms, and a royal peacock"
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
            }}
          />
        </picture>

        {/* Central Clearing: Relatable Wedding Message + Sacred Kalasam & Hammered Brass Uruli */}
        <div
          style={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: 'clamp(9rem, 18vw, 13.5rem) 1.25rem clamp(3.5rem, 7vw, 5.5rem)',
            maxWidth: '720px',
            width: '100%',
          }}
        >
          <div
            style={{
              padding: 'clamp(1.25rem, 3vw, 2rem) clamp(1.25rem, 4vw, 2.5rem)',
              background:
                'radial-gradient(ellipse at center, rgba(250, 246, 238, 0.86) 0%, rgba(250, 246, 238, 0.5) 60%, transparent 82%)',
            }}
          >
            <MaskedLineReveal>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-aboreto)',
                  fontSize: 'clamp(0.75rem, 1.8vw, 0.92rem)',
                  fontWeight: 400,
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: '#7a4f16',
                }}
              >
                A SACRED UNION
              </p>
            </MaskedLineReveal>

            <MaskedLineReveal delay={0.1}>
              <h2
                style={{
                  margin: '0.65rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.55rem, 3.8vw, 2.65rem)',
                  fontWeight: 600,
                  lineHeight: 1.22,
                  letterSpacing: '0.03em',
                  color: '#221a11',
                }}
              >
                Two Hearts, One Sacred Promise
              </h2>
            </MaskedLineReveal>

            <div style={{ margin: '1rem auto' }}>
              <OrnamentalDivider tone="gold" />
            </div>

            <MaskedLineReveal delay={0.18}>
              <p
                style={{
                  margin: '0 auto',
                  maxWidth: '540px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.08rem, 2.3vw, 1.38rem)',
                  fontStyle: 'italic',
                  lineHeight: 1.65,
                  color: '#2c2216',
                }}
              >
                As the temple bells chime and the sacred lamps are lit, two families come together in
                joy, tradition, and love to celebrate the beginning of forever.
              </p>
            </MaskedLineReveal>
          </div>

          <div className="meadow-artifacts-row" style={{ marginTop: 'clamp(1.25rem, 3vw, 2rem)' }}>
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 30, scale: 0.92 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: CINEMATIC_EASE }}
              style={{ width: 'clamp(100px, 22vw, 155px)' }}
            >
              <img
                src="/images/thanjavur-kalasam.webp"
                alt="Traditional South Indian brass Poorna Kumbham wedding Kalasam with mango leaves and jasmine"
                width={600}
                height={800}
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: 'auto',
                  filter: 'drop-shadow(0 16px 28px rgba(26, 38, 22, 0.3))',
                }}
              />
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 30, scale: 0.92 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.18, ease: CINEMATIC_EASE }}
              style={{ width: 'clamp(120px, 26vw, 180px)' }}
            >
              <img
                src="/images/thanjavur-uruli.webp"
                alt="Traditional hammered brass Uruli bowl with floating pink and white lotus, jasmine, and marigold blossoms"
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: 'auto',
                  filter: 'drop-shadow(0 16px 28px rgba(26, 38, 22, 0.3))',
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Deckled / Torn Parchment Transition Edge into Warm Ochre */}
      <div style={{ position: 'relative', zIndex: 4, width: '100%' }}>
        <DeckledParchmentEdge fillColor="#c88f36" />
      </div>
    </section>
  );
};
