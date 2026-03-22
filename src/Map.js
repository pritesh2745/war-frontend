import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import "leaflet-ant-path";

// Fix marker icons
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Locations
const iran = [32.4279, 53.6880];
const israel = [31.0461, 34.8516];

function MapView({ trigger }) {
  useEffect(() => {
    if (!window.mapInstance) return;

    const path = L.polyline.antPath([iran, israel], {
      color: "red",
      weight: 4,
      delay: 400,
      dashArray: [10, 20],
      pulseColor: "#facc15",
    });

    path.addTo(window.mapInstance);

    // Remove after animation
    setTimeout(() => {
      if (window.mapInstance) {
        window.mapInstance.removeLayer(path);
      }
    }, 4000);
  }, [trigger]);

  return (
    <MapContainer
      center={[30, 40]}
      zoom={4}
      style={{ height: "300px", borderRadius: "10px" }}
      whenCreated={(map) => (window.mapInstance = map)}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <Marker position={iran}>
        <Popup>Iran 🚀 Launch Site</Popup>
      </Marker>

      <Marker position={israel}>
        <Popup>Israel 🎯 Target</Popup>
      </Marker>
    </MapContainer>
  );
}

export default MapView;