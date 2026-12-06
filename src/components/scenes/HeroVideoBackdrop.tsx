import React from 'react';

/**
 * Video background component for the hero section.
 * Renders a looping muted hero video when not reducing motion,
 * otherwise renders a static picture fallback.
 */
export const HeroVideoBackdrop: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  if (reducedMotion) {
    return (
      <picture
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <source
          media="(max-width: 768px)"
          srcSet="/images/temple-hero-mobile.webp"
          type="image/webp"
        />
        <img
          src="/images/temple-hero.webp"
          alt="Majestic Dravidian South Indian temple gopuram beneath a sunlit blue sky"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 40%',
          }}
        />
      </picture>
    );
  }

  return (
    <video
      src="/media/hero.webm"
      poster="/media/hero-poster.jpg"
      autoPlay
      muted
      loop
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
      <source media="(video/webm)" srcSet="/media/hero.webm" type="video/webm" />
      <source media="(video/mp4)" srcSet="/media/hero.mp4" type="video/mp4" />
    </video>
  );
};