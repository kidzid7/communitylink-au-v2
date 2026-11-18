import { CATS } from '../data/constants.js';

const svg = (d, size = 24, extra = {}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...extra} dangerouslySetInnerHTML={{ __html: d }} />
);

export function CatIcon({ cat, size = 22 }) {
  const c = CATS[cat];
  return <span className="ic" style={{ background: c.soft, color: c.color }}>{svg(c.icon, size)}</span>;
}
export const PinIcon = ({ size = 16, color }) =>
  svg('<path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/>', size, color ? { style: { color } } : {});
export const PhoneIcon = ({ size = 18 }) =>
  svg('<path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/>', size);
export const SpeakerIcon = () =>
  svg('<path d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0014 8v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z"/>', 18);
export const SearchIcon = () =>
  svg('<path d="M10 3a7 7 0 015.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10z"/>', 20, { style: { color: 'var(--muted)' } });
export const GearIcon = () =>
  svg('<path d="M18.4 13a7.5 7.5 0 000-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 00-1.7-1L14 3h-4l-.4 2.6a7.6 7.6 0 00-1.7 1l-2.5-1-2 3.5L5.6 11a7.5 7.5 0 000 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L10 21h4l.4-2.6c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM12 15.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"/>', 20);
export const NoSignalIcon = () =>
  svg('<path d="M2.3 3.7L3.7 2.3l18 18-1.4 1.4-3.6-3.6-.7.7L12 20.6l-8.8-8.8a12.4 12.4 0 015.5-3.2L2.3 3.7zM12 4c3.6 0 7 1.3 9.6 3.6l-5 5.4-8.9-8.9C9.1 4 10.5 4 12 4z"/>', 20, { style: { color: 'var(--warn)', flex: 'none', marginTop: 1 } });

const stroke = (d, size) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
);
export function TurnIcon({ k, size = 22 }) {
  if (k === 'left') return stroke('<path d="M17 21v-8a4 4 0 00-4-4H5"/><path d="M9 5L5 9l4 4"/>', size);
  if (k === 'right') return stroke('<path d="M7 21v-8a4 4 0 014-4h8"/><path d="M15 5l4 4-4 4"/>', size);
  if (k === 'straight') return stroke('<path d="M12 21V4"/><path d="M6 10l6-6 6 6"/>', size);
  if (k === 'travel') return svg('<path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11a2 2 0 012 2v5h-2v2h-2v-2H7v2H5v-2H3v-5a2 2 0 012-2zm2.1 0h9.8l-1-3H8.1zM6.5 16a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm11 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>', size);
  return svg('<path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/>', size);
}

export const TAB_ICONS = {
  home: '<path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/>',
  find: '<path d="M10 3a7 7 0 015.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10z"/>',
  map: '<path d="M9 3l6 2 6-2v16l-6 2-6-2-6 2V5zm1 2.3v12.5l4 1.4V6.7z"/>',
  trip: '<path d="M6 3a3 3 0 012.8 4H15a4 4 0 010 8H9a2 2 0 000 4h7.2A3 3 0 1118 21H9a4 4 0 010-8h6a2 2 0 000-4H8.8A3 3 0 116 3z"/>',
  saved: '<path d="M6 2h12a1 1 0 011 1v19l-7-4-7 4V3a1 1 0 011-1z"/>',
  help: '<path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/>',
};
export const TabIcon = ({ k }) => svg(TAB_ICONS[k], 24);
