import { Sheet } from '../components/Common.jsx';
import { PinIcon } from '../components/Icons.jsx';

export default function SettingsSheet({ ctx }) {
  const { prefs, setPrefs, closeSheet, useGps, pending, dataKb } = ctx;
  return (
    <Sheet label="Settings" onClose={closeSheet}>
      <div><p className="eyebrow" style={{ margin: 0 }}>Make it work for you</p><h2 style={{ fontSize: '1.3rem' }}>Settings</h2></div>
      <label className="toggle" htmlFor="setEasy"><span><b>Easy read</b><small>Bigger text and buttons</small></span>
        <input type="checkbox" id="setEasy" checked={prefs.easy} onChange={(e) => setPrefs({ ...prefs, easy: e.target.checked })} /></label>
      <label className="toggle" htmlFor="setHc"><span><b>High contrast</b><small>Stronger lines and darker text</small></span>
        <input type="checkbox" id="setHc" checked={prefs.hc} onChange={(e) => setPrefs({ ...prefs, hc: e.target.checked })} /></label>
      <div className="field">
        <label htmlFor="setLang">Language</label>
        <select id="setLang" defaultValue="en"><option value="en">English</option><option disabled>Pitjantjatjara – coming soon</option><option disabled>Yankunytjatjara – coming soon</option><option disabled>Kriol – coming soon</option></select>
        <p className="note" style={{ margin: 0 }}>Translations will be written and checked by language speakers from each community.</p>
      </div>
      <button className="btn" type="button" onClick={useGps}><PinIcon /> Find my nearest landmark with GPS</button>
      <div className="stat"><div><b>{dataKb} KB</b><span>directory size on this phone</span></div><div><b>{pending}</b><span>reports waiting to send</span></div></div>
      <button className="btn primary" type="button" onClick={closeSheet}>Done</button>
    </Sheet>
  );
}
