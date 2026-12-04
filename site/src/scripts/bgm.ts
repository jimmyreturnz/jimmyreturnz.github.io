import { tapBgm, normGain, BGM_LUFS } from './audio';

const cfg = document.querySelector<HTMLElement>('[data-bgm-cfg]');
if (cfg) {
  const el = new Audio(cfg.dataset.src); el.loop = true; el.preload = 'none'; el.volume = 0;
  const label = `BGM · ${cfg.dataset.name}`, norm = normGain(Number(cfg.dataset.lufs), BGM_LUFS);
  const store = { get: () => { try { return sessionStorage.getItem('jr.bgm') !== 'off'; } catch { return true; } }, set: (on: boolean) => { try { sessionStorage.setItem('jr.bgm', on ? 'on' : 'off'); } catch { } } };
  try { localStorage.removeItem('jr.bgm'); } catch { }
  let want = store.get(), feature = false, lobby = false, raf = 0;
  const fadeTo = (v: number) => {
    v *= norm; cancelAnimationFrame(raf); const a = el.volume, t0 = performance.now();
    const f = (t: number) => { const p = Math.min(1, Math.max(0, (t - t0) / 600)); el.volume = a + (v - a) * p; if (p < 1) raf = requestAnimationFrame(f); else if (v === 0) el.pause(); };
    raf = requestAnimationFrame(f);
  };
  const soundOn = () => { try { return localStorage.getItem('jr.sound') === 'true'; } catch { return false; } };
  const introOn = () => !lobby && (document.documentElement.dataset.intro === 'on' || !!document.querySelector('.lobby'));
  const btn = () => document.querySelector<HTMLButtonElement>('[data-bgm-toggle]');
  const sync = () => {
    const b = btn(); if (b) { b.textContent = want ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', String(!want)); }
    if (want && !feature && !introOn() && soundOn()) { tapBgm(el); void el.play().then(() => fadeTo(1)).catch(() => { }); }
    else if (el.volume > 0 || !el.paused) fadeTo(0);
  };
  const bind = () => {
    const t = document.querySelector<HTMLElement>('[data-bgm-title]'), b = btn();
    if (t && !t.querySelector('.mq')) { t.innerHTML = `<span class="mq"><span>${label}</span><span aria-hidden="true">${label}</span></span>`; t.setAttribute('aria-label', label); }
    if (b && !b.dataset.on) { b.dataset.on = '1'; b.addEventListener('click', () => { want = !want; store.set(want); sync(); }); }
    sync();
  };
  document.addEventListener('astro:page-load', bind);
  document.addEventListener('jr:sound', sync);
  let landing = 0;
  document.addEventListener('jr:lobby', () => { if (!lobby && !landing) landing = window.setTimeout(() => { lobby = true; sync(); }, 1000); });
  document.addEventListener('jr:feature-audio', (e) => { feature = (e as CustomEvent).detail.playing; sync(); });
  addEventListener('pointerdown', sync, { once: true });
  addEventListener('keydown', sync, { once: true });
  bind();
}
