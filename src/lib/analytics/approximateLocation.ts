export type ApproximateLocation = {
  country: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
};

function readTextHeader(headers: Headers, name: string, maxLength: number): string | null {
  const value = headers.get(name)?.trim();
  if (!value) return null;

  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // Keep the original value when a proxy sends an invalid escape sequence.
  }

  const cleaned = decoded.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return cleaned ? cleaned.slice(0, maxLength) : null;
}

function readCoordinateHeader(headers: Headers, name: string, min: number, max: number): number | null {
  const value = headers.get(name);
  if (!value) return null;

  const coordinate = Number(value);
  if (!Number.isFinite(coordinate) || coordinate < min || coordinate > max) return null;
  return Number(coordinate.toFixed(1));
}

export function getApproximateLocation(headers: Headers): ApproximateLocation {
  const country = readTextHeader(headers, "x-vercel-ip-country", 2)?.toUpperCase() ?? null;
  return {
    country: country && /^[A-Z]{2}$/.test(country) ? country : null,
    city: readTextHeader(headers, "x-vercel-ip-city", 100),
    latitude: readCoordinateHeader(headers, "x-vercel-ip-latitude", -90, 90),
    longitude: readCoordinateHeader(headers, "x-vercel-ip-longitude", -180, 180),
  };
}