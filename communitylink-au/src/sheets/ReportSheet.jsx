import { useState } from 'react';
import { Sheet } from '../components/Common.jsx';

const OPTS = ['It has closed for good', 'Opening hours have changed', 'It has moved', 'The phone number is wrong', 'The directions are wrong', 'Something else'];

export default function ReportSheet({ ctx, id }) {
  const { D, openSheet, addReport } = ctx;
  const s = D.byId(id);
  const [what, setWhat] = useState(OPTS[0]);
  const [note, setNote] = useState('');
  const back = () => openSheet({ type: 'service', id });
  return (
    <Sheet label="Report a change" onClose={back}>
      <div><p className="eyebrow" style={{ margin: 0 }}>Help keep it right for your community</p><h2 style={{ fontSize: '1.3rem' }}>Report a change</h2><p className="note" style={{ margin: '4px 0 0' }}>{s.name}</p></div>
      <form className="field" style={{ gap: 8 }} onSubmit={(e) => { e.preventDefault(); addReport({ id, what, note: note.slice(0, 300) }); back(); }}>
        {OPTS.map((o, i) => (
          <label className="radio" key={o} htmlFor={`rep${i}`}><input type="radio" name="rep" id={`rep${i}`} checked={what === o} onChange={() => setWhat(o)} /> {o}</label>
        ))}
        <label htmlFor="repNote" style={{ marginTop: 6 }}>Tell us more (optional)</label>
        <textarea id="repNote" rows={3} maxLength={300} placeholder="For example: now open Mon–Thu only" value={note} onChange={(e) => setNote(e.target.value)} />
        <p className="note" style={{ margin: 0 }}>No name or phone number is collected. Reports go to the local community organisation that looks after this information.</p>
        <div className="btns"><button className="btn primary" type="submit">Send report</button><button className="btn" type="button" onClick={back}>Back</button></div>
      </form>
    </Sheet>
  );
}
