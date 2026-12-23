// Bộ tổng hợp âm thanh nhỏ: tạo mọi âm thanh bằng code, không dùng file mẫu nào.
// Mọi thứ đều tất định: cùng một hạt giống (seed) luôn ra cùng một âm thanh.

export const SR = 44100;
const TAU = Math.PI * 2;

/** Số ngẫu nhiên có hạt giống (mulberry32). */
export function rng(seed = 1) {
  let a = seed >>> 0 || 1;
  const r = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (x, y) => x + (y - x) * r();
  r.int = (x, y) => Math.floor(x + (y - x + 1) * r());
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  r.chance = (p) => r() < p;
  r.seed = () => Math.floor(r() * 1e9) + 1;
  return r;
}

export const buf = (sec) => new Float32Array(Math.ceil(sec * SR));
export const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** "C4", "F#5", "Bb3" -> số MIDI */
export function midi(s) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(s);
  if (!m) throw new Error(`nốt lạ: ${s}`);
  return 12 * (+m[3] + 1) + STEP[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
export const hz = (s) => (typeof s === "number" ? s : mtof(midi(s)));

// ---- đường cong theo thời gian: hàm của t (giây, tính từ đầu tiếng) ----

const fnOf = (p) => (typeof p === "function" ? p : () => p);
/** Lên nhanh trong a giây rồi tắt dần theo hàm mũ, hằng số thời gian d. */
export const perc = (a, d) => (t) => (t < a ? t / a : Math.exp(-(t - a) / d));
/** Lên a, xuống d tới mức s, giữ tới hết `hold`, nhả trong r. */
export const adsr = (a, d, s, r, hold) => (t) => {
  if (t < a) return t / a;
  if (t < hold) return s + (1 - s) * Math.exp(-(t - a) / Math.max(d, 1e-4));
  const v = s + (1 - s) * Math.exp(-(hold - a) / Math.max(d, 1e-4));
  return v * Math.max(0, 1 - (t - hold) / r);
};
/** Nối thẳng các điểm [t, v]. */
export const line = (...pts) => (t) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) {
    const [t0, v0] = pts[i - 1], [t1, v1] = pts[i];
    return v0 + (v1 - v0) * ((t - t0) / (t1 - t0));
  }
  return pts[pts.length - 1][1];
};
/** Như line nhưng nối theo hàm mũ, hợp với tần số (mọi giá trị phải > 0). */
export const xline = (...pts) => {
  const l = line(...pts.map(([t, v]) => [t, Math.log(v)]));
  return (t) => Math.exp(l(t));
};
/** Trượt tần số từ f0 tới f1 trong `time` giây rồi giữ nguyên. */
export const slide = (f0, f1, time) => xline([0, f0], [time, f1]);
/** Hình chuông: 0 -> 1 -> 0 trong dur giây, đỉnh ở `peak` (0..1). */
export const bell = (dur, peak = 0.5) => (t) => {
  const u = t / dur;
  if (u <= 0 || u >= 1) return 0;
  return u < peak ? Math.sin((u / peak) * Math.PI / 2) ** 2 : Math.cos(((u - peak) / (1 - peak)) * Math.PI / 2) ** 2;
};

// ---- bộ lọc trạng thái (TPT SVF): tần số cắt có thể thay đổi theo thời gian ----

export function svf(type, fc, q = 0.707) {
  const f = fnOf(fc);
  let ic1 = 0, ic2 = 0, a1 = 0, a2 = 0, a3 = 0, n = 0;
  const k = 1 / q;
  return (x, t) => {
    if ((n++ & 15) === 0) {
      const c = Math.min(Math.max(f(t), 10), SR * 0.45), g = Math.tan((Math.PI * c) / SR);
      a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2;
    }
    const v3 = x - ic2, v1 = a1 * ic1 + a2 * v3, v2 = ic2 + a2 * ic1 + a3 * v3;
    ic1 = 2 * v1 - ic1; ic2 = 2 * v2 - ic2;
    return type === "lp" ? v2 : type === "bp" ? v1 : type === "hp" ? x - k * v1 - v2 : x - k * v1; // "notch"
  };
}

