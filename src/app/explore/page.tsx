"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import videosData from "@/data/videos.json";
import vehiclesData from "@/data/vehicles.json";
import { LayoutContainer } from "@/components/UI/LayoutContainer";
import { VideoFeed, VideoItem } from "@/components/VideoFeed/VideoFeed";
import { MiniGarage } from "@/components/Garage/MiniGarage";
import { FullGarage } from "@/components/Garage/FullGarage";
import { Vehicle } from "@/components/Garage/CarCard";

type VehicleWithOptional360 = Vehicle & {
  exterior360?: string[];
  interior360?: string[];
  gallery?: string[];
  fitScore?: number;
};

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-gray-600">Loading explore…</div>}>
      <ExploreContent />
    </Suspense>
  );
}

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedCars, setSavedCars] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem("savedCars");
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  });

  const videos = (videosData as VideoItem[]).filter((video) => video.type === "lifestyle");
  const vehicles = vehiclesData as VehicleWithOptional360[];

  const vehiclesByVin = useMemo(() => {
    return vehicles.reduce<Record<string, VehicleWithOptional360>>((acc, vehicle) => {
      acc[vehicle.vin] = vehicle;
      return acc;
    }, {});
  }, [vehicles]);
  // Persist saves
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("savedCars", JSON.stringify(savedCars));
  }, [savedCars]);

  const currentVideo = videos[currentIndex];

  const mappedRecommendations = useCallback(
    (video: VideoItem | undefined) =>
      video?.recommendations
        ?.map((rec) => {
          const vehicle = vehiclesByVin[rec.vin];
          if (!vehicle) return null;
          return { ...vehicle, fitScore: rec.fitScore } as VehicleWithOptional360;
        })
        .filter((vehicle): vehicle is VehicleWithOptional360 => Boolean(vehicle)) ?? [],
    [vehiclesByVin],
  );

  const recommendedVehicles = useMemo(() => {
    const base = mappedRecommendations(currentVideo);

    if (base.length >= 3) return base.slice(0, 3) as VehicleWithOptional360[];

    // fill to 3 items using other vehicles
    const extras = vehicles.filter((v) => !base.find((b) => b.vin === v.vin));
    return [...base, ...extras].slice(0, 3) as VehicleWithOptional360[];
  }, [currentVideo, mappedRecommendations, vehicles]);

  const isSaved = (vin: string | undefined) => (vin ? savedCars.includes(vin) : false);

  const handleToggleSave = (vin: string) => {
    setSavedCars((prev) =>
      prev.includes(vin) ? prev.filter((item) => item !== vin) : [...prev, vin],
    );
  };

  const externalVDP: Record<string, string> = {
    "1C6SRFLP8SN594537": "https://www.carmax.com/car/26746668", // Ram
    "1FTER4EH2MLD22466": "https://www.carmax.com/car/27647160", // Ford
    "5TFCZ5AN0LX215304": "https://www.carmax.com/car/27843396", // Toyota
    "WA1EAAFY8N2014238": "https://www.carmax.com/car/28041769", // Audi 
    "WP1AB2A57MLB30607": "https://www.carmax.com/car/27751542", // Porsche
  };

  const handleViewDetails = (vin: string) => {
    const external = externalVDP[vin];
    if (external) {
      window.open(external, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(`/vehicle/${vin}`);
  };

  const handleGarageToggle = (open: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    if (open) {
      params.set("garage", "open");
    } else {
      params.delete("garage");
    }
    const query = params.toString();
    router.replace(query ? `/explore?${query}` : "/explore", { scroll: false });
  };

  const garageOpen = searchParams.get("garage") === "open";

  const fullGarageVehicles = mappedRecommendations(currentVideo);

  const garageVehiclesToRender = fullGarageVehicles.length
    ? fullGarageVehicles
    : recommendedVehicles.length
      ? recommendedVehicles
      : vehicles.slice(0, 4);

  return (
    <LayoutContainer>
      <Suspense fallback={<div className="p-6 text-sm text-gray-600">Loading explore…</div>}>
        <div className="mx-auto flex w-full min-h-[calc(100vh-72px)] max-w-7xl flex-col gap-6 px-8 py-6">
          <div className="flex h-full flex-1 gap-6">
            <div
              className={`transition-all duration-300 ease-out ${
                garageOpen ? "w-0 opacity-0" : "basis-3/5 opacity-100"
              }`}
            >
              {!garageOpen && (
                <div className="flex min-h-[calc(100vh-96px)] items-center justify-center">
                  <VideoFeed
                    videos={videos}
                    currentIndex={currentIndex}
                    onIndexChange={setCurrentIndex}
                    onToggleSave={handleToggleSave}
                    isSaved={isSaved}
                  />
                </div>
              )}
            </div>

            <div className={garageOpen ? "basis-full" : "basis-2/5"}>
              {garageOpen ? (
                <FullGarage
                  key={garageVehiclesToRender[0]?.vin ?? "full-garage"}
                  vehicles={garageVehiclesToRender as VehicleWithOptional360[]}
                  savedChecker={isSaved}
                  onToggleSave={handleToggleSave}
                  onViewDetails={handleViewDetails}
                  onMinimize={() => handleGarageToggle(false)}
                />
              ) : (
                <MiniGarage
                  vehicles={recommendedVehicles}
                  onExpand={() => handleGarageToggle(true)}
                  savedChecker={isSaved}
                  onToggleSave={handleToggleSave}
                  onViewDetails={handleViewDetails}
                />
              )}
            </div>
          </div>
        </div>
      </Suspense>
    </LayoutContainer>
  );
}
