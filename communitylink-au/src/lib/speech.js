/* Read aloud with the phone's built-in voice (works offline on most phones). */
let done = null;
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export function stopSpeaking() {
  try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  const d = done; done = null; d && d();
}
export function speakLines(lines, { onLine, onEnd } = {}) {
  stopSpeaking();
  if (!canSpeak()) { onEnd && onEnd(); return false; }
  done = onEnd;
  lines.forEach((text, i) => {
    const u = new SpeechSynthesisUtterance(text.replace(/–/g, ','));
    u.lang = 'en-AU'; u.rate = 0.92;
    u.onstart = () => onLine && onLine(i);
    if (i === lines.length - 1) u.onend = () => { const d = done; done = null; d && d(); };
    window.speechSynthesis.speak(u);
  });
  return true;
}
