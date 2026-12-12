import { IPanicCoordinates } from "@/types";

// Resolves null instead of waiting on an unanswered permission prompt, so an SOS is never blocked on GPS.
export const getCurrentCoordinates = (
  timeoutMs = 5000
): Promise<IPanicCoordinates | null> =>
  new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(null);
      return;
    }

    const timer = setTimeout(() => resolve(null), timeoutMs);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        clearTimeout(timer);
        resolve({ latitude: coords.latitude, longitude: coords.longitude });
      },
      () => {
        clearTimeout(timer);
        resolve(null);
      },
      { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 30000 }
    );
  });

export const formatCoordinates = (
  latitude: number | null | undefined,
  longitude: number | null | undefined
): string => {
  if (latitude == null || longitude == null) return "Unavailable";
  const lat = `${Math.abs(latitude).toFixed(4)}° ${latitude >= 0 ? "N" : "S"}`;
  const lng = `${Math.abs(longitude).toFixed(4)}° ${longitude >= 0 ? "E" : "W"}`;
  return `${lat}, ${lng}`;
};
