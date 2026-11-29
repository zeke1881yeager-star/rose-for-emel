'use strict';

/* ==========================================================
   AYARLAR – değiştirmek istediğin her şey burada.
   Metinlerde {name} yazan yere ismin otomatik gelir.
   ========================================================== */
const CONFIG = {
  name: 'Emel',

  // 1. Açılış ekranı
  introText: '{name}, senin için küçük bir şey hazırladım...',
  introButton: 'Senin için aç 🌹',

  // 4. Gül açıldıktan sonra beliren mesaj
  roseMessage: 'Bu gül belki gerçek değil ama onu senin için açtırmak istedim, {name}.',
  nextButton: 'Bir şey daha var...',

  // 5. Mektup (her satır ayrı bir paragraf olur)
  letter: {
    title: 'Sevgili {name},',
    paragraphs: [
      'Emelim seni çok seviyorummm.',
      'bu hediye sana layık değil biliyorum ama elimden bu kadarı geldi.',
      'sen hep sevdim sevmeye de devam edicemmmm.'
    ],
    sign: 'Seni seven biri',
    closeButton: 'Kapat'
  },

  // 7. Final
  finalMessage: 'İyi ki varsın. Bu gül solmaz, tıpkı sana olan duygularım gibi.',
  rereadButton: 'Mektubu tekrar oku',

  // 6. Müzik (dosyayı kendin ekle: assets/music.mp3)
  music: {
    enabled: true,
    src: 'assets/music.mp3',
    volume: 0.35,          // 0 – 1 arası; hedef ses seviyesi
    fadeMs: 4000,          // sesin yavaşça yükselme süresi
    loop: true,
    officialLink: ''       // mp3 yoksa düğme bu bağlantıyı açar (örn. şarkının resmi platform linki)
  },

  rose: { openMs: 9000 },  // gülün açılma süresi (milisaniye)

  // Renkler
  colors: {
    petalDark: '#3d0511', petalMid: '#8a0a1f', petalBright: '#d4152f', petalEdge: '#ff8f9c',
    stem: '#2f6b3a', leaf: '#3f8a4a',
    gold: '#d9b46c',
    heart: ['#ff6b86', '#e0334f', '#ffb3c1']
  }
};

/* ==========================================================
   Yardımcılar
   ========================================================== */
const $ = s => document.querySelector(s);
const T = s => s.replace(/\{name\}/g, CONFIG.name);
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeIO = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = CONFIG.colors;

document.title = T('{name} için');
document.documentElement.style.setProperty('--gold', C.gold);

