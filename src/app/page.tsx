"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type Marker = {
  id: string;
  lng: number;
  lat: number;
  title: string;
  category: string;
  description: string;
  createdAt: string;
};

const CATEGORIES = [
  "Убежища",
  "Источники воды",
  "Еда и припасы",
  "Медицинская помощь",
  "Опасные зоны",
  "Заброшенные объекты",
  "Места для стоянки",
  "Тайники",
  "Точки интереса",
  "Маршруты",
];

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", category: CATEGORIES[0], description: "" });

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [69.6, 42.3],
      zoom: 10,
    });

    map.current.addControl(new maplibregl.NavigationControl(), "top-right");

    const saved = localStorage.getItem("stalker_markers");
    if (saved) {
      const parsed: Marker[] = JSON.parse(saved);
      setMarkers(parsed);
      parsed.forEach(addMarkerToMap);
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords: [number, number] = [pos.coords.longitude, pos.coords.latitude];
          setUserPos(coords);
          map.current?.flyTo({ center: coords, zoom: 14 });
          new maplibregl.Marker({ color: "#f5d76e" })
            .setLngLat(coords)
            .setPopup(new maplibregl.Popup().setText("SCOUT — текущее положение"))
            .addTo(map.current!);
        },
        () => console.warn("GPS denied")
      );
    }
  }, []);

  const addMarkerToMap = (m: Marker) => {
    if (!map.current) return;
    const el = document.createElement("div");
    el.className = "w-4 h-4 bg-accent rounded-full border-2 border-black cursor-pointer";
    new maplibregl.Marker({ element: el })
      .setLngLat([m.lng, m.lat])
      .setPopup(
        new maplibregl.Popup().setHTML(
          `<div class="text-black"><strong>${m.title}</strong><br/>${m.category}<br/>${m.description}</div>`
        )
      )
      .addTo(map.current);
  };

  const handleAddMarker = () => {
    if (!map.current || !form.title) return;
    const center = map.current.getCenter();
    const newMarker: Marker = {
      id: Date.now().toString(),
      lng: center.lng,
      lat: center.lat,
      title: form.title,
      category: form.category,
      description: form.description,
      createdAt: new Date().toISOString(),
    };
    const updated = [...markers, newMarker];
    setMarkers(updated);
    localStorage.setItem("stalker_markers", JSON.stringify(updated));
    addMarkerToMap(newMarker);
    setShowForm(false);
    setForm({ title: "", category: CATEGORIES[0], description: "" });
  };

  return (
    <div className="relative h-[calc(100vh-4rem)] md:h-screen">
      <div ref={mapContainer} className="w-full h-full" />

      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="panel p-3 text-sm">
          <div className="font-mono text-accent">STALKER NETWORK</div>
          <div className="coord">
            {userPos
              ? `POS: ${userPos[1].toFixed(5)}, ${userPos[0].toFixed(5)}`
              : "POS: ожидание GPS..."}
          </div>
        </div>
        <button className="tactical-btn" onClick={() => setShowForm(true)}>
          + МЕТКА
        </button>
      </div>

      {showForm && (
        <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center p-4">
          <div className="panel p-6 w-full max-w-md space-y-4">
            <h2 className="font-mono text-accent">НОВАЯ МЕТКА</h2>
            <input
              className="w-full bg-graphite p-2 text-white border border-gray-600"
              placeholder="Название"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <select
              className="w-full bg-graphite p-2 text-white border border-gray-600"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <textarea
              className="w-full bg-graphite p-2 text-white border border-gray-600"
              placeholder="Описание"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <div className="flex gap-2">
              <button className="tactical-btn flex-1" onClick={handleAddMarker}>
                СОХРАНИТЬ
              </button>
              <button
                className="tactical-btn flex-1 bg-danger border-danger text-white"
                onClick={() => setShowForm(false)}
              >
                ОТМЕНА
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
