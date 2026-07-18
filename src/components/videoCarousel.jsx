import React, { useMemo, useState } from "react";
import VideoCard from "./videoCard";
import VideoModal from "./videoModal";

export default function VideoCarousel({ videos }) {
  const [startIndex, setStartIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [unmutedVideoId, setUnmutedVideoId] = useState(null);

  // Desktop windowing (only for md+)
  const WINDOW_SIZE_DESKTOP = 6;

  const visibleVideos = useMemo(() => {
    return videos.slice(startIndex, startIndex + WINDOW_SIZE_DESKTOP);
  }, [videos, startIndex]);

  const canPrev = startIndex > 0;
  const canNext = startIndex + WINDOW_SIZE_DESKTOP < videos.length;

  function prev() {
    if (!canPrev) return;
    setStartIndex((p) => Math.max(0, p - 2));
  }

  // Next
  function next() {
    if (!canNext) return;
    setStartIndex((p) => p + 2);
  }

  function handleMuteToggle(videoId) {
    setUnmutedVideoId((prevId) => (prevId === videoId ? null : videoId));
  }

  return (
    <>
      <div className="w-full rounded-3xl border border-gray-200 bg-white/70 shadow-sm p-3 sm:p-4 backdrop-blur-md">
        {/*  MOBILE VIEW (scroll) */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-2 scroll-smooth md:hidden">
          {videos.map((video, idx) => (
            <div key={video.id} className="shrink-0">
              <VideoCard
                video={video}
                onOpen={() => setOpenIndex(idx)}
                isMuted={openIndex !== null || unmutedVideoId !== video.id}
                onMuteToggle={() => handleMuteToggle(video.id)}
              />
            </div>
          ))}
        </div>

        {/*  DESKTOP VIEW (buttons + windowing) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={prev}
            disabled={!canPrev}
            className={`h-11 w-11 shrink-0 rounded-2xl border border-gray-200 bg-white shadow-sm transition 
            ${canPrev ? "hover:bg-gray-50" : "opacity-40 cursor-not-allowed"}`}
          >
            ◀
          </button>

          <div className="flex w-full gap-4 overflow-hidden py-2">
            {visibleVideos.map((video, idx) => (
              <VideoCard
                key={video.id}
                video={video}
                onOpen={() => setOpenIndex(startIndex + idx)}
                isMuted={openIndex !== null || unmutedVideoId !== video.id}
                onMuteToggle={() => handleMuteToggle(video.id)}
              />
            ))}
          </div>

          <button
            onClick={next}
            disabled={!canNext}
            className={`h-11 w-11 shrink-0 rounded-2xl border border-gray-200 bg-white shadow-sm transition 
            ${canNext ? "hover:bg-gray-50" : "opacity-40 cursor-not-allowed"}`}
          >
            ▶
          </button>
        </div>
      </div>

      {/*  Modal */}
      {openIndex !== null && (
        <VideoModal
          videos={videos}
          startAt={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
