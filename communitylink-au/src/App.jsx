import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { initialData, refreshData, sendReport } from './lib/data.js';
import { store } from './lib/storage.js';
import { haversine, bearing, placeName } from './lib/geo.js';
import { GearIcon, PinIcon, TabIcon } from './components/Icons.jsx';
import Home from './views/Home.jsx';
import Find from './views/Find.jsx';
import MapView from './views/MapView.jsx';
import Trip from './views/Trip.jsx';
import Saved from './views/Saved.jsx';
import Help from './views/Help.jsx';
import LocationSheet from './sheets/LocationSheet.jsx';
import ServiceSheet from './sheets/ServiceSheet.jsx';
import ShareSheet from './sheets/ShareSheet.jsx';
import ReportSheet from './sheets/ReportSheet.jsx';
import SettingsSheet from './sheets/SettingsSheet.jsx';
import NavMode from './nav/NavMode.jsx';

const TABS = [['home', 'Home'], ['find', 'Find'], ['map', 'Map'], ['trip', 'Trip'], ['saved', 'Saved'], ['help', 'Help']];
const DEFAULT_LM = 'Port Augusta|Town centre#0';

/** useState that is also kept in localStorage. */
function usePersisted(key, initial) {
  const [v, setV] = useState(() => store.get(key, initial));
  useEffect(() => { store.set(key, v); }, [key, v]);
  return [v, setV];
}

