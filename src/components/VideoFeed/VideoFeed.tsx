"use client";

import { useCallback, useEffect, useState } from "react";
import { VideoPlayer, FeedVideo } from "./VideoPlayer";

export interface VideoRecommendation {
  vin: string;
  fitScore: number;
}

export interface VideoItem extends FeedVideo {
  recommendations: VideoRecommendation[];
}

interface VideoFeedProps {
  videos: VideoItem[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onToggleSave: (vin: string) => void;
  isSaved: (vin: string) => boolean;
}

export function VideoFeed({
  videos,
  currentIndex,
  onIndexChange,
  onToggleSave,
  isSaved,
}: VideoFeedProps) {
  const [isThrottled, setIsThrottled] = useState(false);

  const goToIndex = useCallback(
    (next: number) => {
      const length = videos.length;
      const normalized = (next + length) % length;
      onIndexChange(normalized);
    },
    [onIndexChange, videos.length],
  );

  const handleAdvance = useCallback(
    (direction: "next" | "prev") => {
      if (isThrottled) return;
      setIsThrottled(true);
      goToIndex(direction === "next" ? currentIndex + 1 : currentIndex - 1);
      setTimeout(() => setIsThrottled(false), 300);
    },
    [currentIndex, goToIndex, isThrottled],
  );

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY > 10) handleAdvance("next");
      if (event.deltaY < -10) handleAdvance("prev");
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        handleAdvance("next");
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        handleAdvance("prev");
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [handleAdvance]);

  const activeVideo = videos[currentIndex];
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/explore?v=${activeVideo.id}`
      : "/explore";

  return (
    <div className="flex h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden bg-transparent">
      <div
        key={activeVideo.id}
        className="w-full max-w-[700px] scale-100 animate-[fadeIn_220ms_ease-out] px-2"
      >
        <VideoPlayer
          key={activeVideo.id}
          video={activeVideo}
          isSaved={
            activeVideo.vin
              ? isSaved(activeVideo.vin)
              : isSaved(activeVideo.recommendations[0]?.vin ?? "")
          }
          onToggleSave={(vin) => onToggleSave(vin)}
          shareUrl={shareUrl}
          saveVin={
            activeVideo.vin ?? activeVideo.recommendations[0]?.vin ?? undefined
          }
        />
      </div>
    </div>
  );
}
