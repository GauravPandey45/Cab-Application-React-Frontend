import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const MapView = ({ route }) => {

  const defaultCenter = [12.9716, 77.5946]; // Bangalore

  const center = route && route.length > 0
    ? route[0]
    : defaultCenter;

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: "100%", width: "100%", borderRadius: "10px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Show route only if available */}
      {route && route.length > 0 && (
        <>
          <Marker position={route[0]} />
          <Marker position={route[route.length - 1]} />
          <Polyline positions={route} />
        </>
      )}
    </MapContainer>
  );
};

export default MapView;