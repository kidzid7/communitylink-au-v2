import { useState } from 'react';
import { Sheet } from '../components/Common.jsx';
import { PinIcon } from '../components/Icons.jsx';

/* Town → Suburb/area → closest landmark. GPS is optional. */
export default function LocationSheet({ D, me, onDone, onClose, onGps }) {
  const [town, setTown] = useState(me.town);
  const [areaKey, setAreaKey] = useState(me.area_key);
  const [lmId, setLmId] = useState(me.id);
  const T = D.towns.find((t) => t.key === town);
  const A = D.areaOf(areaKey);
  return (
    <Sheet label="Set your location" onClose={onClose}>
      <div><p className="eyebrow" style={{ margin: 0 }}>Set your location</p><h2 style={{ fontSize: '1.3rem' }}>Where are you?</h2></div>
      <button className="btn" type="button" onClick={onGps}><PinIcon /> Use phone GPS (no data used)</button>
      <div className="field">
        <label htmlFor="selTown"><i>1</i>Town or community</label>
        <select id="selTown" value={town} onChange={(e) => { const t = D.towns.find((x) => x.key === e.target.value); setTown(t.key); setAreaKey(t.areas[0].key); setLmId(t.areas[0].landmarks[0].id); }}>
          {D.regions.map((r) => <optgroup key={r.name} label={r.name}>{r.towns.map((t) => <option key={t.key} value={t.key}>{t.key}</option>)}</optgroup>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="selArea"><i>2</i>Suburb or area</label>
        <select id="selArea" value={areaKey} onChange={(e) => { setAreaKey(e.target.value); setLmId(D.areaOf(e.target.value).landmarks[0].id); }}>
          {T.areas.map((a) => <option key={a.key} value={a.key}>{a.area}</option>)}
        </select>
      </div>
      <div className="field">
        <span className="flabel"><i>3</i>Which landmark is closest to you?</span>
        <div className="lmgrid">
          {A.landmarks.map((l) => (
            <button key={l.id} className="lm" type="button" aria-pressed={l.id === lmId} onClick={() => setLmId(l.id)}><PinIcon />{l.name}</button>
          ))}
        </div>
      </div>
      <p className="note" style={{ margin: 0 }}>Directions will start from this landmark. GPS is optional – nothing is tracked or stored.</p>
      <button className="btn primary" type="button" onClick={() => onDone(lmId)}>Done</button>
    </Sheet>
  );
}
