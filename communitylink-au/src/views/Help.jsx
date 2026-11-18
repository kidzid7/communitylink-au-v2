import { PageHead, CallButton, tel } from '../components/Common.jsx';
import { HOTLINES } from '../data/constants.js';

export default function Help({ ctx }) {
  return (
    <>
      <PageHead eyebrow="No internet needed" title="Emergency & support"
        lines={() => ['Emergency and support numbers.', ...HOTLINES.map((h) => `${h.name}: ${h.num.split('').join(' ')}. ${h.desc}.`)]} />
      <div className="hotlines">
        {HOTLINES.map((h) => (
          <div className={`hot ${h.urgent ? 'urgent' : ''}`} key={h.num}>
            <div style={{ minWidth: 0 }}><a className="num" href={tel(h.num)}>{h.num}</a><strong>{h.name}</strong><p>{h.desc}</p></div>
            <div className="hot-act">
              <CallButton number={h.num} label={h.name} urgent={h.urgent} />
              <button className="copy" type="button" onClick={() => ctx.copy(h.num)}>Copy</button>
            </div>
          </div>
        ))}
      </div>
      <p className="note">Tap a number to open your phone app. Phone calls don't use mobile data. 000 and 112 are free from any phone.</p>
    </>
  );
}
