import React, { useRef } from 'react';
import { motion, MotionValue, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StaggeredLettersProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

/**
 * Splits text by words and characters for staggered cinematic letter reveals,
 * while preserving clean accessibility via aria-label on the container.
 */
export const StaggeredLetters: React.FC<StaggeredLettersProps> = ({
  text,
  className = '',
  style,
  delay = 0.08,
  stagger = 0.03,
  as: Tag = 'h2',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  let charIndex = 0;

  return (
    <Tag className={className} style={style} aria-label={text}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          aria-hidden="true"
          style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
        >
          {Array.from(word).map((char, cIdx) => {
            const currentIdx = charIndex++;
            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.72,
                  delay: delay + currentIdx * stagger,
                  ease: CINEMATIC_EASE,
                }}
                style={{ display: 'inline-block' }}
              >
                {char}
              </motion.span>
            );
          })}
          {wIdx < words.length - 1 ? (
            <span aria-hidden="true" style={{ display: 'inline-block', width: '0.26em' }}>
              {'\u00A0'}
            </span>
          ) : null}
        </span>
      ))}
    </Tag>
  );
};

interface MaskedLineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Editorial film-title reveal where text glides cleanly upward out of a clipped mask.
 */
export const MaskedLineReveal: React.FC<MaskedLineRevealProps> = ({
  children,
  delay = 0,
  className = '',
  style,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.05 });

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <div ref={wrapperRef} style={{ overflow: 'hidden', display: 'block' }}>
      <motion.div
        className={className}
        style={style}
        initial={{ y: '100%', opacity: 0 }}
        animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.85, delay, ease: CINEMATIC_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ScrubbedWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const ScrubbedWord: React.FC<ScrubbedWordProps> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return (
    <motion.span style={{ opacity, display: 'inline-block', marginRight: '0.26em' }}>
      {word}
    </motion.span>
  );
};

interface ScrubbedQuoteProps {
  text: string;
  style?: React.CSSProperties;
}

/**
 * Scroll-scrubbed word-by-word opacity reveal (0.28 -> 1.0) as the paragraph enters view.
 */
