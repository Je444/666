/* ============ 以下是功能程式 ============ */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e) { return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e) {} }
};
let lang = store.get('lang') || (() => {
  const n = (navigator.language || 'zh-TW').toLowerCase();
  if (/^zh-(cn|sg|hans)/.test(n)) return 'zh-Hans';
  return ['en','ja','ko'].find(l => n.startsWith(l)) || 'zh-Hant';
})();
if (!I18N[lang]) lang = 'zh-Hant';
const t = k => I18N[lang][k];

/* 語言 */
function applyLang(){
  root.lang = lang; document.title = t('title'); renderLang(); renderBg();
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  document.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  $('size').textContent = t('sz')[sizeIdx];
  showVideo(current); renderMessages(); notice('');
}
const LANGS = {'zh-Hant':'繁體中文','zh-Hans':'简体中文',en:'English',ja:'日本語',ko:'한국어'};
function openLang(o){ $('langMenu').hidden = !o; $('langBtn').setAttribute('aria-expanded', o); }
function renderLang(){
  $('langName').textContent = LANGS[lang];
  $('langMenu').replaceChildren(...Object.entries(LANGS).map(([code,label]) => {
    const b = document.createElement('button'); b.textContent = label; b.lang = code;
    b.setAttribute('aria-pressed', code === lang);
    b.onclick = () => { lang = code; store.set('lang', code); openLang(false); applyLang(); };
    return b;
  }));
}
$('langBtn').onclick = () => openLang($('langMenu').hidden);
addEventListener('pointerdown', e => e.target.closest('.lang') || openLang(false));
addEventListener('keydown', e => e.key === 'Escape' && openLang(false));

