import { useRef, useState } from "react";

import { PlayIcon } from "@/components/icons";
import { largestFile } from "@/components/Picture";

interface ClipProps {
  /** Path without the extension. Each clip needs a .webm and a .mp4 in public/media. */
  src: string;
  poster: string;
  alt: string;
}

/** A short silent film clip. It plays when pressed, and pressing again pauses it. */
export function Clip({ src, poster, alt }: ClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      video.play().catch(() => setHasFailed(true));
    } else {
      video.pause();
    }
  };

  return (
    <button
      className="clip"
      type="button"
      onClick={toggle}
      aria-label={`${isPlaying ? "Pause" : "Play"} clip: ${alt}`}
      disabled={hasFailed}
    >
      <video
        ref={videoRef}
        poster={largestFile(poster)}
        preload="none"
        muted
        playsInline
        width={1280}
        height={720}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={(event) => {
          event.currentTarget.load();
          setIsPlaying(false);
        }}
      >
        <source src={`${src}.webm`} type="video/webm" />
        {/* The browser reports a failure on the last source it tried. */}
        <source src={`${src}.mp4`} type="video/mp4" onError={() => setHasFailed(true)} />
      </video>
      {isPlaying ? null : (
        <span className="clip__play">
          {hasFailed ? "This clip didn’t load" : <PlayIcon />}
        </span>
      )}
    </button>
  );
}
