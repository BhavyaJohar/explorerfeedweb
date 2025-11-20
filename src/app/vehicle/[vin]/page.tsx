/* eslint-disable @next/next/no-img-element */
import vehicles from "@/data/vehicles.json";
import Link from "next/link";
import { Vehicle } from "@/components/Garage/CarCard";

interface VehiclePageProps {
  params: { vin: string };
}

export default function VehiclePage({ params }: VehiclePageProps) {
  const typedVehicles = vehicles as Array<Vehicle & { gallery?: string[] }>;
  const vehicle = typedVehicles.find((item) => item.vin === params.vin);

  if (!vehicle) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-semibold text-[#111827]">Vehicle not found</h1>
        <p className="text-gray-600">Return to the feed to explore more recommendations.</p>
        <Link
          href="/explore"
          className="rounded-full bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#004C99] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <Link
        href="/explore"
        className="text-sm font-semibold text-[#003366] transition hover:text-[#004C99]"
      >
        ← Back to Explore
      </Link>
      <div className="mt-4 rounded-3xl border border-[#E0E4EC] bg-white p-6 shadow-lg">
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="grid flex-1 grid-cols-2 gap-3">
            {(vehicle.gallery ?? (vehicle.thumbnail ? [vehicle.thumbnail] : [])).slice(0, 4).map((src) =>
              src ? (
                <div key={src} className="relative h-32 overflow-hidden rounded-lg bg-slate-100">
                  <img src={src} alt={vehicle.model} className="h-full w-full object-cover" />
                </div>
              ) : null,
            )}
          </div>
          <div className="flex-1 space-y-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">Vehicle Detail</p>
            <h1 className="text-2xl font-semibold text-[#111827]">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <p className="text-lg font-semibold text-[#111827]">
              ${vehicle.price.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              Mileage: {vehicle.mileage.toLocaleString()} mi • VIN {vehicle.vin}
            </p>
            <p className="text-sm text-gray-600">
              This is a mocked VDP for the Explorer Feed MVP. Add richer content here if needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