/* 顏色：h=色相 s=飽和度 d=白到黑(0~100) */
const THEMES = {forest:[167,58,3],ocean:[208,76,3],coral:[11,63,3],lavender:[258,44,3],gray:[210,6,8],night:[215,45,97]};
let color;
function hslRgb(h,s,l){
  s/=100; l/=100;
  const f = n => { const k=(n+h/30)%12; return l - s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)); };
  return [f(0),f(8),f(4)];
}
function lum(h,s,l){
  const [r,g,b] = hslRgb(h,s,l).map(c => c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
  return .2126*r + .7152*g + .0722*b;
}
let starColor = '#1765a8';
function paint(){
  const {h,s,d} = color;
  const bgS = s*.6, bgL = 97 - d*.93;
  const darkBg = lum(h,bgS,bgL) < .179;       // 依背景亮度決定文字黑或白
  const cS = s*.6, cL = darkBg ? bgL+9 : bgL-8;   // 框框顏色跟著背景
  const darkCard = lum(h,cS,cL) < .179;
  const aL = darkCard ? 82 : 24;
  const set = (k,v) => root.style.setProperty(k,v);
  const hsl = (a,b,c) => `hsl(${a} ${b}% ${c}%)`;
  set('--bg', hsl(h,bgS,bgL));
  set('--tint', hsl(h,s,89));            // 主圖紙張的淡色底
  set('--page-text', darkBg ? '#fff' : '#000');
  set('--card', hsl(h,cS,cL));
  set('--panel', `hsl(${h} ${cS}% ${cL}% / .92)`);
  set('--text', darkCard ? '#fff' : '#101c2b');
  set('--muted', darkCard ? '#e3e8ef' : '#24364a');
  set('--line', darkCard ? 'rgb(255 255 255 / .7)' : '#fff');
  set('--ring', `hsl(${h} ${s}% ${darkBg ? 70 : 35}% / .28)`);
  set('--accent', hsl(h,s,aL));
  set('--on-accent', lum(h,s,aL) > .179 ? '#000' : '#fff');
  starColor = hsl(h, s<15 ? s : Math.max(s,70), darkBg ? 80 : Math.max(bgL-48,22));
  $('knob').style.left = (h/360*100)+'%';
  $('knob').style.top = (100-s)+'%';
  $('dark').value = d;
  document.querySelectorAll('.swatch').forEach(b => {
    const p = THEMES[b.dataset.name];
    b.setAttribute('aria-pressed', p[0]===h && p[1]===s && p[2]===d);
  });
  store.set('color', JSON.stringify(color));
}
for (const [name,[h,s,d]] of Object.entries(THEMES)) {
  const b = document.createElement('button');
  b.className = 'swatch'; b.dataset.name = name; b.setAttribute('aria-label', name);
  b.style.background = d > 50 ? '#111318' : `hsl(${h} ${s}% 40%)`;
  b.onclick = () => { color = {h,s,d}; paint(); };
  $('swatches').append(b);
}
const clamp = (v,a,b) => Math.min(b,Math.max(a,v));
function pickAt(e){
  const r = $('field').getBoundingClientRect();
  color.h = Math.round(clamp((e.clientX-r.left)/r.width,0,1)*360);
  color.s = Math.round((1-clamp((e.clientY-r.top)/r.height,0,1))*100);
  paint();
}
$('field').onpointerdown = e => { $('field').setPointerCapture(e.pointerId); pickAt(e); };
$('field').onpointermove = e => e.buttons && pickAt(e);
$('field').onkeydown = e => {
  const m = {ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[e.key];
  if (!m) return;
  e.preventDefault(); color.h = clamp(color.h+m[0],0,360); color.s = clamp(color.s+m[1],0,100); paint();
};
$('dark').oninput = e => { color.d = +e.target.value; paint(); };
function openPalette(o){ $('palette').hidden = !o; $('paletteBtn').setAttribute('aria-expanded', o); }
$('paletteBtn').onclick = () => openPalette($('palette').hidden);
addEventListener('pointerdown', e => e.target.closest('#palette,#paletteBtn') || openPalette(false));
addEventListener('keydown', e => e.key === 'Escape' && openPalette(false));
try { color = JSON.parse(store.get('color')); } catch(e) {}
if (!color || ![color.h,color.s,color.d].every(Number.isFinite)) {
  const [h,s,d] = THEMES[DEFAULT_THEME] || THEMES.ocean; color = {h,s,d};
}
paint();

/* 漢堡選單 */
function menu(open){
  document.body.classList.toggle('open', open);
  $('burger').setAttribute('aria-expanded', open);
}
$('burger').onclick = () => menu(true);
$('overlay').onclick = () => menu(false);
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
const links = [...document.querySelectorAll('nav a')];
links.forEach(a => a.onclick = () => menu(false));
const spy = new IntersectionObserver(es => es.forEach(en => en.isIntersecting &&
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + en.target.id))), {rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section').forEach(s => spy.observe(s));

/* 主視覺圖片 */
if (HERO_IMAGE) { const img = new Image(); img.src = HERO_IMAGE; img.alt = ''; $('art').replaceChildren(img); }

/* YouTube：點縮圖後在本頁播放 */
let current = 0, playing = false;
const ytId = u => (u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/) || [])[1];
function showVideo(i){
  if (playing && i === current) return;   // 換語言時不中斷播放
  current = i; playing = false;
  const id = ytId(VIDEOS[i].url), box = $('player');
  if (!id) {
    const d = document.createElement('div'); d.className = 'empty';
    d.textContent = '🎬 ' + t('empty'); box.replaceChildren(d);
  } else {
    const p = document.createElement('button'); p.className = 'poster';
    p.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
    p.setAttribute('aria-label', VIDEOS[i].title); p.innerHTML = '<span class="play">▶</span>';
    p.onclick = () => {
      const f = document.createElement('iframe');
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true; f.title = VIDEOS[i].title;
      f.src = `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0&hl=${lang}`;
      box.replaceChildren(f); playing = true;
    };
    box.replaceChildren(p);
  }
  $('videoList').replaceChildren(...(VIDEOS.length > 1 ? VIDEOS.map((v, n) => {
    const b = document.createElement('button'); b.textContent = v.title;
    b.setAttribute('aria-pressed', n === current);
    b.onclick = () => { playing = false; showVideo(n); }; return b;
  }) : []));
}

/* 字級 */
let sizeIdx = +(store.get('size') ?? 1) % 3;
const applySize = () => { root.style.zoom = [.9, 1, 1.12][sizeIdx]; };
$('size').onclick = () => { sizeIdx = (sizeIdx + 1) % 3; store.set('size', sizeIdx); applySize(); $('size').textContent = t('sz')[sizeIdx]; };
applySize();

/* 留言版 */
let db = null, docs = [], last = 0;
const notice = m => $('notice').textContent = m || '';
function renderMessages(){
  $('list').replaceChildren(...docs.map(d => {
    const div = document.createElement('div'), meta = document.createElement('div'), body = document.createElement('div');
    div.className = 'msg'; meta.className = 'meta'; body.className = 'body';
    meta.textContent = d.name + '　' + (d.createdAt ? d.createdAt.toDate().toLocaleString(lang) : t('now'));
    body.textContent = d.text; div.append(meta, body); return div;
  }));
}
function startBoard(){
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    db.collection('messages').orderBy('createdAt','desc').limit(200).onSnapshot(
      snap => { docs = snap.docs.map(d => d.data()); renderMessages(); },
      e => notice(t('nRead') + e.message));
  } catch (e) { $('send').disabled = true; notice(t('nOff')); }
}
$('send').onclick = async () => {
  const name = $('name').value.trim() || t('anon'), text = $('text').value.trim();
  if (!text) return notice(t('nEmpty'));
  if (Date.now() - last < 10000) return notice(t('nWait'));
  $('send').disabled = true;
  try {
    await db.collection('messages').add({ name, text, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    $('text').value = ''; notice(''); last = Date.now();
  } catch (e) { notice(t('nSend') + e.message); }
  $('send').disabled = false;
};

/* 背景：星空 / 泡泡 / 落葉 / 海浪，顏色都跟著配色變 */
let bgMode = +(store.get('bg') ?? 0) % 4 || 0;
const BG_ICONS = [
  '<rect width="40" height="28" rx="6" fill="#14121f"/><circle cx="12" cy="17" r="8" fill="#b9a8ff" opacity=".22"/><path fill="#d9d0ff" d="M12 9Q12 17 20 17Q12 17 12 25Q12 17 4 17Q12 17 12 9z"/><path fill="#d9d0ff" d="M30 4Q30 8 34 8Q30 8 30 12Q30 8 26 8Q30 8 30 4z"/><g fill="#cfd8ff"><circle cx="28" cy="21" r="1.3"/><circle cx="19" cy="5" r="1"/><circle cx="35" cy="16" r=".8"/><circle cx="5" cy="6" r=".8"/></g>',
  '<rect width="40" height="28" rx="6" fill="#4aa8d8"/><circle cx="13" cy="16" r="8" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="1"/><circle cx="10.2" cy="13.2" r="1.6" fill="#fff"/><circle cx="29" cy="9" r="5.5" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="1"/><circle cx="27.1" cy="7.1" r="1.1" fill="#fff"/><circle cx="31" cy="22" r="3" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="1"/><circle cx="29.9" cy="20.9" r="0.6" fill="#fff"/>',
  '<rect width="40" height="28" rx="6" fill="#e9f3e2"/><g transform="translate(13 11) rotate(35) scale(1)"><path fill="#4f9d57" d="M-8 0Q0-7 8 0Q0 7-8 0z"/><path stroke="#fff" stroke-opacity=".7" d="M-11 0H5"/></g><g transform="translate(28 18) rotate(-30) scale(0.9)"><path fill="#8ab545" d="M-8 0Q0-7 8 0Q0 7-8 0z"/><path stroke="#fff" stroke-opacity=".7" d="M-11 0H5"/></g><g transform="translate(32 6) rotate(70) scale(0.55)"><path fill="#d9982f" d="M-8 0Q0-7 8 0Q0 7-8 0z"/><path stroke="#fff" stroke-opacity=".7" d="M-11 0H5"/></g>',
  '<rect width="40" height="28" rx="6" fill="#dff0fa"/><path fill="#9ccbea" d="M0 14q5-5 10 0t10 0t10 0t10 0V28H0z"/><path fill="#3f8fc9" d="M0 20q5-5 10 0t10 0t10 0t10 0V28H0z"/>',
];
function renderBg(){
  $('bgList').replaceChildren(...t('bgs').map((label,i) => {
    const b = document.createElement('button'), name = document.createElement('span');
    b.innerHTML = `<svg viewBox="0 0 40 28" aria-hidden="true">${BG_ICONS[i]}</svg>`;
    name.textContent = label; b.append(name);
    b.setAttribute('aria-pressed', i === bgMode);
    b.onclick = () => { bgMode = i; store.set('bg', i); renderBg(); };
    return b;
  }));
}
(function(){
  const c = $('stars'), x = c.getContext('2d'); let W, H, items = [], shoot = null;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function resize(){
    const ratio = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; c.width = W*ratio; c.height = H*ratio; x.setTransform(ratio,0,0,ratio,0,0);
    items = Array.from({length: Math.round(W*H/4200)}, () => ({x:Math.random()*W, y:Math.random()*H, z:Math.random(), p:Math.random()*6.28}));
  }
  const dot = (px,py,r) => { x.beginPath(); x.arc(px,py,r,0,6.28); x.fill(); };
  function stars(){
    for (const s of items) {
      if (!still) { s.p += .012 + s.z*.025; s.y = (s.y + .04 + s.z*.16) % H; }
      const a = .3 + .7*Math.abs(Math.sin(s.p));
      if (s.z > .95) {                         // 大顆星：四角光芒
        const r = 4 + 5*a; x.globalAlpha = a*.18; dot(s.x,s.y,r); x.globalAlpha = a;
        x.beginPath(); x.moveTo(s.x,s.y-r);
        [[s.x+r,s.y],[s.x,s.y+r],[s.x-r,s.y],[s.x,s.y-r]].forEach(([px,py]) => x.quadraticCurveTo(s.x,s.y,px,py));
        x.fill();
      } else { x.globalAlpha = a*(.45 + s.z*.55); dot(s.x,s.y,.4 + s.z*1.5); }
    }
    if (still) return;
    if (!shoot && Math.random() < .004) shoot = {x:Math.random()*W*.7, y:Math.random()*H*.4, t:0};
    if (shoot) {                               // 流星
      shoot.t++; const px = shoot.x + shoot.t*9, py = shoot.y + shoot.t*4;
      const g = x.createLinearGradient(px-110,py-49,px,py);
      g.addColorStop(0,'transparent'); g.addColorStop(1,starColor);
      x.globalAlpha = Math.max(0,1 - shoot.t/50); x.strokeStyle = g; x.lineWidth = 2;
      x.beginPath(); x.moveTo(px-110,py-49); x.lineTo(px,py); x.stroke();
      if (shoot.t > 50) shoot = null;
    }
  }
  function bubbles(){
    x.strokeStyle = starColor; x.lineWidth = 1.5;
    for (const s of items.filter((_,i) => i%5 === 0)) {
      const r = 5 + s.z*24;
      if (!still) { s.p += .02; s.y -= .2 + s.z*.5; if (s.y < -r) s.y = H + r; }
      const px = s.x + Math.sin(s.p)*12;
      x.globalAlpha = .12; dot(px,s.y,r); x.globalAlpha = .55; x.stroke();
      dot(px-r*.35,s.y-r*.35,r*.14);
    }
  }
  function leaves(){
    x.strokeStyle = starColor; x.lineWidth = 1;
    for (const s of items.filter((_,i) => i%6 === 0)) {
      const r = 7 + s.z*11;
      if (!still) { s.p += .012; s.y += .3 + s.z*.6; if (s.y > H+r) s.y = -r; }
      x.save(); x.translate(s.x + Math.sin(s.p)*30, s.y); x.rotate(Math.sin(s.p)*1.4);
      x.globalAlpha = .25 + s.z*.4; x.beginPath(); x.moveTo(-r,0);
      x.quadraticCurveTo(0,-r*.8,r,0); x.quadraticCurveTo(0,r*.8,-r,0); x.fill();
      x.beginPath(); x.moveTo(-r*1.4,0); x.lineTo(r*.6,0); x.stroke(); x.restore();
    }
  }
  let tick = 0;
  function waves(){
    if (!still) tick += .01;
    for (let i = 0; i < 4; i++) {
      const base = H*(.62 + i*.1); x.globalAlpha = .13 + i*.04; x.beginPath(); x.moveTo(0,H);
      for (let px = 0; px <= W+20; px += 20) x.lineTo(px, base + Math.sin(px/(110+i*30) + tick*(i+1))*(18+i*5));
      x.lineTo(W,H); x.fill();
    }
  }
  const scenes = [stars,bubbles,leaves,waves];
  function draw(){
    x.clearRect(0,0,W,H); x.fillStyle = starColor;
    scenes[bgMode]();
    requestAnimationFrame(draw);
  }
  addEventListener('resize', resize); resize(); draw();
})();

$('year').textContent = new Date().getFullYear();
applyLang();
