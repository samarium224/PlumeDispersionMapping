import { MapContainer, TileLayer, Marker, Popup, useMap, CircleMarker } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";
import { useEffect } from "react";

// Fix marker icon issue in React builds
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// 📍 MIST position
const mistPosition = [23.8362, 90.3576];

// 🔥 Sensor data
const sensorPoints = [
  { lat: 23.8365, lng: 90.3578, temp: 18.4, hum: 52.7, h2: 397 },
  { lat: 23.8361, lng: 90.3572, temp: 35.3, hum: 52.7, h2: 390 },
  { lat: 23.8358, lng: 90.3575, temp: 19.0, hum: 50.2, h2: 420 },
  { lat: 23.8363, lng: 90.3580, temp: 30.1, hum: 55.1, h2: 460 },
  { lat: 23.8360, lng: 90.3569, temp: 21.5, hum: 58.4, h2: 520 },
  { lat: 23.8367, lng: 90.3579, temp: 26.8, hum: 54.2, h2: 410 },
  { lat: 23.8369, lng: 90.3574, temp: 33.5, hum: 49.8, h2: 445 },
  { lat: 23.8359, lng: 90.3567, temp: 22.3, hum: 57.1, h2: 480 },
  { lat: 23.8362, lng: 90.3582, temp: 28.9, hum: 53.6, h2: 500 },
  { lat: 23.8364, lng: 90.3566, temp: 24.7, hum: 56.0, h2: 435 },
];

// -------------------
// 🔧 Normalize helper
// --------------------
function normalize(points, key) {
  const values = points.map((p) => p[key]);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return points.map((p) => {
    const intensity = (p[key] - min) / (max - min || 1);
    return [p.lat, p.lng, intensity];
  });
}

// --------------------
// 🔥 Heat datasets
// --------------------
const tempHeat = normalize(sensorPoints, "temp");
const humHeat = normalize(sensorPoints, "hum");
const h2Heat = normalize(sensorPoints, "h2");

const heatData = {
  temp: tempHeat,
  hum: humHeat,
  h2: h2Heat,
};

// --------------------
// 🎨 Color helper (matches heat gradient)
// --------------------
function getColorFromIntensity(i) {
  // i expected 0.0 - 1.0
  if (i <= 0.0) return "blue";
  if (i < 0.4) return "cyan";
  if (i < 0.6) return "lime";
  if (i < 0.8) return "orange";
  return "red";
}

// --------------------
// 🔥 Heat layer
// --------------------
function HeatLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points) return;

    const heatLayer = L.heatLayer(points, {
      radius: 30,
      blur: 10,
      maxZoom: 5,
      max: 1.0,
      gradient: {
        0.0: "blue",
        0.4: "cyan",
        0.6: "lime",
        0.8: "orange",
        1.0: "red",
      },
    }).addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points]);

  return null;
}

// --------------------
// 🗺️ Main component
// --------------------
export default function MistHeatMap({ activeLayer = "temp" }) {
  return (
    <MapContainer
      center={mistPosition}
      zoom={16}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={mistPosition}>
        <Popup>MIST Campus</Popup>
      </Marker>

      {/* Clickable sensor points showing data */}
      {sensorPoints.map((p, i) => {
        const intensity = (heatData[activeLayer] && heatData[activeLayer][i] && heatData[activeLayer][i][2]) || 0;
        const color = getColorFromIntensity(intensity);

        return (
          <CircleMarker
            key={i}
            center={[p.lat, p.lng]}
            radius={5 + intensity * 8}
            pathOptions={{ color, fillColor: color, fillOpacity: 0, opacity: 0 }}
          >
            <Popup>
              <div>
                <div><b>Temperature:</b> {p.temp} °C</div>
                <div><b>Humidity:</b> {p.hum} %</div>
                <div><b>Hydrogen:</b> {p.h2} ppm</div>
                <div style={{ marginTop: 6 }}> <b>{activeLayer.toUpperCase()} intensity:</b> {(intensity * 100).toFixed(0)}%</div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}

      {/* 🔥 Active heatmap */}
      <HeatLayer points={heatData[activeLayer]} />
    </MapContainer>
  );
}
