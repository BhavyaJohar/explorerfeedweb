/* eslint-disable @next/next/no-img-element */
import { FitScoreBadge } from "./FitScoreBadge";
import { SaveButton } from "../UI/SaveButton";

export interface Vehicle {
  vin: string;
  year: number;
  make: string;
  model: string;
  price: number;
  mileage: number;
  thumbnail?: string;
  thumbnailVideo?: string;
  fitScore?: number;
}

interface CarCardProps {
  vehicle: Vehicle;
  fitScore?: number;
  onToggleSave: (vin: string) => void;
  saved: boolean;
  onViewDetails: (vin: string) => void;
}

export function CarCard({
  vehicle,
  fitScore,
  saved,
  onToggleSave,
  onViewDetails,
}: CarCardProps) {
  const { vin, year, make, model, price, mileage, thumbnail, thumbnailVideo } = vehicle;
  const scoreToShow = fitScore ?? vehicle.fitScore;

  return (
    <div
      className="flex heigh-24 w-full gap-3 rounded-2xl border border-[#E0E4EC] bg-white p-4 shadow-md transition hover:-translate-y-0.5 hover:border-[#C5CCD8] hover:shadow-lg"
    >
      <div className="relative h-42 w-42 overflow-hidden rounded-lg bg-slate-100">
        {thumbnailVideo ? (
          <video
            src={thumbnailVideo}
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
        ) : thumbnail ? (
          <img
            src={thumbnail}
            alt={`${year} ${make} ${model}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-slate-100" />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wide text-gray-500">VIN {vin}</p>
            <h3 className="text-lg font-semibold text-[#111827]">
              {year} {make} {model}
            </h3>
            <p className="text-sm font-medium text-[#4B5563]">
              ${price.toLocaleString()} • {mileage.toLocaleString()} mi
            </p>
            {scoreToShow !== undefined && <FitScoreBadge score={scoreToShow} />}
          </div>
          <SaveButton
            active={saved}
            onToggle={() => onToggleSave(vin)}
            size="sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(vin)}
            className="inline-flex items-center justify-center rounded-full bg-[#003366] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#004C99] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
