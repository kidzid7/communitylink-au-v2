import { useEffect, useRef, useState } from 'react';
import { SpeakerIcon, PhoneIcon, NoSignalIcon, CatIcon, SearchIcon } from './Icons.jsx';
import { CATS } from '../data/constants.js';
import { speakLines, stopSpeaking, canSpeak } from '../lib/speech.js';
import { status } from '../lib/hours.js';
import { fmtDist, cap, dirName, placeName } from '../lib/geo.js';

export const tel = (n) => 'tel:' + String(n).replace(/[^0-9+]/g, '');

/** A phone link: opens the phone app on a phone. */
export function CallButton({ number, label, urgent, full }) {
  return (
    <a className={full ? 'btn callfull' : `callbtn ${urgent ? 'urgent' : ''}`} href={tel(number)} aria-label={`Call ${label || number}`}>
      <PhoneIcon /> {full ? `Call ${number}` : 'Call'}
    </a>
  );
}

/** Read-aloud button. getLines returns the text to read; onLine(i) highlights line i. */
export function SpeakButton({ getLines, onLine, label = 'Read aloud', onDone }) {
  const [on, setOn] = useState(false);
  useEffect(() => () => { if (on) stopSpeaking(); }, [on]);
  if (!canSpeak()) return null;
  return (
    <button className="speak" type="button" aria-pressed={on} onClick={() => {
      if (on) { stopSpeaking(); return; }
      setOn(true);
      speakLines(getLines(), { onLine, onEnd: () => { setOn(false); onDone && onDone(); } });
    }}>
      <SpeakerIcon /><span>{on ? 'Stop' : label}</span>
    </button>
  );
}

export function PageHead({ eyebrow, title, sub, lines }) {
  return (
    <section className="phead">
      <div style={{ minWidth: 0 }}>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {sub && <p className="note" style={{ margin: '4px 0 0' }}>{sub}</p>}
      </div>
      {lines && <SpeakButton label="Read" getLines={lines} />}
    </section>
  );
}

export function OfflineBanner({ offline, syncedAt, pending }) {
  if (!offline) return null;
  return (
    <div className="banner" role="status"><NoSignalIcon />
      <div><b>No signal – that's OK.</b> You're using the directory saved on this phone. Last updated {new Date(syncedAt).toLocaleString('en-AU', { dateStyle: 'medium', timeStyle: 'short' })}.
        {pending > 0 && ` ${pending} report${pending > 1 ? 's' : ''} waiting to send.`}</div>
    </div>
  );
}

export function ServiceCard({ s, D, showPlace, saved, inTrip, number, onOpen }) {
  const st = status(s);
  return (
    <button className="card" type="button" onClick={() => onOpen(s.id)}>
      <CatIcon cat={s.cat} />
      <span className="t">
        <span className="name">{number ? `${number}. ` : ''}{s.name}</span>
        <span className="meta">
          {showPlace && <span>{placeName(D.areaOf(s.area_key))}</span>}
          <span className={`pill ${st.cls}`}>{st.txt}</span>
          {saved && <span>★ Saved</span>}
          {inTrip && <span>· In trip</span>}
        </span>
      </span>
      <span className="dist"><b>{fmtDist(s.km)}</b><small>{cap(dirName(s.deg))}</small></span>
    </button>
  );
}

/** Bottom sheet dialog. */
export function Sheet({ label, onClose, children, z }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector('button, a, select, input, textarea')?.focus();
    const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); prev?.focus?.(); };
  }, [onClose]);
  return (
    <div className="sheet-bg" style={z ? { zIndex: z } : undefined} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={label} ref={ref}>
        <div className="grab" />
        {children}
      </div>
    </div>
  );
}

export function SearchBox({ value, onChange, inputRef }) {
  return (
    <label className="search" htmlFor="q"><SearchIcon />
      <input id="q" ref={inputRef} type="search" placeholder="Search any service or town in SA…" value={value} autoComplete="off" onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
export function CatGrid({ active, onPick, pressed }) {
  return (
    <div className="cats">
      {Object.entries(CATS).map(([k, c]) => (
        <button key={k} className="cat" type="button" aria-pressed={pressed ? active === k : undefined} onClick={() => onPick(k)}>
          <CatIcon cat={k} size={20} /><span>{c.label}</span>
        </button>
      ))}
    </div>
  );
}
