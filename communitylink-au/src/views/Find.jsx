import { SearchBox, CatGrid, ServiceCard, OfflineBanner, SpeakButton } from '../components/Common.jsx';
import { CATS } from '../data/constants.js';
import { status } from '../lib/hours.js';
import { fmtDist, dirName } from '../lib/geo.js';

export default function Find({ ctx }) {
  const { D, me, withDist, openService, q, setQuery, cat, pickCat, clearFilters, saved, trip, searchRef } = ctx;
  const term = q.trim().toLowerCase();
  let list = term
    ? D.services.filter((s) => `${s.name} ${s.org} ${CATS[s.cat].label} ${s.tags.join(' ')} ${s.town} ${s.area}`.toLowerCase().includes(term))
    : D.services.filter((s) => s.town === me.town);
  if (cat) list = list.filter((s) => s.cat === cat);
  list = withDist(list).slice(0, term ? 40 : 999);
  const title = term ? `Results for “${q}”` : cat ? `${CATS[cat].label} in ${me.town}` : `All services in ${me.town}`;
  return (
    <>
      <OfflineBanner {...ctx.banner} />
      <SearchBox value={q} onChange={setQuery} inputRef={searchRef} />
      <CatGrid active={cat} onPick={pickCat} pressed />
      <section className="list">
        <div className="sec-head">
          <h2>{title} <span className="note">· nearest first</span></h2>
          <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {(cat || term) && <button className="link" type="button" onClick={clearFilters}>Clear</button>}
            <SpeakButton label="Read" getLines={() => [list.length ? `${list.length} services, nearest first.` : 'Nothing found.', ...list.slice(0, 5).map((s) => `${s.name}, ${fmtDist(s.km)} ${dirName(s.deg)}. ${status(s).txt}.`)]} />
          </span>
        </div>
        {list.length ? list.map((s) => <ServiceCard key={s.id} s={s} D={D} showPlace={s.area_key !== me.area_key} saved={saved.includes(s.id)} inTrip={trip.includes(s.id)} onOpen={openService} />)
          : <div className="empty">Nothing found. Try a shorter word, like “health”, “food” or a town name.</div>}
      </section>
    </>
  );
}
