import { useCallback, useEffect, useRef, useState } from "react";

/** Background music, off until someone asks for it. Nothing downloads before that. */
export function useAmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  const toggle = useCallback(async () => {
    if (!audioRef.current) {
      const audio = new Audio("/audio/portfolio-ambient.mp3");
      audio.loop = true;
      audio.volume = 0.035;
      audio.addEventListener("play", () => setIsPlaying(true));
      audio.addEventListener("pause", () => setIsPlaying(false));
      audioRef.current = audio;
    }

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      audioRef.current.pause();
    }
  }, []);

  return { isPlaying, toggle };
}
