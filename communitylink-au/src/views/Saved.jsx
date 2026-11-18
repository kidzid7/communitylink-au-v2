import { PageHead, ServiceCard, OfflineBanner } from '../components/Common.jsx';
import { placeName } from '../lib/geo.js';

export default function Saved({ ctx }) {
  const { D, withDist, saved, trip, openService, pending, syncNow, online, dataKb } = ctx;
  const list = withDist(D.services.filter((s) => saved.includes(s.id)));
  return (
    <>
      <OfflineBanner {...ctx.banner} />
      <PageHead eyebrow="Kept on this phone" title="Saved places"
        lines={() => [list.length ? `You have ${list.length} saved places.` : 'Nothing saved yet.', ...list.map((s) => `${s.name}, ${placeName(D.areaOf(s.area_key))}.`)]} />
      <section className="list">
        {list.length ? list.map((s) => <ServiceCard key={s.id} s={s} D={D} showPlace saved inTrip={trip.includes(s.id)} onOpen={openService} />)
          : <div className="empty">Nothing saved yet. Open a service and tap <b>Save</b> to keep it here.</div>}
      </section>
      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2>Saved directory</h2>
        <div className="stat">
          <div><b>{D.services.length}</b><span>services stored offline</span></div>
          <div><b>{D.areas.length}</b><span>towns, suburbs & communities</span></div>
          <div><b>{dataKb} KB</b><span>directory size on this phone</span></div>
          <div><b>{pending}</b><span>change report{pending === 1 ? '' : 's'} waiting to send</span></div>
        </div>
        <p className="note">
          {D.source === 'example' ? 'Showing example data (Supabase not connected). ' : ''}
          Last updated {new Date(D.syncedAt).toLocaleString('en-AU', { dateStyle: 'medium', timeStyle: 'short' })}. After the first download, opening the app uses no data – it loads from the phone.
        </p>
        <button className="btn" type="button" onClick={syncNow} disabled={!online}>{online ? 'Check for updates' : 'No signal – updates will wait'}</button>
      </section>
    </>
  );
}
