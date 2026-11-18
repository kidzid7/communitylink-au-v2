/* Small wrapper around localStorage that never throws (private mode, full storage). */
const P = 'cl_';
export const store = {
  get(k, d) { try { const v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { /* ignore */ } },
};
