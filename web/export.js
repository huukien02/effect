// Render hiệu ứng và đóng gói file ngay trong trình duyệt: PNG, dải ngang, lưới, ZIP.

import { createFrame, clearFrame, createFx, noActor, composite } from "./pixelfx/core/index.js";

import chars from "./chars/index.js";

const MAX_STRIP = 16384; // rộng hơn mức này thì nhiều công cụ không mở được ảnh
const text = new TextEncoder();
const pause = () => new Promise((r) => setTimeout(r));

// Nhân vật có sẵn: "chars/samurai:run" là động tác run của samurai.
export const kits = chars.map((c) => ({ ...c, id: `chars/${c.id}`, anims: c.anims.map((a) => ({ ...a, src: `chars/${a.src}` })) }));
const kitById = new Map(kits.map((k) => [k.id, k]));

export function spriteName(id) {
  const [cat, rest] = id.split("/");
  return `spr_${cat === "player" ? "player_" : ""}${rest.replace(/\W/g, "_")}`;
}
export const loadFx = (id) => (id.includes(":") ? loadChar(id) : import(`./pixelfx/fx/${id}.js`));

const sheets = new Map();
function sheet(src) {
  if (!sheets.has(src)) {
    const job = (async () => {
      const img = new Image();
      img.src = new URL(`./${src}`, import.meta.url).href;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.width; c.height = img.height;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0);
      return { w: img.width, px: new Uint32Array(g.getImageData(0, 0, img.width, img.height).data.buffer) };
    })();
    job.catch(() => sheets.delete(src));
    sheets.set(src, job);
  }
  return sheets.get(src);
}
async function loadChar(key) {
  const [id, anim] = key.split(":"), ch = kitById.get(id), a = ch.anims.find((m) => m.id === anim), s = await sheet(a.src);
  return { char: a, sheet: s, meta: { fps: a.fps, loop: a.loop, duration: a.loop ? a.n / a.fps : (a.n - 1) / a.fps, bg: ch.bg, size: [a.w, a.h], origin: [a.ox, a.oy] } };
}
function stageChar({ char: a, sheet: s, meta }) {
  const w = Math.max(72, a.w + 20), h = Math.max(54, a.h + 20), left = Math.floor((w - a.w) / 2), top = h - 10 - a.h;
  let t = 0;
  const fx = { get t() { return t; }, update(dt) { t += dt; }, done: () => !a.loop && t >= meta.duration };
  const draw = (f) => {
    const k = Math.floor(t * a.fps + 1e-4), i = a.loop ? k % a.n : Math.min(k, a.n - 1);
    for (let y = 0; y < a.h; y++) {
      const from = (a.y + y) * s.w + i * a.w;
      f.color.set(s.px.subarray(from, from + a.w), (top + y) * w + left);
    }
  };
  return { fx, w, h, x: left + a.ox, y: top + a.oy, draw };
}

const isScreen = (m) => m.size[0] >= 320 && Math.abs(m.size[0] / m.size[1] - 16 / 9) < 0.05;

// Giống edgeFade trong tools/lib/fxlib.mjs: làm mờ ánh sáng ở mép để không lộ khung chữ nhật.
function edgeFade({ w, h, light: L }, E = 8) {
  for (let y = 0; y < h; y++) {
    const ey = Math.min(y, h - 1 - y);
    for (let x = 0; x < w; x++) {
      const e = Math.min(ey, x, w - 1 - x);
      if (e >= E) { x = w - 1 - E; continue; }
      const i = y * w + x, l = L[i];
      if (!(l & 0xffffff)) continue;
      const u = (e + 0.5) / E, k = u * u * (3 - 2 * u);
      L[i] = (l & 0xff000000) | Math.round((l & 255) * k) | (Math.round(((l >>> 8) & 255) * k) << 8) | (Math.round(((l >>> 16) & 255) * k) << 16);
    }
  }
}

// Hiệu ứng vốn vẽ lên cơ thể nhân vật: đưa vào một nhân vật vô hình để chỉ còn hiệu ứng. Xem noActor trong core/actor.js.
const BODY = { "lightning/electrified": "ghost", "status/burning": "ghost", "scifi/warp-in": "dot", "spawn/respawn-beam": "dot" };

