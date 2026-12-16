"use client";

import { useRef, useState, useCallback, useEffect } from "react";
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
  poster = "/images/Hero/hero-image.jpg",
  className = "",
  overlayClassName = "",
  muted: initialMuted = true,
  showControls = true,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(true);
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [isLoading, setIsLoading] = useState(true);

  const [playbackError, setPlaybackError] = useState(false);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      return;
    }

    setPlaybackError(false);
    if (video.error) video.load();
    try {
      await video.play();
    } catch {
      setIsPaused(true);
      setPlaybackError(true);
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
    setPlaybackError(false);
  }, []);

  const handleError = useCallback(() => {
    setIsLoading(false);
    setIsPaused(true);
    setPlaybackError(true);
  }, []);

  const handleVolumeChange = useCallback(() => {
    const video = videoRef.current;
    if (video) setIsMuted(video.muted);
  }, []);

  // Les événements média peuvent survenir avant l'hydratation React : on
  // synchronise l'état du lecteur directement sur l'élément natif.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loadingEvents = ["loadstart", "loadedmetadata", "loadeddata", "canplay", "error"];
    const syncLoading = () => setIsLoading(video.readyState < 2);

    syncLoading();
    loadingEvents.forEach((event) => video.addEventListener(event, syncLoading));
    return () => {
      loadingEvents.forEach((event) => video.removeEventListener(event, syncLoading));
    };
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
        onError={handleError}
        onVolumeChange={handleVolumeChange}
      >
        {sources.map((source, index) => (
          <source
            key={source.src}
            src={source.src}
            type={source.type}
            onError={index === sources.length - 1 ? handleError : undefined}
          />
        ))}
      </video>

      {/* Loading spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink/60 backdrop-blur-sm">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
        </div>
      )}

      {overlayClassName && <div className={`${overlayClassName} pointer-events-none`} />}

      {playbackError && (
        <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/85 p-6 text-center backdrop-blur-sm">
          <p className="text-sm text-cream">La lecture n’a pas pu démarrer.</p>
          <button type="button" onClick={togglePlay} className="btn btn-gold">
            <Play size={16} /> Réessayer
          </button>
        </div>
      )}

      {/* Gros bouton de lecture : rend la lecture évidente au premier regard. */}
      {showControls && !playbackError && !isLoading && isPaused && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Lire la vidéo"
          className="absolute inset-0 z-10 flex items-center justify-center transition-colors hover:bg-ink/15"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/45 bg-ink/75 text-gold shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 hover:scale-105">
            <Play size={26} className="ml-0.5" fill="currentColor" />
          </span>
        </button>
      )}

      {showControls && !playbackError && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-ink/80 backdrop-blur-md transition-colors hover:bg-gold/20"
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
            className="flex items-center gap-2 rounded-full border border-gold/30 bg-ink/80 px-4 py-2 backdrop-blur-md transition-colors hover:bg-gold/20"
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