const blep = (t, dt) => {
  if (t < dt) { t /= dt; return t + t - t * t - 1; }
  if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
  return 0;
};

/**
 * Một tiếng: cộng vào `out`.
 * o: { at, dur, wave: sine|tri|saw|square|noise, f, amp, vol, duty, vib: [tốc độ Hz, nửa cung, trễ giây],
 *      fm: [tỉ lệ, độ sâu (số hoặc hàm)], lp, hp, bp, q, seed, crush: số mức, cycle: số mẫu }
 * cycle: tiếng ồn lặp lại đúng sau từng ấy mẫu (tính từ đầu đoạn), dùng cho âm nền lặp liền mạch.
 * f, amp, duty, lp, hp, bp có thể là số hoặc hàm của t.
 * Với noise: không có f là tiếng ồn trắng; có f là ồn kiểu máy 8-bit (đổi giá trị f lần mỗi giây).
 */
export function tone(out, o) {
  const at = Math.round((o.at ?? 0) * SR);
  if (at >= out.length) return;
  const n = Math.min(out.length - at, Math.ceil(o.dur * SR));
  const f = fnOf(o.f ?? 440), amp = fnOf(o.amp ?? 1), duty = fnOf(o.duty ?? 0.5), vol = o.vol ?? 1, wave = o.wave ?? "sine";
  const vib = o.vib, fm = o.fm, fmDepth = fm && fnOf(fm[1]), white = wave === "noise" && o.f == null;
  const filters = [];
  if (o.hp != null) filters.push(svf("hp", o.hp, o.hq ?? o.q ?? 0.707));
  if (o.lp != null) filters.push(svf("lp", o.lp, o.q ?? 0.707));
  if (o.bp != null) filters.push(svf("bp", o.bp, o.q ?? 1));
  const R = rng(o.seed ?? 7), tab = white && o.cycle ? noiseTable(o.seed ?? 7, o.cycle) : null;
  let ph = o.phase ?? 0, mph = 0, hold = 0, nv = R() * 2 - 1;
  // mờ dần 4 ms ở cuối (và 0,3 ms ở đầu) để tiếng bị cắt giữa chừng không kêu tách
  const fo = Math.min(Math.round(SR * 0.004), n >> 2), fi = Math.min(13, n >> 3);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let fr = white ? 0 : f(t);
    if (vib) fr *= 2 ** ((Math.sin(TAU * vib[0] * t) * vib[1] * Math.min(1, Math.max(0, (t - (vib[2] ?? 0)) / 0.08))) / 12);
    const dt = Math.min(fr / SR, 0.5);
    let s;
    switch (wave) {
      case "sine": s = fm ? Math.sin(TAU * ph + fmDepth(t) * Math.sin(TAU * mph)) : Math.sin(TAU * ph); break;
      case "tri": s = 1 - 4 * Math.abs(((ph + 0.25) % 1) - 0.5); break;
      case "saw": s = 2 * ph - 1 - blep(ph, dt); break;
      case "square": {
        const d = duty(t);
        s = (ph < d ? 1 : -1) + blep(ph, dt) - blep((ph - d + 1) % 1, dt);
        break;
      }
      case "noise":
        if (tab) s = tab[(at + i) % tab.length];
        else if (white) s = R() * 2 - 1;
        else { hold += dt; if (hold >= 1) { hold -= Math.floor(hold); nv = R() * 2 - 1; } s = nv; }
        break;
      default: throw new Error(`sóng lạ: ${wave}`);
    }
    if (o.crush) s = Math.round(s * o.crush) / o.crush;
    ph += dt; ph -= Math.floor(ph);
    if (fm) { mph += (fr * fm[0]) / SR; mph -= Math.floor(mph); }
    for (const fl of filters) s = fl(s, t);
    const edge = i < fi ? i / fi : i >= n - fo ? (n - i) / fo : 1;
    out[at + i] += s * amp(t) * vol * edge;
  }
}

