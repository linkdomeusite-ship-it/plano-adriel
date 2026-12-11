(() => {
'use strict';
const D = window.APP_DATA, F = window.FIG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- armazenamento local, sempre com o prefixo do perfil ---------- */
const K = k => D.key + ':' + k;
const get = (k, d) => { try { const v = localStorage.getItem(K(k)); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem(K(k), JSON.stringify(v)); return true; } catch (e) { toast('Sem espaço para salvar'); return false; } };
const clone = o => JSON.parse(JSON.stringify(o));

/* ---------- datas (sempre do aparelho) ---------- */
const pad = n => String(n).padStart(2, '0');
const dKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const DOW = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const DOWF = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const DOWS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const MES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const fmtShort = k => { const p = k.split('-'); return p[2] + '/' + p[1]; };
const fmtLong = k => { const [y, m, d] = k.split('-').map(Number); const dt = new Date(y, m - 1, d); return DOWF[dt.getDay()] + ', ' + d + ' de ' + MES[m - 1]; };
const nf = (n, d = 1) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d });
const fmtT = ms => { const t = Math.floor(ms / 1000), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return (h ? h + ':' + pad(m) : m) + ':' + pad(t % 60); };
const fmtRestS = s => s >= 60 ? (s % 60 ? Math.floor(s / 60) + ':' + pad(s % 60) : Math.floor(s / 60)) + ' min' : s + ' s';
const fmtRest = s => s >= 60 ? Math.floor(s / 60) + ' min' + (s % 60 ? ' e ' + (s % 60) + ' s' : '') : s + ' s';

/* ---------- ícones ---------- */
const sv = (p, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  checkC: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3.2),
  timer: sv('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>'),
  play: sv('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
  pause: sv('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),
  restart: sv('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>'),
  stop: sv('<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/>'),
  prev: sv('<path d="M15 5l-7 7 7 7"/>', 2.8), next: sv('<path d="M9 5l7 7-7 7"/>', 2.8),
  x: sv('<path d="M6 6l12 12M18 6 6 18" stroke-width="2.8"/>'),
  flame: sv('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.4-4.6.2 1.6 1 2.6 2.1 2.9C11 9 11 6 12 3z" fill="currentColor" stroke="none"/>'),
  drop: sv('<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>'),
  plate: sv('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>'),
  warn: sv('<path d="M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2v.3"/>'),
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'),
  bowl: sv('<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0zM8 20h8M9 7c0-1.5 1-2 1-3.5M13 7c0-1.5 1-2 1-3.5"/>'),
  apple: sv('<path d="M12 7.5c-2-1.5-6-1.3-6.8 2.5-.8 4 1.8 10 4.3 10 1.1 0 1.5-.6 2.5-.6s1.4.6 2.5.6c2.5 0 5.1-6 4.3-10C18 6.2 14 6 12 7.5zM12 7.5c0-2 1-3.5 3-4"/>'),
  moon: sv('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  edit: sv('<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>'),
  up: sv('<path d="M6 15l6-6 6 6"/>', 2.6), down: sv('<path d="M6 9l6 6 6-6"/>', 2.6),
  trash: sv('<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>', 2.6),
  camera: sv('<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  user: sv('<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.2-3.6 4-5.2 7.5-5.2s6.3 1.6 7.5 5.2"/>'),
  expand: sv('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  muscle: sv('<path d="M5 15c0-4 2-8 5-9.5l2 3-2.5 2 3 2c2-1.5 5-1.5 6.5 1 1 2-.5 5-4 5.5H8c-2 0-3-1.5-3-4z"/>'),
  book: sv('<path d="M5 4.5h10a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3zM5 16.5a3 3 0 0 1 3-3h10"/>'),
  chart: sv('<path d="M4 19h16M6 15l4-5 3.5 3L19 6"/>')
};
const mealIcon = i => [I.sun, I.bowl, I.apple, I.moon, I.plate][i] || I.plate;

/* ---------- feedback ---------- */
let tT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2000); }
const haptic = (n = 10) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };
function confetti() {
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'), W = c.width = innerWidth * 2, H = c.height = innerHeight * 2;
  const cols = [getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#f49', '#ffd60a', '#64d2ff', '#ffffff'];
  const ps = Array.from({ length: 90 }, () => ({ x: W / 2, y: H * .35, vx: (Math.random() - .5) * 26, vy: -Math.random() * 26 - 8, r: Math.random() * 6 + 5, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6 }));
  let f = 0; (function fr() { x.clearRect(0, 0, W, H); ps.forEach(p => { p.vy += .9; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); }); if (++f < 90) requestAnimationFrame(fr); else c.remove(); })();
}
let actx = null;
function audioOn() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) {} }
function beep() {
  if (!prefs().sound) return;
  try { audioOn();
    [[0, 1760], [.3, 1760], [.6, 1760], [1, 2093], [1.3, 2093], [1.6, 2093]].forEach(([o, f]) => { const os = actx.createOscillator(), g = actx.createGain(); os.type = 'square'; os.frequency.value = f; os.connect(g); g.connect(actx.destination);
      const t0 = actx.currentTime + o; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.6, t0 + .01); g.gain.setValueAtTime(.6, t0 + .2); g.gain.exponentialRampToValueAtTime(.0001, t0 + .24); os.start(t0); os.stop(t0 + .25); });
  } catch (e) {}
}

/* ---------- perfil, preferências e plano (editável) ---------- */
const prefs = () => Object.assign({ sound: true, autoRest: true, bgSound: true, theme: D.themeDefault || 'auto' }, get('prefs', {}));
const applyTheme = () => { document.documentElement.dataset.theme = prefs().theme; };
applyTheme();
const pinfo = () => Object.assign({}, D.profile || {}, get('pinfo', {}));
const plan = () => get('plan', null) || { week: D.week, workouts: D.workouts };
const savePlan = p => set('plan', p);
const workoutFor = dow => plan().week[dow] || null;
const demosOf = e => e.demo ? [e.demo] : F.demosFor(e.n);
function validN(e) { if (e.sets) return +e.sets; const m = (e.v || '').match(/^(\d+)\s*(séries|rodadas|vezes)/); if (m) return +m[1]; const c = (e.n || '').match(/\((\d+)\s*voltas\)/); return c ? +c[1] : 1; }
function repsOf(e) { if (e.reps) return e.reps; const m = (e.v || '').match(/de (\d+ a \d+|\d+) (reps|segundos)/); if (m) return m[2] === 'segundos' ? m[1] + ' s' : m[1]; const t = (e.v || '').match(/(\d+ a \d+|\d+) reps/); return t ? t[1] : (e.v || '').match(/^\d+ min/) ? (e.v.match(/^\d+ min/)[0]) : '—'; }
function planSets(e) {
  const out = [];
  (e.w ? e.w.split('\n').filter(x => x.trim()) : []).forEach(l => { const n = +(l.match(/^(\d+)/) || [0, 1])[1]; for (let i = 0; i < n; i++) out.push({ w: 1, txt: l.trim() }); });
  const n = validN(e); for (let k = 1; k <= n; k++) out.push({ w: 0, k, n, txt: e.v });
  return out;
}
function photo() { return get('photo', null) || D.avatar || null; }
const avatarHTML = (cls = '') => { const p = photo(); return `<button class="avatar ${cls}" id="${cls ? '' : 'avBtn'}" aria-label="Abrir perfil">${p ? `<img src="${esc(p)}" alt="Foto de ${esc(D.hello)}">` : `<span>${esc((D.hello || '?')[0])}</span>`}</button>`; };

/* ---------- navegação ---------- */
let tab = 'hoje';
function go(t) {
  tab = t; const pl = $('#player'); if (pl.classList.contains('on')) { pl.classList.remove('on'); document.body.style.overflow = ''; }
  $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + t));
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  render(); window.scrollTo(0, 0);
}
$$('.tabs button').forEach(b => b.addEventListener('click', () => { haptic(); go(b.dataset.t); }));

/* ---------- estado do dia ---------- */
const dayOf = k => get('day:' + k, { water: 0, chk: {}, ex: {} });
const dayState = () => dayOf(dKey());
const saveDay = s => set('day:' + dKey(), s);
const exId = (wk, i) => wk + i;
function streak() {
  let n = 0; const d = new Date();
  for (let i = 0; i < 90; i++) { const w = workoutFor(d.getDay()); if (w) { if (dayOf(dKey(d)).chk.treino) n++; else if (i > 0) break; } d.setDate(d.getDate() - 1); }
  return n;
}
const setsCount = W => W.ex.reduce((a, e) => a + validN(e), 0);
const estMin = W => Math.max(5, Math.round(W.ex.reduce((a, e) => a + validN(e) * (45 + (e.rs || 60)) + (e.w ? 60 : 0), 0) / 60 / 5) * 5);
const lastLog = name => { const hs = get('sessions', []); for (let i = hs.length - 1; i >= 0; i--) { const L = (hs[i].log || []).find(x => x.n === name && x.sets.some(s => s && s.kg !== '')); if (L) return { d: hs[i].d, sets: L.sets }; } return null; };

