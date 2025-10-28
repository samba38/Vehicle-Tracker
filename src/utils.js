// Haversine formula to calculate distance between two lat/lng in km
export function haversineDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180
  const R = 6371 // Earth radius in km
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Given two points with timestamps (ISO strings), return speed in km/h
export function calculateSpeedKmH(prev, curr) {
  if (!prev || !curr || !prev.timestamp || !curr.timestamp) return 0
  const distKm = haversineDistanceKm(prev.lat, prev.lng, curr.lat, curr.lng)
  const t1 = new Date(prev.timestamp).getTime()
  const t2 = new Date(curr.timestamp).getTime()
  const hours = (t2 - t1) / (1000 * 60 * 60)
  if (hours <= 0) return 0
  return distKm / hours
}
