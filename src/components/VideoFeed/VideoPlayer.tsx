"use client";

import { useEffect, useRef, useState } from "react";
import { IconButton } from "../UI/IconButton";
import Image from "next/image";

export interface FeedVideo {
  id: string;
  type: "lifestyle" | "inventory";
  title: string;
  videoUrl: string;
  vin?: string;
}

interface VideoPlayerProps {
  video: FeedVideo;
  isSaved: boolean;
  onToggleSave: (vin: string) => void;
  shareUrl?: string;
  saveVin?: string;
}

export function VideoPlayer({
  video,
  isSaved,
  onToggleSave,
  shareUrl = "/explore",
  saveVin,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [errored, setErrored] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    element.muted = muted;
    if (isPlaying) {
      void element.play().catch(() => {});
    } else {
      element.pause();
    }
  }, [isPlaying, muted, video.id]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: "Check out this ride on Explorer Feed",
          url: shareUrl,
        });
      } catch {
        // no-op cancel
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Link copied to clipboard");
    } catch {
      alert("Sharing not available in this browser");
    }
  };

  const targetVin = saveVin ?? video.vin;

  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="relative mx-auto flex max-h-[calc(100vh-120px)] w-full max-w-[700px] items-center justify-center overflow-hidden rounded-[36px] border border-[#1F2937] bg-gradient-to-br from-[#020617] via-[#020824] to-[#020617] shadow-2xl">
        <div className="relative aspect-[4/5] max-h-full max-w-[700px] w-full rounded-[32px] overflow-hidden">
          {!errored ? (
            <video
              key={video.id}
              ref={videoRef}
              src={video.videoUrl}
              className="h-full w-full object-cover"
              autoPlay
              playsInline
              loop
              muted={muted}
              onError={() => setErrored(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-[32px] bg-gradient-to-br from-[#0f172a] to-[#0b1224]">
              <div className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-2 text-sm text-gray-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#EF4444]"
                  fill="currentColor"
                >
                  <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm0 14.75a1.25 1.25 0 1 1 1.25-1.25A1.252 1.252 0 0 1 12 16.75Zm1-4.25a1 1 0 0 1-2 0V7.5a1 1 0 0 1 2 0Z" />
                </svg>
                Unable to load video
              </div>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700">
            {video.type === "inventory" ? "Inventory" : "Lifestyle"}
          </div>

          <div className="absolute top-24 right-4 flex flex-col items-end gap-2">
            <IconButton
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill={liked ? "#EF4444" : "none"}
                  stroke="#EF4444"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="M12.1 18.55S5 14 5 8.5C5 6 7 4 9.5 4c1.54 0 3.04.99 3.57 2.36h.86C13.46 4.99 14.96 4 16.5 4 19 4 21 6 21 8.5c0 5.5-7.1 10.05-7.1 10.05a1 1 0 0 1-1.1 0Z" />
                </svg>
              }
              label={liked ? "Unlike" : "Like"}
              onClick={() => setLiked((prev) => !prev)}
              className="pointer-events-auto border border-[#E0E4EC] bg-white/95"
            />
            <IconButton
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill={isSaved ? "#003366" : "none"}
                  stroke="#003366"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1Z" />
                </svg>
              }
              label={isSaved ? "Unsave" : "Save"}
              onClick={() => targetVin && onToggleSave(targetVin)}
              className="pointer-events-auto border border-[#E0E4EC] bg-white/95"
              disabled={!targetVin}
            />
            <IconButton
              icon={
                <Image
                  src="/icons/share.svg"
                  alt="Share"
                  width={20}
                  height={20}
                />
              }
              label="Share"
              onClick={handleShare}
              className="pointer-events-auto border border-[#E0E4EC] bg-white/95"
            />
          </div>

          <div className="absolute bottom-28 left-4 right-4 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1 text-white drop-shadow">
              <p className="text-xs uppercase tracking-wide text-white/80">
                Now playing
              </p>
              <h2 className="text-lg font-semibold">{video.title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <IconButton
                icon={
                  isPlaying ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="h-5 w-5"
                    >
                      <path d="M10 7v10M14 7v10" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )
                }
                label={isPlaying ? "Pause" : "Play"}
                onClick={() => setIsPlaying((p) => !p)}
                className="pointer-events-auto bg-white/90"
              />
              <IconButton
                icon={
                  muted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="h-5 w-5"
                    >
                      <path d="M4 9v6h4l5 5V4L8 9H4zM16 9l4 6M20 9l-4 6" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="h-5 w-5"
                    >
                      <path d="M4 9v6h4l5 5V4L8 9H4z" />
                      <path d="M17 9a4 4 0 0 1 0 6M19 7a7 7 0 0 1 0 10" />
                    </svg>
                  )
                }
                label={muted ? "Unmute" : "Mute"}
                onClick={() => setMuted((m) => !m)}
                className="pointer-events-auto bg-white/90"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
