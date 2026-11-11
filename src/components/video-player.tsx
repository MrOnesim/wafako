"use client";

import { useRef, useState, useCallback } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface VideoPlayerProps {
  sources: Array<{ src: string; type: string }>;
  poster?: string;
  className?: string;
  overlayClassName?: string;
  muted?: boolean;
  showControls?: boolean;
}

export function VideoPlayer({
  sources,
  poster = "/images/hero-image.jpg",
  className = "",
  overlayClassName = "",
  muted: initialMuted = true,
  showControls = true,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(true);
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [isLoading, setIsLoading] = useState(true);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
        setIsPaused(false);
      } else {
        video.pause();
        setIsPaused(true);
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  }, []);

  const handleLoadStart = useCallback(() => {
    setIsLoading(true);
  }, []);

  const handleCanPlay = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handlePause = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handlePlay = useCallback(() => {
    setIsPaused(false);
  }, []);

  return (
    <div className="relative w-full aspect-video">
      <video
        ref={videoRef}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label="Vidéo de présentation"
        className={`absolute inset-0 h-full w-full object-contain bg-black ${className}`}
        onLoadStart={handleLoadStart}
        onCanPlay={handleCanPlay}
        onPause={handlePause}
        onPlay={handlePlay}
      >
        {sources.map((source) => (
          <source key={source.type} src={source.src} type={source.type} />
        ))}
      </video>

      {/* Loading spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0e0a07]/60 backdrop-blur-sm">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
        </div>
      )}

      {overlayClassName && <div className={`${overlayClassName} pointer-events-none`} />}

      {showControls && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-[#0a0705]/80 backdrop-blur-md transition-colors hover:bg-gold/20"
            aria-label={isMuted ? "Activer le son" : "Couper le son"}
          >
            {isMuted ? (
              <VolumeX size={16} className="text-gold" />
            ) : (
              <Volume2 size={16} className="text-gold" />
            )}
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="flex items-center gap-2 rounded-full border border-gold/30 bg-[#0a0705]/80 px-4 py-2 backdrop-blur-md transition-colors hover:bg-gold/20"
            aria-label={isPaused ? "Lire" : "Pause"}
          >
            {isPaused ? (
              <Play size={16} className="text-gold" />
            ) : (
              <Pause size={16} className="text-gold" />
            )}
            <span className="text-[0.62rem] font-bold text-cream/90">
              {isPaused ? "Lecture" : "Pause"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
