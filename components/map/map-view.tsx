"use client";

import dynamic from "next/dynamic";
import type { City, Tree } from "@/types/database";

const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => (
    <div
      className="map-canvas"
      style={{ display: "grid", placeItems: "center", background: "#edf4e8", color: "#355b2f" }}
    >
      Chargement de la carte…
    </div>
  ),
});

type Props = {
  cities: City[];
  trees: Tree[];
  language: "tr" | "fr" | "en";
  labels: {
    loading: string;
    region: string;
    target: string;
    wasteTarget: string;
    city: string;
    cityUnknown: string;
    status: string;
    plantedOn: string;
    sponsor: string;
    treesUnit: string;
  };
};

export default function MapView({ cities, trees, language, labels }: Props) {
  return <LeafletMap cities={cities} trees={trees} language={language} labels={labels} />;
}
