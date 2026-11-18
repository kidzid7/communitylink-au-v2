/* Loads the directory: Supabase when online → copy saved on the phone → built-in example data. */
import { supabase } from './supabase.js';
import { store } from './storage.js';
import { buildSeed } from '../data/seed.js';

function index(raw, source, syncedAt) {
  const areas = raw.areas.slice().sort((a, b) => a.sort - b.sort).map((a) => ({
    ...a, landmarks: raw.landmarks.filter((l) => l.area_key === a.key).sort((x, y) => x.sort - y.sort)
      .map((l) => ({ ...l, town: a.town, area: a.area })),
  }));
  const aMap = new Map(areas.map((a) => [a.key, a]));
  const landmarks = areas.flatMap((a) => a.landmarks);
  const lMap = new Map(landmarks.map((l) => [l.id, l]));
  const services = raw.services.map((s) => { const a = aMap.get(s.area_key); return { ...s, town: a.town, area: a.area }; });
  const sMap = new Map(services.map((s) => [s.id, s]));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const visits = raw.visits.map((v) => {
    const date = v.visit_date ? new Date(v.visit_date + 'T00:00:00') : new Date(today.getTime() + v.day_offset * 864e5);
    const a = aMap.get(v.area_key);
    return { ...v, date, town: a.town, area: a.area, where: lMap.get(v.landmark_id) || a.landmarks[0] };
  }).filter((v) => v.date >= today).sort((x, y) => x.date - y.date);
  const towns = [];
  areas.forEach((a) => {
    let t = towns.find((x) => x.key === a.town);
    if (!t) { t = { key: a.town, region: a.region, areas: [] }; towns.push(t); }
    t.areas.push(a);
  });
  const regions = [];
  towns.forEach((t) => { let r = regions.find((x) => x.name === t.region); if (!r) { r = { name: t.region, towns: [] }; regions.push(r); } r.towns.push(t); });
  return {
    source, syncedAt, regions, towns, areas, landmarks, services, visits, directions: raw.directions || [],
    areaOf: (k) => aMap.get(k), lmOf: (id) => lMap.get(id), byId: (id) => sMap.get(id),
  };
}

const SEED_DATE = '2026-11-18T09:12:00+10:30';
export function initialData() {
  const cached = store.get('data', null);
  if (cached) return index(cached.raw, 'cache', cached.syncedAt);
  return index(buildSeed(), 'example', SEED_DATE);
}

async function fetchAll() {
  const q = (t) => supabase.from(t).select('*').then(({ data, error }) => { if (error) throw error; return data; });
  const [areas, landmarks, services, visits, directions] = await Promise.all(['areas', 'landmarks', 'services', 'visits', 'directions'].map(q));
  if (!areas.length) throw new Error('Supabase has no data yet – run supabase/seed.sql');
  return { areas, landmarks, services, visits, directions };
}

/** Returns fresh data from Supabase, or null if offline / not set up. */
export async function refreshData() {
  if (!supabase || !navigator.onLine) return null;
  const raw = await fetchAll();
  const syncedAt = new Date().toISOString();
  store.set('data', { raw, syncedAt });
  return index(raw, 'live', syncedAt);
}

/** Change reports: sent now when online, otherwise queued on the phone. */
export async function sendReport(r) {
  if (!supabase) return false;
  const { error } = await supabase.from('reports').insert({ service_id: r.id, what: r.what, note: r.note || null });
  if (error) throw error;
  return true;
}