const tables = new Map();
function noiseTable(seed, n) {
  const k = seed + ":" + n;
  if (!tables.has(k)) {
    const R = rng(seed), t = new Float32Array(n);
    for (let i = 0; i < n; i++) t[i] = R() * 2 - 1;
    if (tables.size > 40) tables.clear();
    tables.set(k, t);
  }
  return tables.get(k);
}

/** Tiếng kim loại hoặc chuông: các họa âm không đều, mỗi họa âm tắt dần riêng. */
export function partials(out, { at = 0, f, list, dur = 1, vol = 1, attack = 0.001, seed = 1 }) {
  for (const [ratio, a, d] of list) tone(out, { at, dur: Math.min(dur, d * 7), f: f * ratio, amp: perc(attack, d), vol: vol * a, phase: rng(seed + ratio * 1000)() });
}

/** Một hạt âm ngắn (dùng cho lách tách, đá vỡ, giọt mưa...). */
export function grain(out, { at, dur = 0.02, bp = 2000, q = 2, vol = 0.5, seed = 1, decay }) {
  tone(out, { at, dur, wave: "noise", bp, q, amp: perc(0.0005, decay ?? dur / 3), vol, seed });
}

// ---- xử lý cả đoạn ----

export function filter(b, type, fc, q) {
  const fl = svf(type, fc, q);
  for (let i = 0; i < b.length; i++) b[i] = fl(b[i], i / SR);
  return b;
}
/** Méo mềm, k càng lớn càng gắt. */
export function drive(b, k = 2) {
  const n = Math.tanh(k);
  for (let i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * k) / n;
  return b;
}
/** Tiếng vọng: trễ `time` giây, lặp lại với mức fb, mỗi lần tối hơn một chút. */
export function echo(b, time, fb = 0.35, mix = 0.35, damp = 0.35) {
  const d = Math.round(time * SR), line = new Float32Array(d);
  let lp = 0;
  for (let i = 0; i < b.length; i++) {
    const j = i % d, y = line[j];
    lp += (y - lp) * (1 - damp);
    line[j] = b[i] + lp * fb;
    b[i] += y * mix;
  }
  return b;
}
const COMBS = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], ALLS = [556, 441, 341, 225];
/** Vang phòng (kiểu Freeverb, một kênh). size 0..1: phòng nhỏ tới hang lớn. */
export function reverb(b, { mix = 0.25, size = 0.8, damp = 0.35, pre = 0.01 } = {}) {
  const fb = 0.7 + size * 0.28, pd = Math.max(1, Math.round(pre * SR)), wet = new Float32Array(b.length);
  const combs = COMBS.map((l) => ({ l: new Float32Array(Math.round(l * (0.8 + size * 0.5))), i: 0, s: 0 }));
  const alls = ALLS.map((l) => ({ l: new Float32Array(l), i: 0 }));
  for (let i = 0; i < b.length; i++) {
    const x = (i >= pd ? b[i - pd] : 0) * 0.015;
    let y = 0;
    for (const c of combs) {
      const o = c.l[c.i];
      c.s = o * (1 - damp) + c.s * damp;
      c.l[c.i] = x + c.s * fb;
      if (++c.i >= c.l.length) c.i = 0;
      y += o;
    }
    for (const a of alls) {
      const o = a.l[a.i];
      a.l[a.i] = y + o * 0.5;
      if (++a.i >= a.l.length) a.i = 0;
      y = o - y;
    }
    wet[i] = y;
  }
  for (let i = 0; i < b.length; i++) b[i] += wet[i] * mix;
  return b;
}
/** Giảm số mức và tần số lấy mẫu: âm thanh máy cũ. */
export function crush(b, levels = 16, hold = 1) {
  let v = 0;
  for (let i = 0; i < b.length; i++) {
    if (i % hold === 0) v = Math.round(b[i] * levels) / levels;
    b[i] = v;
  }
  return b;
}
export function reverse(b) { return b.reverse(); }
/** Cộng b vào out từ giây `at`, nhân `vol`. */
export function mixIn(out, b, at = 0, vol = 1) {
  const o = Math.round(at * SR);
  for (let i = 0; i < b.length && o + i < out.length; i++) if (o + i >= 0) out[o + i] += b[i] * vol;
  return out;
}
/** Nhân cả đoạn với một đường cong. */
export function shape(b, fn) {
  for (let i = 0; i < b.length; i++) b[i] *= fn(i / SR);
  return b;
}

