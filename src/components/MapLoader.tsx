"use client";

import dynamic from "next/dynamic";

const LocationMap = dynamic(() => import("./LocationMap"), {
  ssr: false,
  loading: () => <div className="map-box fl-wrap" style={{ height: 400 }} />,
});

export default function MapLoader() {
  return <LocationMap />;
}