/* Metni kelime kelime belirt. Belirme süresini (ms) döndürür. */
function reveal(el, text, step = .28) {
  el.textContent = '';
  const words = text.split(' ');
  words.forEach((w, i) => {
    const s = document.createElement('span');
    s.className = 'w'; s.textContent = w; s.style.setProperty('--i', i);
    el.appendChild(s);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  void el.offsetWidth;               // geçişin başlaması için
  el.classList.add('on');
  return words.length * step * 1000 + 1400;
}

/* ==========================================================
   GÜL (SVG ile katman katman çizilir)
   Yapraklar bir noktadan yelpaze gibi açılır; dış yapraklar önce,
   iç yapraklar sonra açılır.
   ========================================================== */
const svg = $('#rose');
const NS = 'http://www.w3.org/2000/svg';
function el(name, attrs, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const defs = el('defs', {}, svg);
function grad(id, stops, x1, y1, x2, y2) {
  const g = el('linearGradient', { id, x1, y1, x2, y2 }, defs);
  stops.forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g));
}
// Yapraklar: tabandan uca doğru koyudan açığa (derinlik hissi)
grad('g0', [[0, '#1c0208'], [.5, C.petalDark], [1, C.petalMid]], 0, 1, 0, 0);
grad('g1', [[0, C.petalDark], [.5, C.petalMid], [1, C.petalBright]], 0, 1, 0, 0);
grad('g2', [[0, C.petalMid], [.6, C.petalBright], [1, C.petalEdge]], 0, 1, 0, 0);
grad('gs', [[0, '#173d20'], [.5, C.stem], [1, '#1e4d29']], 0, 0, 1, 0);
grad('gl', [[0, '#1d4a27'], [1, C.leaf]], 0, 0, 1, 0);
const hg = el('radialGradient', { id: 'halo' }, defs);
el('stop', { offset: 0, 'stop-color': C.petalBright, 'stop-opacity': .35 }, hg);
el('stop', { offset: 1, 'stop-color': C.petalBright, 'stop-opacity': 0 }, hg);

const halo = el('circle', { cx: 200, cy: 190, r: 190, fill: 'url(#halo)' }, svg);
const sway = el('g', {}, svg);                       // sapla birlikte sallanan grup

// Sap (iki katman: koyu kenar + açık iç)
const STEM = 'M200,250C206,350 193,480 200,615';
el('path', { d: STEM, stroke: '#16361c', 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' }, sway);
el('path', { d: STEM, stroke: 'url(#gs)', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, sway);

// Dikenler
[[330, 1], [405, -1], [478, 1]].forEach(([y, d]) =>
  el('path', { d: `M200,${y} l${12 * d},-5 l${-6 * d},11z`, fill: '#2a5a31', stroke: '#16361c', 'stroke-width': .6 }, sway));

// Yeşil yapraklar
function leaf(x, y, rot, flip) {
  const g = el('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${flip} 1)` }, sway);
  el('path', { d: 'M0,0C28,-30 82,-34 116,-8C84,20 30,18 0,0Z', fill: 'url(#gl)', stroke: '#16361c', 'stroke-width': .8 }, g);
  el('path', { d: 'M4,0C40,-6 80,-8 108,-8', fill: 'none', stroke: '#fff', 'stroke-opacity': .18, 'stroke-width': 1.2 }, g);
}
leaf(201, 430, -18, 1);
leaf(199, 505, 14, -1);

// Çiçeğin altındaki yeşil çanak yapraklar
const bloom = el('g', {}, sway);
[105, 140, 180, -140, -105].forEach(a =>
  el('path', { d: 'M0,0C-8,-8 -10,-26 0,-44C10,-26 8,-8 0,0Z', fill: 'url(#gl)', stroke: '#16361c', 'stroke-width': .6,
    transform: `translate(200 254) rotate(${a})` }, bloom));

// Gül yaprakları: n=adet, s=boyut, max=açılma açısı, y=taban kayması, w=genişlik, g=renk
const PETAL = 'M0,0C-30,-6 -38,-50 -18,-72C-8,-80 8,-80 18,-72C38,-50 30,-6 0,0Z';
const RINGS = [
  { n: 5, s: 1.35, max: 88, y: 10, w: 1.10, g: 1 },   // en dış, arka
  { n: 5, s: 1.15, max: 68, y: 6,  w: 1.00, g: 1 },
  { n: 4, s: .95,  max: 48, y: 2,  w: .95,  g: 0 },
  { n: 3, s: .75,  max: 30, y: 0,  w: .90,  g: 0 },
  { n: 3, s: .55,  max: 16, y: -2, w: .80,  g: 0 },   // göbek
  { n: 3, s: 1.05, max: 42, y: 14, w: 1.25, g: 2 },   // ön dudak
  { n: 2, s: .90,  max: 26, y: 20, w: 1.30, g: 2 }
];
const petals = [];
RINGS.forEach((R, ri) => {
  for (let j = 0; j < R.n; j++) {
    const f = R.n > 1 ? (j / (R.n - 1)) * 2 - 1 : 0;   // -1 … 1: soldan sağa
    const g = el('g', {}, bloom);
    el('path', { d: PETAL, fill: `url(#g${R.g})`, stroke: C.petalDark, 'stroke-width': .8, 'stroke-opacity': .6 }, g);
    // yaprak ucundaki ışık çizgisi ve ortadaki kıvrım gölgesi
    el('path', { d: 'M-15,-68C-5,-77 5,-77 15,-68', fill: 'none', stroke: C.petalEdge, 'stroke-opacity': .55, 'stroke-width': 1.6, 'stroke-linecap': 'round' }, g);
    el('path', { d: 'M0,-6C-7,-28 -5,-50 0,-62', fill: 'none', stroke: '#000', 'stroke-opacity': .22, 'stroke-width': 1.2 }, g);
    petals.push({ g, R, f, ri, jit: (Math.random() - .5) * 8 });
  }
});

/* t: 0 (kapalı) → 1 (tamamen açık) */
function setOpen(t) {
  petals.forEach(p => {
    const R = p.R;
    const k = easeIO(clamp(t * 1.7 - p.ri * .13, 0, 1));   // her halka biraz gecikmeyle açılır
    const sc = R.s * (.5 + .5 * k);
    const a = p.f * R.max * k + p.jit * k;
    p.g.setAttribute('transform',
      `translate(200 ${252 + R.y}) rotate(${a}) scale(${R.w * sc} ${sc * (.92 + .08 * k)})`);
  });
}
setOpen(0);

function openRose(done) {
  const D = reduce ? 600 : CONFIG.rose.openMs, st = performance.now();
  (function f(n) {
    const t = clamp((n - st) / D, 0, 1);
    setOpen(easeIO(t));
    t < 1 ? requestAnimationFrame(f) : done && done();
  })(st);
}

/* ==========================================================
   ARKA PLAN EFEKTLERİ (yıldızlar, ışıklar, kalpler, parıltılar)
   ========================================================== */
const cv = $('#fx'), cx = cv.getContext('2d');
let W, H, DPR, stars = [], orbs = [], hearts = [], sparks = [];
let cen = { x: 0, y: 0 }, roseOn = false, last = performance.now(), tHeart = 0, tSpark = 0;

function calcCenter() {
  const r = svg.getBoundingClientRect();
  cen = { x: r.left + r.width / 2, y: r.top + r.height * .3 };   // çiçeğin merkezi
}
function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2);                    // telefonlarda performans için sınır
  W = innerWidth; H = innerHeight;
  cv.width = W * DPR; cv.height = H * DPR;
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  stars = Array.from({ length: Math.min(260, (W * H / 5500) | 0) },
    () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.3, 1.4), p: rnd(0, 6.28), s: rnd(.4, 1.6) }));
  orbs = Array.from({ length: 4 },
    () => ({ x: rnd(0, W), y: rnd(0, H), r: Math.max(W, H) * rnd(.25, .4), vx: rnd(-6, 6), vy: rnd(-4, 4), a: rnd(.05, .09) }));
  calcCenter();
}
addEventListener('resize', resize);
resize();

