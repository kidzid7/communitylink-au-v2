import { useEffect, useState } from 'react';
import { SpeakButton, Sheet, tel } from '../components/Common.jsx';
import { TurnIcon, PinIcon } from '../components/Icons.jsx';
import LandmarkPicture from '../components/LandmarkPicture.jsx';
import TripExtra from '../components/TripExtra.jsx';
import { leg, localSteps, landmarkTarget } from '../lib/directions.js';
import { status } from '../lib/hours.js';
import { haversine, the } from '../lib/geo.js';
import { stopSpeaking } from '../lib/speech.js';

/* Full-screen, one-step-at-a-time directions. nav = { legs, start, back? } */
export default function NavMode({ D, nav, setNav, toast }) {
  const [i, setI] = useState(0);
  const [lost, setLost] = useState(false);
  const steps = nav.legs.flatMap((L, li) => L.steps.map((st, si) => ({ ...st, li, last: si === L.steps.length - 1 })));
  const st = steps[Math.min(i, steps.length - 1)];
  const L = nav.legs[st.li];
  const end = i === steps.length - 1;
  const multi = nav.legs.length > 1;

  useEffect(() => { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; stopSpeaking(); }; }, []);
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape' && !lost) { e.preventDefault(); setNav(null); } };
    document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key);
  }, [lost, setNav]);

  const goTo = (n) => { stopSpeaking(); setI(Math.max(0, Math.min(steps.length - 1, n))); };
  const takeBack = () => {
    const last = nav.legs[nav.legs.length - 1].tgt;
    setNav({ legs: [leg(D, last, landmarkTarget(nav.start, `You're back at ${the(nav.start.name)}`))], start: nav.start, back: true });
    setI(0);
  };
  const restartFrom = (lmId) => {
    const from = D.lmOf(lmId);
    const legs = nav.legs.slice();
    legs[st.li] = { tgt: L.tgt, km: haversine(from, L.tgt), steps: localSteps(D, from, L.tgt) };
    setNav({ ...nav, legs });
    setI(legs.slice(0, st.li).reduce((a, x) => a + x.steps.length, 0));
    setLost(false); toast(`New directions from ${the(from.name)}`);
  };

  return (
    <div className="nav" role="dialog" aria-modal="true" aria-label="Directions">
      <div className="nav-top">
        <button className="copy" type="button" onClick={() => setNav(null)}>✕ End</button>
        <div className="nav-t"><small>{nav.back ? 'Way back' : multi ? `Stop ${st.li + 1} of ${nav.legs.length}` : 'Directions'}</small><b>{nav.back ? the(nav.start.name) : L.tgt.name}</b></div>
        <SpeakButton key={i} label="Read" getLines={() => [`Step ${i + 1}. ${st.t}.`]} />
      </div>
      <div className="dots" aria-hidden="true">{steps.map((_, k) => <span key={k} className={k < i ? 'done' : k === i ? 'cur' : ''} />)}</div>
      <div className="nav-body">
        <p className="eyebrow" style={{ margin: 0 }}>Step {i + 1} of {steps.length}</p>
        <div className="bigstep">
          <span className={`turn turn-${st.k} big`} aria-hidden="true"><TurnIcon k={st.k} size={40} /></span>
          <p aria-live="polite">{st.t}</p>
        </div>
        <TripExtra step={st} />
        {st.pic && <LandmarkPicture label={st.pic[0]} cat={st.pic[1]} />}
        {st.k === 'arrive' && !nav.back && L.tgt.hours && (
          <div className={`eta ${status(L.tgt).cls === 'closed' ? 'bad' : 'ok'}`}>{status(L.tgt).txt}</div>
        )}
      </div>
      <div className="nav-foot">
        <div className="btns">
          <button className="btn" type="button" disabled={i === 0} onClick={() => goTo(i - 1)}>← Back</button>
          {end ? <button className="btn primary" type="button" onClick={() => { setNav(null); toast(nav.back ? "You're back" : "You've arrived"); }}>{nav.back ? 'Finish' : "I'm here ✓"}</button>
            : <button className="btn primary" type="button" onClick={() => goTo(i + 1)}>Next →</button>}
        </div>
        <div className="btns">
          {st.k !== 'travel' && st.k !== 'arrive' ? <button className="btn" type="button" onClick={() => setLost(true)}>I'm lost</button> : <span />}
          {end && !nav.back ? <button className="btn" type="button" onClick={takeBack}>Take me back</button> : <span />}
        </div>
      </div>
      {lost && (
        <Sheet label="I'm lost" onClose={() => setLost(false)} z={45}>
          <div><p className="eyebrow" style={{ margin: 0 }}>That's OK</p><h2 style={{ fontSize: '1.3rem' }}>Which of these can you see?</h2></div>
          <div className="lmgrid">
            {D.areaOf(L.tgt.area_key).landmarks.filter((l) => l.id !== L.tgt.id).map((l) => (
              <button key={l.id} className="lm" type="button" onClick={() => restartFrom(l.id)}><PinIcon />{l.name}</button>
            ))}
          </div>
          {L.tgt.phone && <p className="note" style={{ margin: 0 }}>You can also call the service: <a href={tel(L.tgt.phone)}>{L.tgt.phone}</a></p>}
          <button className="btn" type="button" onClick={() => setLost(false)}>Cancel</button>
        </Sheet>
      )}
    </div>
  );
}
