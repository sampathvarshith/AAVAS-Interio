"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title: string;
  badge?: string;
  aspectClass?: string;
  autoPlayLoop?: boolean;
}

export function VideoPlayer({
  src,
  poster,
  title,
  badge,
  aspectClass = "aspect-[9/16]",
  autoPlayLoop = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlayLoop);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onTimeUpdate = () => {
      if (v.duration > 0) {
        setProgress((v.currentTime / v.duration) * 100);
      }
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * v.duration;
    setProgress(pct);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void el.requestFullscreen();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`group relative w-full overflow-hidden bg-[var(--bg-dark)] ${aspectClass}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={isMuted}
        loop={autoPlayLoop}
        autoPlay={autoPlayLoop}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        aria-label={title}
        className="h-full w-full cursor-pointer object-cover"
      />

      {badge && (
        <div className="pointer-events-none absolute left-3 top-3 bg-[var(--bg-dark)]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[var(--ink-light)] uppercase">
          {badge}
        </div>
      )}

      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center border border-white/50 bg-[var(--bg-dark)]/70 text-white transition-transform duration-300 hover:scale-105"
        >
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 pb-3 pt-8 text-white">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="flex h-7 w-7 items-center justify-center bg-white/15 transition hover:bg-[var(--accent)]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={progress}
            onChange={handleSeek}
            aria-label="Video progress"
            className="h-1 flex-1 cursor-pointer appearance-none bg-white/30 accent-[var(--accent-light)]"
          />

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex h-7 w-7 items-center justify-center bg-white/15 transition hover:bg-white/25"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="flex h-7 w-7 items-center justify-center bg-white/15 transition hover:bg-white/25"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
