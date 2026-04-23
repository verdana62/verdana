"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { City, Tree } from "@/types/database";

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

const defaultCenter: [number, number] = [46.603354, 1.888334];

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const dateLocales = {
  tr: "tr-TR",
  fr: "fr-FR",
  en: "en-US",
} as const;

export default function LeafletMap({ cities, trees, language, labels }: Props) {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !containerRef.current) {
      return;
    }

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(containerRef.current, {
      center: defaultCenter,
      zoom: 6,
      scrollWheelZoom: true,
    });

    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    cities.forEach((city) => {
      const marker = L.circleMarker([Number(city.latitude), Number(city.longitude)], {
        radius: 10,
        color: "#214d26",
        fillColor: "#355b2f",
        fillOpacity: 0.85,
      });

      marker.bindPopup(
        [
          `<strong>${escapeHtml(city.name)}</strong>`,
          `${labels.region}: ${escapeHtml(city.region || "-")}`,
          `${labels.target}: ${city.trees_target ?? 0} ${labels.treesUnit}`,
          `${labels.wasteTarget}: ${city.waste_target_kg ?? 0} kg`,
        ].join("<br />")
      );

      marker.addTo(map);
    });

    trees.forEach((tree) => {
      const marker = L.circleMarker([Number(tree.latitude), Number(tree.longitude)], {
        radius: 6,
        color: "#6ea94b",
        fillColor: "#90d263",
        fillOpacity: 0.95,
      });

      marker.bindPopup(
        [
          `<strong>${escapeHtml(tree.species)}</strong>`,
          `${labels.city}: ${escapeHtml(tree.cities?.name || labels.cityUnknown)}`,
          `${labels.status}: ${escapeHtml(tree.status)}`,
          `${labels.plantedOn}: ${new Date(tree.planted_at).toLocaleDateString(dateLocales[language])}`,
          `${labels.sponsor}: ${escapeHtml(tree.sponsor_name || "-")}`,
        ].join("<br />")
      );

      marker.addTo(map);
    });

    const boundsPoints = [
      ...cities.map((city) => [Number(city.latitude), Number(city.longitude)] as [number, number]),
      ...trees.map((tree) => [Number(tree.latitude), Number(tree.longitude)] as [number, number]),
    ];

    if (boundsPoints.length > 1) {
      map.fitBounds(boundsPoints, {
        padding: [32, 32],
      });
    } else if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 9);
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [isMounted, cities, trees, language, labels]);

  return (
    <div className="map-canvas">
      {!isMounted ? (
        <div
          className="map-loading"
          style={{ display: "grid", placeItems: "center", background: "#edf4e8", color: "#355b2f" }}
        >
          {labels.loading}
        </div>
      ) : (
        <div ref={containerRef} className="map-instance" />
      )}
    </div>
  );
}
