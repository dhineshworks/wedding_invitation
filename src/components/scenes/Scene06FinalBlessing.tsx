import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WEDDING_INFO } from '../../data/wedding';
import {
  CINEMATIC_EASE,
  FloatingPetals,
  MaskedLineReveal,
  OrnamentalDivider,
  SacredMandala,
  StaggeredLetters,
  ThanjavurCrest,
} from '../motion/CinematicPrimitives';

type GsapApi = any;

const CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent(`Wedding: ${WEDDING_INFO.coupleDisplay}`) +
  '&dates=20261213T033000Z/20261213T050000Z' +
  '&location=' + encodeURIComponent(`${WEDDING_INFO.venueNameLine1} ${WEDDING_INFO.venueNameLine2}, ${WEDDING_INFO.venueLocation}`);
const SHARE_URL =
  'https://wa.me/?text=' + encodeURIComponent(`You are invited to the wedding of ${WEDDING_INFO.coupleDisplay} https://wedding-invitation-fawn-eta-99.vercel.app`);

/**
 * Final ending scene — premium bride & groom welcome.
 *
 * Warm ivory background with antique-gold Thanjavur detailing.
 * The couple image (bride left, groom right, joined hands in Añjali Mudrā)
 * enters with a GSAP-driven cinematic reveal (upward + scale-in + golden glow
 * + gentle float), followed by the welcome message.
 *
 * Falls back to framer-motion while GSAP is unavailable or reduced motion is on.
 */
export const Scene06FinalBlessing: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [gsapReady, setGsapReady] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setGsapReady(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const mod = await import('gsap');
        const gsap = mod.default ?? mod;
        if (!gsap || cancelled) return;
        const api = gsap as GsapApi;
        if (
          typeof api.from !== 'function' ||
          typeof api.to !== 'function' ||
          typeof api.timeline !== 'function'
        )
          return;
        if (!cancelled) setGsapReady(true);
      } catch {
        setGsapReady(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [shouldReduceMotion]);

  return (
    <footer
      aria-label="Final Blessing"
      style={{
        position: 'relative',
        padding: 'clamp(4.5rem, 10vw, 7rem) 1.25rem clamp(3rem, 8vw, 5rem)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        overflow: 'hidden',
        backgroundColor: '#f5ebdd',
        color: '#302a23',
      }}
    >
      {/* Subtle antique-gold mandala watermark */}
      <SacredMandala size="min(460px, 90vw)" opacity={0.1} tone="gold" />

      {/* Floating jasmine, lotus, marigold & gold-leaf petals */}
      <FloatingPetals />

      {/* Golden ornamental crest above the couple */}
      <motion.div
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1, ease: CINEMATIC_EASE }}
        style={{ position: 'relative', zIndex: 2, marginBottom: '1.5rem' }}
      >
        <ThanjavurCrest tone="gold" />
      </motion.div>

      {/* Couple + golden glow container */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 3,
          width: 'clamp(260px, 60vw, 520px)',
          lineHeight: 0,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 'clamp(280px, 90vw, 560px)',
            height: 'clamp(280px, 90vw, 560px)',
            transform: 'translate(-50%, -50%)',
            background:
              'radial-gradient(circle at 50% 48%, rgba(176, 138, 74, 0.42) 0%, rgba(201, 162, 39, 0.18) 38%, rgba(142, 108, 18, 0.06) 62%, transparent 100%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
            zIndex: 0,
            opacity: gsapReady ? 1 : 0,
            transition: 'opacity 1.2s ease',
          }}
        />
        <motion.div
          initial="apart"
          whileInView="together"
          viewport={{ once: true, amount: 0.5 }}
          style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center' }}
        >
          {(['bride', 'groom'] as const).map((who, i) => (
            <motion.img
              key={who}
              src={`/images/${who}.webp`}
              alt={who === 'bride' ? 'The bride, Aasika Kiruthika' : 'The groom, Saravana'}
              width={720}
              height={1080}
              variants={{
                apart: shouldReduceMotion ? {} : { opacity: 0, x: i ? '60%' : '-60%' },
                together: { opacity: 1, x: i ? '-18%' : '18%' },
              }}
              transition={{ duration: 1.8, ease: CINEMATIC_EASE }}
              style={{ width: '70%', height: 'auto', flexShrink: 0 }}
            />
          ))}
        </motion.div>
      </div>

      {/* Welcome message */}
      <div style={{ position: 'relative', zIndex: 3, maxWidth: '680px', marginTop: 'clamp(2rem, 5vw, 3rem)', marginBottom: 'clamp(2rem, 5vw, 3rem)' }}>
        <MaskedLineReveal>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-secondary)',
              fontSize: 'clamp(1.35rem, 4vw, 2.1rem)',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 600,
              color: '#4b3d2d',
            }}
          >
            {WEDDING_INFO.welcomeHeading}
          </p>
        </MaskedLineReveal>

        <p
          style={{
            margin: '1.1rem 0 0',
            fontFamily: 'var(--font-primary)',
            fontSize: 'clamp(1rem, 2.4vw, 1.4rem)',
            fontStyle: 'italic',
            lineHeight: 1.55,
            color: '#3b2814',
          }}
        >
          {WEDDING_INFO.welcomeBody}
        </p>

        <OrnamentalDivider tone="gold" />

        <StaggeredLetters
          as="h1"
          text={WEDDING_INFO.coupleDisplay}
          delay={0.14}
          stagger={0.03}
          style={{
            margin: 0,
            fontFamily: 'var(--font-primary)',
            fontSize: 'clamp(2.2rem, 7vw, 4.2rem)',
            fontWeight: 600,
            lineHeight: 1.18,
            letterSpacing: '0.02em',
            color: '#1c150d',
          }}
        />

        <p
          style={{
            margin: '1.5rem 0 0',
            fontFamily: 'var(--font-secondary)',
            fontSize: 'clamp(0.88rem, 2.2vw, 1.1rem)',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#4b3d2d',
          }}
        >
          {WEDDING_INFO.welcomeClose}
        </p>

        <p
          style={{
            margin: '1.35rem auto 0',
            maxWidth: '540px',
            fontFamily: 'var(--font-primary)',
            fontSize: 'clamp(1.12rem, 2.5vw, 1.45rem)',
            fontStyle: 'italic',
            fontWeight: 500,
            lineHeight: 1.6,
            color: '#702d32',
          }}
        >
          {WEDDING_INFO.balaWelcome}
        </p>

        <div style={{ marginTop: '1.75rem' }}>
          <a
            href={WEDDING_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-cta-btn"
          >
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
            <span>{WEDDING_INFO.whatsappCta}</span>
            <span className="whatsapp-cta-num">{WEDDING_INFO.whatsappNumberDisplay}</span>
          </a>
        </div>

        <div className="guest-actions">
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">Add to calendar</a>
          <a href={SHARE_URL} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        </div>
      </div>
    </footer>
  );
};

export default Scene06FinalBlessing;