function heart(x, y, s) {
  cx.beginPath();
  cx.moveTo(x, y + s * .3);
  cx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3);
  cx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s);
  cx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3);
  cx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3);
  cx.fill();
}
const pick = a => a[(Math.random() * a.length) | 0];

function addHeart(x, y, vx, vy) {
  if (hearts.length > 70) return;
  hearts.push({ x, y, vx, vy, s: rnd(9, 20), life: 0, max: rnd(5, 9), ph: rnd(0, 6.28), col: pick(C.heart) });
}
function addSpark(x, y, vx, vy, max) {
  if (sparks.length > 260) return;
  sparks.push({ x, y, vx, vy, r: rnd(.8, 2.2), life: 0, max, drag: 1 });
}
/* Ekrana dokunulan noktadan kalp ve ışık saçılır */
function burst(x, y) {
  const nh = reduce ? 3 : 9, ns = reduce ? 5 : 16;
  for (let i = 0; i < nh; i++) addHeart(x, y, rnd(-60, 60), rnd(-130, -50));
  for (let i = 0; i < ns; i++) {
    const a = rnd(0, 6.28), v = rnd(40, 140);
    addSpark(x, y, Math.cos(a) * v, Math.sin(a) * v, rnd(.8, 1.6));
    sparks[sparks.length - 1].drag = .96;
  }
}
addEventListener('pointerdown', e => burst(e.clientX, e.clientY));

