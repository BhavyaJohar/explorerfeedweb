import { CarCard, Vehicle } from "./CarCard";

interface MiniGarageProps {
  vehicles: Array<Vehicle & { fitScore?: number }>;
  onExpand: () => void;
  savedChecker: (vin: string) => boolean;
  onToggleSave: (vin: string) => void;
  onViewDetails: (vin: string) => void;
}

export function MiniGarage({
  vehicles,
  onExpand,
  savedChecker,
  onToggleSave,
  onViewDetails,
}: MiniGarageProps) {
  const garageCtaClass =
    "inline-flex items-center justify-center rounded-full bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#004C99] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]";

  return (
    <aside className="flex max-h-[calc(100vh-70px)] w-full flex-col gap-4 rounded-3xl border border-[#E0E4EC] bg-white/80 p-6 shadow-lg backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Garage
          </p>
          <h2 className="text-xl font-semibold text-[#111827]">Recommended for You</h2>
        </div>
        <button
          type="button"
          onClick={onExpand}
          className={garageCtaClass}
        >
          Expand Garage
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {vehicles.slice(0, 3).map((vehicle) => (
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
    </aside>
  );
}