/** Hiệu ứng sẵn sàng để chạy: { fx, w, h, x, y, draw(frame) }, gốc tọa độ ở (x, y). */
export function stage(mod, id, { palette } = {}) {
  if (mod.char) return stageChar(mod);
  const { size: [w, h], origin: [x, y], actor } = mod.meta;
  const fx = createFx(mod, { x, y, ...(palette ? { palette } : {}), ...(actor ? { actor: noActor(actor === 2 ? 2 : 1, BODY[id]) } : {}) });
  return { fx, w, h, x, y, draw: (f) => fx.draw(f) };
}

/** Các frame nền trong suốt: { w, h, fps, loop, origin, frames: [Uint32Array] }. */
export async function render(id, { fps, palette, trim = true, onProgress } = {}) {
  const mod = await loadFx(id), meta = mod.meta, { fx: inst, w, h, x: ox, y: oy, draw } = stage(mod, id, { palette });
  fps ||= meta.fps ?? 30;
  const D = meta.duration ?? 1;
  const n = Math.max(1, Math.round(D * fps) + (meta.loop ? 0 : 1));
  const f = createFrame(w, h), screen = isScreen(meta), frames = [];
  let last = performance.now();
  for (let i = 0; i < n; i++) {
    if (i) inst.update(1 / fps);
    draw(clearFrame(f));
    if (!screen && !mod.char) edgeFade(f);
    const px = new Uint32Array(w * h);
    composite(f, new Uint8ClampedArray(px.buffer), null);
    frames.push(px);
    if (performance.now() - last > 40) { onProgress?.(i / n); await pause(); last = performance.now(); }
  }
  const r = { id, name: spriteName(id), w, h, fps, loop: !!meta.loop, origin: [ox, oy], frames };
  return trim && !screen ? crop(r) : r;
}

// Cắt cùng một khung cho mọi frame, rồi dời origin theo để hiệu ứng không lệch chỗ.
function crop(r) {
  const { w, h } = r;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (const px of r.frames)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        if (px[y * w + x] >>> 24) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
  if (x1 < 0) return r;
  const W = x1 - x0 + 1, H = y1 - y0 + 1;
  const frames = r.frames.map((px) => {
    const out = new Uint32Array(W * H);
    for (let y = 0; y < H; y++) out.set(px.subarray((y + y0) * w + x0, (y + y0) * w + x0 + W), y * W);
    return out;
  });
  return { ...r, w: W, h: H, origin: [r.origin[0] - x0, r.origin[1] - y0], frames };
}

function tile(r, cols) {
  const { w, h, frames } = r, rows = Math.ceil(frames.length / cols), W = w * cols, out = new Uint32Array(W * h * rows);
  frames.forEach((px, i) => {
    const x = (i % cols) * w, y = Math.floor(i / cols) * h;
    for (let yy = 0; yy < h; yy++) out.set(px.subarray(yy * w, yy * w + w), (y + yy) * W + x);
  });
  return { w: W, h: h * rows, px: out };
}

