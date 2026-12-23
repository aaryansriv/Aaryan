'use client';

import { useEffect, useRef, useState } from 'react';

const AUDIO_SRC = '/amplify_music-jazz-cafe-music-neon-drizzle-337650.mp3';
const DEFAULT_VOLUME = 0.32;

export default function BackgroundAudio() {
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME;
    audio.loop = true;

    const tryPlay = () => {
      if (userMutedRef.current || !audioRef.current) return;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    };

    // Attempt immediate autoplay
    tryPlay();

    // Unlock audio on the first user gesture if autoplay was blocked
    const unlockOnGesture = (e) => {
      if (e.target?.closest?.('.audio-toggle-btn')) return;
      if (userMutedRef.current) return;
      if (audioRef.current && audioRef.current.paused) {
        tryPlay();
      }
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.muted) {
      userMutedRef.current = true;
      audio.muted = true;
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      audio.muted = false;
      audio.volume = DEFAULT_VOLUME;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />
      <button
        type="button"
        className={`audio-toggle-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute background music' : 'Unmute background music'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Mute ambient audio' : 'Play ambient audio'}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
            <line x1="22" y1="9" x2="16" y2="15" />
            <line x1="16" y1="9" x2="22" y2="15" />
          </svg>
        )}
      </button>
    </>
  );
}
