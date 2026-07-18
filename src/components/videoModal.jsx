import React, { useEffect, useRef, useState } from "react";

export default function VideoModal({ videos, startAt, onClose }) {
  const [index, setIndex] = useState(startAt);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentVideo = videos[index];

  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);

    const v = videoRef.current;
    if (!v) return;

    v.currentTime = 0;
    v.play().catch(() => {});
  }, [index]);

  function next() {
    if (index < videos.length - 1) setIndex((p) => p + 1);
  }

  function prev() {
    if (index > 0) setIndex((p) => p - 1);
  }

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;

    if (isPlaying) v.pause();
    else v.play().catch(() => {});

    setIsPlaying((p) => !p);
  }

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;

    v.muted = !isMuted;
    setIsMuted((p) => !p);
  }

  function handleTimeUpdate() {
    const v = videoRef.current;
    if (!v) return;

    const duration = v.duration || 1;
    setProgress((v.currentTime / duration) * 100);
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl h-[80vh] rounded-3xl bg-gradient-to-br from-zinc-950 to-zinc-900 shadow-2xl border border-white/10 overflow-hidden"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-2xl bg-white/90 px-4 py-2 text-sm font-bold text-black hover:bg-white transition"
        >
          ✖ Close
        </button>

        {/* Left button */}
        <button
          onClick={prev}
          disabled={index === 0}
          className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-2xl text-white text-xl bg-white/10 
          ${index === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-white/20"}`}
        >
          ◀
        </button>

        {/* Right button */}
        <button
          onClick={next}
          disabled={index === videos.length - 1}
          className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-2xl text-white text-xl bg-white/10 
          ${
            index === videos.length - 1
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-white/20"
          }`}
        >
          ▶
        </button>

        {/* Video Area */}
        <div className="relative h-full w-full flex items-center justify-center">
          <video
            ref={videoRef}
            src={currentVideo.videoUrl}
            className="h-full w-full object-contain bg-black"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onTimeUpdate={handleTimeUpdate}
          />

          {/* Progress bar */}
          <div className="absolute left-6 right-6 top-5 h-2 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-white"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Controls */}
          <div className="absolute bottom-5 left-5 flex gap-2 z-20">
            <button
              onClick={togglePlay}
              className="rounded-2xl bg-white/15 px-5 py-2 text-sm font-semibold text-white border border-white/10 backdrop-blur-md hover:bg-white/20"
            >
              {isPlaying ? "⏸ Pause" : "▶ Play"}
            </button>

            <button
              onClick={toggleMute}
              className="rounded-2xl bg-white/15 px-5 py-2 text-sm font-semibold text-white border border-white/10 backdrop-blur-md hover:bg-white/20"
            >
              {isMuted ? "🔇 Muted" : "🔊 Sound"}
            </button>
          </div>

          {/* Title */}
          <div className="absolute bottom-5 right-5 rounded-2xl bg-black/40 px-4 py-2 text-sm font-semibold text-white border border-white/10 z-20">
            {currentVideo.title}
          </div>
        </div>
      </div>
    </div>
  );
}