const CRC = Uint32Array.from({ length: 256 }, (_, c) => {
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(...parts) {
  let c = -1;
  for (const p of parts) for (let i = 0; i < p.length; i++) c = CRC[(c ^ p[i]) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}

function join(parts) {
  const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

// Tự ghi PNG thay vì dùng canvas.toBlob: canvas giới hạn kích thước và làm sai màu ở pixel bán trong suốt.
async function png(w, h, px) {
  const src = new Uint8Array(px.buffer, px.byteOffset, px.byteLength), raw = new Uint8Array((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) raw.set(src.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  const data = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
  const head = new Uint8Array(13), dv = new DataView(head.buffer);
  dv.setUint32(0, w); dv.setUint32(4, h); head[8] = 8; head[9] = 6;
  const chunk = (type, body) => {
    const t = text.encode(type), a = new Uint8Array(4), b = new Uint8Array(4);
    new DataView(a.buffer).setUint32(0, body.length);
    new DataView(b.buffer).setUint32(0, crc32(t, body));
    return [a, t, body, b];
  };
  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  return join([sig, ...chunk("IHDR", head), ...chunk("IDAT", data), ...chunk("IEND", new Uint8Array(0))]);
}

/** ZIP không nén (PNG vốn đã nén). files: [{ name, data }] */
export function zip(files) {
  const body = [], dir = [], now = new Date();
  let at = 0, dirSize = 0;
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const { name, data } of files) {
    const nm = text.encode(name), bytes = typeof data === "string" ? text.encode(data) : data, crc = crc32(bytes);
    const L = new DataView(new ArrayBuffer(30)), C = new DataView(new ArrayBuffer(46));
    const common = (v, o) => {
      v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 6, time, true); v.setUint16(o + 8, date, true);
      v.setUint32(o + 10, crc, true); v.setUint32(o + 14, bytes.length, true); v.setUint32(o + 18, bytes.length, true); v.setUint16(o + 22, nm.length, true);
    };
    L.setUint32(0, 0x04034b50, true); common(L, 4);
    C.setUint32(0, 0x02014b50, true); C.setUint16(4, 20, true); common(C, 6); C.setUint32(42, at, true);
    body.push(new Uint8Array(L.buffer), nm, bytes);
    dir.push(new Uint8Array(C.buffer), nm);
    at += 30 + nm.length + bytes.length;
    dirSize += 46 + nm.length;
  }
  const E = new DataView(new ArrayBuffer(22));
  E.setUint32(0, 0x06054b50, true); E.setUint16(8, files.length, true); E.setUint16(10, files.length, true);
  E.setUint32(12, dirSize, true); E.setUint32(16, at, true);
  return new Blob([...body, ...dir, new Uint8Array(E.buffer)], { type: "application/zip" });
}

export function gml(r) {
  const s = r.name, speed = r.frames.length > 1 ? `\nsprite_set_speed(${s}, ${r.fps}, spritespeed_framespersecond);` : "";
  return `sprite_set_offset(${s}, ${r.origin[0]}, ${r.origin[1]});${speed}`;
}

/** Các file của một hiệu ứng. "strip" tự chuyển sang "frames" khi dải quá rộng. */
export async function pack(r, format) {
  const s = r.name, n = r.frames.length;
  if (format === "strip" && r.w * n > MAX_STRIP) format = "frames";
  if (format === "strip") {
    const t = tile(r, n);
    return { format, files: [{ name: n > 1 ? `${s}_strip${n}.png` : `${s}.png`, data: await png(t.w, t.h, t.px) }] };
  }
  if (format === "frames") {
    const files = [];
    for (let i = 0; i < n; i++) files.push({ name: `${s}/${s}_${String(i).padStart(3, "0")}.png`, data: await png(r.w, r.h, r.frames[i]) });
    return { format, files };
  }
  const cols = Math.min(n, Math.max(1, Math.ceil(Math.sqrt((n * r.h) / r.w)))), t = tile(r, cols), { w, h } = r;
  const json = {
    frames: r.frames.map((_, i) => ({
      filename: `${s} ${i}`, frame: { x: (i % cols) * w, y: Math.floor(i / cols) * h, w, h }, rotated: false, trimmed: false,
      spriteSourceSize: { x: 0, y: 0, w, h }, sourceSize: { w, h }, duration: Math.round(1000 / r.fps),
    })),
    meta: {
      app: "https://github.com/patch-gg/pixelfx", version: "1", image: `${s}.png`, format: "RGBA8888", size: { w: t.w, h: t.h }, scale: "1",
      frameTags: [{ name: s, from: 0, to: n - 1, direction: "forward" }],
      pixelfx: { id: r.id, fps: r.fps, loop: r.loop, frames: n, frameSize: [w, h], pivot: r.origin, columns: cols },
    },
  };
  return { format, files: [{ name: `${s}.png`, data: await png(t.w, t.h, t.px) }, { name: `${s}.json`, data: JSON.stringify(json, null, 1) }] };
}

export function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