function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const s = now / 1000;
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = 'lighter';

  // Yumuşak bordo ışık küreleri
  orbs.forEach(o => {
    if (!reduce) {
      o.x += o.vx * dt; o.y += o.vy * dt;
      if (o.x < -o.r) o.x = W + o.r; if (o.x > W + o.r) o.x = -o.r;
      if (o.y < -o.r) o.y = H + o.r; if (o.y > H + o.r) o.y = -o.r;
    }
    const g = cx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
    g.addColorStop(0, `rgba(150,20,50,${o.a})`); g.addColorStop(1, 'rgba(150,20,50,0)');
    cx.fillStyle = g; cx.fillRect(o.x - o.r, o.y - o.r, o.r * 2, o.r * 2);
  });

  // Yıldızlar
  stars.forEach(st => {
    const a = reduce ? .7 : .3 + .7 * (.5 + .5 * Math.sin(s * st.s + st.p));
    cx.fillStyle = `rgba(255,240,230,${a})`;
    cx.beginPath(); cx.arc(st.x, st.y, st.r, 0, 6.283); cx.fill();
  });

  // Sürekli üretilenler (hareket azaltma açıksa üretilmez)
  if (roseOn && !reduce) {
    tHeart += dt; tSpark += dt;
    if (tHeart > .9) { tHeart = 0; addHeart(cen.x + rnd(-W * .28, W * .28), H + 10, 0, rnd(-70, -35)); }
    if (tSpark > .09) {
      tSpark = 0;
      const a = rnd(0, 6.28), d = rnd(40, Math.min(W, H) * .32);
      addSpark(cen.x + Math.cos(a) * d, cen.y + Math.sin(a) * d, rnd(-6, 6), rnd(-18, -6), rnd(2.5, 5));
    }
  }

  // Parıltılar (toplamalı karışım)
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i]; p.life += dt;
    if (p.life > p.max) { sparks.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= p.drag; p.vy *= p.drag;
    const a = Math.sin(Math.PI * p.life / p.max);
    cx.fillStyle = `rgba(217,180,108,${a * .15})`;
    cx.beginPath(); cx.arc(p.x, p.y, p.r * 4, 0, 6.283); cx.fill();
    cx.fillStyle = `rgba(255,236,190,${a * .9})`;
    cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
  }

  // Kalpler
  cx.globalCompositeOperation = 'source-over';
  for (let i = hearts.length - 1; i >= 0; i--) {
    const h = hearts[i]; h.life += dt;
    if (h.life > h.max) { hearts.splice(i, 1); continue; }
    h.x += (h.vx + Math.sin(h.life * 1.6 + h.ph) * 14) * dt; h.y += h.vy * dt; h.vx *= .985;
    cx.globalAlpha = Math.sin(Math.PI * h.life / h.max) * .75;
    cx.fillStyle = h.col; heart(h.x, h.y, h.s);
  }
  cx.globalAlpha = 1;

  // Gülün hafif sallanması ve ışığın nefes alması
  if (!reduce) {
    sway.setAttribute('transform', `rotate(${(Math.sin(s * .8) * 1.4).toFixed(3)} 200 615)`);
    halo.setAttribute('opacity', (.8 + .2 * Math.sin(s * 1.3)).toFixed(3));
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ==========================================================
   MÜZİK – tarayıcı kuralı gereği ilk dokunuşta başlar
   Dosya yoksa sayfa hata vermez, düğme gizlenir.
   ========================================================== */
const mBtn = $('#musicBtn');
const audio = new Audio();
audio.loop = CONFIG.music.loop;
audio.preload = 'none';
audio.src = CONFIG.music.src;
let musicOK = CONFIG.music.enabled, fadeTimer;

function fade(to, ms, done) {
  clearInterval(fadeTimer);
  const from = audio.volume, st = performance.now();
  fadeTimer = setInterval(() => {
    const k = Math.min(1, (performance.now() - st) / ms);
    audio.volume = clamp(from + (to - from) * k, 0, 1);
    if (k >= 1) { clearInterval(fadeTimer); done && done(); }
  }, 50);
}
audio.addEventListener('error', () => {            // dosya bulunamadı / çalınamıyor
  musicOK = false;
  mBtn.classList.add('off');
  if (!CONFIG.music.officialLink) mBtn.hidden = true;
});
audio.addEventListener('play', () => mBtn.classList.remove('off'));
audio.addEventListener('pause', () => mBtn.classList.add('off'));

function startMusic() {
  if (!CONFIG.music.enabled) return;
  mBtn.hidden = false; mBtn.classList.add('off');
  audio.volume = 0;
  const p = audio.play();
  if (p) p.then(() => fade(CONFIG.music.volume, CONFIG.music.fadeMs)).catch(() => {});
}
mBtn.addEventListener('click', () => {
  if (!musicOK) {
    if (CONFIG.music.officialLink) window.open(CONFIG.music.officialLink, '_blank', 'noopener');
    return;
  }
  if (audio.paused) audio.play().then(() => fade(CONFIG.music.volume, 1200)).catch(() => {});
  else fade(0, 800, () => audio.pause());          // mektup açıkken bile müzik kesilmez; sadece kullanıcı kapatır
});

/* ==========================================================
   AKIŞ: açılış → gül → mesaj → mektup → final
   ========================================================== */
const startBtn = $('#startBtn'), nextBtn = $('#nextBtn'), rereadBtn = $('#rereadBtn');
const letter = $('#letter'), card = $('.card');
let finalShown = false, letterBuilt = false;

// Metinleri yerleştir
startBtn.textContent = CONFIG.introButton;
nextBtn.textContent = CONFIG.nextButton;
rereadBtn.textContent = CONFIG.rereadButton;
$('#closeBtn').textContent = CONFIG.letter.closeButton;
$('#seal').textContent = CONFIG.name.charAt(0).toUpperCase();

// 1. Açılış yazısı belirir, sonra buton
const introDur = reveal($('#introText'), T(CONFIG.introText));
setTimeout(() => startBtn.classList.add('show'), reduce ? 100 : introDur * .8);

// 2. Butona basılınca: müzik + gül
startBtn.addEventListener('click', () => {
  startBtn.disabled = true;
  $('#intro').classList.add('gone');
  startMusic();
  calcCenter();
  $('#stage').classList.add('show');
  roseOn = true;
  setTimeout(() => openRose(() => {
    const d = reveal($('#roseMsg'), T(CONFIG.roseMessage));
    $('#caption').classList.add('show');
    setTimeout(() => nextBtn.classList.add('show'), reduce ? 100 : d + 600);
  }), reduce ? 300 : 2400);
});

// 3. Mektup
function buildLetter() {
  if (letterBuilt) return; letterBuilt = true;
  $('#letterTitle').textContent = T(CONFIG.letter.title);
  const body = $('#letterBody');
  CONFIG.letter.paragraphs.forEach(t => {
    const p = document.createElement('p'); p.textContent = T(t); body.appendChild(p);
  });
  $('#letterSign').textContent = T(CONFIG.letter.sign);
}
function openLetter() {
  buildLetter();
  $('#caption').classList.remove('show');
  letter.classList.add('show');
  setTimeout(() => card.classList.add('open'), 60);
  setTimeout(() => $('#closeBtn').focus({ preventScroll: true }), reduce ? 100 : 2800);
}
function closeLetter() {
  if (!letter.classList.contains('show')) return;
  card.classList.remove('open');
  letter.classList.remove('show');
  if (!finalShown) showFinal();
}
nextBtn.addEventListener('click', openLetter);
rereadBtn.addEventListener('click', openLetter);
$('#closeBtn').addEventListener('click', closeLetter);
addEventListener('keydown', e => { if (e.key === 'Escape') closeLetter(); });

// 4. Final
function showFinal() {
  finalShown = true;
  $('#finalName').textContent = CONFIG.name;
  const box = $('#finalBox');
  box.classList.add('show');
  const d = reveal($('#finalMsg'), T(CONFIG.finalMessage));
  setTimeout(() => rereadBtn.classList.add('show'), reduce ? 100 : d + 400);
  // Kapanışta gülün etrafında birkaç kalp ve ışık patlaması
  [0, 500, 1000].forEach(ms => setTimeout(() => burst(cen.x + rnd(-60, 60), cen.y + rnd(-40, 40)), ms));
}
