import React from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

function getColor(depth) {
  if (depth > 70) return "#d73027";
  if (depth > 30) return "#fc8d59";
  if (depth > 10) return "#fee08b";
  return "#91cf60";
}

function getRadius(mag) {
  return Math.max(4, mag * 3);
}

export default function EarthquakeMap({ earthquakes }) {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      scrollWheelZoom={true}
      style={{ height: "70vh", width: "100%" }}
      className="rounded-lg shadow-lg"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />
      {earthquakes.map((quake) => {
        const { coordinates } = quake.geometry;
        const props = quake.properties;
        return (
          <CircleMarker
            key={quake.id}
            center={[coordinates[1], coordinates[0]]}
            pathOptions={{
              color: getColor(coordinates[2]),
              fillColor: getColor(coordinates[2]),
              fillOpacity: 0.7,
            }}
            radius={getRadius(props.mag)}
          >
            <Popup>
              <div className="text-sm">
                <strong>{props.place}</strong>
                <br />
                Mag: {props.mag} | Depth: {coordinates[2]} km
                <br />
                {new Date(props.time).toLocaleString()}
                <br />
                <a href={props.url} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                  Details
                </a>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