// ---- lặp liền mạch ----

/**
 * Âm nền lặp: vẽ dài hơn X giây, rồi trộn đuôi chồng lên đầu để chỗ nối không nghe ra.
 * draw(b) vẽ vào đoạn dài L + X.
 */
export function seamless(L, draw, X = Math.min(1, L / 4)) {
  const n = Math.round(L * SR), x = Math.round(X * SR), b = new Float32Array(n + x);
  draw(b, L + X);
  const out = b.slice(0, n);
  for (let i = 0; i < x; i++) {
    const w = Math.sin(((i / x) * Math.PI) / 2);
    out[i] = b[i] * w + b[n + i] * Math.cos(((i / x) * Math.PI) / 2);
  }
  return out;
}
/**
 * Âm nền lặp tuyệt đối liền mạch: mọi thứ đều lặp đúng chu kỳ L. Vẽ hai chu kỳ rồi lấy chu kỳ thứ hai,
 * nên đuôi tiếng và tiếng vang của chu kỳ trước đã nằm sẵn ở đầu.
 * draw(b, k) với k = { L, dur, cycle, at(t, fn): gọi fn ở t và t + L, lfo(n, pha): dao động n vòng mỗi chu kỳ,
 * snap(f): làm tròn tần số cho vừa khít chu kỳ }. Âm nền kéo dài cả đoạn dùng { dur: k.dur, cycle: k.cycle }.
 */
export function cycle(L, draw, tail = 1.5) {
  const n = Math.round(L * SR), Lx = n / SR, b = new Float32Array(2 * n + Math.round(tail * SR));
  draw(b, {
    L: Lx, dur: b.length / SR, cycle: n,
    at: (t, fn) => { fn(t); fn(t + Lx); },
    lfo: (k, p = 0) => (t) => Math.sin(TAU * (k * t) / Lx + p),
    snap: (f) => Math.max(1, Math.round(f * Lx)) / Lx,
  });
  return b.slice(n, 2 * n);
}

/**
 * Nhạc lặp: chơi bản nhạc hai lần liền và lấy lần thứ hai, để đuôi nốt và tiếng vang của vòng trước
 * đã có sẵn ở đầu vòng sau. play(b, at) vẽ một vòng bắt đầu từ giây `at`. fx(b) xử lý cả đoạn (vang...).
 */
export function looped(L, play, fx) {
  const n = Math.round(L * SR), b = new Float32Array(n * 2 + Math.round(SR * 0.5));
  play(b, 0);
  play(b, n / SR);
  if (fx) fx(b);
  return b.slice(n, 2 * n);
}

/**
 * Hoàn thiện: bỏ lệch DC, cắt đuôi im lặng, làm mềm hai đầu, đưa âm lượng về cùng một mức nghe.
 * Âm lặp thì giữ nguyên độ dài để chỗ nối khớp.
 */
