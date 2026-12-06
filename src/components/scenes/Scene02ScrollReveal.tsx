import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CINEMATIC_EASE,
  DeckledParchmentEdge,
  FloatingPetals,
} from '../motion/CinematicPrimitives';

export const Scene02ScrollReveal: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="scene-scroll-reveal"
      aria-label="Thanjavur Botanical Garden"
      style={{
        position: 'relative',
        backgroundColor: '#d9dfd0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <FloatingPetals />

      {/* Full-bleed Painterly Botanical Garden with Flanking Trees, Toranam Arch & Peacock */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 'clamp(420px, 68vw, 760px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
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
            alt="Vintage painterly botanical garden with symmetrical blossom trees, mango-leaf toranam arch, wildflowers, and a royal peacock"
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

        {/* Central Clearing: Sacred Thanjavur Kalasam & Hammered Brass Uruli */}
        <div
          className="meadow-artifacts-row"
          style={{
            position: 'relative',
            zIndex: 3,
            padding: 'clamp(5.5rem, 12vw, 9rem) 1.25rem clamp(3.5rem, 8vw, 6rem)',
          }}
        >
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.94 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.95, ease: CINEMATIC_EASE }}
            style={{ width: 'clamp(100px, 23vw, 155px)' }}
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
                filter: 'drop-shadow(0 14px 22px rgba(26, 38, 22, 0.25))',
              }}
            />
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.94 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.95, delay: 0.14, ease: CINEMATIC_EASE }}
            style={{ width: 'clamp(125px, 28vw, 190px)' }}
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
                filter: 'drop-shadow(0 14px 22px rgba(26, 38, 22, 0.25))',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Deckled / Torn Parchment Transition Edge into Warm Ochre */}
      <div style={{ position: 'relative', zIndex: 4, width: '100%' }}>
        <DeckledParchmentEdge fillColor="#c88f36" />
      </div>
    </section>
  );
};