export const ScrubbedQuote: React.FC<ScrubbedQuoteProps> = ({ text, style }) => {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'center 0.52'],
  });

  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <p style={style}>{text}</p>;
  }

  return (
    <p ref={containerRef} style={style}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.5 / words.length);
        return (
          <ScrubbedWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

interface BoundaryGliderProps {
  src: string;
  alt: string;
  topClass: string;
  bottomClass: string;
  width?: number;
  height?: number;
  maxWidth?: string;
}

/**
 * Replaces the ship transition in meenaya-2:
 * A Thanjavur ceremonial centerpiece that glides diagonally from bottom-right
 * toward center on scroll, physically bridging the horizontal seam between two tonal chapters.
 */
export const BoundaryGlider: React.FC<BoundaryGliderProps> = ({
  src,
  alt,
  topClass,
  bottomClass,
  width = 800,
  height = 1000,
  maxWidth = 'clamp(220px, 46vw, 340px)',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 0.55, 1], ['22%', '0%', '-10%']);
  const y = useTransform(scrollYProgress, [0, 0.55, 1], ['16%', '0%', '-8%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1, 0.96]);

  return (
    <div
      ref={ref}
      aria-hidden={alt === ''}
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0.5rem 1rem',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        className={topClass}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', zIndex: 0 }}
      />
      <div
        aria-hidden="true"
        className={bottomClass}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', zIndex: 0 }}
      />
      <motion.div
        style={{
          position: 'relative',
          zIndex: 1,
          width: maxWidth,
          x: shouldReduceMotion ? 0 : x,
          y: shouldReduceMotion ? 0 : y,
          scale: shouldReduceMotion ? 1 : scale,
          willChange: 'transform',
        }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          style={{
            width: '100%',
            height: 'auto',
            filter: 'drop-shadow(0 20px 32px rgba(0, 0, 0, 0.28))',
          }}
        />
      </motion.div>
    </div>
  );
};

interface DeckledParchmentEdgeProps {
  fillColor?: string;
}

/**
 * Torn/deckled parchment edge separating the botanical meadow from the warm ochre chapter.
 */
export const DeckledParchmentEdge: React.FC<DeckledParchmentEdgeProps> = ({
  fillColor = '#d19b43',
}) => (
  <div
    aria-hidden="true"
    style={{
      width: '100%',
      lineHeight: 0,
      overflow: 'hidden',
      marginTop: '-2px',
    }}
  >
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      style={{ display: 'block', width: '100%', height: 'clamp(28px, 4.5vw, 56px)' }}
    >
      <path
        d="M0,28 L65,20 L140,34 L220,16 L310,32 L405,18 L495,38 L590,22 L685,36 L780,14 L875,32 L960,20 L1055,36 L1150,18 L1245,34 L1340,22 L1440,30 L1440,64 L0,64 Z"
        fill={fillColor}
      />
    </svg>
  </div>
);

interface OrnamentalDividerProps {
  className?: string;
  tone?: 'gold' | 'light' | 'ink';
}

/**
 * Animated South Indian temple-inspired filigree divider with central lotus motif.
 */
export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = '',
  tone = 'gold',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const strokeColor =
    tone === 'light' ? '#E7C96A' : tone === 'ink' ? '#2B1E10' : '#C9A227';

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: '340px',
        margin: '0 auto',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 320 32" width="100%" height="32" fill="none">
        <motion.path
          d="M8 16H132"
          stroke={strokeColor}
          strokeWidth="1"
          strokeOpacity="0.65"
          initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
        />
        <motion.path
          d="M312 16H188"
          stroke={strokeColor}
          strokeWidth="1"
          strokeOpacity="0.65"
          initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
        />
        <motion.g
          initial={shouldReduceMotion ? undefined : { scale: 0.6, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.25, ease: CINEMATIC_EASE }}
          style={{ transformOrigin: '160px 16px' }}
        >
          <path
            d="M160 4L168 16L160 28L152 16L160 4Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            fill="rgba(201,162,39,0.14)"
          />
          <circle cx="160" cy="16" r="2.6" fill={strokeColor} />
          <circle cx="141" cy="16" r="1.6" fill={strokeColor} fillOpacity="0.8" />
          <circle cx="179" cy="16" r="1.6" fill={strokeColor} fillOpacity="0.8" />
        </motion.g>
      </svg>
    </div>
  );
};

interface SacredMandalaProps {
  size?: string;
  opacity?: number;
  tone?: 'gold' | 'light' | 'ink';
}

/**
 * Slowly rotating Thanjavur Kolam & Lotus Mandala watermark.
 */
export const SacredMandala: React.FC<SacredMandalaProps> = ({
  size = 'min(520px, 92vw)',
  opacity = 0.08,
  tone = 'gold',
}) => {
  const stroke =
    tone === 'light' ? '#E7C96A' : tone === 'ink' ? '#1C150D' : '#A67C1E';
  const petals = Array.from({ length: 12 }, (_, idx) => idx * 30);

  return (
    <div
      aria-hidden="true"
      className="animate-mandala-slow"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: size,
        height: size,
        marginTop: `calc(-0.5 * ${size})`,
        marginLeft: `calc(-0.5 * ${size})`,
        opacity,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none">
        <circle cx="200" cy="200" r="186" stroke={stroke} strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="164" stroke={stroke} strokeWidth="1.2" />
        <circle cx="200" cy="200" r="118" stroke={stroke} strokeWidth="0.9" />
        <circle cx="200" cy="200" r="72" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 5" />
        {petals.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 22C212 52 216 78 200 108C184 78 188 52 200 22Z"
              stroke={stroke}
              strokeWidth="1"
            />
            <path
              d="M200 116C207 132 207 148 200 162C193 148 193 132 200 116Z"
              stroke={stroke}
              strokeWidth="0.9"
            />
            <circle cx="200" cy="14" r="2.2" fill={stroke} />
          </g>
        ))}
      </svg>
    </div>
  );
};

