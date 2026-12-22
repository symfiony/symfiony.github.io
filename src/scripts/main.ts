export {};
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const root = document.documentElement;
const page = document.querySelector('.hero') ? 'home' : 'other';

// Mode terang / gelap
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
$('#theme')!.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('symfiony-theme', root.dataset.theme); } catch {}
});

// Menu ponsel
const burger = $('#burger')!;
const menu = $('#menu')!;
const setMenu = (open: boolean) => { burger.setAttribute('aria-expanded', String(open)); menu.classList.toggle('open', open); };
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.top')) setMenu(false); });

// Pilihan bahasa: tetap di bagian yang sama saat berpindah, dan menutup sendiri
const langBox = $<HTMLDetailsElement>('#lang')!;
$$<HTMLAnchorElement>('a', langBox).forEach((a) => a.addEventListener('click', () => {
  const here = page === 'home' ? $$('main section[id]').filter((s) => s.getBoundingClientRect().top < innerHeight / 3).pop() : undefined;
  if (here) a.hash = here.id;
}));
document.addEventListener('click', (e) => { if (!langBox.contains(e.target as Node)) langBox.open = false; });
langBox.addEventListener('keydown', (e) => { if (e.key === 'Escape') { langBox.open = false; $('summary', langBox)!.focus(); } });

// Gambar yang gagal dimuat diganti latar bunga, bukan ikon rusak
const broken = (img: HTMLImageElement) => { img.classList.add('broken'); img.parentElement?.classList.add('no-img'); };
$$<HTMLImageElement>('img[data-photo], img[data-thumb]').forEach((img) => {
  if (img.complete && !img.naturalWidth && img.loading !== 'lazy') broken(img);
  img.addEventListener('error', () => broken(img));
});

// Bunga di paranada memainkan do, re, mi, fa, sol, la, si (C4 sampai B4)
let ctx: AudioContext | undefined;
const freq = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88];
$$<HTMLButtonElement>('.note').forEach((b) => b.addEventListener('click', () => {
  b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring');
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const t = ctx.currentTime;
    [1, 2, 3].forEach((h, i) => {
      const o = ctx!.createOscillator(); const g = ctx!.createGain();
      o.type = 'sine'; o.frequency.value = freq[Number(b.dataset.note)] * h;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime([0.2, 0.06, 0.025][i], t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5 / h);
      o.connect(g).connect(ctx!.destination); o.start(t); o.stop(t + 1.6);
    });
  } catch {}
}));

// Tombol saring: era perjalanan dan posisi lagu
const toggle = (btns: HTMLElement[], key: string, items: HTMLElement[], val: string) => btns.forEach((b) => b.addEventListener('click', () => {
  btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  items.forEach((i) => { i.hidden = b.dataset[key] !== 'all' && i.dataset[val] !== b.dataset[key]; });
}));
toggle($$('[data-move]'), 'move', $$('[data-movement]'), 'movement');
toggle($$('[data-role]'), 'role', $$('[data-song]'), 'song');

// Dialog
$$<HTMLDialogElement>('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || (e.target as Element).closest('[data-close]')) d.close(); }));

// Video dan postingan dimuat hanya saat dibuka
const player = $<HTMLDialogElement>('#player')!;
const body = $('#player-body')!;
const frame = (src: string, title: string, cls: string) => {
  const f = document.createElement('iframe');
  f.src = src; f.title = title; f.className = cls; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  return f;
};
const openEmbed = (a: HTMLAnchorElement, src: string, cls: string) => {
  $('#player-title')!.textContent = a.dataset.title || '';
  $<HTMLAnchorElement>('#player-link')!.href = a.href;
  body.replaceChildren(frame(src, a.dataset.title || '', cls));
  player.className = cls; player.showModal();
};
player.addEventListener('close', () => body.replaceChildren());
document.addEventListener('click', (e) => {
  const me = e as MouseEvent;
  if (me.ctrlKey || me.metaKey || me.shiftKey) return;
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-yt], a[data-post]');
  if (!a) return;
  e.preventDefault();
  if (a.dataset.yt) openEmbed(a, `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`, 'is-video');
  else if (a.dataset.post === 'instagram') openEmbed(a, `https://www.instagram.com/p/${a.dataset.id}/embed/`, 'is-post');
  else openEmbed(a, `https://platform.twitter.com/embed/Tweet.html?id=${a.dataset.id}&lang=${root.lang}&dnt=true&theme=${isDark() ? 'dark' : 'light'}`, 'is-post');
});

// Spotify
$$('[data-spot]').forEach((s) => $('button', s)!.addEventListener('click', () => {
  s.replaceChildren(frame(`https://open.spotify.com/embed/${s.dataset.spot}`, `Spotify: ${s.dataset.title}`, 'spot-frame')); s.classList.add('on');
}));

// Galeri
const lb = $<HTMLDialogElement>('#lightbox');
if (lb) {
  const items = $$<HTMLButtonElement>('.ph');
  const img = $<HTMLImageElement>('#lb-img')!;
  let at = 0;
  const show = (i: number) => {
    at = (i + items.length) % items.length;
    const b = items[at]; const thumb = $<HTMLImageElement>('img', b)!;
    lb.classList.toggle('no-img', thumb.classList.contains('broken'));
    img.src = thumb.src; img.alt = thumb.alt; img.width = Number(thumb.getAttribute('width')); img.height = Number(thumb.getAttribute('height'));
    $('#lb-cap')!.textContent = b.dataset.caption!; $('#lb-rights')!.textContent = b.dataset.rights!; $('#lb-count')!.textContent = lb.dataset.count!.replace('{n}', String(at + 1)).replace('{t}', String(items.length));
  };
  items.forEach((b, i) => b.addEventListener('click', () => { show(i); lb.showModal(); }));
  $('.lb-prev', lb)!.addEventListener('click', () => show(at - 1));
  $('.lb-next', lb)!.addEventListener('click', () => show(at + 1));
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  lb.addEventListener('close', () => items[at].focus());
  let x0 = 0;
  lb.addEventListener('touchstart', (e) => { x0 = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) show(at + (d < 0 ? 1 : -1)); });
}

// Sembunyikan jadwal yang sudah lewat di antara dua pembaruan (menurut tanggal di Jakarta)
const evs = $$('[data-event]');
if (evs.length) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
  evs.forEach((e) => { e.hidden = e.dataset.event! < today; });
  const none = evs.every((e) => e.hidden);
  $('#no-events')!.hidden = !none; $('#events-note')!.hidden = none;
}

// Tautan langsung ke satu bagian: luruskan lagi posisinya setelah font selesai dimuat
if (location.hash.length > 1) {
  let moved = false;
  ['wheel', 'touchstart', 'keydown'].forEach((e) => addEventListener(e, () => { moved = true; }, { once: true, passive: true }));
  addEventListener('load', () => document.fonts.ready.then(() => { if (!moved) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); }));
}
