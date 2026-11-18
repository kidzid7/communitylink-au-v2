import { PageHead, SearchBox, CatGrid, ServiceCard, OfflineBanner, tel } from '../components/Common.jsx';
import { CatIcon } from '../components/Icons.jsx';
import { status, dayWord } from '../lib/hours.js';
import { fmtDist, dirName, the, placeName } from '../lib/geo.js';

export default function Home({ ctx }) {
  const { D, me, area, withDist, go, openService, q, setQuery, pickCat, saved, trip } = ctx;
  const list = withDist(D.services.filter((s) => s.town === me.town));
  const openNow = list.filter((s) => status(s).cls !== 'closed').slice(0, 3);
  const vis = D.visits.filter((v) => v.town === me.town).slice(0, 4);
  const lines = () => [
    `You are near ${the(me.name)}, ${placeName(area)}.`,
    openNow.length ? `Open near you: ${openNow.map((s) => `${s.name}, ${fmtDist(s.km)} ${dirName(s.deg)}`).join('. ')}.` : 'Nothing is open near you right now.',
    ...(vis.length ? [`Visiting soon: ${vis.map((v) => `${v.name} at ${placeName(D.areaOf(v.area_key))}, ${dayWord(v.date)}`).join('. ')}.`] : []),
    'For an emergency, call triple zero.',
  ];
  return (
    <>
      <OfflineBanner {...ctx.banner} />
      <PageHead eyebrow={placeName(area)} title="What do you need today?" lines={lines} />
      <SearchBox value={q} onChange={setQuery} />
      <CatGrid onPick={pickCat} />
      <div className="sosrow">
        <a className="sos" href={tel('000')}><span><strong>Call 000</strong><small>Life-threatening emergency</small></span><span className="big">000</span></a>
        <button className="sos2" type="button" onClick={() => go('help')}>More support numbers →</button>
      </div>
      {trip.length > 0 && (
        <button className="tripbar" type="button" onClick={() => go('trip')}>
          <span><b>Your trip · {trip.length} stop{trip.length > 1 ? 's' : ''}</b><small>Tap to see the best order and start</small></span><span aria-hidden="true">→</span>
        </button>
      )}
      <section className="list">
        <div className="sec-head"><h2>Open near you</h2><button className="link" type="button" onClick={() => go('find')}>See all</button></div>
        {openNow.length ? openNow.map((s) => <ServiceCard key={s.id} s={s} D={D} showPlace={s.area_key !== me.area_key} saved={saved.includes(s.id)} inTrip={trip.includes(s.id)} onOpen={openService} />)
          : <div className="empty">Nothing is open right now. 24-hour health services are listed under Health.</div>}
      </section>
      {vis.length > 0 && (
        <section className="list">
          <div className="sec-head"><h2>Visiting soon</h2><span className="note">fly-in, drive-in services</span></div>
          {vis.map((v) => {
            const [d1, ...rest] = dayWord(v.date).split(' ');
            return (
              <div className="visit" key={v.id}><CatIcon cat={v.cat} size={20} />
                <div style={{ minWidth: 0 }}><b>{v.name}</b><div className="note">{placeName(D.areaOf(v.area_key))} · at {the(v.where.name)}, 9am – 3pm</div></div>
                <div className="vdate"><b>{d1}</b><small>{rest.join(' ')}</small></div>
              </div>
            );
          })}
          {D.source === 'example' && <p className="note" style={{ margin: 0 }}>Example visit dates</p>}
        </section>
      )}
    </>
  );
}
