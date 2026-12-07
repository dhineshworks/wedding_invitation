import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Background wedding music player with a floating circular toggle button.
 * Attempts autoplay on mount and seamlessly starts on the first user interaction
 * when browser autoplay policies require a gesture.
 */
export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;

    const tryPlay = async () => {
      if (userPausedRef.current) return;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    void tryPlay();

    const handleFirstGesture = () => {
      if (!userPausedRef.current && audio.paused) {
        void tryPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/media/wedding-music.mp3" loop preload="auto" />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background wedding music' : 'Play background wedding music'}
        aria-pressed={isPlaying}
        className="music-toggle-btn"
      >
        <span className="music-toggle-icon" aria-hidden="true">
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </span>
        <span className="music-toggle-label">{isPlaying ? 'Music On' : 'Play Music'}</span>
      </button>
    </>
  );
};
