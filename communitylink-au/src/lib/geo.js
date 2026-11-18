/* Distance and direction maths – runs fully on the phone, no internet or maps API. */
export function haversine(a, b) {
  const R = 6371, r = (x) => (x * Math.PI) / 180;
  const dLa = r(b.lat - a.lat), dLo = r(b.lon - a.lon);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h)); // kilometres
}
export function bearing(a, b) {
  const r = (x) => (x * Math.PI) / 180;
  const y = Math.sin(r(b.lon - a.lon)) * Math.cos(r(b.lat));
  const x = Math.cos(r(a.lat)) * Math.sin(r(b.lat)) - Math.sin(r(a.lat)) * Math.cos(r(b.lat)) * Math.cos(r(b.lon - a.lon));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360; // degrees from north
}
const DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
export const dirName = (deg) => DIRS[Math.round(deg / 45) % 8];
export const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const fmtDist = (km) =>
  km < 0.1 ? `${Math.max(10, Math.round(km * 100) * 10)} m`
  : km < 1 ? `${Math.round(km * 20) * 50} m`
  : km < 10 ? `${km.toFixed(1)} km`
  : `${Math.round(km)} km`;
/** Walking under 2 km (5 km/h), otherwise driving (45 km/h in town, 90 km/h on highways). */
export const travelMin = (km) => (km <= 2 ? Math.max(1, Math.round((km / 5) * 60)) : Math.round((km / (km > 40 ? 90 : 45)) * 60 + 5));
export const fmtMins = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min`);
export const travelTime = (km) => `about ${fmtMins(travelMin(km))} ${km <= 2 ? 'walk' : 'drive'}`;
/** "the footy oval", but proper names stay as they are. */
export const the = (n) => (/^(Rundle|Hindley|Victoria|Central|Adelaide)/.test(n) ? n : 'the ' + n.toLowerCase());
export const placeName = (a) =>
  a.area === 'Town centre' || a.area === 'City centre' || a.area.endsWith(' centre') ? a.town : a.area;
