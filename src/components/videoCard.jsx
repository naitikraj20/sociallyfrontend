import React, { useEffect, useRef, useState } from "react";
import { likeVideo, shareVideo } from "../api";

export default function VideoCard({ video, onOpen, isMuted: propIsMuted, onMuteToggle }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [localIsMuted, setLocalIsMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const isMuted = propIsMuted !== undefined ? propIsMuted : localIsMuted;

  const [likes, setLikes] = useState(video.likes);
  const [shares, setShares] = useState(video.shares);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    if (isVisible) v.play().catch(() => {});
    else v.pause();
  }, [isVisible]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  function toggleMute(e) {
    e.stopPropagation();
    if (onMuteToggle) {
      onMuteToggle();
    } else {
      setLocalIsMuted((p) => !p);
    }
  }

  async function handleLike(e) {
    e.stopPropagation();
    setLikes((p) => p + 1);
    await likeVideo(video.id);
  }

  async function handleShare(e) {
    e.stopPropagation();
    setShares((p) => p + 1);
    await shareVideo(video.id);

    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: "Check this video!",
          url: window.location.href,
        });
      } catch {}
    } else {
      alert("Shared (dummy API)");
    }
  }

  return (
    <div
      ref={containerRef}
      onClick={onOpen}
      className="group relative h-[340px] w-[210px] overflow-hidden rounded-3xl border border-gray-200 bg-gray-100 shadow-sm cursor-pointer transition hover:-translate-y-1 hover:shadow-xl"
    >
      {isLoading && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/30 text-white font-semibold">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            Loading...
          </div>
        </div>
      )}

      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={video.videoUrl}
        muted={isMuted}
        loop
        playsInline
        preload="none"
        onLoadedData={() => setIsLoading(false)}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-95" />

      <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
        <p className="text-white font-semibold text-sm line-clamp-1">
          {video.title}
        </p>

        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={handleLike}
            className="rounded-2xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white border border-white/10 backdrop-blur-md hover:bg-white/20"
          >
            ❤️ {likes}
          </button>

          <button
            onClick={handleShare}
            className="rounded-2xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white border border-white/10 backdrop-blur-md hover:bg-white/20"
          >
            🔗 {shares}
          </button>

          <button
            onClick={toggleMute}
            className="ml-auto rounded-2xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white border border-white/10 backdrop-blur-md hover:bg-white/20"
          >
            {isMuted ? "🔇" : "🔊"}
          </button>
        </div>
      </div>
    </div>
  );
}
