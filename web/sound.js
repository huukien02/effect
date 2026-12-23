// Phần âm thanh của trang: tạo âm trong worker, phát thử, vẽ hình sóng và xuất WAV.
import { SOUNDS, SOUND_CATS } from "./sfx/all.js";
import { wav, SR } from "./sfx/synth.js";
import PEAKS from "./sfx/peaks.js";

export { SOUND_CATS };
const PREFIX = { "sfx-amb": "amb_", "sfx-music": "mus_" };
/** Tên file theo kiểu GameMaker: snd_ cho hiệu ứng âm, amb_ cho âm nền, mus_ cho nhạc. */
export const fileName = (e) => `${PREFIX[e.cat] ?? "snd_"}${e.key.replace(/-/g, "_")}.wav`;
export const soundEntries = SOUNDS.map((s) => ({ id: s.id, cat: s.cat, key: s.key, name: s.name, desc: s.desc, tags: s.tags, loop: s.loop, snd: true, palette: null }));
export const duration = (e) => PEAKS[e.id]?.d ?? e.dur;

// ---- tạo âm: tối đa 2 worker, việc cần nghe ngay được làm trước ----

const MAX_CACHED = 12e6; // số mẫu giữ lại (~48 MB)
const cache = new Map(), jobs = new Map(), queue = [], pool = [];
let cached = 0, direct = null;
function spawn() {
  try {
    const w = new Worker(new URL("./sfx/worker.js", import.meta.url), { type: "module" });
    w.onmessage = ({ data }) => finish(w, data.id, data.b, data.error);
    w.onerror = (ev) => { ev.preventDefault(); w.broken = true; const id = w.job; w.job = null; if (id) inline(id); pump(); };
    return w;
  } catch { return null; }
}
// trình duyệt không chạy được worker dạng module: tạo ngay trên trang
async function inline(id) {
  direct ??= import("./sfx/all.js");
  const { render } = await direct, s = SOUNDS.find((x) => x.id === id);
  try { finish(null, id, render(s)); } catch (err) { finish(null, id, null, String(err)); }
}
function pump() {
  while (queue.length) {
    let w = pool.find((x) => !x.job && !x.broken);
    if (!w && pool.filter((x) => !x.broken).length < Math.min(2, navigator.hardwareConcurrency || 2)) { w = spawn(); if (w) pool.push(w); }
    if (!w) { if (!pool.some((x) => !x.broken)) inline(queue.shift()); else return; continue; }
    w.job = queue.shift();
    w.postMessage({ id: w.job });
  }
}
function finish(w, id, b, error) {
  if (w) w.job = null;
  const j = jobs.get(id);
  jobs.delete(id);
  if (error || !b) j?.reject(new Error(error || "không tạo được"));
  else {
    cache.set(id, b);
    cached += b.length;
    for (const [k, v] of cache) { if (cached <= MAX_CACHED || k === id || k === now?.id) continue; cache.delete(k); cached -= v.length; }
    j?.resolve(b);
  }
  pump();
}
/** Mẫu âm của một âm thanh (Float32Array, 44100 Hz). urgent: làm trước các việc khác. */
export function samples(id, urgent = false) {
  if (cache.has(id)) { const b = cache.get(id); cache.delete(id); cache.set(id, b); return Promise.resolve(b); }
  let j = jobs.get(id);
  if (!j) {
    j = {};
    j.promise = new Promise((res, rej) => { j.resolve = res; j.reject = rej; });
    jobs.set(id, j);
    urgent ? queue.unshift(id) : queue.push(id);
    pump();
  } else if (urgent && queue.includes(id)) { queue.splice(queue.indexOf(id), 1); queue.unshift(id); }
  return j.promise;
}
export const wavOf = async (e) => wav(await samples(e.id, true));

// ---- hình sóng ----

