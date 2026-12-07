// Rough location for the visitor's worm label, from Vercel's IP geolocation
// headers. City only; nothing is stored. Locally (no headers) it returns null
// and the worm simply goes unlabeled.
export default function handler(req, res) {
  const raw = req.headers['x-vercel-ip-city'];
  let city = null;
  try {
    city = raw ? decodeURIComponent(String(raw)) : null;
  } catch (e) {
    city = null;
  }
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).json({ city: city ? city.toLowerCase() : null });
}
