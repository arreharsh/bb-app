/**
 * Haversine formula to calculate distance between two lat/lng coordinates.
 * Returns distance in kilometers.
 */
export function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Format distance for display (e.g., "1.2 km away" or "800 m away")
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m away`;
  }
  return `${km.toFixed(1)} km away`;
}

/**
 * Filter artists by travel radius using haversine distance.
 * Only returns artists where distance <= travel_radius_km
 */
export function filterArtistsByDistance<
  T extends { latitude: number; longitude: number; travel_radius_km: number }
>(
  artists: T[],
  userLat: number,
  userLng: number
): (T & { distance: number })[] {
  return artists
    .map((artist) => ({
      ...artist,
      distance: haversineDistance(userLat, userLng, artist.latitude, artist.longitude),
    }))
    .filter((artist) => artist.distance <= artist.travel_radius_km);
}

/**
 * Sort salons by distance from user (nearest first).
 */
export function sortSalonsByDistance<
  T extends { latitude: number; longitude: number }
>(
  salons: T[],
  userLat: number,
  userLng: number
): (T & { distance: number })[] {
  return salons
    .map((salon) => ({
      ...salon,
      distance: haversineDistance(userLat, userLng, salon.latitude, salon.longitude),
    }))
    .sort((a, b) => a.distance - b.distance);
}