export function finish(b, { loop = false, gain = 1 } = {}) {
  // bỏ lệch DC
  let x1 = 0, y1 = 0;
  const R = 1 - (TAU * 20) / SR;
  if (loop) {
    let m = 0;
    for (const v of b) m += v;
    m /= b.length;
    for (let i = 0; i < b.length; i++) b[i] -= m;
  } else for (let i = 0; i < b.length; i++) { const x = b[i]; y1 = x - x1 + R * y1; x1 = x; b[i] = y1; }
  let peak = 0;
  for (const v of b) peak = Math.max(peak, Math.abs(v));
  if (!(peak > 0)) return b;
  if (!loop) {
    let end = b.length;
    while (end > 1 && Math.abs(b[end - 1]) < peak * 0.0015) end--;
    b = b.slice(0, Math.min(b.length, end + Math.round(SR * 0.01)));
    const fi = Math.min(b.length, Math.round(SR * 0.001)), fo = Math.min(b.length, Math.round(SR * 0.012));
    for (let i = 0; i < fi; i++) b[i] *= i / fi;
    for (let i = 0; i < fo; i++) b[b.length - 1 - i] *= i / fo;
  }
  // mức nghe: âm ngắn theo đoạn to nhất 50 ms, âm lặp theo trung bình cả đoạn
  const W = Math.round(SR * 0.05);
  let loud = 0;
  if (loop) { let s = 0; for (const v of b) s += v * v; loud = Math.sqrt(s / b.length); }
  else for (let i = 0; i < b.length; i += W >> 1) {
    let s = 0;
    const e = Math.min(b.length, i + W);
    for (let j = i; j < e; j++) s += b[j] * b[j];
    loud = Math.max(loud, Math.sqrt(s / W));
  }
  const want = (loop ? 0.17 : 0.34) * gain;
  const k = Math.min(want / loud, 0.94 / peak);
  for (let i = 0; i < b.length; i++) b[i] *= k;
  return b;
}

/** File WAV 16 bit một kênh. */
export function wav(b) {
  const v = new DataView(new ArrayBuffer(44 + b.length * 2)), str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, "RIFF"); v.setUint32(4, 36 + b.length * 2, true); str(8, "WAVE"); str(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, SR, true);
  v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, "data"); v.setUint32(40, b.length * 2, true);
  for (let i = 0; i < b.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, b[i])) * 32767, true);
  return new Uint8Array(v.buffer);
}

// ---- nhạc ----

/**
 * Đọc chuỗi nốt: mỗi từ là một ô (mặc định nốt móc kép). "." nghỉ, "-" ngân tiếp nốt trước,
 * "C4+E4+G4" là hợp âm. Trả về [{ t, len, notes }] theo số ô.
 */
export function parse(pat) {
  const ev = [];
  // "E5:3" là nốt dài 3 ô, ".:4" là nghỉ 4 ô
  const toks = pat.trim().split(/\s+/).flatMap((tok) => {
    const [x, n] = tok.split(":");
    return n ? [x, ...Array(+n - 1).fill(x === "." ? "." : "-")] : [x];
  });
  toks.forEach((tok, i) => {
    if (tok === ".") return;
    if (tok === "-") { if (ev.length) ev[ev.length - 1].len = i + 1 - ev[ev.length - 1].t; return; }
    ev.push({ t: i, len: 1, notes: tok.split("+").map(hz) });
  });
  ev.steps = toks.length;
  return ev;
}
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
/** số MIDI -> tên nốt */
export const nm = (m) => NAMES[m % 12] + (Math.floor(m / 12) - 1);
/** Chơi một chuỗi nốt bằng nhạc cụ inst(out, at, len, f, vel). step là độ dài mỗi ô tính bằng phách. */
export function play(out, { at = 0, bpm, step = 0.25, pat, inst, vel = 1, shift = 0 }) {
  const s = (60 / bpm) * step, k = 2 ** (shift / 12);
  for (const e of parse(pat)) for (const f of e.notes) inst(out, at + e.t * s, e.len * s, f * k, vel);
}

const QUAL = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], sus4: [0, 5, 7], sus2: [0, 2, 7], dim: [0, 3, 6], aug: [0, 4, 8], add9: [0, 4, 7, 14] };
/** "Am", "F", "Cmaj7", "G7", "Bb", "F#m" ở quãng tám `oct` -> các số MIDI */
export function chord(name, oct = 4) {
  const m = /^([A-G][#b]?)(.*)$/.exec(name), root = midi(m[1] + oct);
  if (!(m[2] in QUAL)) throw new Error(`hợp âm lạ: ${name}`);
  return QUAL[m[2]].map((i) => root + i);
}
