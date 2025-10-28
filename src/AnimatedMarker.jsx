import React, { useEffect, useRef } from "react";
import { Marker, useMap } from "react-leaflet";
import L from "leaflet";

// 🚗 Vehicle icon (emoji-based)
const vehicleIcon = (rotation = 0) =>
  L.divIcon({
    className: "vehicle-icon",
    html: `<div style="transform: rotate(${rotation}deg); font-size: 28px;">🚗</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

function AnimatedMarker({ position, duration = 2000 }) {
  const markerRef = useRef(null);
  const map = useMap();
  const prevPosRef = useRef(null);

  useEffect(() => {
    if (!markerRef.current || !position) return;

    const marker = markerRef.current;
    const startLatLng = prevPosRef.current || marker.getLatLng();
    const endLatLng = L.latLng(position);
    prevPosRef.current = endLatLng;

    // Skip animation if no movement
    if (startLatLng.equals(endLatLng)) return;

    // Calculate direction (bearing)
    const toRad = (deg) => (deg * Math.PI) / 180;
    const toDeg = (rad) => (rad * 180) / Math.PI;
    const dLng = toRad(endLatLng.lng - startLatLng.lng);
    const y = Math.sin(dLng) * Math.cos(toRad(endLatLng.lat));
    const x =
      Math.cos(toRad(startLatLng.lat)) * Math.sin(toRad(endLatLng.lat)) -
      Math.sin(toRad(startLatLng.lat)) *
        Math.cos(toRad(endLatLng.lat)) *
        Math.cos(dLng);
    const bearing = (toDeg(Math.atan2(y, x)) + 360) % 360;

    // Apply rotation to icon
    marker.setIcon(vehicleIcon(bearing));

    const startTime = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);

      const lat =
        startLatLng.lat + (endLatLng.lat - startLatLng.lat) * progress;
      const lng =
        startLatLng.lng + (endLatLng.lng - startLatLng.lng) * progress;

      marker.setLatLng([lat, lng]);

      if (progress < 1) requestAnimationFrame(animate);
      else marker.setLatLng(endLatLng);
    };

    requestAnimationFrame(animate);
    map.panTo(endLatLng, { animate: true });
  }, [position, duration, map]);

  return <Marker ref={markerRef} position={position} icon={vehicleIcon()} />;
}

export default AnimatedMarker;
