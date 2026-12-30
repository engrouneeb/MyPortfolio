"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";

const icon = L.icon({ iconUrl: asset("/images/marker.png"), iconSize: [40, 40], popupAnchor: [0, -26] });

/** Leaflet map centred on the profile location. Loaded client-side only. */
export default function LocationMap() {
  return (
    <div className="map-box fl-wrap">
      <div className="map-container mc_big">
        <MapContainer id="map-single" className="map" center={profile.mapCenter} zoom={15} scrollWheelZoom={false} style={{ height: 400, width: "100%" }}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={profile.mapCenter} icon={icon}>
            <Popup>
              Based in {profile.location}.
              <br />
              Available for remote work worldwide.
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
