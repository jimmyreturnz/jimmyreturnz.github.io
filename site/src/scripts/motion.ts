const KEY = 'jr.motion';
try { localStorage.removeItem(KEY); } catch { }
const get = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };
const q = new URLSearchParams(location.search).get('motion');
if (q === 'full' || q === 'system') { try { q === 'system' ? sessionStorage.setItem(KEY, 'system') : sessionStorage.removeItem(KEY); } catch { } }
export const full = () => get() !== 'system';
export const reduced = () => !full() && matchMedia('(prefers-reduced-motion: reduce)').matches;
const mark = () => { document.documentElement.dataset.motion = full() ? 'full' : 'system'; };
mark();
document.addEventListener('astro:after-swap', mark);