/* ---------- bonequinhos ---------- */
const figs = new Set(); let lastF = 0;
const figTag = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 200 200" data-fig="${id}" aria-hidden="true"><g></g></svg>`;
function scanFigs(root = document) { $$('svg[data-fig]', root).forEach(s => { if (!s._fig) s._fig = { speed: 1, paused: false, acc: Math.random() * 2, last: performance.now() }; figs.add(s); }); }
function loop(now) {
  const big = now - lastF > 30;
  figs.forEach(s => {
    if (!s.isConnected) { figs.delete(s); return; }
    const st = s._fig, dt = Math.min(.1, (now - st.last) / 1000); st.last = now; if (!st.paused) st.acc += dt * st.speed;
    if (!s.classList.contains('fig-big') && !big) return;
    const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
    s.firstChild.innerHTML = F.draw(s.dataset.fig, st.acc);
  });
  if (big) lastF = now; requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- folha genérica (sheet) ---------- */
let sheetOnClose = null;
function openSheet(html, onClose) { $('#sbody').innerHTML = html; sheetOnClose = onClose || null; $('#scrim').classList.add('on'); $('#sheet').classList.add('on'); $('#sbody').scrollTop = 0; scanFigs($('#sbody')); }
function closeSheet() { $('#scrim').classList.remove('on'); $('#sheet').classList.remove('on'); const f = sheetOnClose; sheetOnClose = null; if (f) f(); else render(); }
$('#scrim').onclick = closeSheet; $('#sx').onclick = closeSheet;
(() => { const g = $('#grab'), sh = $('#sheet'); let y0 = null;
  g.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; sh.style.transition = 'none'; }, { passive: true });
  g.addEventListener('touchmove', e => { if (y0 == null) return; sh.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - y0)}px)`; }, { passive: true });
  g.addEventListener('touchend', e => { const dy = e.changedTouches[0].clientY - y0; sh.style.transition = ''; sh.style.transform = ''; y0 = null; if (dy > 90) closeSheet(); });
})();

/* ================= PERFIL ================= */
function openProfile() {
  const pf = pinfo(), pr = prefs(), ws = get('weights', []), lastW = ws[ws.length - 1], rm = reminders();
  openSheet(`<div class="prof">
    <div class="prof-av">${avatarHTML('big')}<label class="prof-cam" aria-label="Trocar foto">${I.camera}<input type="file" accept="image/*" id="phIn" hidden></label></div>
    <h3>${esc(D.hello)}</h3><p class="mute small">${esc(D.appName)}</p>
    <div class="prof-btns"><label class="bigbtn sec" for="phIn">${I.camera}Trocar foto</label>${get('photo', null) ? `<button class="bigbtn sec" id="phRm">Voltar à foto original</button>` : ''}</div>
    <p class="small mute" style="margin-top:6px">Uma foto nova fica salva só neste aparelho.</p>
    <h2>Dados</h2><div class="card list">
      ${[['idade', 'Idade'], ['altura', 'Altura'], ['peso', 'Peso inicial'], ['objetivo', 'Objetivo'], ['freq', 'Treinos']].map(r => `<label class="row"><span class="grow mute">${r[1]}</span><input class="fi pin" data-pf="${r[0]}" value="${esc(pf[r[0]] || '')}" placeholder="—"></label>`).join('')}
      <div class="row"><span class="grow mute">Peso atual</span><b>${lastW ? nf(lastW.v) + ' kg' : '—'}</b></div></div>
    <h2>Preferências</h2><div class="card list">
      <label class="row"><span class="grow">Som no fim do descanso</span><input type="checkbox" class="sw-t" id="pfSound"${pr.sound ? ' checked' : ''}></label>
      <label class="row"><span class="grow">Bipe do descanso com o app fechado ou a tela bloqueada<small class="mute" style="display:block;font-weight:500">Ligado: o bipe toca fora do app, mas pausa a música de outros apps durante o descanso. Desligado: sua música não para, e o bipe toca só com o app aberto.</small></span><input type="checkbox" class="sw-t" id="pfBg"${pr.bgSound ? ' checked' : ''}></label>
      <label class="row"><span class="grow">Descanso automático após cada série</span><input type="checkbox" class="sw-t" id="pfAuto"${pr.autoRest ? ' checked' : ''}></label>
      <div class="row"><span class="grow">Tema</span><select class="fi" id="pfTheme">${[['light', 'Claro'], ['dark', 'Escuro'], ['auto', 'Automático (igual ao celular)']].map(t => `<option value="${t[0]}"${pr.theme === t[0] ? ' selected' : ''}>${t[1]}</option>`).join('')}</select></div></div>
    <h2>Lembretes</h2><div class="card list">
      <label class="row"><span class="grow">Treino nos dias programados</span><input type="time" class="fi rmT" id="rmTime" value="${esc(rm.time)}"><input type="checkbox" class="sw-t" id="rmTr"${rm.treino ? ' checked' : ''}></label>
      <label class="row"><span class="grow">Água (10h, 13h, 16h e 19h)</span><input type="checkbox" class="sw-t" id="rmAg"${rm.agua ? ' checked' : ''}></label>
      <label class="row"><span class="grow">Refeições nos horários do plano</span><input type="checkbox" class="sw-t" id="rmRf"${rm.ref ? ' checked' : ''}></label></div>
    <p class="small mute" style="text-align:left">Sem servidor, o app só consegue avisar enquanto está aberto. Para receber os lembretes com o app fechado, adicione-os ao calendário do celular:</p>
    <button class="bigbtn" id="rmIcs">${I.timer}Adicionar lembretes ao calendário</button>
    <h2>Backup dos dados</h2>
    <div class="stack" style="margin-top:0"><button class="btn sec" id="pHxE">Exportar meus registros (arquivo)</button><label class="btn sec lbtn">Importar registros (arquivo)<input type="file" accept="application/json,.json" id="pHxI" hidden></label></div>
  </div>`);
  $('#phIn').onchange = e => { const f = e.target.files[0]; if (!f) return; const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => { const s = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 360;
      c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 360, 360);
      if (set('photo', c.toDataURL('image/jpeg', .85))) { toast('Foto atualizada'); openProfile(); } URL.revokeObjectURL(url); };
    img.onerror = () => toast('Não deu para abrir essa imagem'); img.src = url; };
  const prm = $('#phRm'); if (prm) prm.onclick = () => { localStorage.removeItem(K('photo')); toast('Foto original'); openProfile(); };
  $$('.pin').forEach(i => i.onchange = () => { const o = get('pinfo', {}); o[i.dataset.pf] = i.value.trim(); set('pinfo', o); toast('Dados salvos'); });
  $('#pfTheme').onchange = e => { set('prefs', Object.assign(prefs(), { theme: e.target.value })); applyTheme(); };
  const rmSave = () => { set('rem', { treino: $('#rmTr').checked, time: $('#rmTime').value || '18:00', agua: $('#rmAg').checked, ref: $('#rmRf').checked }); askNotify(); toast('Lembretes salvos'); };
  ['#rmTr', '#rmTime', '#rmAg', '#rmRf'].forEach(id => $(id).onchange = rmSave);
  $('#rmIcs').onclick = exportIcs;
  $('#pHxE').onclick = exportHistory; $('#pHxI').onchange = e => { if (e.target.files[0]) importHistory(e.target.files[0]); e.target.value = ''; };
  $('#pfSound').onchange = e => { set('prefs', Object.assign(prefs(), { sound: e.target.checked })); };
  $('#pfBg').onchange = e => { set('prefs', Object.assign(prefs(), { bgSound: e.target.checked })); bgSync(); };
  $('#pfAuto').onchange = e => { set('prefs', Object.assign(prefs(), { autoRest: e.target.checked })); };
}
function bindAvatar() { const b = $('#avBtn'); if (b) b.onclick = () => { haptic(); openProfile(); }; }

/* ================= HOJE ================= */
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
let editSched = false;
function rHoje() {
  const now = new Date(), s = dayState(), wk = workoutFor(now.getDay()), W = wk ? plan().workouts[wk] : null;
  const sched = get('sched', D.schedule), goal = D.water.goal, L = n => nf(n * D.water.cup / 1000);
  const items = mealPlan().map(m => ({ id: 'm-' + m.id, l: m.name, t: m.time }));
  if (W) items.splice(2, 0, { id: 'treino', l: 'Treino ' + wk + ' concluído' });
  items.push({ id: 'agua', l: 'Meta de água (' + L(goal) + ' L)', auto: true });
  const isOn = i => i.auto ? s.water >= goal : !!s.chk[i.id];
  const doneN = items.filter(isOn).length, mealsDone = mealPlan().filter(m => s.chk['m-' + m.id]).length;
  const exDone = W ? W.ex.filter((e, i) => s.ex[exId(wk, i)]).length : 0, stk = streak();
  const hm = pad(now.getHours()) + ':' + pad(now.getMinutes()); const nextI = sched.findIndex(x => x.t >= hm);
  const mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); const w = workoutFor(d.getDay()); return { d, w, ok: w && dayOf(dKey(d)).chk.treino, today: dKey(d) === dKey(now) }; });
  const nextW = (() => { for (let i = 1; i < 8; i++) { const d = new Date(now); d.setDate(now.getDate() + i); if (workoutFor(d.getDay())) return DOW[d.getDay()].toLowerCase(); } return ''; })();
  const C = 2 * Math.PI * 36, S = sess();
  $('#v-hoje').innerHTML = `<div class="st">
  <div class="hello">${avatarHTML()}<div class="grow"><h1>${greet()}, ${esc(D.hello)}!</h1><div class="eyebrow">${DOWF[now.getDay()]}, ${now.getDate()} de ${MES[now.getMonth()]} de ${now.getFullYear()}</div></div>
    ${stk ? `<div class="badge num" title="Treinos seguidos">${I.flame}${stk}</div>` : ''}</div>
  <div class="hero">
    ${figTag(W && W.ex[0] ? (demosOf(W.ex[0])[0] || 'squat') : 'plank', 'fig-hero')}
    <div class="k">${W ? 'TREINO DE HOJE · ' + wk : 'HOJE É DESCANSO'}</div>
    <div class="t">${W ? esc(W.title) : 'Recupere bem para o próximo treino'}</div>
    <div class="m">${W ? `${W.ex.length} exercícios · cerca de ${estMin(W)} min` : nextW ? 'Próximo treino: ' + nextW : ''}</div>
    ${W ? `<div class="hbar"><i style="width:${W.ex.length ? exDone / W.ex.length * 100 : 0}%"></i></div>` : '<div style="height:16px"></div>'}
    <button class="pill" id="heroBtn">${W ? (S && !S.finished && S.wk === wk ? 'Voltar ao treino' : exDone && exDone === W.ex.length ? 'Treinar de novo' : 'Começar treino') : 'Ver treinos da semana'} ${I.next}</button>
  </div>
  <div id="calBox">${calendarHTML()}</div>
  <div class="duo">
    <div class="card"><div class="lbl2">${I.drop}Água</div>
      <div class="bigN num">${L(s.water)}<small> / ${L(goal)} L</small></div>
      <div class="glass"><div class="lv" style="height:${Math.min(100, s.water / goal * 100)}%"></div></div>
      <div class="wbtns"><button id="wMinus" aria-label="Tirar um copo">−</button><button class="p" id="wPlus" aria-label="Mais um copo">+</button></div>
      <div class="small mute">Copo de ${D.water.cup} ml · ${s.water} de ${goal}</div></div>
    <div class="card"><div class="lbl2">${I.plate}Refeições</div>
      <div class="ring"><svg width="86" height="86" viewBox="0 0 86 86"><circle cx="43" cy="43" r="36" fill="none" stroke="var(--soft)" stroke-width="9"/><circle cx="43" cy="43" r="36" fill="none" stroke="var(--acc)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - mealsDone / mealPlan().length)}" transform="rotate(-90 43 43)" style="transition:stroke-dashoffset .7s cubic-bezier(.2,.8,.2,1)"/></svg><b class="num">${mealsDone}/${mealPlan().length}</b></div>
      <button class="bigbtn sec" id="goDieta" style="margin-top:auto;height:42px;font-size:15px">Ver cardápio</button></div>
  </div>
  <h2>Checklist de hoje <small class="num">${doneN}/${items.length}</small></h2>
  <div class="card list">${items.map(i => `<button class="row${isOn(i) ? ' on' : ''}" data-c="${i.id}"${i.auto ? ' data-auto="1"' : ''}><span class="chk">${I.check}</span><span class="grow lbl">${esc(i.l)}</span>${i.t ? `<span class="tm num">${esc(i.t)}</span>` : ''}</button>`).join('')}</div>
  ${habitsCard(s)}
  <h2>Seu dia <button class="lnk" id="edS">${editSched ? 'Salvar' : 'Editar'}</button></h2>
  <div class="card">${editSched
    ? `<div class="list" id="sched">${sched.map((x, k) => `<div class="row"><input class="tin num" type="time" value="${esc(x.t)}" data-k="${k}" data-f="t" aria-label="Horário"><input class="lin" value="${esc(x.l)}" data-k="${k}" data-f="l" aria-label="Atividade"></div>`).join('')}</div><button class="bigbtn sec" id="rsS">Voltar aos horários padrão</button>`
    : `<div class="tl">${sched.map((x, k) => `<div class="it${nextI >= 0 && k < nextI ? ' past' : ''}${k === nextI ? ' next' : ''}"><span class="tt num">${esc(x.t)}</span><span>${esc(x.l)}</span>${k === nextI ? '<span class="tg">PRÓXIMO</span>' : ''}</div>`).join('')}</div>`}</div>
  </div>`;
  scanFigs($('#v-hoje')); bindAvatar(); bindCalendar(); bindHabits();
  $('#heroBtn').onclick = () => { haptic(); if (W) startSession(wk); else go('treino'); };
  $('#goDieta').onclick = () => go('dieta');
  $('#wPlus').onclick = () => { const st = dayState(); st.water++; saveDay(st); haptic(); if (st.water === goal) { toast('Meta de água batida!'); confetti(); } rHoje(); };
  $('#wMinus').onclick = () => { const st = dayState(); st.water = Math.max(0, st.water - 1); saveDay(st); rHoje(); };
  $$('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.auto) { toast('Marca sozinho ao bater a meta de água'); return; } const st = dayState(); st.chk[b.dataset.c] = !st.chk[b.dataset.c]; saveDay(st); if (b.dataset.c === 'treino') histMirror(); haptic(); rHoje(); });
  $('#edS').onclick = () => {
    if (editSched) { const cur = get('sched', D.schedule).map(x => ({ ...x })); $$('#sched [data-k]').forEach(inp => { cur[+inp.dataset.k][inp.dataset.f] = inp.value.trim(); }); cur.sort((a, b) => a.t.localeCompare(b.t)); set('sched', cur); toast('Horários salvos'); }
    editSched = !editSched; rHoje();
  };
  const rs = $('#rsS'); if (rs) rs.onclick = () => { set('sched', D.schedule); editSched = false; toast('Horários restaurados'); rHoje(); };
}

/* ================= TREINO ================= */
let trWk = null;
function rTreino() {
  const P = plan(), letters = Object.keys(P.workouts).sort(), today = workoutFor(new Date().getDay());
  if (!trWk || !P.workouts[trWk]) trWk = today || letters[0];
  const wk = trWk, W = P.workouts[wk], isToday = wk === today, s = dayState(), S = sess();
  const daysOf = l => Object.keys(P.week).filter(d => P.week[d] === l).map(d => DOWS[d]).join(', ') || 'sem dia fixo';
  const doneN = isToday ? W.ex.filter((e, i) => s.ex[exId(wk, i)]).length : 0;
  $('#v-treino').innerHTML = `<div class="st">
  <div class="top"><div><div class="eyebrow">${esc(D.subtitle)}</div><h1>Treino</h1></div><button class="icb" id="edWeek" aria-label="Editar divisão da semana">${I.edit}</button></div>
  <div class="chips">${letters.map(l => `<button class="chip${l === wk ? ' on' : ''}${l === today ? ' td' : ''}" data-w="${l}"><span>${esc(daysOf(l).split(',')[0])}</span><b>${esc(l)}</b></button>`).join('')}</div>
  <div class="whead"><div class="wt">TREINO ${esc(wk)} · ${esc(daysOf(wk).toUpperCase())}${isToday ? ' · HOJE' : ''}</div><div class="wh">${esc(W.title)}</div>
    <div class="stats"><div><b class="num">${W.ex.length}</b><span>exercícios</span></div><div><b class="num">${setsCount(W)}</b><span>séries válidas</span></div><div><b class="num">~${estMin(W)}</b><span>minutos</span></div></div>
    ${isToday ? `<div class="prog"><i style="width:${W.ex.length ? doneN / W.ex.length * 100 : 0}%"></i></div>` : ''}
    <div class="pl-row"><button class="bigbtn" id="startW">${I.play}${S && !S.finished && S.wk === wk ? 'Continuar treino' : 'Iniciar treino'}</button><button class="bigbtn sec sq" id="edW" aria-label="Editar treino">${I.edit}</button></div></div>
  <details class="how"><summary>Como ler o treino</summary>${D.howto.map(h => `<p><b>${esc(h[0])}</b> ${esc(h[1])}</p>`).join('')}</details>
  ${W.ex.map((e, i) => { const dm = demosOf(e), done = isToday && s.ex[exId(wk, i)], ll = lastLog(e.n), lk = ll ? ll.sets.filter(Boolean).map(x => +x.kg).filter(x => !isNaN(x)) : [];
    return `<div class="card exc${done ? ' done' : ''}" data-open="${i}" role="button" tabindex="0">
      <div class="exh2"><div class="tile">${dm.length ? figTag(dm[0]) : ''}<i class="num">${i + 1}</i></div>
      <div class="exb grow"><div class="n">${esc(e.n)}</div>${e.note ? `<div class="s">${esc(e.note)}</div>` : ''}</div>
      ${isToday ? `<button class="chk${done ? ' on' : ''}" data-x="${i}" aria-label="Marcar como feito">${I.check}</button>` : ''}</div>
      <div class="exg"><div><span>Séries</span><b class="num">${validN(e)}</b></div><div><span>Repetições</span><b class="num">${esc(repsOf(e))}</b></div><div><span>Última carga</span><b class="num">${lk.length ? nf(Math.max(...lk)) + ' kg' : '—'}</b></div><div><span>Descanso</span><b class="num">${e.rs ? esc(fmtRestS(e.rs)) : '—'}</b></div></div>
    </div>`; }).join('')}
  ${W.ex.length ? '' : '<div class="card empty">Nenhum exercício. Toque no lápis para adicionar.</div>'}
  </div>`;
  scanFigs($('#v-treino'));
  $$('.chip').forEach(b => b.onclick = () => { trWk = b.dataset.w; haptic(); rTreino(); });
  $('#startW').onclick = () => startSession(wk);
  $('#edW').onclick = () => openEditor(wk);
  $('#edWeek').onclick = openWeekEditor;
  $$('[data-x]').forEach(b => b.onclick = ev => { ev.stopPropagation(); toggleEx(wk, +b.dataset.x); rTreino(); });
  $$('[data-open]').forEach(c => c.onclick = () => openEx(wk, +c.dataset.open));
}
function toggleEx(wk, i) {
  const W = plan().workouts[wk], st = dayState(), id = exId(wk, i); st.ex[id] = !st.ex[id];
  if (W.ex.every((e, k) => st.ex[exId(wk, k)]) && !st.chk.treino) { st.chk.treino = true; toast('Treino concluído!'); confetti(); haptic(30); }
  saveDay(st); haptic();
}

/* ---------- detalhe do exercício ---------- */
const MUS = { thigh: 'Coxas', glute: 'Glúteos', shin: 'Panturrilhas', upper: 'Peito / costas', lower: 'Abdômen', ua: 'Braços', fa: 'Antebraços', shoulder: 'Ombros' };
const musOf = id => ((F.P[id] || {}).hl || []).map(h => MUS[h]).filter(Boolean).slice(0, 2).join(' e ');
function openEx(wk, i) {
  const e = plan().workouts[wk].ex[i], dm = demosOf(e), L = libOf(e); let cur = 0;
  const body = () => {
    const p = F.P[dm[cur]] || { tips: [] }, ll = lastLog(e.n), hist = (get('loads', {})[e.n] || []).slice(-5).reverse();
    openSheet(`${L && L.img ? photoDemo(L.img, 'big') + CREDIT : ''}${dm.length ? `<div class="stage${L && L.img ? ' sm' : ''}">${figTag(dm[cur], 'fig-big')}<div class="mus"><i></i>${esc(musOf(dm[cur]))}</div>
      <div class="ctl"><button id="spd" aria-label="Velocidade">1x</button><button id="pp" aria-label="Pausar">${I.pause}</button></div></div>` : ''}
    ${dm.length > 1 ? `<div class="seg">${dm.map((d, k) => `<button class="${k === cur ? 'on' : ''}" data-dm="${k}">${esc(F.P[d].name)}</button>`).join('')}</div>` : ''}
    <h3>${esc(e.n)}</h3>${L ? `<p class="small mute" style="margin:2px 0 8px">${esc(L.equip)} · ${esc(L.muscles)}</p>` : ''}${e.note ? `<div class="note">${esc(e.note)}</div>` : ''}
    <div class="exg big"><div><span>Séries</span><b class="num">${validN(e)}</b></div><div><span>Repetições</span><b class="num">${esc(repsOf(e))}</b></div><div><span>Descanso</span><b class="num">${e.rs ? esc(fmtRest(e.rs)) : '—'}</b></div></div>
    <div class="sets">${e.w ? `<div><span>AQUECIMENTO (NÃO CONTA)</span>${esc(e.w)}</div>` : ''}<div class="v"><span>SÉRIES PARA VALER</span>${esc(e.v)}</div></div>
    ${(!p.tips || !p.tips.length) && L && L.tips ? `<h2 style="margin-top:6px">Como fazer</h2><ol class="steps">${L.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
    ${p.tips && p.tips.length ? `<h2 style="margin-top:6px">Como fazer${dm.length > 1 ? `<small>${esc(p.name)}</small>` : ''}</h2><ol class="steps">${p.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
    ${p.err ? `<div class="warn">${I.warn}<div>Erro comum: ${esc(p.err)}</div></div>` : ''}
    ${e.rs ? `<button class="bigbtn" id="sRest">${I.timer}Iniciar descanso · ${esc(fmtRest(e.rs))}</button>` : ''}
    ${ll ? `<h2>Último treino <small>${fmtShort(ll.d)}</small></h2><div class="card list">${ll.sets.map((x, k) => `<div class="row"><span class="grow mute">Série ${k + 1}</span><b class="num">${x && x.kg !== '' ? nf(x.kg) + ' kg' : '—'}${x && x.rp ? ' × ' + esc(x.rp) : ''}</b></div>`).join('')}</div>` : ''}
    ${hist.length ? `<h2>Evolução da carga</h2><div class="card">${lineChart(hist.slice().reverse().map(h => ({ v: h.kg, l: fmtShort(h.d) })), 'kg')}</div>` : ''}
    <button class="bigbtn sec" id="sEdit">${I.edit}Editar este exercício</button>`);
    const fs = $('#sbody svg.fig-big');
    const pp = $('#pp'); if (pp) pp.onclick = () => { fs._fig.paused = !fs._fig.paused; pp.innerHTML = fs._fig.paused ? I.play : I.pause; };
    const sp = $('#spd'); if (sp) sp.onclick = () => { fs._fig.speed = fs._fig.speed === 1 ? .5 : 1; sp.textContent = fs._fig.speed === 1 ? '1x' : '0,5x'; };
    $$('[data-dm]').forEach(b => b.onclick = () => { cur = +b.dataset.dm; body(); });
    const rb = $('#sRest'); if (rb) rb.onclick = () => rest.start(e.rs, e.n);
    $('#sEdit').onclick = () => openExEditor(wk, i);
  };
  body();
}

/* ================= EDITOR DO TREINO ================= */
const DEMO_LIST = Object.keys(F.P).map(k => [k, F.P[k].name]).sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'));
function openEditor(wk) {
  const P = plan(), W = P.workouts[wk];
  openSheet(`<h3>Editar treino ${esc(wk)}</h3><p class="mute small" style="margin:4px 0 14px">As mudanças valem só para ${esc(D.hello)}.</p>
    <label class="fl">Nome do treino<input class="fi" id="wTitle" value="${esc(W.title)}"></label>
    <h2>Exercícios <small>${W.ex.length}</small></h2>
    <div class="card list ed">${W.ex.map((e, i) => `<div class="row"><div class="tile sm">${demosOf(e).length ? figTag(demosOf(e)[0]) : ''}</div>
      <button class="grow ed-n" data-ed="${i}"><b>${esc(e.n)}</b><span class="small mute">${validN(e)} séries · ${esc(repsOf(e))} · ${e.rs ? esc(fmtRest(e.rs)) : 'sem descanso'}</span></button>
      <div class="ed-b"><button data-up="${i}" aria-label="Subir"${i === 0 ? ' disabled' : ''}>${I.up}</button><button data-dn="${i}" aria-label="Descer"${i === W.ex.length - 1 ? ' disabled' : ''}>${I.down}</button></div></div>`).join('')}</div>
    <button class="bigbtn" id="addEx">${I.plus}Adicionar exercício</button>
    <button class="bigbtn sec" id="rstW">Restaurar treino original</button>`, () => rTreino());
  scanFigs($('#sbody'));
  $('#wTitle').onchange = ev => { const p = plan(); p.workouts[wk].title = ev.target.value.trim() || p.workouts[wk].title; savePlan(p); toast('Nome salvo'); };
  $$('[data-ed]').forEach(b => b.onclick = () => openExEditor(wk, +b.dataset.ed));
  const mv = (i, d) => { const p = clone(plan()), a = p.workouts[wk].ex; [a[i], a[i + d]] = [a[i + d], a[i]]; savePlan(p); haptic(); openEditor(wk); };
  $$('[data-up]').forEach(b => b.onclick = () => mv(+b.dataset.up, -1));
  $$('[data-dn]').forEach(b => b.onclick = () => mv(+b.dataset.dn, 1));
  $('#addEx').onclick = () => openExEditor(wk, -1);
  let armed = false;
  $('#rstW').onclick = () => { if (!armed) { armed = true; $('#rstW').textContent = 'Toque de novo para confirmar'; return; }
    const p = clone(plan()); if (D.workouts[wk]) p.workouts[wk] = clone(D.workouts[wk]); savePlan(p); toast('Treino restaurado'); openEditor(wk); };
}
function openExEditor(wk, i) {
  const isNew = i < 0, e = isNew ? { n: '', note: '', w: '', v: '', r: '', rs: 60, track: true, sets: 3, reps: '10 a 12' } : clone(plan().workouts[wk].ex[i]);
  const rests = [0, 30, 45, 60, 75, 90, 120, 150, 180, 240];
  if (!rests.includes(e.rs)) rests.push(e.rs);
  openSheet(`<h3>${isNew ? 'Novo exercício' : 'Editar exercício'}</h3>
    <div class="stage sm">${figTag(demosOf(e)[0] || 'squat', 'fig-big')}</div>
    <label class="fl">Nome<input class="fi" id="fN" value="${esc(e.n)}" placeholder="Ex.: Cadeira extensora"></label>
    <label class="fl">Animação<select class="fi" id="fD"><option value="">Automática (pelo nome)</option>${DEMO_LIST.map(([k, n]) => `<option value="${k}"${e.demo === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
    <div class="fr"><label class="fl">Séries válidas<input class="fi num" id="fS" type="number" inputmode="numeric" min="1" max="10" value="${validN(e)}"></label>
    <label class="fl">Repetições<input class="fi num" id="fR" value="${esc(repsOf(e) === '—' ? '' : repsOf(e))}" placeholder="8 a 10"></label></div>
    <label class="fl">Descanso<select class="fi" id="fRs">${rests.sort((a, b) => a - b).map(r => `<option value="${r}"${r === e.rs ? ' selected' : ''}>${r ? fmtRest(r) : 'Sem descanso'}</option>`).join('')}</select></label>
    <label class="fl">Como fazer as séries para valer<textarea class="fi" id="fV" rows="2" placeholder="Ex.: 3 séries de 10 reps, perto da falha">${esc(e.v)}</textarea></label>
    <label class="fl">Aquecimento (uma série por linha, opcional)<textarea class="fi" id="fW" rows="2" placeholder="1 série de 10 reps com carga leve">${esc(e.w)}</textarea></label>
    <label class="fl">Orientação / observação<textarea class="fi" id="fO" rows="2" placeholder="Ex.: pés mais altos na plataforma">${esc(e.note)}</textarea></label>
    <label class="row tg2"><span class="grow">Registrar carga neste exercício</span><input type="checkbox" class="sw-t" id="fT"${e.track ? ' checked' : ''}></label>
    <button class="bigbtn" id="fSave">${I.checkC}Salvar</button>
    ${isNew ? '' : `<button class="bigbtn dan" id="fDel">${I.trash}Remover exercício</button>`}`, () => openEditor(wk));
  scanFigs($('#sbody'));
  const prev = () => { const sv2 = $('#sbody svg.fig-big'); const d = $('#fD').value || F.demosFor($('#fN').value)[0] || 'squat'; sv2.dataset.fig = d; };
  $('#fD').onchange = prev; $('#fN').oninput = prev;
  $('#fSave').onclick = () => {
    const n = $('#fN').value.trim(); if (!n) { toast('Dê um nome ao exercício'); return; }
    const sets = Math.max(1, Math.min(10, +$('#fS').value || 1)), reps = $('#fR').value.trim();
    let v = $('#fV').value.trim();
    const auto = `${sets} séries de ${reps || '10 a 12'} reps`;
    if (!v) v = auto; else if (/^\d+\s*séries de [^,—(]+?reps/.test(v)) v = v.replace(/^\d+\s*séries de [^,—(]+?reps/, auto);
    else if (sets !== validN(e) || reps !== repsOf(e)) v = auto + ' — ' + v;
    const rs = +$('#fRs').value;
    Object.assign(e, { n, demo: $('#fD').value || undefined, sets, reps: reps || undefined, v, rs, r: rs ? 'Descanso: ' + fmtRest(rs) : 'Sem descanso', w: $('#fW').value.trim(), note: $('#fO').value.trim(), track: $('#fT').checked });
    if (!e.demo) delete e.demo;
    const p = clone(plan()); if (isNew) p.workouts[wk].ex.push(e); else p.workouts[wk].ex[i] = e; savePlan(p);
    haptic(); toast('Exercício salvo'); openEditor(wk);
  };
  let armed = false;
  const del = $('#fDel'); if (del) del.onclick = () => { if (!armed) { armed = true; del.textContent = 'Toque de novo para remover'; return; }
    const p = clone(plan()); p.workouts[wk].ex.splice(i, 1); savePlan(p); toast('Exercício removido'); openEditor(wk); };
}
function openWeekEditor() {
  const P = plan(), letters = Object.keys(P.workouts).sort(), order = [1, 2, 3, 4, 5, 6, 0];
  openSheet(`<h3>Divisão da semana</h3><p class="mute small" style="margin:4px 0 14px">Escolha o treino de cada dia. Os dias sem treino ficam como descanso.</p>
    <div class="card list">${order.map(d => `<div class="row"><span class="grow"><b>${DOWF[d]}</b></span><select class="fi wsel" data-day="${d}">${['', ...letters].map(l => `<option value="${l}"${(P.week[d] || '') === l ? ' selected' : ''}>${l ? 'Treino ' + l + ' · ' + esc(P.workouts[l].title) : 'Descanso'}</option>`).join('')}</select></div>`).join('')}</div>
    <button class="bigbtn sec" id="addW">${I.plus}Criar novo treino</button>
    <button class="bigbtn sec" id="rstAll">Restaurar plano original completo</button>`, () => rTreino());
  $$('.wsel').forEach(s => s.onchange = () => { const p = clone(plan()); if (s.value) p.week[s.dataset.day] = s.value; else delete p.week[s.dataset.day]; savePlan(p); toast('Divisão salva'); });
  $('#addW').onclick = () => { const p = clone(plan()), ls = Object.keys(p.workouts); let c = 'A'; while (ls.includes(c)) c = String.fromCharCode(c.charCodeAt(0) + 1);
    p.workouts[c] = { title: 'Novo treino', ex: [] }; savePlan(p); trWk = c; toast('Treino ' + c + ' criado'); openEditor(c); };
  let armed = false;
  $('#rstAll').onclick = () => { if (!armed) { armed = true; $('#rstAll').textContent = 'Toque de novo: isso desfaz todas as edições'; return; }
    localStorage.removeItem(K('plan')); trWk = null; toast('Plano original restaurado'); openWeekEditor(); };
}

/* ================= CRONÔMETRO DE DESCANSO =================
   Um único cronômetro: iniciar, pausar, retomar, reiniciar, ±15 s e encerrar. */
const rest = {
  st: null,
  load() { this.st = get('rest', null); return this.st; },
  save() { set('rest', this.st); },
  left() { const s = this.st; if (!s) return 0; return s.paused ? s.left : Math.max(0, s.end - Date.now()); },
  start(sec, label, next) { audioOn(); this.st = { total: sec * 1000, end: Date.now() + sec * 1000, left: sec * 1000, paused: false, label: label || '', next: next || '' }; this.save(); haptic(); ui(); },
  toggle() { const s = this.st; if (!s) return; if (s.paused) { s.end = Date.now() + s.left; s.paused = false; } else { s.left = Math.max(0, s.end - Date.now()); s.paused = true; } this.save(); haptic(); ui(); },
  restart() { const s = this.st; if (!s) return; s.end = Date.now() + s.total; s.left = s.total; s.paused = false; this.save(); haptic(); ui(); },
  add(ms) { const s = this.st; if (!s) return; if (s.paused) s.left = Math.max(1000, s.left + ms); else s.end = Math.max(Date.now() + 1000, s.end + ms); s.total = Math.max(1000, s.total + ms); this.save(); haptic(); ui(); },
  stop(done) { if (!this.st) return; this.st = null; set('rest', null); if (done) { if (!bgA.end || Math.abs(bgA.end - Date.now()) > 3000) beep(); haptic(200); } ui(); }
};
/* Som do fim do descanso em segundo plano: um áudio contínuo (silêncio + bipe) que o celular
   continua tocando com o app minimizado ou a tela bloqueada. Sem servidor, sem notificação push. */
const bgA = { el: null, end: 0, url: null };
function restWav(sec) {
  const R = 8000, tones = [[1760, .22], [0, .08], [1760, .22], [0, .08], [1760, .22], [0, .16], [2093, .22], [0, .08], [2093, .22], [0, .08], [2093, .4]], n = Math.round(sec * R), tl = tones.reduce((a, t) => a + Math.round(t[1] * R), 0);
  const buf = new Uint8Array(44 + n + tl), dv = new DataView(buf.buffer), w = (o, t) => [...t].forEach((c, i) => buf[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); dv.setUint32(4, 36 + n + tl, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, R, true); dv.setUint32(28, R, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, 'data'); dv.setUint32(40, n + tl, true);
  buf.fill(128, 44, 44 + n); let p = 44 + n;
  tones.forEach(([f, d]) => { const m = Math.round(d * R); for (let i = 0; i < m; i++) buf[p++] = f ? 128 + Math.round(127 * Math.max(-1, Math.min(1, 2.5 * Math.sin(2 * Math.PI * f * i / R))) * Math.min(1, i / 40, (m - i) / 40)) : 128; });
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}
function bgSync() {
  try { if (navigator.audioSession) navigator.audioSession.type = prefs().bgSound ? 'playback' : 'ambient'; } catch (e) {}
  const s = rest.st, on = s && !s.paused && prefs().sound && prefs().bgSound;
  if (!on) { if (bgA.el) bgA.el.pause(); bgA.end = 0; return; }
  if (Math.abs(bgA.end - s.end) < 400) return;
  const sec = Math.max(0, (s.end - Date.now()) / 1000);
  try {
    if (!bgA.el) { bgA.el = new Audio(); bgA.el.setAttribute('playsinline', ''); bgA.el.preload = 'auto'; }
    if (bgA.url) URL.revokeObjectURL(bgA.url);
    bgA.url = restWav(sec); bgA.el.src = bgA.url; bgA.end = s.end;
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: 'Descanso: ' + fmtRest(Math.round(sec)), artist: D.appName, artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    bgA.el.play().catch(() => { bgA.end = 0; });
  } catch (e) { bgA.end = 0; }
}
rest.load();
function restBlock(inPlayer) {
  const s = rest.st; if (!s) return '';
  return `<div class="rb${inPlayer ? ' inpl' : ''}">
    <div class="pl-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--soft)" stroke-width="10"/><circle class="rRing" cx="60" cy="60" r="52" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${2 * Math.PI * 52}" transform="rotate(-90 60 60)"/></svg><div><span>${s.paused ? 'PAUSADO' : 'DESCANSO'}</span><b class="num rLeft">0:00</b></div></div>
    ${s.next ? `<div class="pl-next">${esc(s.next)}</div>` : ''}
    <div class="rctl"><button data-r="-15000" aria-label="Menos 15 segundos">−15</button><button data-r="restart" aria-label="Reiniciar">${I.restart}</button><button data-r="toggle" class="p" aria-label="${s.paused ? 'Retomar' : 'Pausar'}">${s.paused ? I.play : I.pause}</button><button data-r="15000" aria-label="Mais 15 segundos">+15</button><button data-r="stop" aria-label="Encerrar descanso">${I.stop}</button></div>
  </div>`;
}
function bindRest(root) {
  $$('[data-r]', root).forEach(b => b.onclick = () => { const a = b.dataset.r; if (a === 'toggle') rest.toggle(); else if (a === 'restart') rest.restart(); else if (a === 'stop') rest.stop(false); else rest.add(+a); });
}
function ui() { // atualiza onde o descanso aparece
  bgSync();
  if ($('#player').classList.contains('on')) rPlayer();
  const tb = $('#timer');
  if (rest.st && !$('#player').classList.contains('on')) { tb.classList.add('on'); tb.innerHTML = `<div class="tt"><span>${esc(rest.st.label || 'Descanso')}</span><b class="num rLeft">0:00</b></div><button data-r="toggle" aria-label="Pausar ou retomar">${rest.st.paused ? I.play : I.pause}</button><button data-r="15000">+15</button><button data-r="stop" aria-label="Encerrar">${I.x}</button><div class="bar2"><i class="rBar"></i></div>`; bindRest(tb); }
  else tb.classList.remove('on');
  rtick();
}
function rtick() {
  const s = rest.st; if (!s) return;
  const left = rest.left(); const txt = fmtT(left + 999);
  $$('.rLeft').forEach(e => e.textContent = txt);
  $$('.rRing').forEach(r => r.style.strokeDashoffset = 2 * Math.PI * 52 * (1 - left / s.total));
  $$('.rBar').forEach(r => r.style.width = (left / s.total * 100) + '%');
  if (!s.paused && left <= 0) { rest.stop(true); toast('Descanso encerrado. Bora!'); }
}

/* ================= MODO TREINO ================= */
const sess = () => get('session', null);
const saveSess = v => set('session', v);
const elapsed = S => Math.max(0, (S.paused ? S.pauseAt : Date.now()) - S.start - S.pausedMs);
let wake = null;
async function keepAwake(on) { try { if (on && 'wakeLock' in navigator && !wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } if (!on && wake) { await wake.release(); wake = null; } } catch (e) {} }
let swapArmed = 0;
function startSession(wk) {
  audioOn(); let S = sess();
  if (S && !S.finished && S.wk !== wk) { if (Date.now() - swapArmed > 3000) { swapArmed = Date.now(); toast('Há outro treino em andamento. Toque de novo para trocar'); return; } saveToHistory(S, true); S = null; }
  if (!S || S.finished || S.wk !== wk || S.date !== dKey()) {
    const W = plan().workouts[wk]; if (!W.ex.length) { toast('Esse treino não tem exercícios'); return; }
    S = { wk, title: W.title, date: dKey(), start: Date.now(), pausedMs: 0, paused: false, pauseAt: 0, ex: 0, set: 0, log: {}, skipped: {}, view: 'set' };
    saveSess(S);
  }
  haptic(); openPlayer();
}
function openPlayer() { $('#player').classList.add('on'); document.body.style.overflow = 'hidden'; keepAwake(true); ui(); rPlayer(); }
function minimizePlayer() { $('#player').classList.remove('on'); document.body.style.overflow = ''; ui(); render(); }
let plPanel = '';
function rPlayer() {
  const S = sess(); if (!S) { minimizePlayer(); return; }
  if (S.finished) return rSummary(S);
  const W = plan().workouts[S.wk]; if (!W || !W.ex[S.ex]) { S.ex = Math.min(S.ex, (W ? W.ex.length : 1) - 1); if (S.ex < 0) { set('session', null); minimizePlayer(); return; } }
  const e = effEx(S, S.ex), sets = planSets(e), si = Math.min(S.set, sets.length - 1), st = sets[si], dm = demosOf(e), L = libOf(e);
  const showPhoto = L && L.img && (demoMode === 'photo' || !dm.length);
  const lg = (S.log[S.ex] || []), ll = lastLog(e.n), prevSet = st.w ? null : (ll && ll.sets[st.k - 1]);
  const exDone = dayState().ex[exId(S.wk, S.ex)], resting = !!rest.st;
  const p0 = F.P[dm[0]] || { tips: [] }, p = (p0.tips && p0.tips.length) ? p0 : Object.assign({}, p0, { tips: (L && L.tips) || [] });
  $('#player').innerHTML = `
  <div class="pl-top">
    <button class="pl-ic" id="plMin" aria-label="Minimizar">${I.down}</button>
    <div class="pl-clock"><span>${S.paused ? 'TREINO PAUSADO' : 'TREINO ' + esc(S.wk)}</span><b class="num" id="plEl">${fmtT(elapsed(S))}</b></div>
    <button class="pl-ic${S.paused ? ' acc' : ''}" id="plPause" aria-label="${S.paused ? 'Retomar treino' : 'Pausar treino'}">${S.paused ? I.play : I.pause}</button>
  </div>
  <div class="pl-seg">${W.ex.map((x, k) => `<i class="${dayState().ex[exId(S.wk, k)] ? 'ok' : ''}${k === S.ex ? ' cur' : ''}${S.skipped[k] && !dayState().ex[exId(S.wk, k)] ? ' sk' : ''}"></i>`).join('')}</div>
  <div class="pl-body">
    <div class="pl-card">
      <div class="pl-h"><h3 class="pl-name">${esc(e.n)}</h3>${e.subFrom ? `<div class="subtag">No lugar de ${esc(e.subFrom)} · ${esc(e.subReason || '')}</div>` : ''}<div class="pl-pill num">Séries: ${validN(e)} · Reps: ${esc(repsOf(e))} · Descanso: ${e.rs ? esc(fmtRest(e.rs)) : '—'}</div></div>
      <div class="pl-stage${plPanel === 'zoom' ? ' zoom' : ''}">${resting && plPanel !== 'zoom' ? restBlock(true) : (showPhoto ? photoDemo(L.img, 'big') : dm.length ? figTag(dm[0], 'fig-big') : '')}<div class="pl-n num">${S.ex + 1}/${W.ex.length}</div></div>
      <div class="pl-dots">${sets.map((x, k) => `<i class="${x.w ? 'w' : ''}${k < si || (k === si && exDone && S.set >= sets.length) ? ' ok' : ''}${k === si ? ' cur' : ''}">${x.w ? '' : x.k}</i>`).join('')}</div>
      <div class="pl-set ${st.w ? 'w' : 'v'}"><span>${st.w ? 'AQUECIMENTO (NÃO CONTA)' : `SÉRIE ${st.k} DE ${st.n} · PARA VALER`}</span>${esc(st.txt)}</div>
      ${e.track && !st.w ? `<div class="pl-log"><label><span>Carga (kg)</span><input class="num" id="plKg" inputmode="decimal" placeholder="${prevSet && prevSet.kg !== '' ? esc(prevSet.kg) : 'kg'}" value="${esc((lg[st.k - 1] || {}).kg ?? '')}"></label><label><span>Repetições</span><input class="num" id="plRp" inputmode="numeric" placeholder="${prevSet && prevSet.rp ? esc(prevSet.rp) : esc(repsOf(e).split(' ')[0])}" value="${esc((lg[st.k - 1] || {}).rp ?? '')}"></label></div>
        <div class="pl-last small mute">${prevSet && prevSet.kg !== '' ? `Última vez (${fmtShort(ll.d)}): ${nf(prevSet.kg)} kg${prevSet.rp ? ' × ' + esc(prevSet.rp) : ''}` : 'Sem registro anterior nesta série'}</div>` : ''}
      <div class="pl-tools"><button data-pn="tips" class="${plPanel === 'tips' ? 'on' : ''}">${I.book}Execução</button><button data-pn="mus" class="${plPanel === 'mus' ? 'on' : ''}">${I.muscle}Músculos</button><button data-pn="zoom" class="${plPanel === 'zoom' ? 'on' : ''}">${I.expand}Ampliar</button>${L && L.img && dm.length ? `<button id="plDm">${demoMode === 'photo' ? 'Animação' : 'Foto'}</button>` : ''}</div>
      <button class="pl-sub" id="plSub">${I.swap || ''}Não tenho esse equipamento hoje</button>
      ${plPanel === 'tips' ? `<div class="pl-panel">${showPhoto ? CREDIT : ''}<ol class="steps">${(p.tips || []).map(t => `<li>${esc(t)}</li>`).join('')}</ol>${p.err ? `<div class="warn">${I.warn}<div>Erro comum: ${esc(p.err)}</div></div>` : ''}${e.note ? `<p class="small" style="margin-top:10px"><b>Observação:</b> ${esc(e.note)}</p>` : ''}</div>` : ''}
      ${plPanel === 'mus' ? `<div class="pl-panel"><p><b>Músculos trabalhados:</b> ${esc((L && L.muscles) || musOf(dm[0]) || '—')}</p>${L ? `<p><b>Equipamento:</b> ${esc(L.equip)}</p>` : ''}<p class="small mute">Na animação, a parte destacada na cor do app é a que mais trabalha.</p></div>` : ''}
      ${resting && plPanel === 'zoom' ? restBlock(true) : ''}
    </div>
    ${!resting && e.rs ? `<button class="pl-mini" id="plRest">${I.timer}Iniciar descanso (${esc(fmtRest(st.w ? Math.min(60, e.rs) : e.rs))})</button>` : ''}
    <div class="pl-end2"><button class="pl-txt" id="plFinEx">${I.checkC}Finalizar exercício</button><button class="pl-txt dan" id="plEnd">Encerrar treino</button></div>
  </div>
  <div class="pl-dock">
    <button class="pl-arrow" id="plPrev" aria-label="Exercício anterior"${S.ex === 0 ? ' disabled' : ''}>${I.prev}</button>
    <button class="pl-main${resting ? ' resting' : ''}" id="plDone">${resting ? `<b class="num rLeft">0:00</b><span>Descanso</span>` : `${I.checkC}<span>${st.w ? 'Aquecido' : 'Realizado'}</span>`}</button>
    <button class="pl-arrow" id="plNext" aria-label="Próximo exercício">${I.next}</button>
  </div>
  ${S.paused ? `<div class="pl-pause"><div><b>Treino pausado</b><span class="num">${fmtT(elapsed(S))}</span><button class="bigbtn" id="plResume">${I.play}Retomar treino</button></div></div>` : ''}`;
  scanFigs($('#player')); bindRest($('#player'));
  $('#plMin').onclick = minimizePlayer;
  $('#plPause').onclick = togglePause;
  const rsm = $('#plResume'); if (rsm) rsm.onclick = togglePause;
  $('#plDone').onclick = () => { if (rest.st) { rest.stop(false); return; } setDone(); };
  const pr = $('#plRest'); if (pr) pr.onclick = () => { const S2 = sess(); saveLog(S2); saveSess(S2); rest.start(st.w ? Math.min(60, e.rs) : e.rs, e.n, nextLabel(S2)); };
  $('#plPrev').onclick = () => { const S2 = sess(); saveLog(S2); if (S2.ex > 0) { S2.ex--; S2.set = 0; saveSess(S2); plPanel = ''; haptic(); rPlayer(); } };
  $('#plNext').onclick = () => { const S2 = sess(); saveLog(S2); nextExercise(S2); };
  $('#plFinEx').onclick = () => { const S2 = sess(); saveLog(S2); markEx(S2.wk, S2.ex, true); toast('Exercício finalizado'); nextExercise(S2, true); };
  $$('[data-pn]').forEach(b => b.onclick = () => { plPanel = plPanel === b.dataset.pn ? '' : b.dataset.pn; rPlayer(); });
  const dmb = $('#plDm'); if (dmb) dmb.onclick = () => { demoMode = demoMode === 'photo' ? 'anim' : 'photo'; rPlayer(); };
  $('#plSub').onclick = () => { const S2 = sess(); saveLog(S2); saveSess(S2); openSubst(S2); };
  let armed = false;
  $('#plEnd').onclick = () => { if (!armed) { armed = true; $('#plEnd').textContent = 'Toque de novo para encerrar'; setTimeout(() => { armed = false; const b = $('#plEnd'); if (b) b.textContent = 'Encerrar treino'; }, 3000); return; } const S2 = sess(); saveLog(S2); saveSess(S2); finishSession(); };
  ['#plKg', '#plRp'].forEach(id => { const inp = $(id); if (inp) inp.onchange = () => { const S2 = sess(); saveLog(S2); saveSess(S2); }; });
  rtick(); ptick();
}
function nextLabel(S) {
  const W = plan().workouts[S.wk], sets = planSets(W.ex[S.ex]);
  if (S.set + 1 < sets.length) { const n = sets[S.set + 1]; return n.w ? 'Próximo: aquecimento' : `Próximo: série ${n.k} de ${n.n}`; }
  return S.ex + 1 < W.ex.length ? 'Próximo: ' + effEx(S, S.ex + 1).n : 'Última série do treino';
}
function saveLog(S) {
  const e = effEx(S, S.ex), sets = planSets(e), st = sets[Math.min(S.set, sets.length - 1)];
  if (!st || st.w || !e.track) return;
  const kgI = $('#plKg'), rpI = $('#plRp'); if (!kgI) return;
  const kg = kgI.value.replace(',', '.').trim(), rp = rpI ? rpI.value.trim() : '';
  if (kg === '' && rp === '') return;
  if (kg !== '' && isNaN(+kg)) { toast('Carga inválida'); return; }
  const lg = S.log[S.ex] = S.log[S.ex] || []; lg[st.k - 1] = { kg: kg === '' ? '' : +kg, rp };
}
function togglePause() {
  const S = sess();
  if (S.paused) { S.pausedMs += Date.now() - S.pauseAt; S.paused = false; if (rest.st && rest.st.paused && S.restPausedByMe) rest.toggle(); keepAwake(true); }
  else { S.paused = true; S.pauseAt = Date.now(); S.restPausedByMe = !!(rest.st && !rest.st.paused); if (S.restPausedByMe) rest.toggle(); }
  saveSess(S); haptic(); rPlayer();
}
function markEx(wk, i, on) { const st = dayState(); st.ex[exId(wk, i)] = on; saveDay(st); }
function setDone() {
  const S = sess(), W = plan().workouts[S.wk], e = effEx(S, S.ex), sets = planSets(e), st = sets[S.set];
  saveLog(S); haptic(25);
  if (!st.w && e.track) { const lg = S.log[S.ex] = S.log[S.ex] || []; if (!lg[st.k - 1]) { const ll = lastLog(e.n), pv = ll && ll.sets[st.k - 1]; lg[st.k - 1] = { kg: '', rp: '' }; if (pv) lg[st.k - 1].hint = pv.kg; } }
  const label = nextLabel(S), restSec = st.w ? Math.min(60, e.rs || 60) : (e.rs || 0), lastSet = S.set + 1 >= sets.length;
  if (lastSet) {
    markEx(S.wk, S.ex, true);
    if (S.ex + 1 >= W.ex.length) { saveSess(S); return finishSession(); }
    S.ex++; S.set = 0; plPanel = '';
  } else S.set++;
  saveSess(S);
  if (restSec && prefs().autoRest) rest.start(restSec, e.n, label); else rPlayer();
}
function nextExercise(S, viaFinish) {
  const W = plan().workouts[S.wk];
  if (!viaFinish && !dayState().ex[exId(S.wk, S.ex)]) S.skipped[S.ex] = 1;
  if (S.ex + 1 >= W.ex.length) { saveSess(S); return finishSession(); }
  S.ex++; S.set = 0; plPanel = ''; saveSess(S); haptic(); rPlayer();
}
function buildSummary(S) {
  const W = plan().workouts[S.wk] || { ex: [] }, ds = dayOf(S.date);
  const ef = i => W.ex[i] ? effEx(S, i) : { n: '?' };
  const log = Object.keys(S.log).map(i => ({ n: ef(i).n, planned: ef(i).subFrom || undefined, reason: ef(i).subReason || undefined, sets: (S.log[i] || []).map(x => x ? { kg: x.kg, rp: x.rp } : null) })).filter(x => x.sets.some(s => s && (s.kg !== '' || s.rp)));
  const exDone = W.ex.filter((e, i) => ds.ex[exId(S.wk, i)]).length;
  const setsReg = log.reduce((a, l) => a + l.sets.filter(s => s && (s.kg !== '' || s.rp)).length, 0);
  const exs = W.ex.map((e, i) => i).filter(i => ds.ex[exId(S.wk, i)]).map(i => ef(i).n);
  const subs = Object.keys(S.subs || {}).filter(i => W.ex[i]).map(i => ({ planned: S.subs[i].orig, done: ef(i).n, reason: S.subs[i].reason, perm: !!S.subs[i].perm, d: S.date }));
  const end = S.paused ? S.pauseAt : Date.now();
  return { id: D.key + '-' + S.start, profile: D.hello, d: S.date, dow: DOWF[new Date(S.start).getDay()], wk: S.wk, title: S.title || W.title, start: S.start, end, dur: elapsed(S), ex: exDone, of: W.ex.length, exs, sets: setsReg, log, subs, note: S.note || '' };
}
function saveToHistory(S, partial) {
  const sum = buildSummary(S);
  if (partial && !sum.ex && !sum.sets) return sum;
  const hs = get('sessions', []); if (!hs.some(h => h.start === sum.start)) hs.push(sum); set('sessions', hs); histMirror();
  const loads = get('loads', {});
  sum.log.forEach(l => { const ks = l.sets.filter(s => s && s.kg !== '' && !isNaN(+s.kg)); if (!ks.length) return; const best = ks.reduce((a, b) => +b.kg > +a.kg ? b : a);
    const h = loads[l.n] = loads[l.n] || []; const i = h.findIndex(x => x.d === sum.d); const rec = { d: sum.d, kg: +best.kg, rp: best.rp || '' }; if (i >= 0) { if (rec.kg >= h[i].kg) h[i] = rec; } else h.push(rec); });
  set('loads', loads);
  if (sum.ex >= Math.ceil(sum.of * .6)) { const ds = dayOf(sum.d); ds.chk.treino = true; set('day:' + sum.d, ds); }
  return sum;
}
function finishSession() {
  const S = sess(); if (!S) return;
  S.paused = true; S.pauseAt = Date.now(); rest.stop(false);
  S.sum = saveToHistory(S, false); S.finished = true; saveSess(S);
  confetti(); haptic(40); keepAwake(false); rPlayer();
}
function sessionCard(h) {
  const hm = t => { const x = new Date(t); return pad(x.getHours()) + ':' + pad(x.getMinutes()); };
  return `${h.start ? `<div class="small mute" style="margin-top:6px">${h.end ? 'Das ' + hm(h.start) + ' às ' + hm(h.end) : 'Início ' + hm(h.start)}</div>` : ''}<div class="stats" style="margin:18px 0"><div><b class="num">${fmtT(h.dur)}</b><span>duração</span></div><div><b class="num">${h.sets}</b><span>séries registradas</span></div><div><b class="num">${h.ex}/${h.of}</b><span>exercícios</span></div></div>
    ${h.log.length ? `<h2>Cargas usadas</h2><div class="card list">${h.log.map(l => `<div class="row lh"><div class="grow"><div class="n">${esc(l.n)}</div><div class="r num">${l.sets.map((s, k) => s && (s.kg !== '' || s.rp) ? `S${k + 1}: ${s.kg !== '' ? nf(s.kg) + ' kg' : '—'}${s.rp ? '×' + esc(s.rp) : ''}` : `S${k + 1}: —`).join(' · ')}</div></div></div>`).join('')}</div>` : '<p class="small mute">Nenhuma carga registrada nesta sessão.</p>'}
    ${h.subs && h.subs.length ? `<h2>Substituições</h2><div class="card list">${h.subs.map(x => `<div class="row lh"><div class="grow"><div class="small mute">Programado: ${esc(x.planned)}</div><div class="n">Feito: ${esc(x.done)}</div><div class="r">${esc(x.reason || '')}${x.perm ? ' · ficha alterada' : ' · só neste treino'}</div></div></div>`).join('')}</div>` : ''}
    ${h.exs && h.exs.length ? `<h2>Exercícios concluídos</h2><div class="opts2">${h.exs.map(n => `<span>${esc(n)}</span>`).join('')}</div>` : ''}
    ${h.note ? `<h2>Observações</h2><div class="card tipc">${esc(h.note)}</div>` : ''}`;
}
function rSummary(S) {
  const h = S.sum;
  $('#player').innerHTML = `<div class="pl-sum"><div class="pl-medal">${I.flame}</div>
    <h3>Treino concluído!</h3><p class="mute">${esc(fmtLong(h.d))} · Treino ${esc(h.wk)}: ${esc(h.title)}</p>
    ${sessionCard(h)}<label class="fl" style="text-align:left">Observações do treino (opcional)<textarea class="fi" id="plNote" rows="2" placeholder="Ex.: senti o joelho no agachamento">${esc(h.note || '')}</textarea></label><button class="bigbtn" id="plOk">Salvar e fechar</button></div>`;
  $('#plOk').onclick = () => { const note = $('#plNote').value.trim(); if (note) { const hs = get('sessions', []), x = hs.find(y => y.start === h.start); if (x) { x.note = note; set('sessions', hs); histMirror(); } } set('session', null); minimizePlayer(); toast('Treino salvo no histórico'); };
}
function ptick() {
  const S = sess(), mb = $('#miniBar'), on = $('#player').classList.contains('on');
  if (S && !S.finished && !on) { mb.classList.add('on'); mb.innerHTML = `<span class="dot${S.paused ? ' p' : ''}"></span><div class="grow"><b>Treino ${esc(S.wk)} ${S.paused ? 'pausado' : 'em andamento'}</b><span class="num">${fmtT(elapsed(S))}${rest.st ? ' · descanso ' + fmtT(rest.left() + 999) : ''}</span></div><span class="go">Abrir</span>`; }
  else mb.classList.remove('on');
  if (S && !S.finished && on) { const el = $('#plEl'); if (el) el.textContent = fmtT(elapsed(S)); }
  rtick();
}
setInterval(ptick, 250);
$('#miniBar').onclick = openPlayer;
// sessão esquecida de outro dia: salva o que foi registrado e limpa
(() => { const S0 = sess(); if (S0 && !S0.log) { S0.log = {}; S0.skipped = S0.skipped || {}; saveSess(S0); } })();
(() => { const S = sess(); if (S && !S.finished && S.date !== dKey()) { saveToHistory(S, true); set('session', null); } if (S && S.finished && S.date !== dKey()) set('session', null); })();


/* ================= CALENDÁRIO ANUAL + HISTÓRICO PERMANENTE =================
   Situação de cada dia: concluído (sessão salva ou treino marcado), programado
   (hoje/futuro com treino na divisão), descanso (sem treino na divisão) e neutro. */
let calYear = new Date().getFullYear();
const MESC = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate(); // respeita anos bissextos
function histIndex() {
  const by = {}; get('sessions', []).forEach((h, i) => { (by[h.d] = by[h.d] || []).push(i); });
  const manual = new Set(); Object.keys(localStorage).forEach(k => { if (k.startsWith(D.key + ':day:')) { try { if (JSON.parse(localStorage.getItem(k)).chk.treino) manual.add(k.slice(-10)); } catch (e) {} } });
  return { by, manual };
}
function dayStatus(k, ix, today) {
  if (ix.by[k] || ix.manual.has(k)) return 'done';
  const [y, m, d] = k.split('-').map(Number), w = workoutFor(new Date(y, m - 1, d).getDay());
  if (k >= today) return w ? 'plan' : 'rest';
  return w ? 'miss' : 'rest';
}
let calView = 'ano', calMonth = new Date().getMonth();
function monthCells(y, m, ix, today) {
  const first = (new Date(y, m, 1).getDay() + 6) % 7, n = daysIn(y, m); let cells = '';
  for (let i = 0; i < first; i++) cells += '<i></i>';
  for (let d = 1; d <= n; d++) { const k = y + '-' + pad(m + 1) + '-' + pad(d), st = dayStatus(k, ix, today), ss = (ix.by[k] || []).map(i => get('sessions', [])[i]);
    cells += `<button class="cd ${st}${k === today ? ' today' : ''}" data-dd="${k}"><span>${d}</span>${st === 'done' ? `<small>${esc(ss.length ? ss.map(s => s.wk).join('+') : '✓')}</small>` : st === 'plan' ? `<small>${esc(workoutFor(new Date(y, m, d).getDay()))}</small>` : ''}</button>`; }
  return cells;
}
const LEG = '<div class="cleg"><span><i class="done"></i>Concluído</span><span><i class="plan"></i>Programado</span><span><i class="rest"></i>Descanso</span><span><i class="miss"></i>Sem registro</span></div>';
function calendarHTML() {
  const ix = histIndex(), today = dKey(), y = calYear;
  const seg = `<div class="seg calseg"><button class="${calView === 'ano' ? 'on' : ''}" data-cv="ano">Ano</button><button class="${calView === 'mes' ? 'on' : ''}" data-cv="mes">Mês</button></div>`;
  if (calView === 'mes') { const m = calMonth, cnt = get('sessions', []).filter(h => h.d.startsWith(y + '-' + pad(m + 1))).length;
    return `<div class="cal card">${seg}<div class="calh"><button class="icb" id="cPrev" aria-label="Mês anterior">${I.prev}</button><div><b>${MES[m].charAt(0).toUpperCase() + MES[m].slice(1)} ${y}</b><span>${cnt} ${cnt === 1 ? 'treino concluído' : 'treinos concluídos'}</span></div><button class="icb" id="cNext" aria-label="Próximo mês">${I.next}</button></div>
      <div class="cal big inl"><div class="cw">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(x => `<em>${x}</em>`).join('')}</div><div class="cg">${monthCells(y, m, ix, today)}</div></div>${LEG}
      <button class="bigbtn sec" data-month="${m}">Ver lista de treinos do mês</button></div>${yearSummary(y, ix)}`; }
  const doneDays = new Set([...Object.keys(ix.by), ...ix.manual].filter(k => k.startsWith(y + '-')));
  const months = Array.from({ length: 12 }, (_, m) => {
    const first = (new Date(y, m, 1).getDay() + 6) % 7, n = daysIn(y, m); let cells = '';
    for (let i = 0; i < first; i++) cells += '<i></i>';
    let cnt = 0;
    for (let d = 1; d <= n; d++) { const k = y + '-' + pad(m + 1) + '-' + pad(d), st = dayStatus(k, ix, today); if (st === 'done') cnt++;
      cells += `<button class="cd ${st}${k === today ? ' today' : ''}" data-day="${k}" aria-label="${d} de ${MES[m]}">${d}</button>`; }
    return `<div class="cm${y === new Date().getFullYear() && m === new Date().getMonth() ? ' cur' : ''}"><button class="cmh" data-month="${m}"><b>${MES[m].charAt(0).toUpperCase() + MES[m].slice(1)}</b>${cnt ? `<span class="num">${cnt}</span>` : ''}</button><div class="cw">${['S','T','Q','Q','S','S','D'].map(x => `<em>${x}</em>`).join('')}</div><div class="cg">${cells}</div></div>`;
  }).join('');
  return `<div class="cal card">${seg}
    <div class="calh"><button class="icb" id="cPrev" aria-label="Ano anterior">${I.prev}</button><div><b class="num">${y}</b><span>${doneDays.size} ${doneDays.size === 1 ? 'dia treinado' : 'dias treinados'}</span></div><button class="icb" id="cNext" aria-label="Próximo ano">${I.next}</button></div>
    ${LEG}
    <div class="cy">${months}</div>
    ${y !== new Date().getFullYear() ? `<button class="bigbtn sec" id="cToday">Voltar para ${new Date().getFullYear()}</button>` : ''}
  </div>
  ${yearSummary(y, ix)}`;
}
function yearSummary(y, ix) {
  const hs = get('sessions', []).filter(h => h.d.startsWith(y + '-'));
  const days = new Set([...hs.map(h => h.d), ...[...ix.manual].filter(k => k.startsWith(y + '-'))]);
  const manualOnly = [...days].filter(k => !hs.some(h => h.d === k)).length;
  const total = hs.length + manualOnly, per = Array(12).fill(0);
  days.forEach(k => { per[+k.slice(5, 7) - 1]++; });
  const now = new Date(), start = new Date(y, 0, 1), endD = y === now.getFullYear() ? now : new Date(y, 11, 31);
  const weeks = y > now.getFullYear() ? 0 : Math.max(1, Math.ceil(((endD - start) / 864e5 + 1) / 7));
  const freq = weeks ? days.size / weeks : 0, planned = Object.keys(plan().week).length;
  const best = per.indexOf(Math.max(...per)), mx = Math.max(1, ...per);
  return `<h2>Resumo de ${y}</h2>
  <div class="kpis"><div class="card"><span>Treinos concluídos</span><b class="num">${total}</b></div><div class="card"><span>Dias treinados</span><b class="num">${days.size}</b></div><div class="card"><span>Média por semana</span><b class="num">${nf(freq)}<small>/${planned}</small></b></div></div>
  <div class="card"><div class="lbl2" style="margin-bottom:10px">Dias treinados por mês</div>
    <div class="mbars">${per.map((v, m) => `<button class="mb${y === now.getFullYear() && m === now.getMonth() ? ' cur' : ''}" data-month="${m}"><div class="bt"><i style="height:${v / mx * 100}%"></i></div><b class="num">${v}</b><span>${MESC[m]}</span></button>`).join('')}</div>
    ${days.size ? `<p class="small mute" style="margin-top:10px">Mês com mais treinos: <b>${MES[best]}</b> (${per[best]} ${per[best] === 1 ? 'dia' : 'dias'}).</p>` : '<p class="small mute" style="margin-top:10px">Nenhum treino registrado neste ano.</p>'}
  </div>`;
}
function bindCalendar() {
  const box = $('#calBox'); if (!box) return;
  const re = () => { box.innerHTML = calendarHTML(); bindCalendar(); };
  const mv = dlt => { if (calView === 'ano') calYear += dlt; else { const d = new Date(calYear, calMonth + dlt, 1); calYear = d.getFullYear(); calMonth = d.getMonth(); } haptic(); re(); };
  $('#cPrev').onclick = () => mv(-1); $('#cNext').onclick = () => mv(1);
  $$('[data-cv]', box).forEach(b => b.onclick = () => { calView = b.dataset.cv; haptic(); re(); });
  $$('[data-dd]', box).forEach(b => b.onclick = () => openDay(b.dataset.dd));
  const ct = $('#cToday'); if (ct) ct.onclick = () => { calYear = new Date().getFullYear(); re(); };
  $$('[data-day]', box).forEach(b => b.onclick = () => openDay(b.dataset.day));
  $$('.cmh[data-month], .mb[data-month]', box).forEach(b => b.onclick = () => { calMonth = +b.dataset.month; calView = 'mes'; haptic(); re(); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $$('.bigbtn[data-month]', box).forEach(b => b.onclick = () => openMonth(calYear, +b.dataset.month));
}
function openMonth(y, m) {
  const ix = histIndex(), today = dKey(), cells = monthCells(y, m, ix, today);
  const list = get('sessions', []).filter(h => h.d.startsWith(y + '-' + pad(m + 1))).sort((a, b) => b.start - a.start);
  openSheet(`<div class="mhd"><button class="icb" id="mPrev" aria-label="Mês anterior">${I.prev}</button><h3>${MES[m].charAt(0).toUpperCase() + MES[m].slice(1)} de ${y}</h3><button class="icb" id="mNext" aria-label="Próximo mês">${I.next}</button></div>
    <div class="cal big"><div class="cw">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(x => `<em>${x}</em>`).join('')}</div><div class="cg">${cells}</div></div>
    <div class="cleg"><span><i class="done"></i>Concluído</span><span><i class="plan"></i>Programado</span><span><i class="rest"></i>Descanso</span><span><i class="miss"></i>Sem registro</span></div>
    <h2>Treinos do mês <small>${list.length}</small></h2>
    <div class="card list">${list.length ? list.map(h => `<button class="row" data-dd="${h.d}"><span class="wbadge num">${esc(h.wk)}</span><div class="grow"><b style="font-size:15px">${esc(fmtLong(h.d))}</b><div class="small mute">${esc(h.title || '')} · ${fmtT(h.dur)}</div></div></button>`).join('') : '<div class="empty">Nenhum treino concluído neste mês.</div>'}</div>`, () => rHoje());
  $$('[data-dd]', $('#sbody')).forEach(b => b.onclick = () => openDay(b.dataset.dd, () => openMonth(y, m)));
  $('#mPrev').onclick = () => { const d = new Date(y, m - 1, 1); calYear = d.getFullYear(); openMonth(d.getFullYear(), d.getMonth()); };
  $('#mNext').onclick = () => { const d = new Date(y, m + 1, 1); calYear = d.getFullYear(); openMonth(d.getFullYear(), d.getMonth()); };
}
function openDay(k, back) {
  const hs = get('sessions', []).filter(h => h.d === k).sort((a, b) => a.start - b.start), ds = dayOf(k);
  const [y, m, d] = k.split('-').map(Number), w = workoutFor(new Date(y, m - 1, d).getDay()), today = dKey();
  let body = '';
  if (hs.length) body = hs.map(h => `<div class="dayses"><div class="dsh"><span class="wbadge num">${esc(h.wk)}</span><div><b>Treino ${esc(h.wk)} · ${esc(h.title || '')}</b><div class="small mute">${esc(D.hello)}</div></div></div>${sessionCard(h)}</div>`).join('');
  else if (ds.chk.treino) body = `<div class="card tipc">Treino marcado como concluído neste dia, sem detalhes de séries registrados.</div>`;
  else body = `<div class="empty-day">${I.moon}<b>Nenhum treino concluído nesta data.</b><span>${k > today ? (w ? 'Programado: Treino ' + esc(w) + ' · ' + esc(plan().workouts[w].title) : 'Dia de descanso na sua divisão.') : k === today && w ? 'Hoje tem o Treino ' + esc(w) + ' programado.' : w ? 'Era dia de Treino ' + esc(w) + ' na divisão atual.' : 'Dia de descanso na sua divisão.'}</span></div>
    ${k === today && w ? `<button class="bigbtn" id="dStart">${I.play}Começar Treino ${esc(w)}</button>` : ''}`;
  openSheet(`<p class="eyebrow">${esc(DOWF[new Date(y, m - 1, d).getDay()])}</p><h3>${d} de ${MES[m - 1]} de ${y}</h3>${body}`, back || (() => rHoje()));
  const st = $('#dStart'); if (st) st.onclick = () => { closeSheet(); startSession(w); };
}

/* ---- persistência reforçada: espelho do histórico no IndexedDB + armazenamento persistente ---- */
const IDB = { db: null,
  open() { return new Promise(res => { try { const r = indexedDB.open('treino-hist', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => res(null); } catch (e) { res(null); } }); },
  async put(k, v) { const db = this.db || await this.open(); if (!db) return; try { db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch (e) {} },
  async get(k) { const db = this.db || await this.open(); if (!db) return null; return new Promise(res => { try { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }); }
};
function histMirror() { IDB.put(D.key + ':sessions', get('sessions', [])); IDB.put(D.key + ':days', Object.keys(localStorage).filter(k => k.startsWith(D.key + ':day:')).map(k => [k, localStorage.getItem(k)])); }
function mergeSessions(extra) { const hs = get('sessions', []), ids = new Set(hs.map(h => h.start)); let n = 0; (extra || []).forEach(h => { if (h && h.d && h.start && !ids.has(h.start)) { hs.push(h); ids.add(h.start); n++; } }); if (n) { hs.sort((a, b) => a.start - b.start); set('sessions', hs); } return n; }
(async () => {
  try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
  const saved = await IDB.get(D.key + ':sessions'), days = await IDB.get(D.key + ':days');
  let restored = mergeSessions(saved);
  (days || []).forEach(([k, v]) => { if (k.startsWith(D.key + ':day:') && localStorage.getItem(k) == null) { localStorage.setItem(k, v); restored++; } });
  histMirror();
  if (restored && tab === 'hoje' && !$('#sheet').classList.contains('on')) rHoje();
})();
function exportHistory() {
  const data = { app: D.appName, perfil: D.hello, key: D.key, exportado: new Date().toISOString(), sessions: get('sessions', []), loads: get('loads', {}), weights: get('weights', []), plan: get('plan', null), days: Object.keys(localStorage).filter(k => k.startsWith(D.key + ':day:')).map(k => [k, localStorage.getItem(k)]) };
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'historico-' + D.hello.toLowerCase() + '-' + dKey() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('Arquivo do histórico gerado');
}
function importHistory(file) {
  const r = new FileReader();
  r.onload = () => { try { const o = JSON.parse(r.result); if (o.key !== D.key) { toast('Esse arquivo é de outro perfil'); return; }
    let n = mergeSessions(o.sessions);
    const L = get('loads', {}); Object.keys(o.loads || {}).forEach(nm => { const h = L[nm] = L[nm] || []; o.loads[nm].forEach(x => { if (!h.some(y => y.d === x.d)) h.push(x); }); h.sort((a, b) => a.d.localeCompare(b.d)); }); set('loads', L);
    const W = get('weights', []); (o.weights || []).forEach(x => { if (!W.some(y => y.d === x.d)) W.push(x); }); W.sort((a, b) => a.d.localeCompare(b.d)); set('weights', W);
    (o.days || []).forEach(([k, v]) => { if (k.startsWith(D.key + ':day:')) { const cur = localStorage.getItem(k); if (cur == null) localStorage.setItem(k, v); else { try { const a = JSON.parse(cur), b = JSON.parse(v); if (b.chk && b.chk.treino) { a.chk.treino = true; localStorage.setItem(k, JSON.stringify(a)); } } catch (e) {} } } });
    if (o.plan && !get('plan', null)) set('plan', o.plan);
    histMirror(); toast(n ? n + (n === 1 ? ' treino importado' : ' treinos importados') : 'Histórico atualizado'); render(); } catch (e) { toast('Arquivo inválido'); } };
  r.readAsText(file);
}

/* ================= DIETA ================= */
const kcalNum = s => { const m = String(s).replace(/\./g, '').match(/\d+/); return m ? +m[0] : 0; };
function rDieta() {
  if (fTab === 'diario') return rDiario(); if (fTab === 'compras') return rCompras(); if (fTab === 'prefs') return rFPrefs();
  const s = dayState(), C = 2 * Math.PI * 46, total = mealPlan().reduce((a, m) => a + kcalNum(m.kcal), 0), eaten = mealPlan().filter(m => s.chk['m-' + m.id]).reduce((a, m) => a + kcalNum(m.kcal), 0);
  $('#v-dieta').innerHTML = `<div class="st">
  <div class="top"><div><div class="eyebrow">${esc(D.dietGoal)}</div><h1>Alimentação</h1></div><button class="icb" id="mpEd" aria-label="Editar plano">${I.edit}</button></div>${dietSeg()}
  <div class="card kcal"><div class="ring"><svg width="112" height="112" viewBox="0 0 112 112"><circle cx="56" cy="56" r="46" fill="none" stroke="var(--soft)" stroke-width="11"/><circle cx="56" cy="56" r="46" fill="none" stroke="var(--acc)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - (total ? eaten / total : 0))}" transform="rotate(-90 56 56)" style="transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)"/></svg><b class="num"><span>${nf(eaten, 0)}<small>de ${esc(D.summary[0][1])} kcal</small></span></b></div>
    <div class="macros">${D.summary.slice(1).map(c => `<div><span class="mute">${esc(c[0])}</span><b class="num">${esc(c[1])}</b></div>`).join('')}</div></div>
  ${mealPlan().map((m, k) => { const on = !!s.chk['m-' + m.id], parts = m.food.replace(/^Sanduíche:\s*/, 'Sanduíche + ').split(/\s\+\s/);
    return `<div class="card meal"><div class="mh"><div class="micon">${mealIcon(k)}</div><div class="grow"><div class="mt num">${esc(m.time || '')}</div><div class="mn">${esc(m.name)}</div></div><button class="chk${on ? ' on' : ''}" data-m="${m.id}" aria-label="Marcar refeição">${I.check}</button></div>
    <ul>${parts.map(p => `<li>${esc(p.charAt(0).toUpperCase() + p.slice(1))}</li>`).join('')}</ul><div class="kc">${esc(m.kcal).split(' · ').map(x => `<span>${x}</span>`).join('')}</div></div>`; }).join('')}
  <h2>Trocas permitidas</h2>
  <div class="card" style="padding:6px 16px">${D.swaps.map(w => `<details class="sw"><summary><span>${esc(w[0])}<small>${esc(w[1])}</small></span></summary><div class="opts">${w[2].split(' · ').map(o => `<span>${esc(o)}</span>`).join('')}</div></details>`).join('')}</div>
  <div class="card tipc">${D.dietNotes.map(esc).join('<br>')}</div>${NUTRI}</div>`;
  bindDietSeg(); $('#mpEd').onclick = rPlanoEdit;
  $$('[data-m]').forEach(b => b.onclick = () => { const st = dayState(), k = 'm-' + b.dataset.m; st.chk[k] = !st.chk[k]; saveDay(st); haptic(); rDieta(); });
}

/* ================= EVOLUÇÃO ================= */
function lineChart(pts, unit) {
  if (pts.length < 2) return `<div class="empty">${pts.length ? 'Registro: ' + nf(pts[0].v) + ' ' + unit + ' em ' + pts[0].l + '. Com 2 registros aparece o gráfico.' : 'Sem registros ainda.'}</div>`;
  const w = 320, h = 130, pl = 34, pr = 10, pt = 12, pb = 22, vs = pts.map(x => x.v); let mn = Math.min(...vs), mx = Math.max(...vs); if (mx - mn < 1) { mn -= .5; mx += .5; }
  const X = i => pl + i * (w - pl - pr) / (pts.length - 1), Y = v => pt + (1 - (v - mn) / (mx - mn)) * (h - pt - pb);
  const xy = pts.map((p, i) => [X(i), Y(p.v)]); let d = 'M' + xy[0].join(' ');
  for (let i = 1; i < xy.length; i++) { const a = xy[i - 1], b = xy[i], cx = (a[0] + b[0]) / 2; d += ` C${cx} ${a[1]} ${cx} ${b[1]} ${b[0]} ${b[1]}`; }
  const id = 'g' + Math.random().toString(36).slice(2, 7), step = Math.ceil(pts.length / 5);
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".3"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>
    ${[mn, (mn + mx) / 2, mx].map(v => `<line x1="${pl}" x2="${w - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${pl - 6}" y="${Y(v) + 4}" text-anchor="end" class="ax">${nf(v)}</text>`).join('')}
    <path d="${d} L ${xy[xy.length - 1][0]} ${h - pb} L ${xy[0][0]} ${h - pb} Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linecap="round"/>
    ${xy.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="var(--card)" stroke="var(--acc)" stroke-width="2.5"/>${i % step === 0 || i === xy.length - 1 ? `<text x="${q[0]}" y="${h - 5}" text-anchor="middle" class="ax">${esc(pts[i].l)}</text>` : ''}`).join('')}</svg>`;
}
function barChart(vals, labels, goal) {
  const mx = Math.max(goal || 0, ...vals, 1);
  return `<div class="bars">${vals.map((v, i) => `<div class="bc"><div class="bt"><i style="height:${v / mx * 100}%"${goal && v >= goal ? ' class="g"' : ''}></i>${goal ? `<em style="bottom:${goal / mx * 100}%"></em>` : ''}</div><b class="num">${v}</b><span>${esc(labels[i])}</span></div>`).join('')}</div>`;
}
let evoEx = null;
function rProg() {
  const ws = get('weights', []), loads = get('loads', {}), hs = get('sessions', []), last = ws[ws.length - 1], first = ws[0];
  const diff = last && first && ws.length > 1 ? last.v - first.v : null, names = Object.keys(loads).filter(n => loads[n].length);
  if (!evoEx || !names.includes(evoEx)) evoEx = names[0] || null;
  // frequência: dias com treino concluído por semana (últimas 8 semanas)
  const now = new Date(), mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7)); mon.setHours(0, 0, 0, 0);
  const planned = Object.keys(plan().week).length, wv = [], wl = [], sesDays = new Set(hs.map(h => h.d));
  for (let w = 7; w >= 0; w--) { const st = new Date(mon); st.setDate(mon.getDate() - w * 7); let c = 0; for (let k = 0; k < 7; k++) { const d = new Date(st); d.setDate(st.getDate() + k); if (dayOf(dKey(d)).chk.treino || sesDays.has(dKey(d))) c++; } wv.push(c); wl.push(fmtShort(dKey(st))); }
  const last4 = wv.slice(-4).reduce((a, b) => a + b, 0);
  const totalMin = hs.reduce((a, h) => a + h.dur, 0);
  $('#v-prog').innerHTML = `<div class="st">
  <div class="top"><div><div class="eyebrow">Só os seus dados, ${esc(D.hello)}</div><h1>Evolução</h1></div></div>
  <div class="kpis"><div class="card"><span>Treinos feitos</span><b class="num">${hs.length}</b></div><div class="card"><span>Últimas 4 semanas</span><b class="num">${last4}<small>/${planned * 4}</small></b></div><div class="card"><span>Tempo treinando</span><b class="num">${fmtT(totalMin).split(':').length > 2 ? fmtT(totalMin).split(':')[0] + 'h' + fmtT(totalMin).split(':')[1] : Math.round(totalMin / 60000) + ' min'}</b></div></div>
  <h2>Frequência semanal <small>meta ${planned}/sem</small></h2>
  <div class="card">${barChart(wv, wl, planned)}</div>
  <h2>Cargas por exercício</h2>
  <div class="card">${names.length ? `<select class="fi" id="evoSel">${names.map(n => `<option${n === evoEx ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
    ${(() => { const h = loads[evoEx].slice(-10), a = h[0], b = h[h.length - 1], up = b.kg - a.kg; return `<div class="evo-h"><div><span class="mute small">Atual</span><b class="num">${nf(b.kg)} kg</b></div>${h.length > 1 ? `<span class="delta${up > 0 ? ' g' : ''} num">${up > 0 ? '+' : ''}${nf(up)} kg desde ${fmtShort(a.d)}</span>` : ''}</div>${lineChart(h.map(x => ({ v: x.kg, l: fmtShort(x.d) })), 'kg')}
      <div class="list" style="margin-top:6px">${h.slice(-4).reverse().map((x, k, arr) => { const pv = arr[k + 1]; const dlt = pv ? x.kg - pv.kg : null; return `<div class="row"><span class="grow mute">${fmtShort(x.d)}</span><b class="num">${nf(x.kg)} kg${x.rp ? ' × ' + esc(x.rp) : ''}</b>${dlt != null ? `<span class="small num" style="width:62px;text-align:right;color:${dlt > 0 ? '#28b44c' : 'var(--mute)'}">${dlt > 0 ? '+' : ''}${nf(dlt)}</span>` : '<span style="width:62px"></span>'}</div>`; }).join('')}</div>`; })()}`
    : '<div class="empty">Registre as cargas no modo treino e a evolução aparece aqui.</div>'}</div>
  <h2>Histórico de treinos</h2>
  <div class="card list">${hs.length ? hs.slice().reverse().slice(0, 12).map((h, k) => `<button class="row" data-hs="${hs.length - 1 - k}"><span class="wbadge num">${esc(h.wk)}</span><div class="grow"><b style="font-size:15px">${esc(fmtLong(h.d))}</b><div class="small mute">${esc(h.title || '')} · ${h.ex}/${h.of} exercícios · ${h.sets} séries</div></div><b class="num">${fmtT(h.dur)}</b></button>`).join('') : '<div class="empty">Seus treinos concluídos aparecem aqui.</div>'}</div>
  <h2>Hábitos <small>últimos 14 dias</small></h2><div class="card">${habitsHistory()}</div>
  <h2>Peso corporal</h2>
  <div class="card"><div class="evo-h"><div><span class="mute small">Peso atual</span><b class="num">${last ? nf(last.v) + ' kg' : '—'}</b></div>${diff != null ? `<span class="delta${diff <= 0 ? ' g' : ''} num">${diff > 0 ? '+' : ''}${nf(diff)} kg desde ${fmtShort(first.d)}</span>` : ''}</div>
    ${lineChart(ws.slice(-12).map(x => ({ v: x.v, l: fmtShort(x.d) })), 'kg')}
    <div class="wform"><input class="num" id="wIn" inputmode="decimal" placeholder="Peso de hoje (kg)" aria-label="Peso em kg"><button class="btn" id="wSave">Salvar</button></div>
    ${ws.length ? `<div class="list hist" style="margin-top:8px">${ws.slice().reverse().slice(0, 5).map((x, k) => `<div class="row"><span class="grow mute">${fmtShort(x.d)}</span><b class="num">${nf(x.v)} kg</b><button class="x" data-dw="${ws.length - 1 - k}" aria-label="Apagar">×</button></div>`).join('')}</div>` : ''}</div>
  <h2>Seus dados</h2>
  <div class="card"><p class="small mute">Seu histórico fica salvo neste aparelho, em dois lugares, e nunca é apagado sozinho. Para levar para outro celular ou computador, exporte o arquivo e importe no outro aparelho.</p>
    <div class="stack"><button class="btn" id="hxE">Exportar histórico (arquivo)</button><label class="btn sec lbtn">Importar histórico (arquivo)<input type="file" accept="application/json,.json" id="hxI" hidden></label><button class="btn sec" id="bkC">Copiar backup</button><button class="btn sec" id="bkR">Restaurar backup</button></div>
    <div id="bkBox"></div><button class="btn dan" id="clr" style="width:100%;margin-top:8px">Apagar todos os dados</button></div>
  <p class="small mute" style="text-align:center;margin:18px 0">${esc(D.appName)} · versão ${esc(D.version)}</p></div>`;
  const es = $('#evoSel'); if (es) es.onchange = () => { evoEx = es.value; rProg(); };
  $('#hxE').onclick = exportHistory; $('#hxI').onchange = e => { if (e.target.files[0]) importHistory(e.target.files[0]); e.target.value = ''; };
  $$('[data-hs]').forEach(b => b.onclick = () => { const h = get('sessions', [])[+b.dataset.hs]; openSheet(`<h3>Treino ${esc(h.wk)}</h3><p class="mute">${esc(fmtLong(h.d))} · ${esc(h.title || '')}</p>${sessionCard(h)}`); });
  $('#wSave').onclick = () => { const v = +$('#wIn').value.replace(',', '.'); if (!v || v < 20 || v > 300) { toast('Digite um peso válido'); return; }
    const a = get('weights', []).filter(x => x.d !== dKey()); a.push({ d: dKey(), v }); a.sort((x, y) => x.d.localeCompare(y.d)); set('weights', a); haptic(); toast('Peso salvo'); rProg(); };
  $$('[data-dw]').forEach(b => b.onclick = () => { const a = get('weights', []); a.splice(+b.dataset.dw, 1); set('weights', a); rProg(); });
  $('#bkC').onclick = async () => { const dump = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(D.key + ':') && !k.endsWith(':photo')) dump[k] = localStorage.getItem(k); }
    const txt = JSON.stringify(dump); try { await navigator.clipboard.writeText(txt); toast('Backup copiado'); } catch (e) { $('#bkBox').innerHTML = '<textarea class="bk" readonly></textarea>'; $('#bkBox textarea').value = txt; toast('Copie o texto abaixo'); } };
  $('#bkR').onclick = () => { $('#bkBox').innerHTML = '<textarea class="bk" placeholder="Cole aqui o backup"></textarea><button class="btn" id="bkGo" style="width:100%;margin-top:8px">Restaurar</button>';
    $('#bkGo').onclick = () => { try { const o = JSON.parse($('#bkBox textarea').value); let n = 0; for (const k in o) if (k.startsWith(D.key + ':')) { localStorage.setItem(k, o[k]); n++; } toast(n ? 'Backup restaurado' : 'Esse backup é de outro perfil'); rest.load(); rProg(); } catch (e) { toast('Backup inválido'); } }; };
  let armed = false;
  $('#clr').onclick = () => { if (!armed) { armed = true; $('#clr').textContent = 'Toque de novo para confirmar'; setTimeout(() => { armed = false; const c = $('#clr'); if (c) c.textContent = 'Apagar todos os dados'; }, 3000); return; }
    Object.keys(localStorage).filter(k => k.startsWith(D.key + ':')).forEach(k => localStorage.removeItem(k)); IDB.put(D.key + ':sessions', []); IDB.put(D.key + ':days', []); rest.st = null; toast('Dados apagados'); rProg(); };
}

/* ================= LEMBRETES =================
   Sem servidor: avisos só com o app aberto (Notification ou aviso na tela).
   Para avisos com o app fechado: arquivo .ics para o calendário do celular. */
const reminders = () => Object.assign({ treino: false, time: '18:00', agua: false, ref: false }, get('rem', {}));
function askNotify() { try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {} }
function notify(t, b) { try { if ('Notification' in window && Notification.permission === 'granted') { navigator.serviceWorker && navigator.serviceWorker.ready.then(r => r.showNotification(t, { body: b, icon: 'icons/icon-192.png' })).catch(() => new Notification(t, { body: b })); return; } } catch (e) {} toast(t + ' · ' + b); }
setInterval(() => {
  const r = reminders(), now = new Date(), hm = pad(now.getHours()) + ':' + pad(now.getMinutes()), fired = get('remFired', {}), k = dKey() + ' ' + hm;
  if (fired[k]) return; const out = [];
  if (r.treino && hm === r.time) { const w = workoutFor(now.getDay()); if (w && !dayState().chk.treino) out.push(['Hora do treino ' + w, plan().workouts[w].title]); }
  if (r.agua && ['10:00', '13:00', '16:00', '19:00'].includes(hm)) out.push(['Água', 'Que tal um copo de água?']);
  if (r.ref) mealPlan().forEach(m => { if (m.time && m.time.replace('h', ':').padEnd(5, '0').slice(0, 5) === hm) out.push([m.name, 'Refeição planejada para agora']); });
  if (out.length) { out.forEach(o => notify(o[0], o[1])); fired[k] = 1; const keep = {}; Object.keys(fired).filter(x => x.startsWith(dKey())).forEach(x => keep[x] = 1); set('remFired', keep); }
}, 20000);
function exportIcs() {
  const r = reminders(), DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], t0 = new Date(), stamp = t0.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const ymd = dKey().replace(/-/g, ''), ev = []; let n = 0;
  const add = (title, hhmm, rule) => { const [h, m] = hhmm.split(':'); ev.push(['BEGIN:VEVENT', 'UID:' + D.key + '-' + (n++) + '-' + ymd + '@app', 'DTSTAMP:' + stamp, 'DTSTART:' + ymd + 'T' + h + m + '00', 'DURATION:PT15M', 'RRULE:' + rule, 'SUMMARY:' + title, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + title, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n')); };
  const days = Object.keys(plan().week).map(d => DAYS[d]);
  if (r.treino && days.length) add('Treino · ' + D.appName, r.time, 'FREQ=WEEKLY;BYDAY=' + days.join(','));
  if (r.agua) ['10:00', '13:00', '16:00', '19:00'].forEach(h => add('Beber água', h, 'FREQ=DAILY'));
  if (r.ref) mealPlan().forEach(m => { const t = (m.time || '').replace('h', ':'); if (/^\d{1,2}:?\d{0,2}$/.test(t)) { const [h, mm] = t.split(':'); add(m.name, pad(+h) + ':' + pad(+(mm || 0)), 'FREQ=DAILY'); } });
  if (!ev.length) { toast('Ative pelo menos um lembrete'); return; }
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + D.appName + '//PT', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'lembretes-' + D.hello.toLowerCase() + '.ics'; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 1000);
  toast('Abra o arquivo para adicionar ao calendário');
}

/* ================= DEMONSTRAÇÃO REAL (fotos do Free Exercise DB, domínio público) ================= */
const X = window.EXLIB;
const libOf = e => (e.lib && X.LIB[e.lib]) || X.find(e.n);
const photoDemo = (img, cls = '') => { const SH = window.EXSHEET, m = img && SH && SH.map[img]; if (!m) return '';
  const y = (m[1] / (SH.per - 1)) * 100, bg = x => `background-image:url(ex/s${m[0]}.jpg);background-size:200% ${SH.per * 100}%;background-position:${x}% ${y}%`;
  return `<div class="pdemo ${cls}" role="img" aria-label="Posição inicial e final do exercício"><i class="f" style="${bg(0)}"></i><i class="f b" style="${bg(100)}"></i><span class="pl0">Início</span><span class="pl1">Fim</span></div>`; };
const CREDIT = '<p class="credit">Fotos: Free Exercise DB (domínio público)</p>';
let demoMode = 'photo';

/* ================= SUBSTITUIÇÃO INTELIGENTE ================= */
const REASONS = ['Equipamento ocupado', 'Equipamento indisponível', 'Academia sem esse aparelho', 'Desconfortável ou não consigo fazer', 'Outro motivo'];
function effEx(S, i) {
  const W = plan().workouts[S.wk], e = W.ex[i], sb = S.subs && S.subs[i];
  if (!sb) return e;
  if (sb.perm) return Object.assign({}, e, { subFrom: sb.orig, subReason: sb.reason });
  const L = X.LIB[sb.alt]; return Object.assign({}, e, { n: L.name, lib: L.id, demo: L.fig || undefined, note: 'Substituindo: ' + e.n, subFrom: e.n, subReason: sb.reason });
}
function openSubst(S) {
  const i = S.ex, orig = plan().workouts[S.wk].ex[i], ol = libOf(orig), cur = S.subs && S.subs[i];
  const alts = X.alternatives(ol, { avoid: D.avoid || [], maxLevel: D.maxLevel || 2 });
  let reason = (cur && cur.reason) || REASONS[0];
  const draw = () => {
    openSheet(`<h3>Não tenho esse equipamento hoje</h3>
      <p class="mute small" style="margin:4px 0 12px">Programado: <b>${esc(orig.n)}</b>${ol ? ' · ' + esc(ol.muscles) : ''}</p>
      <div class="chips2">${REASONS.map(r => `<button class="${r === reason ? 'on' : ''}" data-rs="${esc(r)}">${esc(r)}</button>`).join('')}</div>
      ${!ol || !alts.length ? `<div class="warn">${I.warn}<div>Não há uma alternativa equivalente e segura cadastrada para este exercício. Você pode pular para o próximo e fazer este outro dia.</div></div>` :
      `<h2>Alternativas <small>${alts.length}</small></h2>${alts.map(a => { const tips = a.tips || (F.P[a.fig] || {}).tips || [];
        return `<div class="card alt">${photoDemo(a.img, 'sm') || (a.fig ? `<div class="stage sm">${figTag(a.fig, 'fig-big')}</div>` : '')}
          <b class="an">${esc(a.name)}</b>
          <div class="ag"><span>Equipamento</span><b>${esc(a.equip)}</b><span>Músculos</span><b>${esc(a.muscles)}</b><span>Séries</span><b>${validN(orig)} séries de ${esc(repsOf(orig))} reps (igual ao original)</b></div>
          ${tips.length ? `<details class="how sm"><summary>Como fazer</summary><ol class="steps">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ol></details>` : ''}
          <div class="pl-row"><button class="bigbtn" data-today="${a.id}">Usar só hoje</button><button class="bigbtn sec" data-perm="${a.id}">Alterar meu treino</button></div></div>`; }).join('')}${CREDIT}`}
      ${cur ? `<button class="bigbtn sec" id="subUndo">Voltar ao exercício original</button>` : ''}
      <button class="bigbtn sec" id="subCancel">Cancelar</button>`, () => rPlayer());
    $$('[data-rs]').forEach(b => b.onclick = () => { reason = b.dataset.rs; draw(); });
    $$('[data-today]').forEach(b => b.onclick = () => { const S2 = sess(); S2.subs = S2.subs || {}; S2.subs[i] = { orig: orig.n, alt: b.dataset.today, reason }; S2.set = 0; saveSess(S2); toast('Trocado só neste treino'); closeSheet(); });
    $$('[data-perm]').forEach(b => { let armed = false; b.onclick = () => {
      if (!armed) { armed = true; b.textContent = 'Confirmar: trocar na ficha'; return; }
      const L = X.LIB[b.dataset.perm], p = clone(plan()), e = p.workouts[S.wk].ex[i];
      p.workouts[S.wk].ex[i] = Object.assign({}, e, { n: L.name, lib: L.id, demo: L.fig || undefined, note: '' }); if (!L.fig) delete p.workouts[S.wk].ex[i].demo; savePlan(p);
      const S2 = sess(); S2.subs = S2.subs || {}; S2.subs[i] = { orig: orig.n, alt: L.id, reason, perm: true }; saveSess(S2); toast('Ficha atualizada'); closeSheet(); }; });
    const u = $('#subUndo'); if (u) u.onclick = () => { const S2 = sess(); delete S2.subs[i]; S2.set = 0; saveSess(S2); toast('Exercício original'); closeSheet(); };
    $('#subCancel').onclick = closeSheet;
  };
  draw();
}

/* ================= HÁBITOS ================= */
const FEEL = ['Muito cansada', 'Cansada', 'Normal', 'Bem', 'Ótima'].map((x, i) => D.hello === 'Adriel' ? ['Muito cansado', 'Cansado', 'Normal', 'Bem', 'Ótimo'][i] : x);
function habitsCard(s) {
  return `<h2>Hábitos de hoje <small>registre se quiser</small></h2><div class="card hab">
    <div class="hr"><span>Sono</span><div class="stp"><button data-sl="-0.5" aria-label="Menos sono">−</button><b class="num">${s.sleep != null ? nf(s.sleep) + ' h' : '—'}</b><button data-sl="0.5" aria-label="Mais sono">+</button></div></div>
    <div class="hr col"><span>Como você se sente</span><div class="chips2">${FEEL.map((f, i) => `<button class="${s.feel === i + 1 ? 'on' : ''}" data-fe="${i + 1}">${f}</button>`).join('')}</div></div>
    <label class="hr"><span>Alongamento ou mobilidade</span><input type="checkbox" class="sw-t" id="hMob"${s.mob ? ' checked' : ''}></label>
  </div>`;
}
function bindHabits() {
  $$('[data-sl]').forEach(b => b.onclick = () => { const st = dayState(); st.sleep = Math.max(0, Math.min(14, (st.sleep != null ? st.sleep : 7) + (st.sleep != null ? +b.dataset.sl : 0))); saveDay(st); haptic(); rHoje(); });
  $$('[data-fe]').forEach(b => b.onclick = () => { const st = dayState(); st.feel = st.feel === +b.dataset.fe ? null : +b.dataset.fe; saveDay(st); haptic(); rHoje(); });
  const m = $('#hMob'); if (m) m.onchange = () => { const st = dayState(); st.mob = m.checked; saveDay(st); };
}
function habitsHistory() {
  const rows = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dKey(d), s = dayOf(k), f = foodOf(k);
    const meals = mealPlan().filter(m => s.chk['m-' + m.id] || (f[m.id] || []).length).length;
    rows.push({ k, w: s.water, sl: s.sleep, fe: s.feel, mob: s.mob, tr: s.chk.treino || get('sessions', []).some(h => h.d === k), meals }); }
  if (!rows.some(r => r.w || r.sl != null || r.fe || r.mob || r.tr || r.meals)) return '<div class="empty">Seus hábitos registrados aparecem aqui.</div>';
  return `<div class="htab"><div class="hh"><span>Dia</span><span>Água</span><span>Sono</span><span>Refeições</span><span>Treino</span><span>Mob.</span></div>${rows.reverse().map(r => `<div><span class="num">${fmtShort(r.k)}</span><span class="num">${r.w ? r.w + ' copos' : '—'}</span><span class="num">${r.sl != null ? nf(r.sl) + ' h' : '—'}</span><span class="num">${r.meals}/${mealPlan().length}</span><span>${r.tr ? '✓' : '—'}</span><span>${r.mob ? '✓' : '—'}</span></div>`).join('')}</div>`;
}

/* ================= ALIMENTAÇÃO: diário, plano editável, compras e preferências ================= */
const mealPlan = () => get('mealplan', null) || D.meals;
const foodOf = k => get('food:' + k, {});
let fTab = 'plano', fDay = null;
function dietSeg() { return `<div class="seg fseg">${[['plano', 'Plano'], ['diario', 'Diário'], ['compras', 'Compras'], ['prefs', 'Preferências']].map(t => `<button class="${fTab === t[0] ? 'on' : ''}" data-ft="${t[0]}">${t[1]}</button>`).join('')}</div>`; }
function bindDietSeg() { $$('[data-ft]').forEach(b => b.onclick = () => { fTab = b.dataset.ft; haptic(); rDieta(); }); }
const NUTRI = '<p class="small mute nutri">O app organiza a sua alimentação, mas não substitui um nutricionista. Para um plano individualizado, procure um profissional habilitado.</p>';
function rDiario() {
  const k = fDay || dKey(), f = foodOf(k), mp = mealPlan(), [y, m, d] = k.split('-').map(Number);
  const prev = () => { const t = new Date(y, m - 1, d - 1); fDay = dKey(t); rDieta(); }, next = () => { const t = new Date(y, m - 1, d + 1); if (dKey(t) <= dKey()) { fDay = dKey(t); rDieta(); } };
  const past = []; for (let i = 1; i <= 6; i++) { const t = new Date(); t.setDate(t.getDate() - i); const kk = dKey(t), ff = foodOf(kk), n = Object.values(ff).reduce((a, x) => a + x.length, 0); if (n) past.push([kk, n]); }
  $('#v-dieta').innerHTML = `<div class="st"><div class="top"><div><div class="eyebrow">Diário alimentar</div><h1>Alimentação</h1></div></div>${dietSeg()}
    <div class="dnav"><button class="icb" id="fPrev" aria-label="Dia anterior">${I.prev}</button><b>${k === dKey() ? 'Hoje' : esc(fmtLong(k))}</b><button class="icb" id="fNext" aria-label="Próximo dia"${k >= dKey() ? ' disabled' : ''}>${I.next}</button></div>
    ${[...mp, { id: 'extra', name: 'Outros', time: '' }].map((ml, mi) => { const it = f[ml.id] || [];
      return `<div class="card meal"><div class="mh"><div class="micon">${mealIcon(mi)}</div><div class="grow"><div class="mt num">${esc(ml.time || '')}</div><div class="mn">${esc(ml.name)}</div></div>${ml.food ? `<button class="lnk2" data-eat="${ml.id}">Comi o planejado</button>` : ''}</div>
      ${it.length ? `<ul class="flist">${it.map((x, j) => `<li><span class="grow">${esc(x.t)}</span><button class="mini" data-fe2="${ml.id}|${j}" aria-label="Editar">${I.edit}</button><button class="mini" data-fd="${ml.id}|${j}" aria-label="Remover">${I.trash}</button></li>`).join('')}</ul>` : ''}
      <div class="fadd"><input class="fi" placeholder="Adicionar alimento" data-fin="${ml.id}"><button class="mini p" data-fa="${ml.id}" aria-label="Adicionar">${I.plus}</button></div></div>`; }).join('')}
    ${past.length ? `<h2>Dias anteriores</h2><div class="card list">${past.map(p => `<button class="row" data-fday="${p[0]}"><span class="grow">${esc(fmtLong(p[0]))}</span><span class="small mute">${p[1]} ${p[1] === 1 ? 'item' : 'itens'}</span></button>`).join('')}</div>` : ''}
    ${NUTRI}</div>`;
  bindDietSeg();
  $('#fPrev').onclick = prev; $('#fNext').onclick = next;
  const save = o => { set('food:' + k, o); };
  const addItem = (id, t) => { if (!t) return; const o = foodOf(k); (o[id] = o[id] || []).push({ t }); save(o); if (k === dKey() && id !== 'extra') { const st = dayState(); st.chk['m-' + id] = true; saveDay(st); } haptic(); rDieta(); };
  $$('[data-fa]').forEach(b => b.onclick = () => addItem(b.dataset.fa, $(`[data-fin="${b.dataset.fa}"]`).value.trim()));
  $$('[data-fin]').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') addItem(i.dataset.fin, i.value.trim()); });
  $$('[data-eat]').forEach(b => b.onclick = () => { const ml = mp.find(x => x.id === b.dataset.eat), o = foodOf(k); o[ml.id] = (o[ml.id] || []).concat(ml.food.replace(/^Sanduíche:\s*/, '').split(/\s\+\s/).map(t => ({ t: t.trim() }))); save(o); if (k === dKey()) { const st = dayState(); st.chk['m-' + ml.id] = true; saveDay(st); } toast('Refeição registrada'); rDieta(); });
  $$('[data-fd]').forEach(b => b.onclick = () => { const [id, j] = b.dataset.fd.split('|'), o = foodOf(k); o[id].splice(+j, 1); save(o); rDieta(); });
  $$('[data-fe2]').forEach(b => b.onclick = () => { const [id, j] = b.dataset.fe2.split('|'), o = foodOf(k), li = b.closest('li');
    li.innerHTML = `<input class="fi grow" value="${esc(o[id][+j].t)}"><button class="mini p" aria-label="Salvar">${I.checkC}</button>`; const inp = li.querySelector('input'); inp.focus();
    li.querySelector('button').onclick = () => { const v = inp.value.trim(); if (v) o[id][+j].t = v; else o[id].splice(+j, 1); save(o); rDieta(); }; });
  $$('[data-fday]').forEach(b => b.onclick = () => { fDay = b.dataset.fday; rDieta(); });
}
function rPlanoEdit() {
  const mp = mealPlan();
  openSheet(`<h3>Editar plano de refeições</h3><p class="mute small" style="margin:4px 0 8px">Mudanças só para ${esc(D.hello)}.</p>
    ${mp.map((m, i) => `<div class="card"><div class="fr"><label class="fl">Refeição<input class="fi" data-mp="${i}|name" value="${esc(m.name)}"></label><label class="fl">Horário<input class="fi" data-mp="${i}|time" value="${esc(m.time || '')}" placeholder="12:00"></label></div>
      <label class="fl">O que comer (separe com +)<textarea class="fi" rows="3" data-mp="${i}|food">${esc(m.food)}</textarea></label><button class="bigbtn dan" data-mrm="${i}">${I.trash}Remover refeição</button></div>`).join('')}
    <button class="bigbtn sec" id="mpAdd">${I.plus}Adicionar refeição</button><button class="bigbtn" id="mpSave">${I.checkC}Salvar plano</button><button class="bigbtn sec" id="mpRst">Voltar ao plano original</button>`, () => rDieta());
  const collect = () => { const a = clone(mealPlan()); $$('[data-mp]').forEach(i => { const [k, f] = i.dataset.mp.split('|'); a[+k][f] = i.value.trim(); }); return a; };
  $('#mpSave').onclick = () => { set('mealplan', collect()); toast('Plano salvo'); closeSheet(); };
  $('#mpAdd').onclick = () => { const a = collect(); a.push({ id: 'r' + Date.now().toString(36), name: 'Nova refeição', time: '', food: '', kcal: '' }); set('mealplan', a); rPlanoEdit(); };
  $$('[data-mrm]').forEach(b => { let armed = false; b.onclick = () => { if (!armed) { armed = true; b.textContent = 'Toque de novo para remover'; return; } const a = collect(); a.splice(+b.dataset.mrm, 1); set('mealplan', a); rPlanoEdit(); }; });
  $('#mpRst').onclick = () => { localStorage.removeItem(K('mealplan')); toast('Plano original'); rPlanoEdit(); };
}
function rCompras() {
  const L = get('shop', []);
  $('#v-dieta').innerHTML = `<div class="st"><div class="top"><div><div class="eyebrow">Lista de compras</div><h1>Alimentação</h1></div></div>${dietSeg()}
    <div class="card"><div class="fadd"><input class="fi" id="shIn" placeholder="Adicionar item"><button class="mini p" id="shAdd" aria-label="Adicionar">${I.plus}</button></div></div>
    <div class="card list">${L.length ? L.map((x, i) => `<div class="row${x.ok ? ' on' : ''}"><button class="chk${x.ok ? ' on' : ''}" data-sk="${i}" aria-label="Marcar">${I.check}</button><span class="grow lbl">${esc(x.t)}</span><button class="mini" data-sd="${i}" aria-label="Remover">${I.trash}</button></div>`).join('') : '<div class="empty">Lista vazia.</div>'}</div>
    <button class="bigbtn sec" id="shGen">${I.plus}Adicionar itens do plano de refeições</button>${L.some(x => x.ok) ? '<button class="bigbtn sec" id="shClr">Limpar itens comprados</button>' : ''}</div>`;
  bindDietSeg();
  const add = t => { if (!t) return; const a = get('shop', []); if (!a.some(x => x.t.toLowerCase() === t.toLowerCase())) a.push({ t, ok: false }); set('shop', a); rCompras(); };
  $('#shAdd').onclick = () => add($('#shIn').value.trim()); $('#shIn').onkeydown = e => { if (e.key === 'Enter') add($('#shIn').value.trim()); };
  $$('[data-sk]').forEach(b => b.onclick = () => { const a = get('shop', []); a[+b.dataset.sk].ok = !a[+b.dataset.sk].ok; set('shop', a); haptic(); rCompras(); });
  $$('[data-sd]').forEach(b => b.onclick = () => { const a = get('shop', []); a.splice(+b.dataset.sd, 1); set('shop', a); rCompras(); });
  $('#shGen').onclick = () => { const a = get('shop', []), have = new Set(a.map(x => x.t.toLowerCase())); let n = 0;
    mealPlan().forEach(m => (m.food || '').replace(/^Sanduíche:\s*/, '').split(/\s\+\s/).forEach(t => { t = t.replace(/\(.*?\)/g, '').trim(); t = t.charAt(0).toUpperCase() + t.slice(1); if (t && !/à vontade|sem açúcar/.test(t) && !have.has(t.toLowerCase())) { a.push({ t, ok: false }); have.add(t.toLowerCase()); n++; } }));
    set('shop', a); toast(n + ' itens adicionados'); rCompras(); };
  const c = $('#shClr'); if (c) c.onclick = () => { set('shop', get('shop', []).filter(x => !x.ok)); rCompras(); };
}
function rFPrefs() {
  const p = get('foodprefs', {});
  $('#v-dieta').innerHTML = `<div class="st"><div class="top"><div><div class="eyebrow">Preferências alimentares</div><h1>Alimentação</h1></div></div>${dietSeg()}
    <label class="fl">Alimentos de que gosto<textarea class="fi" rows="2" data-fp="likes">${esc(p.likes || '')}</textarea></label>
    <label class="fl">Alimentos que não como<textarea class="fi" rows="2" data-fp="dislikes">${esc(p.dislikes || '')}</textarea></label>
    <label class="fl">Alergias, intolerâncias e restrições<textarea class="fi" rows="2" data-fp="allergies">${esc(p.allergies || '')}</textarea></label>
    <p class="small mute" style="margin-top:8px">Salvo automaticamente, só neste aparelho.</p>
    ${p.allergies ? `<div class="warn">${I.warn}<div>Restrições informadas: ${esc(p.allergies)}. Confira os rótulos e, se precisar, ajuste o plano com um nutricionista.</div></div>` : ''}${NUTRI}</div>`;
  bindDietSeg();
  $$('[data-fp]').forEach(t => t.onchange = () => { const o = get('foodprefs', {}); o[t.dataset.fp] = t.value.trim(); set('foodprefs', o); toast('Salvo'); });
}

function render() { ({ hoje: rHoje, treino: rTreino, dieta: rDieta, prog: rProg })[tab](); ui(); }

// limpeza: dias antigos só são apagados se NÃO tiverem treino concluído (o histórico é permanente)
try { const lim = dKey(new Date(Date.now() - 120 * 864e5)); Object.keys(localStorage).forEach(k => { if (k.startsWith(D.key + ':day:') && k.slice(-10) < lim) { const v = JSON.parse(localStorage.getItem(k) || '{}'); if (!(v.chk && v.chk.treino)) localStorage.removeItem(k); } }); } catch (e) {}
let lastDay = dKey(), lastMin = new Date().getMinutes();
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if ($('#player').classList.contains('on')) { keepAwake(true); rPlayer(); } else if (dKey() !== lastDay || tab === 'hoje') { lastDay = dKey(); render(); } });
setInterval(() => { const m = new Date().getMinutes(); if (m !== lastMin) { lastMin = m; if (tab === 'hoje' && !$('#sheet').classList.contains('on') && !$('#player').classList.contains('on') && !document.activeElement.matches('input,textarea,select')) rHoje(); } }, 15000);

go('hoje');
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
