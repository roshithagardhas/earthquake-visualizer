import React, { useEffect, useState } from "react";
import EarthquakeMap from "./components/EarthquakeMap";
import Legend from "./components/Legend";
import ErrorBanner from "./components/ErrorBanner";
import axios from "axios";
import "leaflet/dist/leaflet.css";

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson")
      .then((res) => {
        setEarthquakes(res.data.features);
        setError("");
      })
      .catch(() => setError("Failed to load earthquake data."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      <header className="py-6 text-2xl font-bold">🌍 Earthquake Visualizer</header>
      {error && <ErrorBanner message={error} />}
      <main className="w-full max-w-5xl">
        {loading ? (
          <div className="text-center my-12">Loading...</div>
        ) : (
          <EarthquakeMap earthquakes={earthquakes} />
        )}
        <Legend />
      </main>
      <footer className="mt-auto py-3 text-center text-gray-500 text-xs">
        Powered by USGS API &amp; Leaflet | Demo for Aganitha
      </footer>
    </div>
  );
}

export default App;
