"use client";
import "leaflet/dist/leaflet.css";
import { Circle, CircleMarker, MapContainer, Popup, TileLayer, Tooltip } from "react-leaflet";
import { JATINANGOR_CENTER, VILLAGES } from "@/data/jatinangor-villages";
import { scoreToColor, getPriorityLevel } from "@/lib/priority";
import type { RankingResult } from "@/lib/api";

export default function HasilMapInner({ ranking }: { ranking: RankingResult[] }) {
  // Dicocokkan lewat nama desa: id alternatif yang dikirim ke backend adalah id state frontend, bukan kode A1-A10 di VILLAGES,
  // dan nama tetap benar walau pengguna mengubah urutan/kode alternatif.
  const normalize = (name: string) => name.trim().toLowerCase();
  const byName = new Map(ranking.map((r) => [normalize(r.desa), r]));
  return (
    <MapContainer center={JATINANGOR_CENTER} zoom={13} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap" />
      {VILLAGES.map((v) => {
        const r = byName.get(normalize(v.desa));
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