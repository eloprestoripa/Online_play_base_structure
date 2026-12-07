// Persistencia local (localStorage) con prefijo. Usado por mazos y ajustes.
const P = "cartas:";
export const storage = {
  get(key, fallback = null) { try { return JSON.parse(localStorage.getItem(P + key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { localStorage.setItem(P + key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem(P + key); },
};
