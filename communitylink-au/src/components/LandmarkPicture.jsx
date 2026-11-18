/* Simple drawn stand-in for a landmark photo. Real photos should be taken and approved by community. */
export default function LandmarkPicture({ label, cat }) {
  const L = (label || '').toLowerCase();
  let body;
  if (cat === 'health' || /clinic|hospital|health/.test(L)) body = <><rect x="45" y="32" width="70" height="40" fill="var(--surface)" stroke="var(--line)" /><rect x="72" y="40" width="16" height="6" fill="var(--danger)" /><rect x="77" y="35" width="6" height="16" fill="var(--danger)" /><rect x="72" y="55" width="16" height="17" fill="var(--muted)" /><line x1="118" y1="20" x2="118" y2="72" stroke="var(--muted)" strokeWidth="2" /><rect x="119" y="20" width="18" height="12" fill="#cc2b1d" /><rect x="119" y="20" width="18" height="6" fill="#111" /><circle cx="128" cy="26" r="3" fill="#f4c20d" /></>;
  else if (/oval|football|footy/.test(L)) body = <><rect x="10" y="62" width="140" height="10" fill="var(--gum-soft)" /><g stroke="var(--fg)" strokeWidth="2.5"><line x1="60" y1="20" x2="60" y2="70" /><line x1="72" y1="12" x2="72" y2="70" /><line x1="88" y1="12" x2="88" y2="70" /><line x1="100" y1="20" x2="100" y2="70" /></g></>;
  else if (/school|tafe|job/.test(L) || cat === 'jobs') body = <><rect x="35" y="38" width="90" height="34" fill="var(--warn-soft)" stroke="var(--line)" /><polygon points="30,40 80,18 130,40" fill="var(--ochre)" /><rect x="72" y="52" width="16" height="20" fill="var(--muted)" /><line x1="80" y1="18" x2="80" y2="4" stroke="var(--fg)" strokeWidth="1.5" /><rect x="81" y="4" width="12" height="8" fill="var(--sky)" /></>;
  else if (/church|pantry|hall/.test(L)) body = <><rect x="55" y="36" width="50" height="36" fill="var(--surface)" stroke="var(--line)" /><polygon points="50,38 80,16 110,38" fill="var(--muted)" /><rect x="77" y="4" width="6" height="16" fill="var(--fg)" /><rect x="72" y="8" width="16" height="5" fill="var(--fg)" /><path d="M73 72v-14a7 7 0 0114 0v14z" fill="var(--sky)" /></>;
  else if (/station|train/.test(L)) body = <><rect x="20" y="30" width="120" height="8" fill="var(--muted)" /><rect x="30" y="38" width="6" height="34" fill="var(--muted)" /><rect x="124" y="38" width="6" height="34" fill="var(--muted)" /><rect x="45" y="46" width="70" height="22" rx="5" fill="var(--sky)" /><rect x="52" y="51" width="12" height="8" fill="var(--surface)" /><rect x="70" y="51" width="12" height="8" fill="var(--surface)" /><rect x="88" y="51" width="12" height="8" fill="var(--surface)" /></>;
  else if (/store|shop|mall|market|fuel/.test(L) || cat === 'food') body = <><rect x="35" y="36" width="80" height="36" fill="var(--surface)" stroke="var(--line)" /><path d="M32 36h86l-6-12H38z" fill="var(--ochre)" /><rect x="45" y="46" width="24" height="16" fill="var(--sky-soft)" /><rect x="80" y="46" width="16" height="26" fill="var(--muted)" /><rect x="124" y="46" width="14" height="26" rx="2" fill="var(--warn)" /><rect x="127" y="50" width="8" height="6" fill="var(--surface)" /></>;
  else if (/square|tree/.test(L)) body = <><rect x="76" y="44" width="8" height="28" fill="var(--ochre)" /><circle cx="80" cy="34" r="20" fill="var(--gum)" /><circle cx="64" cy="42" r="12" fill="var(--gum)" /><circle cx="96" cy="42" r="12" fill="var(--gum)" /></>;
  else if (cat === 'money') body = <><rect x="40" y="30" width="80" height="42" fill="var(--surface)" stroke="var(--line)" /><rect x="50" y="40" width="60" height="22" fill="var(--sky-soft)" /><rect x="40" y="24" width="80" height="8" fill="var(--gum)" /><line x1="80" y1="40" x2="80" y2="72" stroke="var(--line)" /></>;
  else if (cat === 'legal') body = <><rect x="40" y="26" width="80" height="46" fill="var(--surface)" stroke="var(--line)" /><rect x="48" y="32" width="18" height="12" fill="var(--sky-soft)" /><rect x="94" y="32" width="18" height="12" fill="var(--sky-soft)" /><rect x="70" y="50" width="20" height="22" fill="var(--sky)" /></>;
  else if (cat === 'family') body = <><rect x="40" y="36" width="80" height="36" fill="var(--ochre-soft)" stroke="var(--line)" /><polygon points="34,38 80,16 126,38" fill="var(--ochre)" /><circle cx="58" cy="52" r="6" fill="var(--gum)" /><circle cx="72" cy="56" r="5" fill="var(--warn)" /><circle cx="102" cy="52" r="6" fill="var(--sky)" /></>;
  else body = <><rect x="45" y="34" width="70" height="38" fill="var(--surface)" stroke="var(--line)" /><rect x="45" y="28" width="70" height="8" fill="var(--muted)" /><rect x="55" y="44" width="14" height="10" fill="var(--sky-soft)" /><rect x="91" y="44" width="14" height="10" fill="var(--sky-soft)" /><rect x="73" y="52" width="14" height="20" fill="var(--muted)" /></>;
  return (
    <figure className="pic">
      <svg viewBox="0 0 160 90" role="img" aria-label={`Picture of ${label}`}>
        <rect width="160" height="90" fill="var(--sky-soft)" /><rect y="70" width="160" height="20" fill="var(--surface-2)" />
        {body}
      </svg>
      <figcaption>Look for: <b>{label}</b><span>Drawing – real photos to be added by community</span></figcaption>
    </figure>
  );
}
