import { useState } from 'react';
import { Sheet, SpeakButton, CallButton, tel } from '../components/Common.jsx';
import { CatIcon, TurnIcon } from '../components/Icons.jsx';
import TripExtra from '../components/TripExtra.jsx';
import { CATS, BRING } from '../data/constants.js';
import { leg, serviceTarget } from '../lib/directions.js';
import { status, arriveInfo, hoursText } from '../lib/hours.js';
import { haversine, bearing, fmtDist, cap, dirName, travelTime, travelMin, the, placeName } from '../lib/geo.js';

export default function ServiceSheet({ ctx, id }) {
  const { D, me, withDist, saved, toggleSaved, trip, toggleTrip, startNav, closeSheet, openSheet, feedback, setFeedback, copy } = ctx;
  const s = withDist([D.byId(id)])[0];
  const [now, setNow] = useState(-1);
  const st = status(s);
  const R = leg(D, me, serviceTarget(s));
  const near = D.areaOf(s.area_key).landmarks.map((l) => ({ l, km: haversine(l, s) })).sort((a, b) => a.km - b.km)[0];
  const a = arriveInfo(s, travelMin(s.km));
  const isSaved = saved.includes(id), inTrip = trip.includes(id);
  return (
    <Sheet label={s.name} onClose={closeSheet}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <CatIcon cat={s.cat} size={24} />
        <div style={{ minWidth: 0 }}><p className="eyebrow" style={{ margin: 0 }}>{CATS[s.cat].label} · {placeName(D.areaOf(s.area_key))}</p><h2 style={{ fontSize: '1.3rem' }}>{s.name}</h2></div>
      </div>
      <div><span className={`pill ${st.cls}`}>{st.txt}</span></div>
      <div className="compass">
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="var(--surface)" stroke="var(--sky)" strokeWidth="2" /><text x="22" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--sky)">N</text>
          <g transform={`rotate(${s.deg} 22 22)`}><path d="M22 8l5 16h-10z" fill="var(--ochre)" /><path d="M22 36l-5-12h10z" fill="var(--line)" /></g></svg>
        <div style={{ minWidth: 0 }}><b>{fmtDist(s.km)} {cap(dirName(s.deg))}</b><div className="note">{travelTime(s.km)} from {the(me.name)}</div></div>
      </div>
      <div className={`eta ${a.ok ? 'ok' : a.warn ? 'warn' : 'bad'}`}><b>If you leave now:</b> {a.txt}</div>
      <div className="tags">{s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      <div className="btns">
        <button className="btn primary" type="button" onClick={() => { closeSheet(); startNav({ legs: [R], start: me }); }}>Start directions</button>
        <button className="btn" type="button" aria-pressed={inTrip} onClick={() => toggleTrip(id)}>{inTrip ? '✓ In trip' : '+ Add to trip'}</button>
      </div>
      <section className="route" aria-labelledby="rtTitle">
        <div className="route-head">
          <div style={{ minWidth: 0 }}><p className="eyebrow" style={{ margin: 0 }}>Directions · no signal needed</p><h3 id="rtTitle">From {the(me.name)}</h3></div>
          <SpeakButton getLines={() => [`Directions to ${s.name}, starting from ${the(me.name)}.`, ...R.steps.map((x, i) => `Step ${i + 1}. ${x.t}.`)]} onLine={(i) => setNow(i - 1)} onDone={() => setNow(-1)} />
        </div>
        <ol className="steps">
          {R.steps.map((x, i) => (
            <li className={`step ${now === i ? 'now' : ''}`} key={i}>
              <span className={`turn turn-${x.k}`} aria-hidden="true"><TurnIcon k={x.k} /></span>
              <span style={{ minWidth: 0 }}>{x.t}<TripExtra step={x} /></span>
            </li>
          ))}
        </ol>
        <p className="note" style={{ margin: 0 }}>Worked out on the phone from landmarks. Local community members check directions before they're published.</p>
      </section>
      <details className="bring"><summary>What to bring</summary><ul>{BRING[s.cat].map((b) => <li key={b}>{b}</li>)}</ul></details>
      <dl className="rows" style={{ margin: 0 }}>
        <div className="row"><dt>Hours</dt><dd>{hoursText(s)}</dd></div>
        <div className="row"><dt>Location</dt><dd>{fmtDist(near.km)} {dirName(bearing(near.l, s))} of {the(near.l.name)}, {placeName(D.areaOf(s.area_key))}</dd></div>
        <div className="row"><dt>Phone</dt><dd><a className="phone-num" href={tel(s.phone)}>{s.phone}</a></dd></div>
        <div className="row"><dt>About</dt><dd>{s.org}.</dd></div>
      </dl>
      <div className="btns">
        <CallButton number={s.phone} label={s.name} full />
        <button className="btn" type="button" onClick={() => copy(s.phone)}>Copy number</button>
        <button className="btn" type="button" aria-pressed={isSaved} onClick={() => toggleSaved(id)}>{isSaved ? '★ Saved' : '☆ Save'}</button>
        <button className="btn" type="button" onClick={() => openSheet({ type: 'share', id, steps: R.steps })}>Share by text</button>
        <button className="btn" type="button" onClick={() => openSheet({ type: 'report', id })}>Report a change</button>
      </div>
      <div className="fb"><span>Was this helpful?</span>
        {feedback[id] ? <b>Thanks for telling us</b> : <>
          <button className="copy" type="button" onClick={() => setFeedback(id, 'up')}>👍 Yes</button>
          <button className="copy" type="button" onClick={() => setFeedback(id, 'down')}>👎 No</button></>}
      </div>
      <button className="btn" type="button" onClick={closeSheet}>Close</button>
    </Sheet>
  );
}
