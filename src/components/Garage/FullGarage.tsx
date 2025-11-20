"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState } from "react";

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%23e2e8f0'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23474d5c' font-family='Arial' font-size='24'>Preview</text></svg>";
import { CarCard, Vehicle } from "./CarCard";
import { FitScoreBadge } from "./FitScoreBadge";
import { SaveButton } from "../UI/SaveButton";
import { IconButton } from "../UI/IconButton";

interface FullGarageProps {
  vehicles: Array<Vehicle & { fitScore?: number; exterior360?: string[]; interior360?: string[]; gallery?: string[] }>;
  savedChecker: (vin: string) => boolean;
  onToggleSave: (vin: string) => void;
  onViewDetails: (vin: string) => void;
  onMinimize: () => void;
}

export function FullGarage({
  vehicles,
  savedChecker,
  onToggleSave,
  onViewDetails,
  onMinimize,
}: FullGarageProps) {
  const hero = vehicles[2];
  const [frameIndex, setFrameIndex] = useState(0);
  const garageCtaClass =
    "inline-flex items-center justify-center rounded-full bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#004C99] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]";

  const exteriorFrames = useMemo(() => {
    const fallback = hero ? hero.thumbnailVideo : PLACEHOLDER_IMAGE;
    const media = hero?.exterior360?.length
      ? hero.exterior360
      : hero?.interior360?.length
        ? hero.interior360
        : [];
    return media.length ? media : [fallback];
  }, [hero]);

  const exteriorFrame = useMemo(() => {
    if (!exteriorFrames.length) return PLACEHOLDER_IMAGE;
    return exteriorFrames[(frameIndex + exteriorFrames.length) % exteriorFrames.length] ?? PLACEHOLDER_IMAGE;
  }, [exteriorFrames, frameIndex]);

  const shareHero = async () => {
    if (!hero) return;
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/vehicle/${hero.vin}`
        : `/vehicle/${hero.vin}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${hero.year} ${hero.make} ${hero.model}`,
          url,
        });
        return;
      } catch {
        // user dismissed
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      alert("Link copied to clipboard");
    } catch {
      alert("Sharing not available in this browser");
    }
  };

  useEffect(() => {
    const maxFrames = Math.max(exteriorFrames.length, 1);
    const id = setInterval(() => {
      setFrameIndex((f) => (f + 1) % maxFrames);
    }, 1800);
    return () => clearInterval(id);
  }, [exteriorFrames.length]);

  return (
    <section className="flex h-full w-full animate-[slideIn_280ms_ease-out] flex-col gap-6 rounded-3xl border border-[#E0E4EC] bg-white p-6 md:p-7 shadow-lg">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">Garage</p>
          <h1 className="text-2xl font-semibold text-[#111827]">
            Recommended for You
          </h1>
        </div>
        <button
          type="button"
          onClick={onMinimize}
          className={garageCtaClass}
        >
          Minimize Garage
        </button>
      </header>

      {hero ? (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex h-full flex-col gap-3 rounded-2xl bg-[#F5F7FA] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Top Match
                </p>
                <p className="text-lg font-semibold text-[#111827]">
                  {hero.year} {hero.make} {hero.model}
                </p>
              </div>
              {hero.fitScore !== undefined && <FitScoreBadge score={hero.fitScore} />}
            </div>
            <button
              type="button"
              onClick={() => onViewDetails(hero.vin)}
              className={garageCtaClass}
            >
              View Details
            </button>
            <div className="flex flex-1 flex-col gap-3 rounded-2xl border border-[#E0E4EC] bg-white p-4 shadow-md">
              <p className="text-sm font-semibold text-[#111827]">Fit Score Overview</p>
              <p className="text-sm text-gray-600">
                Based on your browsing behavior, we surface high-fit matches across our inventory. Scores refresh as you change videos.
              </p>
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-[#1FBF97] transition-[width]"
                    style={{ width: `${((hero.fitScore ?? 0.8) * 100).toFixed(0)}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-gray-600">
                  {Math.round((hero.fitScore ?? 0.8) * 100)}%
                </span>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#E0E4EC] bg-white shadow-md">
            {typeof exteriorFrame === "string" && exteriorFrame.toLowerCase().endsWith(".mp4") ? (
              <video
                key={hero.vin}
                src={exteriorFrame}
                className="h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster={hero.thumbnail}
              />
            ) : (
              <div className="h-full w-full bg-slate-100">
                <img
                  src={typeof exteriorFrame === "string" ? exteriorFrame : PLACEHOLDER_IMAGE}
                  alt={`${hero.make} ${hero.model} 360 view`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            )}
            {hero && (
              <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
                <SaveButton
                  active={savedChecker(hero.vin)}
                  onToggleSave={() => onToggleSave(hero.vin)}
                  label="Save vehicle"
                  className="pointer-events-auto"
                />
                <IconButton
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      className="h-5 w-5"
                    >
                      <path d="M4 12h16M12 4v16" />
                    </svg>
                  }
                  label="Share"
                  onClick={shareHero}
                  className="pointer-events-auto"
                />
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-slate-50 p-6 text-center text-slate-600">
          No recommendations available.
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#111827]">
            Recommended Vehicles
          </h2>
          <p className="text-sm text-gray-400">
            {vehicles.length} options • Scroll to browse
          </p>
        </div>
        <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1.5">
          {vehicles.map((vehicle) => (
            <CarCard
              key={vehicle.vin}
              vehicle={vehicle}
              fitScore={vehicle.fitScore}
              saved={savedChecker(vehicle.vin)}
              onToggleSave={onToggleSave}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