export default function App() {
  const [D, setD] = useState(initialData);
  const [tab, setTab] = useState('home');
  const [lmId, setLmId] = usePersisted('lm', DEFAULT_LM);
  const [saved, setSaved] = usePersisted('saved', []);
  const [trip, setTripRaw] = usePersisted('trip', []);
  const [reports, setReports] = usePersisted('reports', []);
  const [feedback, setFb] = usePersisted('fb', {});
  const [prefs, setPrefs] = usePersisted('prefs', { easy: false, hc: false });
  const [online, setOnline] = useState(navigator.onLine);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(null);
  const [sheet, setSheet] = useState(null);
  const [nav, setNav] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const searchRef = useRef(null);
  const toastTimer = useRef();

  const me = D.lmOf(lmId) || D.lmOf(DEFAULT_LM) || D.landmarks[0];
  const area = D.areaOf(me.area_key);
  const toast = useCallback((m) => { setToastMsg(m); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToastMsg(''), 2600); }, []);
  const setTrip = (t) => setTripRaw(t.filter((id) => D.byId(id)));

  // Preferences → classes on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('easy', prefs.easy);
    document.documentElement.classList.toggle('hc', prefs.hc);
  }, [prefs]);

  // Online / offline
  const flushReports = useCallback(async () => {
    const waiting = store.get('reports', []).filter((r) => !r.sent);
    if (!waiting.length || !navigator.onLine) return;
    let sent = 0;
    for (const r of waiting) { try { if (await sendReport(r)) { r.sent = true; sent++; } } catch { /* try again later */ } }
    if (sent) { setReports((all) => all.map((x) => waiting.find((w) => w.at === x.at && w.sent) ? { ...x, sent: true } : x)); toast(`${sent} report${sent > 1 ? 's' : ''} sent – thank you`); }
  }, [setReports, toast]);
  const syncNow = useCallback(async (quiet) => {
    try { const fresh = await refreshData(); if (fresh) { setD(fresh); if (!quiet) toast('Directory updated'); } else if (!quiet) toast('Directory is up to date'); }
    catch (e) { if (!quiet) toast('Could not update – using the saved directory'); console.warn(e); }
    flushReports();
  }, [flushReports, toast]);
  useEffect(() => {
    syncNow(true);
    const on = () => { setOnline(true); syncNow(true); };
    const off = () => setOnline(false);
    window.addEventListener('online', on); window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, [syncNow]);

  const withDist = useCallback((list) => list.map((s) => ({ ...s, km: haversine(me, s), deg: bearing(me, s) })).sort((a, b) => a.km - b.km), [me]);
  const dataKb = useMemo(() => Math.round(JSON.stringify({ a: D.areas, s: D.services, v: D.visits }).length / 1024), [D]);
  const pending = reports.filter((r) => !r.sent).length;

  const copy = (text, msg) => {
    const ok = () => toast(msg || `Copied ${text}`);
    try { navigator.clipboard.writeText(text).then(ok, () => toast('Copy not available – press and hold to copy')); } catch { toast('Copy not available – press and hold to copy'); }
  };
  const useGps = () => {
    const fail = () => toast("GPS isn't available – choose your landmark instead");
    if (!navigator.geolocation) return fail();
    navigator.geolocation.getCurrentPosition((p) => {
      const here = { lat: p.coords.latitude, lon: p.coords.longitude };
      const best = D.landmarks.map((l) => ({ l, km: haversine(l, here) })).sort((a, b) => a.km - b.km)[0];
      setLmId(best.l.id); setSheet(null);
      toast(`Nearest landmark: ${best.l.name}, ${placeName(D.areaOf(best.l.area_key))}`);
    }, fail, { timeout: 10000, maximumAge: 600000 });
  };
  const go = (t) => { setTab(t); if (t !== 'find') setQ(''); window.scrollTo(0, 0); };

  const ctx = {
    D, me, area, withDist, saved, trip, setTrip, feedback, prefs, setPrefs, online, pending, dataKb, q, cat, searchRef, toast, copy, useGps,
    banner: { offline: !online, syncedAt: D.syncedAt, pending },
    go, syncNow: () => syncNow(false),
    setQuery: (v) => { setQ(v); if (tab !== 'find') { setTab('find'); requestAnimationFrame(() => searchRef.current?.focus()); } },
    pickCat: (k) => { setCat(tab === 'find' && cat === k ? null : k); setQ(''); go('find'); },
    clearFilters: () => { setCat(null); setQ(''); },
    openService: (id) => setSheet({ type: 'service', id }),
    openSheet: setSheet, closeSheet: () => setSheet(null),
    toggleSaved: (id) => { const has = saved.includes(id); setSaved(has ? saved.filter((x) => x !== id) : [...saved, id]); toast(has ? 'Removed from saved' : 'Saved for offline use'); },
    toggleTrip: (id) => { const has = trip.includes(id); const t = has ? trip.filter((x) => x !== id) : [...trip, id]; setTrip(t); toast(has ? 'Removed from trip' : `Added to trip · ${t.length} stop${t.length > 1 ? 's' : ''}`); },
    setFeedback: (id, v) => setFb({ ...feedback, [id]: v }),
    addReport: async (r) => {
      const rep = { ...r, at: Date.now(), sent: false };
      setReports((all) => [...all, rep]);
      if (navigator.onLine) { try { if (await sendReport(rep)) { setReports((all) => all.map((x) => x.at === rep.at ? { ...x, sent: true } : x)); toast('Report sent – thank you'); return; } } catch { /* queued */ } }
      toast(navigator.onLine ? 'Report saved – it will send later' : 'Saved – it will send when you have signal');
    },
    startNav: (n) => { setSheet(null); setNav(n); },
  };

  const View = { home: Home, find: Find, map: MapView, trip: Trip, saved: Saved, help: Help }[tab];
  return (
    <>
      <div className="app">
        <header className="top">
          <div className="top-row">
            <div className="brand">
              <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="var(--ochre)" /><path d="M13 5.5c-3 0-5.3 2.3-5.3 5.2 0 3.8 5.3 9.8 5.3 9.8s5.3-6 5.3-9.8c0-2.9-2.3-5.2-5.3-5.2zm0 7.3a2.1 2.1 0 110-4.2 2.1 2.1 0 010 4.2z" fill="var(--ochre-ink)" /></svg>
              CommunityLink
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="net" data-off={online ? '0' : '1'} role="status"><span className="dot" />{online ? 'Online' : 'Offline'}</span>
              <button className="gear" type="button" aria-label="Settings" onClick={() => setSheet({ type: 'settings' })}><GearIcon /></button>
            </div>
          </div>
          <button className="where" type="button" aria-haspopup="dialog" onClick={() => setSheet({ type: 'location' })}>
            <PinIcon size={18} color="var(--ochre)" />
            <span className="where-t"><small>I'm near</small><b>{me.name}</b><span>{placeName(area) === area.town ? area.town : `${area.area}, ${area.town}`}</span></span>
            <span className="chg">Change</span>
          </button>
        </header>
        <main id="view"><View ctx={ctx} /></main>
      </div>

      <nav className="tabs" aria-label="Main">
        <div className="tabs-in">
          {TABS.map(([k, l]) => (
            <button key={k} className="tab" type="button" data-k={k} aria-current={tab === k ? 'page' : undefined} onClick={() => go(k)}>
              <span className="tabic"><TabIcon k={k} />{k === 'trip' && trip.length > 0 && <i>{trip.length}</i>}</span>{l}
            </button>
          ))}
        </div>
      </nav>

      {sheet?.type === 'location' && <LocationSheet D={D} me={me} onClose={() => setSheet(null)} onGps={useGps}
        onDone={(id) => { setLmId(id); setCat(null); setSheet(null); toast(`Location set: ${D.lmOf(id).name}`); }} />}
      {sheet?.type === 'service' && D.byId(sheet.id) && <ServiceSheet key={sheet.id} ctx={ctx} id={sheet.id} />}
      {sheet?.type === 'share' && <ShareSheet ctx={ctx} id={sheet.id} steps={sheet.steps} />}
      {sheet?.type === 'report' && <ReportSheet ctx={ctx} id={sheet.id} />}
      {sheet?.type === 'settings' && <SettingsSheet ctx={ctx} />}
      {nav && <NavMode D={D} nav={nav} setNav={setNav} toast={toast} />}
      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </>
  );
}
