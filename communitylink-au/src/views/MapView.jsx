import { PageHead, ServiceCard, OfflineBanner } from '../components/Common.jsx';
import { CATS } from '../data/constants.js';
import { haversine, fmtDist, dirName, the } from '../lib/geo.js';

/* "Mud map": services and landmarks drawn around you, to scale, with no map tiles – works offline. */
export default function MapView({ ctx }) {
  const { D, me, area, withDist, openService, saved, trip } = ctx;
  const list = withDist(D.services.filter((s) => s.area_key === area.key));
  const W = 360, H = 360, cx = W / 2, cy = H / 2;
  const lms = area.landmarks.map((l) => ({ ...l, km: haversine(me, l) }));
  const max = Math.max(...list.map((s) => s.km), ...lms.map((l) => l.km), 0.2) * 1.12;
  const scale = (W / 2 - 26) / max;
  const kx = 111.32 * Math.cos((me.lat * Math.PI) / 180), ky = 110.57;
  const P = (p) => ({ x: cx + (p.lon - me.lon) * kx * scale, y: cy - (p.lat - me.lat) * ky * scale });
  const pts = list.map((s, i) => ({ ...s, n: i + 1, ...P(s) }));
  const rings = [max / 3, (2 * max) / 3, max];
  const font = { fontFamily: 'Figtree, sans-serif' };
  return (
    <>
      <OfflineBanner {...ctx.banner} />
      <PageHead eyebrow="Mud map · works offline" title={`Around ${the(me.name)}`} sub={`${area.area}, ${area.town}`}
        lines={() => [`Map around ${the(me.name)}.`, ...pts.map((p) => `Number ${p.n}, ${p.name}, ${fmtDist(p.km)} ${dirName(p.deg)}.`)]} />
      <div className="mapwrap">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of services and landmarks around you">
          <rect width={W} height={H} fill="var(--surface-2)" />
          {rings.map((r) => (
            <g key={r}>
              <circle cx={cx} cy={cy} r={r * scale} fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4 5" />
              <text x={cx + 4} y={cy - r * scale - 4} fontSize="10" fill="var(--muted)" style={font}>{fmtDist(r)}</text>
            </g>
          ))}
          <line x1={cx} y1="16" x2={cx} y2={H - 14} stroke="var(--line)" /><line x1="14" y1={cy} x2={W - 14} y2={cy} stroke="var(--line)" />
          <text x={cx} y="12" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--muted)" style={font}>N</text>
          {lms.filter((l) => l.id !== me.id).map((l) => { const p = P(l); return (
            <g key={l.id}><rect x={p.x - 5} y={p.y - 5} width="10" height="10" rx="2" fill="var(--muted)" opacity=".7" />
              <text x={p.x} y={p.y + 17} textAnchor="middle" fontSize="9.5" fill="var(--muted)" style={font}>{l.name}</text></g>); })}
          {pts.map((p) => (
            <g key={p.id} onClick={() => openService(p.id)} style={{ cursor: 'pointer' }}>
              <circle cx={p.x} cy={p.y} r="12" fill={CATS[p.cat].color} stroke="var(--surface)" strokeWidth="2.5" />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--surface)" style={font}>{p.n}</text>
            </g>
          ))}
          <circle cx={cx} cy={cy} r="16" fill="var(--sky)" opacity=".18" /><circle cx={cx} cy={cy} r="7" fill="var(--sky)" stroke="var(--surface)" strokeWidth="2.5" />
        </svg>
        <div className="legend"><span><b style={{ color: 'var(--sky)' }}>●</b> You ({me.name})</span><span><b style={{ color: 'var(--muted)' }}>■</b> Landmarks</span><span>Straight-line distances, worked out on the phone</span></div>
      </div>
      <section className="list">
        {pts.map((p) => <ServiceCard key={p.id} s={p} D={D} number={p.n} saved={saved.includes(p.id)} inTrip={trip.includes(p.id)} onOpen={openService} />)}
      </section>
    </>
  );
}
