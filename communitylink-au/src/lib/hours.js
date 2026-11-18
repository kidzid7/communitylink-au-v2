/* Opening hours. A service's hours are either "24" or [days (0=Sun..6=Sat), "HH:MM" open, "HH:MM" close]. */
export const DAYN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const toM = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
export function fmtT(t) { let h = +t.slice(0, 2); const m = t.slice(3); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return m === '00' ? `${h}${ap}` : `${h}:${m}${ap}`; }
export function fmtClock(d) { let h = d.getHours(); const m = d.getMinutes(); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}:${String(m).padStart(2, '0')}${ap}`; }
const shortClock = (d) => fmtClock(d).replace(':00', '');
export function dayWord(d) {
  const a = new Date(); a.setHours(0, 0, 0, 0); const b = new Date(d); b.setHours(0, 0, 0, 0);
  const n = Math.round((b - a) / 864e5);
  return n === 0 ? 'today' : n === 1 ? 'tomorrow' : `${DAYN[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;
}
export function isOpenAt(s, d) {
  if (s.hours === '24') return true;
  const [days, o, c] = s.hours; const m = d.getHours() * 60 + d.getMinutes();
  return days.includes(d.getDay()) && m >= toM(o) && m < toM(c);
}
export function nextOpen(s, d) {
  const [days, o] = s.hours; const m = d.getHours() * 60 + d.getMinutes();
  for (let i = 0; i < 8; i++) {
    const x = new Date(d); x.setDate(x.getDate() + i);
    if (days.includes(x.getDay()) && (i > 0 || m < toM(o))) { x.setHours(+o.slice(0, 2), +o.slice(3), 0, 0); return x; }
  }
  return null;
}
export function status(s, now = new Date()) {
  if (s.hours === '24') return { cls: 'open', txt: 'Open 24 hours' };
  const c = s.hours[2];
  if (isOpenAt(s, now)) {
    const left = toM(c) - (now.getHours() * 60 + now.getMinutes());
    return left <= 60 ? { cls: 'soon', txt: `Closes ${fmtT(c)}` } : { cls: 'open', txt: `Open till ${fmtT(c)}` };
  }
  const n = nextOpen(s, now);
  return { cls: 'closed', txt: n ? `Closed · opens ${dayWord(n)} ${shortClock(n)}` : 'Closed' };
}
/** "If you leave now" – arrival time and whether it will be open. */
export function arriveInfo(s, mins) {
  const arr = new Date(Date.now() + mins * 60000);
  const when = `${dayWord(arr) === 'today' ? '' : dayWord(arr) + ' '}${fmtClock(arr)}`;
  if (s.hours === '24') return { ok: true, txt: `Arrive about ${when} – open 24 hours` };
  if (isOpenAt(s, arr)) {
    const c = s.hours[2]; const left = toM(c) - (arr.getHours() * 60 + arr.getMinutes());
    return left <= 30
      ? { warn: true, txt: `Arrive about ${when} – only ${left} min before it closes at ${fmtT(c)}` }
      : { ok: true, txt: `Arrive about ${when} – open till ${fmtT(c)}` };
  }
  const n = nextOpen(s, arr);
  return { bad: true, txt: `Arrive about ${when} – it will be closed. Next opens ${dayWord(n)} ${shortClock(n)}` };
}
export function hoursText(s) {
  if (s.hours === '24') return 'Open 24 hours, every day';
  const [days, o, c] = s.hours; const sorted = [1, 2, 3, 4, 5, 6, 0].filter((x) => days.includes(x));
  const k = sorted.join();
  const lbl = sorted.length === 7 ? 'Every day' : k === '1,2,3,4,5' ? 'Mon–Fri' : k === '1,2,3,4,5,6' ? 'Mon–Sat' : sorted.map((x) => DAYN[x]).join(', ');
  return `${lbl}, ${fmtT(o)} – ${fmtT(c)}`;
}
