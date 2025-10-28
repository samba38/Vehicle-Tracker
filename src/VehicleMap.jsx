import React, { useEffect, useRef, useState, useMemo } from "react";
import { MapContainer, TileLayer, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import AnimatedMarker from "./AnimatedMarker";
import "./fixLeafletIcons";
import { calculateSpeedKmH } from "./utils";
import "leaflet/dist/leaflet.css";
import "./styles.css";


const DEFAULT_CENTER = [17.385044, 78.486671]; // Hyderabad

const VehicleTracker = () => {
  const [routeData, setRouteData] = useState([]);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);
  const stepMs = 1000; // move every 1s

  useEffect(() => {
  const setVh = () => {
    document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
  };
  setVh();
  window.addEventListener("resize", setVh);
  return () => window.removeEventListener("resize", setVh);
}, []);

  // ✅ Load route data
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("/dummy-route.json");
        const data = await res.json();
        setRouteData(
          data.map((p) => ({
            lat: p.latitude,
            lng: p.longitude,
            timestamp: p.timestamp,
          }))
        );
      } catch (err) {
        console.error("Error fetching route:", err);
      }
    };
    loadData();
  }, []);

  // ✅ Clear interval when component unmounts
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  // ✅ Handle animation
  useEffect(() => {
    if (!isPlaying) {
      clearInterval(intervalRef.current);
      return;
    }

    if (routeData.length === 0 || index >= routeData.length - 1) {
      setIsPlaying(false);
      return;
    }

    intervalRef.current = setInterval(() => {
      setIndex((prev) => {
        if (prev >= routeData.length - 1) {
          clearInterval(intervalRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, routeData, index]);

  const current = routeData[index] || null;
  const previous = index > 0 ? routeData[index - 1] : null;

  // ✅ Calculate speed
  const speedKmH = useMemo(() => {
    if (!previous || !current) return 0;
    return calculateSpeedKmH(previous, current);
  }, [previous, current]);

  const fullRoute = useMemo(() => routeData.map((p) => [p.lat, p.lng]), [routeData]);
  const traveled = useMemo(() => routeData.slice(0, index + 1).map((p) => [p.lat, p.lng]), [routeData, index]);

  const togglePlay = () => {
    if (routeData.length === 0) return;
    if (index >= routeData.length - 1) setIndex(0);
    setIsPlaying((p) => !p);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setIsPlaying(false);
    setIndex(0);
  };

  return (
    <div className="map-container">
      <MapContainer center={DEFAULT_CENTER} zoom={14} scrollWheelZoom={true}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {/* ✅ Vehicle Marker + Popup */}
        {current && (
          <AnimatedMarker position={[current.lat, current.lng]}>
            <Popup>
              <b>Speed:</b> {speedKmH.toFixed(2)} km/h
            </Popup>
          </AnimatedMarker>
        )}

        {/* ✅ Full and Traveled Routes */}
        {fullRoute.length > 0 && <Polyline positions={fullRoute} color="gray" dashArray="4" />}
        {traveled.length > 0 && <Polyline positions={traveled} color="blue" weight={4} />}
      </MapContainer>

      {/* ✅ Controls */}
      <div className="controls">
        <button onClick={togglePlay}>{isPlaying ? "Pause" : "Play"}</button>
        <button onClick={reset}>Reset</button>
        <p>Speed: {speedKmH.toFixed(2)} km/h</p>
      </div>
    </div>
  );
};

export default VehicleTracker;
