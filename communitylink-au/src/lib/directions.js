/* Offline directions engine.
   1. If the community has written directions for this service from this landmark
      (Supabase "directions" table), those are used.
   2. Otherwise steps are worked out on the phone from landmarks: straight-line distance
      (Haversine), compass bearing, and the nearby landmark that makes the best waypoint.
   These are not road-routed – real directions should be written and checked by locals. */
import { haversine, bearing, dirName, fmtDist, travelTime, the, placeName } from './geo.js';
import { ROADS, ROADHOUSES } from '../data/constants.js';

export const serviceTarget = (s) => ({ ...s, arrive: `${s.name} is on your ${s.side} – the ${s.building}`, pic: [s.building.split(' – ')[0], s.cat] });
export const landmarkTarget = (l, msg) => ({ ...l, arrive: msg || `You're at ${the(l.name)}`, pic: [l.name] });

export function localSteps(D, from, tgt) {
  const written = tgt.id && D.directions.find((d) => d.service_id === tgt.id && d.from_landmark_id === from.id);
  if (written) return written.steps.map((s) => ({ ...s, pic: s.k === 'arrive' ? tgt.pic : s.pic }));
  const steps = []; const d = haversine(from, tgt); const b1 = bearing(from, tgt);
  if (d < 0.12) {
    steps.push({ k: 'straight', t: `From ${the(from.name)}, it's only about ${fmtDist(d)} away – look ${dirName(b1)}`, pic: tgt.pic });
  } else {
    const lms = D.areaOf(tgt.area_key).landmarks.filter((l) => l.name !== from.name && l.id !== tgt.id);
    let best = null;
    for (const v of lms) {
      const a = haversine(from, v), c = haversine(v, tgt);
      if (a > 0.08 && c > 0.08 && a + c <= d * 1.35 && (!best || a + c < best.score)) best = { v, a, c, score: a + c };
    }
    if (best) {
      const bA = bearing(from, best.v), bB = bearing(best.v, tgt); const ch = ((bB - bA + 540) % 360) - 180;
      steps.push({ k: 'straight', t: `From ${the(from.name)}, head ${dirName(bA)} towards ${the(best.v.name)} – about ${fmtDist(best.a)}`, pic: [best.v.name] });
      if (Math.abs(ch) < 25) steps.push({ k: 'straight', t: `Keep going ${dirName(bB)} past ${the(best.v.name)} for about ${fmtDist(best.c)}`, pic: tgt.pic });
      else steps.push({ k: ch > 0 ? 'right' : 'left', t: `At ${the(best.v.name)}, turn ${ch > 0 ? 'right' : 'left'} and walk ${dirName(bB)} for about ${fmtDist(best.c)}`, pic: tgt.pic });
    } else steps.push({ k: 'straight', t: `From ${the(from.name)}, head ${dirName(b1)} for about ${fmtDist(d)}`, pic: tgt.pic });
  }
  steps.push({ k: 'arrive', t: tgt.arrive, pic: tgt.pic });
  return steps;
}

/** Towns and roadhouses with fuel that lie roughly along a straight line from a to b. */
export function fuelStops(D, a, b) {
  const ml = (((a.lat + b.lat) / 2) * Math.PI) / 180;
  const P = (p) => ({ x: p.lon * Math.cos(ml) * 111.3, y: p.lat * 110.6 });
  const A = P(a), B = P(b); const vx = B.x - A.x, vy = B.y - A.y; const L2 = vx * vx + vy * vy, L = Math.sqrt(L2);
  const cands = [
    ...D.areas.filter((ar) => D.services.some((s) => s.area_key === ar.key && s.cat === 'food')).map((ar) => ({ name: placeName(ar), town: ar.town, lat: ar.lat, lon: ar.lon })),
    ...ROADHOUSES.map(([n, lat, lon]) => ({ name: n, town: n, lat, lon })),
  ];
  const seen = new Set();
  return cands
    .map((c) => { const p = P(c); const t = ((p.x - A.x) * vx + (p.y - A.y) * vy) / L2; const cross = Math.abs((p.x - A.x) * vy - (p.y - A.y) * vx) / L; return { c, t, cross }; })
    .filter((o) => o.t > 0.05 && o.t < 0.95 && o.cross < Math.max(45, L * 0.12) && !seen.has(o.c.town) && seen.add(o.c.town))
    .sort((x, y) => x.t - y.t).slice(0, 5)
    .map((o) => ({ name: o.c.name, km: Math.round(o.t * L) }));
}

/** One leg of a journey: from a landmark (or service) to a target. */
export function leg(D, from, tgt) {
  const km = haversine(from, tgt);
  if (from.area_key === tgt.area_key) return { tgt, km, steps: localSteps(D, from, tgt) };
  const A = D.areaOf(tgt.area_key); const hub = A.landmarks[0]; const hk = haversine(from, hub);
  const fromTown = D.areaOf(from.area_key).town;
  const where = tgt.town === fromTown ? A.area : placeName(A) === tgt.town ? tgt.town : `${A.area}, ${tgt.town}`;
  const travel = { k: 'travel', t: `Travel ${dirName(bearing(from, hub))} to ${the(hub.name)} in ${where} – ${fmtDist(hk)}, ${travelTime(hk)}`, pic: [hub.name] };
  if (hk > 150) { travel.road = ROADS[tgt.town] || ROADS[fromTown] || 'Mostly sealed highway.'; travel.fuel = fuelStops(D, from, hub); }
  const rest = tgt.id === hub.id ? [{ k: 'arrive', t: tgt.arrive, pic: tgt.pic }] : localSteps(D, hub, tgt);
  return { tgt, km, steps: [travel, ...rest] };
}

/** Puts trip stops in a sensible order (nearest next) and builds every leg. */
export function tripOrder(D, start, ids) {
  let cur = start; const left = ids.map(D.byId).filter(Boolean); const out = [];
  while (left.length) { left.sort((a, b) => haversine(cur, a) - haversine(cur, b)); const n = left.shift(); out.push(n); cur = n; }
  return out;
}
export function tripLegs(D, start, ids) {
  let from = start;
  return tripOrder(D, start, ids).map((s) => { const L = leg(D, from, serviceTarget(s)); from = s; return L; });
}
