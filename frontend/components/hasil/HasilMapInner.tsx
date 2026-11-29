"use client";
import "leaflet/dist/leaflet.css";
import { Circle, CircleMarker, MapContainer, Popup, TileLayer, Tooltip } from "react-leaflet";
import { JATINANGOR_CENTER, VILLAGES } from "@/data/jatinangor-villages";
import { scoreToColor, getPriorityLevel } from "@/lib/priority";
import type { RankingResult } from "@/lib/api";

export default function HasilMapInner({ ranking }: { ranking: RankingResult[] }) {
  const byId = new Map(ranking.map((r) => [r.id, r]));
  return (
    <MapContainer center={JATINANGOR_CENTER} zoom={13} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap" />
      {VILLAGES.map((v) => {
        const r = byId.get(v.id);
        if (!r) return null;
        const color = scoreToColor(r.score);
        return (
          <span key={v.id}>
            <Circle center={[v.lat, v.lng]} radius={450 + r.score * 450}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.28, weight: 0 }} />
            <CircleMarker center={[v.lat, v.lng]} radius={9}
              pathOptions={{ color: "#fff", weight: 2, fillColor: color, fillOpacity: 0.95 }}>
              <Tooltip>#{r.rank} {v.desa} · Ci {r.score.toFixed(3)}</Tooltip>
              <Popup>{v.id} – {v.desa}<br/>Ci: {r.score.toFixed(4)}<br/>Prioritas: {getPriorityLevel(r.score)}</Popup>
            </CircleMarker>
          </span>
        );
      })}
    </MapContainer>
  );
}