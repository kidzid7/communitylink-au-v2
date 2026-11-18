import { Sheet } from '../components/Common.jsx';
import { hoursText } from '../lib/hours.js';
import { the, placeName } from '../lib/geo.js';

export default function ShareSheet({ ctx, id, steps }) {
  const { D, me, copy, openSheet } = ctx;
  const s = D.byId(id);
  const txt = `${s.name} (${placeName(D.areaOf(s.area_key))})\nPhone: ${s.phone}\nHours: ${hoursText(s)}\nDirections from ${the(me.name)}:\n${steps.map((x, i) => `${i + 1}. ${x.t}`).join('\n')}\n– sent from CommunityLink`;
  const smsHref = `sms:?&body=${encodeURIComponent(txt)}`;
  return (
    <Sheet label="Share by text" onClose={() => openSheet({ type: 'service', id })}>
      <div><p className="eyebrow" style={{ margin: 0 }}>Texts don't need data</p><h2 style={{ fontSize: '1.3rem' }}>Share by text message</h2></div>
      <div className="field"><label htmlFor="shareTxt">Message</label><textarea id="shareTxt" rows={9} readOnly value={txt} /></div>
      <div className="btns">
        <a className="btn primary" href={smsHref} style={{ textDecoration: 'none' }}>Open text message</a>
        <button className="btn" type="button" onClick={() => copy(txt, 'Message copied – paste it into a text')}>Copy message</button>
      </div>
      <button className="btn" type="button" onClick={() => openSheet({ type: 'service', id })}>Back</button>
    </Sheet>
  );
}