const COLOR = {
  "sfx-hit": "#ff8a5c", "sfx-swing": "#9ad1ff", "sfx-shoot": "#ff6fc4", "sfx-boom": "#ffb23e", "sfx-magic": "#b69bff",
  "sfx-pickup": "#ffd84d", "sfx-ui": "#7dd3fc", "sfx-move": "#6ee7b7", "sfx-hurt": "#ff7676", "sfx-monster": "#a3e635",
  "sfx-jingle": "#f9a8d4", "sfx-amb": "#5eead4", "sfx-music": "#c4b5fd",
};
const COLS = 40;
// cùng cách tính với tools/build-sfx.mjs: mức trung bình (RMS) từng cột
function peaksOf(b) {
  const n = b.length, rms = [];
  let p = "";
  for (let c = 0; c < COLS; c++) {
    let m = 0;
    const i0 = Math.floor((c * n) / COLS), e = Math.floor(((c + 1) * n) / COLS);
    for (let i = i0; i < e; i++) m += b[i] * b[i];
    rms.push(Math.sqrt(m / Math.max(1, e - i0)));
  }
  const top = Math.max(...rms) || 1;
  for (const r of rms) p += Math.round((r / top) ** 0.6 * 35).toString(36);
  return p;
}
/** Vẽ hình sóng lên canvas 160×120 của ô. progress 0..1: phần đã phát sáng lên. */
export function paint(canvas, e, progress = -1) {
  const g = canvas.getContext("2d"), W = canvas.width, H = canvas.height, mid = H / 2, col = COLOR[e.cat] ?? "#ff8a3d";
  g.fillStyle = "#15131d";
  g.fillRect(0, 0, W, H);
  const p = PEAKS[e.id]?.p ?? e.peaks;
  if (!p) {
    g.fillStyle = "#3a3450";
    for (let x = 4; x < W - 4; x += 4) g.fillRect(x, mid, 2, 2);
    if (!e.wanted) { e.wanted = true; samples(e.id).then((b) => { e.peaks = peaksOf(b); e.dur = b.length / SR; paint(canvas, e, progress); }, () => {}); }
    return;
  }
  const bw = W / COLS;
  for (let c = 0; c < COLS; c++) {
    const v = parseInt(p[c], 36) / 35, h = Math.max(1, Math.round(v * (H * 0.34))), x = Math.round(c * bw + 1);
    g.fillStyle = progress >= 0 && (c + 0.5) / COLS <= progress ? "#ffffff" : col;
    g.globalAlpha = progress >= 0 && (c + 0.5) / COLS > progress ? 0.55 : 1;
    g.fillRect(x, mid - h, Math.max(1, Math.round(bw) - 1), h * 2);
  }
  g.globalAlpha = 1;
}

// ---- nghe thử: mỗi lúc chỉ phát một âm ----

let ctx = null, now = null;
export function stop() {
  if (!now) return;
  const n = now;
  now = null;
  try { n.src?.stop(); } catch { /* chưa phát */ }
  n.card.classList.remove("playing", "loading");
  n.card.querySelector(".open").setAttribute("aria-pressed", "false");
  paint(n.canvas, n.e);
}
/** Bấm vào ô: phát, bấm lại thì dừng. Âm lặp phát mãi tới khi dừng. */
export async function toggle(e, card) {
  if (now?.e === e) return stop();
  stop();
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  const n = { e, card, canvas: card.querySelector("canvas"), id: e.id };
  now = n;
  card.classList.add("loading");
  card.querySelector(".open").setAttribute("aria-pressed", "true");
  let b;
  try { b = await samples(e.id, true); } catch (err) { console.error(err); if (now === n) stop(); return; }
  if (now !== n) return;
  const ab = ctx.createBuffer(1, b.length, SR);
  ab.copyToChannel(b, 0);
  const src = ctx.createBufferSource();
  src.buffer = ab;
  src.loop = e.loop;
  src.connect(ctx.destination);
  src.onended = () => { if (now === n) stop(); };
  src.start();
  Object.assign(n, { src, t0: ctx.currentTime, dur: b.length / SR });
  card.classList.replace("loading", "playing");
  const tick = () => {
    if (now !== n) return;
    const t = (ctx.currentTime - n.t0) / n.dur;
    paint(n.canvas, e, e.loop ? t % 1 : Math.min(1, t));
    requestAnimationFrame(tick);
  };
  tick();
}
export const playing = (e) => now?.e === e;