interface ThanjavurCrestProps {
  tone?: 'gold' | 'light' | 'ink';
}

/**
 * Animated Thanjavur temple-arch crest with lotus finial and hanging temple bells.
 */
export const ThanjavurCrest: React.FC<ThanjavurCrestProps> = ({ tone = 'gold' }) => {
  const shouldReduceMotion = useReducedMotion();
  const stroke =
    tone === 'light' ? '#E7C96A' : tone === 'ink' ? '#2B1E10' : '#C9A227';

  return (
    <div
      aria-hidden="true"
      style={{
        width: 'min(240px, 65vw)',
        margin: '0 auto 1rem',
      }}
    >
      <svg viewBox="0 0 240 56" width="100%" height="56" fill="none">
        <motion.path
          d="M16 46C55 46 82 28 120 10C158 28 185 46 224 46"
          stroke={stroke}
          strokeWidth="1.35"
          initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
        />
        <motion.path
          d="M42 50C72 50 94 35 120 20C146 35 168 50 198 50"
          stroke={stroke}
          strokeWidth="0.9"
          strokeOpacity="0.7"
          initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.15, ease: CINEMATIC_EASE }}
        />
        <path d="M120 2L124 10H116L120 2Z" fill={stroke} />
        <circle cx="120" cy="14" r="2.2" fill="#B93822" />
        <circle cx="52" cy="48" r="2.2" fill={stroke} />
        <circle cx="188" cy="48" r="2.2" fill={stroke} />
      </svg>
    </div>
  );
};

interface PetalConfig {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  color: string;
}

const PETALS: PetalConfig[] = [
  { id: 1, leftPercent: 6, size: 12, duration: 13, delay: 0, driftX: 28, color: '#FFF8E7' },
  { id: 2, leftPercent: 16, size: 10, duration: 15, delay: 2.1, driftX: -24, color: '#F5B82E' },
  { id: 3, leftPercent: 27, size: 13, duration: 12, delay: 4.5, driftX: 22, color: '#E07A8B' },
  { id: 4, leftPercent: 39, size: 11, duration: 16, delay: 1.4, driftX: -30, color: '#EA7A24' },
  { id: 5, leftPercent: 52, size: 12, duration: 14, delay: 3.2, driftX: 25, color: '#FFF8E7' },
  { id: 6, leftPercent: 65, size: 10, duration: 13.5, delay: 0.8, driftX: -20, color: '#F5B82E' },
  { id: 7, leftPercent: 77, size: 13, duration: 15.5, delay: 2.8, driftX: 18, color: '#E07A8B' },
  { id: 8, leftPercent: 89, size: 11, duration: 12.5, delay: 5.0, driftX: -26, color: '#EA7A24' },
  { id: 9, leftPercent: 94, size: 9, duration: 14.2, delay: 1.9, driftX: -18, color: '#E7C96A' },
];

/**
 * Lightweight GPU-only floating jasmine, lotus, marigold, and gold-leaf petals.
 */
export const FloatingPetals: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    >
      {PETALS.map((petal) => (
        <motion.span
          key={petal.id}
          initial={{ y: '-10%', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '110%',
            x: [0, petal.driftX, -petal.driftX * 0.5, petal.driftX * 0.3],
            opacity: [0, 0.85, 0.75, 0],
            rotate: [0, 120, 240, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: `${petal.leftPercent}%`,
            width: petal.size,
            height: petal.size * 0.68,
            borderRadius: '70% 30% 65% 35% / 60% 40% 60% 40%',
            backgroundColor: petal.color,
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.12)',
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  );
};
