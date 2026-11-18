import { PageHead, OfflineBanner } from '../components/Common.jsx';
import { tripOrder, tripLegs } from '../lib/directions.js';
import { arriveInfo } from '../lib/hours.js';
import { fmtDist, travelMin, the, placeName } from '../lib/geo.js';

export default function Trip({ ctx }) {
  const { D, me, trip, setTrip, openService, startNav, toast } = ctx;
  const stops = tripOrder(D, me, trip);
  if (!stops.length) return (
    <>
      <PageHead eyebrow="Plan once, go once" title="Your trip" lines={() => ['Your trip is empty. Open any service and tap Add to trip.']} />
      <div className="empty">No stops yet. Open any service and tap <b>Add to trip</b>.<br />Good for doing the clinic, Centrelink and the store in one trip to town.</div>
    </>
  );
  const legs = tripLegs(D, me, trip);
  let mins = 0, total = 0;
  return (
    <>
      <OfflineBanner {...ctx.banner} />
      <PageHead eyebrow="Plan once, go once" title="Your trip" sub={`${stops.length} stop${stops.length > 1 ? 's' : ''} · ${fmtDist(legs.reduce((a, l) => a + l.km, 0))} · best order from ${the(me.name)}`}
        lines={() => [`Your trip has ${stops.length} stops, in the best order.`, ...stops.map((s, i) => `Stop ${i + 1}: ${s.name}.`)]} />
      <div className="stops">
        {stops.map((s, i) => {
          const km = legs[i].km; total += km; const a = arriveInfo(s, mins + travelMin(km)); mins += travelMin(km) + 30;
          return (
            <div className="stop" key={s.id}><span className="stopn">{i + 1}</span>
              <div style={{ minWidth: 0 }}>
                <button className="link stoplink" type="button" onClick={() => openService(s.id)}>{s.name}</button>
                <div className="note">{fmtDist(km)} from {i ? `stop ${i}` : the(me.name)} · {placeName(D.areaOf(s.area_key))}</div>
                <div className={`eta ${a.ok ? 'ok' : a.warn ? 'warn' : 'bad'}`}>{a.txt}</div>
              </div>
              <button className="x" type="button" aria-label={`Remove ${s.name}`} onClick={() => setTrip(trip.filter((x) => x !== s.id))}>✕</button>
            </div>
          );
        })}
      </div>
      <p className="note" style={{ margin: 0 }}>Times allow about 30 minutes at each stop.</p>
      <div className="btns">
        <button className="btn primary" type="button" onClick={() => startNav({ legs, start: me })}>Start trip</button>
        <button className="btn" type="button" onClick={() => { setTrip([]); toast('Trip cleared'); }}>Clear trip</button>
      </div>
    </>
  );
}
