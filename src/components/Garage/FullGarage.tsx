"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState } from "react";

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%23e2e8f0'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23474d5c' font-family='Arial' font-size='24'>Preview</text></svg>";
import { CarCard, Vehicle } from "./CarCard";
import { FitScoreBadge } from "./FitScoreBadge";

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
  const hero = vehicles[0];
  const [frameIndex, setFrameIndex] = useState(0);
  const garageCtaClass =
    "inline-flex items-center justify-center rounded-full bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#004C99] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]";

  const exteriorFrames = useMemo(() => {
    const fallback = hero ? hero.thumbnail : PLACEHOLDER_IMAGE;
    return hero?.exterior360 ?? hero?.gallery ?? [fallback];
  }, [hero]);
  const interiorFrames = useMemo(() => {
    const fallback = hero ? hero.thumbnail : PLACEHOLDER_IMAGE;
    return hero?.interior360 ?? hero?.gallery ?? [fallback];
  }, [hero]);

  const exteriorFrame = useMemo(
    () => exteriorFrames[(frameIndex + exteriorFrames.length) % exteriorFrames.length],
    [exteriorFrames, frameIndex],
  );
  const interiorFrame = useMemo(
    () => interiorFrames[(frameIndex + interiorFrames.length) % interiorFrames.length],
    [frameIndex, interiorFrames],
  );

  useEffect(() => {
    const maxFrames = Math.max(exteriorFrames.length, interiorFrames.length, 1);
    const id = setInterval(() => {
      setFrameIndex((f) => (f + 1) % maxFrames);
    }, 1800);
    return () => clearInterval(id);
  }, [exteriorFrames.length, interiorFrames.length]);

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
          <div className="space-y-4 rounded-2xl bg-[#F5F7FA] p-5">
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
            <div className="grid grid-cols-2 gap-4">
              <FrameCard title="360° Exterior" imageUrl={exteriorFrame} />
              <FrameCard title="360° Interior" imageUrl={interiorFrame} />
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-[#F5F7FA] p-5">
            <p className="text-sm font-semibold text-[#111827]">
              Fit Score Overview
            </p>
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

interface FrameCardProps {
  title: string;
  imageUrl: string;
}

function FrameCard({ title, imageUrl }: FrameCardProps) {
  return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-[#E0E4EC] bg-white shadow-md">
      <img
        src={imageUrl}
        alt={title}
        className="h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute left-3 bottom-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
        {title}
      </div>
    </div>
  );
}
