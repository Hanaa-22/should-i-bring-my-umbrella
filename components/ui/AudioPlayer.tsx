'use client';
import { useEffect, useRef } from 'react';

interface AudioPlayerProps {
  src: string;
  loop?: boolean;
  volume?: number;
  play: boolean;
}

export default function AudioPlayer({ src, loop = false, volume = 0.1, play }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    
    audioRef.current.volume = volume;
    
    if (play) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    } else {
      audioRef.current.pause();
    }
  }, [play, volume]);

  return (
    <audio ref={audioRef} loop={loop} preload="auto">
      <source src={src} type="audio/mp3" />
    </audio>
  );
}