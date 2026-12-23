// Nhạc cụ, trống và các mảnh âm thanh dùng chung.
import { SR, rng, buf, tone, partials, grain, perc, adsr, slide, xline, line, bell, parse, chord, nm, mixIn, echo, reverb, looped, hz } from "./synth.js";

// ---- nhạc cụ: inst(out, at, len, f, vel) ----

export const lead = ({ duty = 0.25, vol = 0.2, vib = 5, lp = 6000, rel = 0.06 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: len + rel, wave: "square", duty, f, vib: [vib, 0.25, 0.12], lp, amp: adsr(0.004, 0.12, 0.55, rel, len), vol: vol * v });
export const sawLead = ({ vol = 0.16, lp = 2600, vib = 5.5 } = {}) => (out, at, len, f, v = 1) => {
  for (const d of [-0.06, 0.06]) tone(out, { at, dur: len + 0.08, wave: "saw", f: f * 2 ** (d / 12), vib: [vib, 0.2, 0.15], lp, q: 0.9, amp: adsr(0.006, 0.15, 0.6, 0.08, len), vol: vol * v });
};
export const flute = ({ vol = 0.24 } = {}) => (out, at, len, f, v = 1) => {
  tone(out, { at, dur: len + 0.1, wave: "tri", f, vib: [5, 0.18, 0.15], amp: adsr(0.03, 0.2, 0.75, 0.1, len), vol: vol * v });
  tone(out, { at, dur: len + 0.1, wave: "noise", bp: f * 2, q: 3, amp: adsr(0.03, 0.08, 0.3, 0.1, len), vol: 0.05 * v, seed: Math.round(f * 7 + at * 100) });
};
export const triBass = ({ vol = 0.5 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: len + 0.03, wave: "tri", f, amp: adsr(0.002, 0.1, 0.75, 0.03, len * 0.92), vol: vol * v });
export const pulseBass = ({ vol = 0.26, lp = 900, duty = 0.5 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: len + 0.03, wave: "square", duty, f, lp: (t) => lp * (1 + 2 * Math.exp(-t / 0.05)), amp: adsr(0.002, 0.1, 0.7, 0.03, len * 0.9), vol: vol * v });
export const sawBass = ({ vol = 0.3, lp = 700 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: len + 0.04, wave: "saw", f, lp: (t) => lp * (1 + 3 * Math.exp(-t / 0.06)), q: 1.2, amp: adsr(0.002, 0.12, 0.7, 0.04, len * 0.9), vol: vol * v });
export const arp = ({ duty = 0.125, vol = 0.09, decay = 0.07, lp = 4500 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: decay * 6, wave: "square", duty, f, lp, amp: perc(0.001, decay), vol: vol * v });
export const pluck = ({ vol = 0.16, decay = 0.18 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: decay * 6, wave: "saw", f, lp: (t) => 600 + 4000 * Math.exp(-t / (decay * 0.5)), amp: perc(0.001, decay), vol: vol * v });
export const pad = ({ vol = 0.06, lp = 1300, att = 0.3, rel = 0.6 } = {}) => (out, at, len, f, v = 1) => {
  for (const d of [-0.09, 0, 0.1]) tone(out, { at, dur: len + rel, wave: "saw", f: f * 2 ** (d / 12), lp, amp: adsr(att, 0.6, 0.85, rel, len), vol: vol * v, phase: (d + 1) * 0.37 });
};
export const bellI = ({ vol = 0.2, decay = 0.6, ratio = 3.5, depth = 2.2 } = {}) => (out, at, len, f, v = 1) =>
  tone(out, { at, dur: decay * 5, f, fm: [ratio, (t) => depth * Math.exp(-t / (decay * 0.4))], amp: perc(0.002, decay), vol: vol * v });
export const epiano = ({ vol = 0.2 } = {}) => (out, at, len, f, v = 1) => {
  tone(out, { at, dur: len + 0.4, f, fm: [1, (t) => 1.6 * Math.exp(-t / 0.25)], amp: adsr(0.002, 0.7, 0.35, 0.3, len), vol: vol * v });
  tone(out, { at, dur: 0.8, f: f * 4, amp: perc(0.001, 0.08), vol: 0.03 * v });
};
export const musicBox = ({ vol = 0.2 } = {}) => (out, at, len, f, v = 1) => {
  tone(out, { at, dur: 2.5, f, amp: perc(0.001, 0.7), vol: vol * v });
  tone(out, { at, dur: 1, f: f * 3.01, amp: perc(0.001, 0.15), vol: vol * 0.25 * v });
  tone(out, { at, dur: 0.4, f: f * 6.2, amp: perc(0.0005, 0.03), vol: vol * 0.15 * v });
};
export const brass = ({ vol = 0.16, lp = 2200 } = {}) => (out, at, len, f, v = 1) => {
  for (const d of [-0.05, 0.05]) tone(out, { at, dur: len + 0.12, wave: "saw", f: f * 2 ** (d / 12), vib: [5, 0.15, 0.2], lp: xline([0, 300], [0.07, lp], [0.3, lp * 0.7]), amp: adsr(0.025, 0.25, 0.75, 0.12, len), vol: vol * v });
};

// ---- trống ----

export function kick(out, at, v = 1) {
  tone(out, { at, dur: 0.4, f: slide(160, 45, 0.09), amp: perc(0.001, 0.13), vol: 0.9 * v });
  tone(out, { at, dur: 0.01, wave: "noise", hp: 1500, amp: perc(0.0002, 0.002), vol: 0.4 * v, seed: 11 });
}
export function snare(out, at, v = 1) {
  tone(out, { at, dur: 0.25, wave: "noise", hp: 1200, lp: 9000, amp: perc(0.001, 0.07), vol: 0.5 * v, seed: Math.round(at * 997) });
  tone(out, { at, dur: 0.12, f: slide(240, 170, 0.04), amp: perc(0.001, 0.04), vol: 0.45 * v });
}
export function hat(out, at, v = 1) {
  tone(out, { at, dur: 0.06, wave: "noise", hp: 7500, amp: perc(0.0005, 0.014), vol: 0.22 * v, seed: Math.round(at * 991) });
}
export function ohat(out, at, v = 1) {
  tone(out, { at, dur: 0.4, wave: "noise", hp: 6500, amp: perc(0.001, 0.09), vol: 0.17 * v, seed: Math.round(at * 983) });
}
export function clap(out, at, v = 1) {
  for (const [d, k] of [[0, 0.7], [0.011, 0.8], [0.022, 1]]) tone(out, { at: at + d, dur: d === 0.022 ? 0.2 : 0.012, wave: "noise", bp: 1400, q: 1.1, amp: perc(0.0005, d === 0.022 ? 0.05 : 0.004), vol: 0.6 * k * v, seed: Math.round(at * 977 + d * 1e4) });
}
export function tom(out, at, v = 1, f = 110) {
  tone(out, { at, dur: 0.5, f: slide(f * 1.6, f, 0.05), amp: perc(0.001, 0.16), vol: 0.6 * v });
  tone(out, { at, dur: 0.05, wave: "noise", lp: 2000, amp: perc(0.0005, 0.01), vol: 0.2 * v, seed: 5 });
}
export function crash(out, at, v = 1) {
  tone(out, { at, dur: 1.6, wave: "noise", hp: 4000, amp: perc(0.002, 0.45), vol: 0.17 * v, seed: Math.round(at * 971) });
  tone(out, { at, dur: 1.2, wave: "noise", bp: 5200, q: 1.5, amp: perc(0.002, 0.3), vol: 0.1 * v, seed: 77 });
}
// trống 8-bit
export function chipKick(out, at, v = 1) { tone(out, { at, dur: 0.15, wave: "square", f: slide(220, 40, 0.06), amp: perc(0.001, 0.05), vol: 0.45 * v }); }
export function chipSnare(out, at, v = 1) { tone(out, { at, dur: 0.2, wave: "noise", f: slide(9000, 3000, 0.1), amp: perc(0.001, 0.06), vol: 0.35 * v, seed: 3 }); }
export function chipHat(out, at, v = 1) { tone(out, { at, dur: 0.05, wave: "noise", f: 16000, hp: 5000, amp: perc(0.0005, 0.012), vol: 0.25 * v, seed: 9 }); }

const KIT = { k: kick, s: snare, h: hat, o: ohat, c: clap, t: (o, a, v) => tom(o, a, v, 120), T: (o, a, v) => tom(o, a, v, 80), x: crash, K: chipKick, S: chipSnare, H: chipHat };
/** "k . h . s . h ." : k trống cái, s trống lẫy, h hi-hat, o hi-hat mở, c vỗ tay, t/T trống tom, x chũm chọe; K S H bản 8-bit. */
export function drums(out, { at = 0, bpm, step = 0.25, pat, vel = 1 }) {
  const s = (60 / bpm) * step;
  pat.trim().split(/\s+/).forEach((tok, i) => {
    if (tok === "." || tok === "-") return;
    for (const c of tok.split("+")) {
      const acc = c.endsWith("!") ? 1.25 : c.endsWith("?") ? 0.55 : 1, k = c.replace(/[!?]$/, "");
      if (!KIT[k]) throw new Error(`trống lạ: ${c}`);
      KIT[k](out, at + i * s, vel * acc);
    }
  });
}

// ---- tạo chuỗi nốt từ hợp âm (mỗi hợp âm một ô nhịp 16 ô) ----

const rep = (s, n) => Array(n).fill(s).join(" ");
export { rep };
/** Bè trầm: "8" nốt móc đơn đổi quãng tám, "4" nốt đen, "15" gốc và quãng năm, "16" móc kép, "2" nốt trắng, "1" nốt tròn. */
export function bassOf(chords, style = "8", oct = 2) {
  return chords.map((c) => {
    const [r, , f5] = chord(c, oct), R = nm(r), O = nm(r + 12), F = nm(f5);
    switch (style) {
      case "1": return `${R}:16`;
      case "2": return `${R}:8 ${R}:6 ${F}:2`;
      case "4": return `${R}:3 . ${R}:3 . ${F}:3 . ${R}:3 .`;
      case "15": return `${R}:2 . . ${F}:2 . . ${R}:2 . ${O}:2 ${F}:2 .`;
      case "16": return rep(R, 12) + ` ${O} ${R} ${O} ${R}`;
      case "drive": return `${R} ${R} ${O} ${R} ${R} ${O} ${R} ${R} ${F} ${F} ${O} ${F} ${R} ${R} ${O} ${R}`;
      default: return `${R} . ${O} . ${R} . ${O} . ${R} . ${O} . ${F} . ${O} .`;
    }
  }).join(" ");
}
/** Rải hợp âm 16 nốt mỗi ô nhịp. kind: up, updown, alberti, wide */
export function arpOf(chords, kind = "up", oct = 4) {
  return chords.map((c) => {
    const n = chord(c, oct), ext = [...n, n[0] + 12, n[1] + 12];
    let seq;
    if (kind === "updown") seq = [...ext.slice(0, 4), ...ext.slice(0, 4).reverse()];
    else if (kind === "alberti") seq = [n[0], n[2], n[1], n[2]];
    else if (kind === "wide") seq = [n[0] - 12, n[0], n[2], n[1] + 12];
    else seq = ext.slice(0, 4);
    return Array.from({ length: 16 }, (_, i) => nm(seq[i % seq.length])).join(" ");
  }).join(" ");
}
/** Hợp âm ngân cả ô nhịp. */
export const padOf = (chords, oct = 4) => chords.map((c) => `${chord(c, oct).map(nm).join("+")}:16`).join(" ");

/**
 * Một bản nhạc lặp. parts: [{ pat, inst, step, fx }], drums: chuỗi trống (tự lặp lại cho đủ),
 * bars: số ô nhịp 4/4. Bè nào ngắn hơn bản nhạc sẽ tự lặp lại.
 */
export function song({ bpm, bars, parts, beat, beatVel = 1, master }) {
  const steps = bars * 16, L = (bars * 4 * 60) / bpm, sec = (60 / bpm) / 4;
  const fill = (pat, name) => {
    const n = parse(pat).steps;
    if (steps % n) throw new Error(`${name}: ${n} ô, không chia hết ${steps}`);
    return rep(pat, steps / n);
  };
  // chơi hai vòng liền rồi lấy vòng thứ hai: đuôi nốt và tiếng vang của vòng trước đã nằm sẵn ở đầu vòng
  const n = Math.round(L * SR), b = new Float32Array(2 * n + SR);
  for (const [i, p] of parts.entries()) {
    const pat = fill(p.pat, `bè ${i + 1}`), tmp = new Float32Array(b.length), s = sec * 4 * (p.step ?? 0.25);
    for (const at of [0, L]) for (const e of parse(pat)) for (const f of e.notes) p.inst(tmp, at + e.t * s, e.len * s, f * 2 ** ((p.shift ?? 0) / 12), 1);
    if (p.fx) p.fx(tmp);
    mixIn(b, tmp);
  }
  if (beat) {
    const k = beat.trim().split(/\s+/).length;
    if (steps % k) throw new Error(`trống: ${k} ô, không chia hết ${steps}`);
    const full = rep(beat, steps / k), tmp = new Float32Array(b.length);
    for (const at of [0, L]) drums(tmp, { at, bpm, pat: full, vel: beatVel });
    if (beat.fx) beat.fx(tmp);
    mixIn(b, tmp);
  }
  if (master) master(b);
  return b.slice(n, 2 * n);
}

// ---- mảnh hiệu ứng dùng chung ----

/** Tiếng gió vụt: ồn lọc dải, tần số đi lên rồi xuống. */
export function whoosh(b, { at = 0, dur = 0.25, lo = 500, hi = 3000, q = 1.3, vol = 1, peak = 0.45, seed = 1 }) {
  const env = bell(dur, peak);
  tone(b, { at, dur, wave: "noise", bp: (t) => lo * (hi / lo) ** env(t), q, amp: (t) => env(t) ** 1.4, vol, seed });
  tone(b, { at, dur, wave: "noise", hp: (t) => lo * 2 * (hi / lo) ** env(t), amp: (t) => env(t) ** 2, vol: vol * 0.25, seed: seed + 1 });
}
/** Kim loại va chạm. */
export function clang(b, { at = 0, f = 520, vol = 1, decay = 1, seed = 1 }) {
  partials(b, { at, f, vol, seed, list: [[1, 1, 0.45 * decay], [2.76, 0.6, 0.28 * decay], [5.4, 0.42, 0.16 * decay], [8.93, 0.25, 0.09 * decay], [1.51, 0.35, 0.22 * decay], [3.93, 0.3, 0.12 * decay]] });
  tone(b, { at, dur: 0.02, wave: "noise", hp: 3000, amp: perc(0.0002, 0.003), vol: vol * 0.7, seed });
}
/** Tiếng "keng" sắc khi lưỡi kiếm lướt. */
export function shing(b, { at = 0, f = 3200, vol = 0.5, decay = 0.12, seed = 1 }) {
  partials(b, { at, f, vol, seed, attack: 0.004, list: [[1, 1, decay], [1.33, 0.7, decay * 0.8], [1.79, 0.5, decay * 0.6], [2.41, 0.35, decay * 0.5]] });
}
/** Gỗ gõ. */
export function knock(b, { at = 0, f = 300, vol = 1, seed = 1 }) {
  partials(b, { at, f, vol, seed, list: [[1, 1, 0.05], [2.3, 0.5, 0.03], [3.9, 0.3, 0.02], [6.1, 0.15, 0.012]] });
  tone(b, { at, dur: 0.03, wave: "noise", bp: 1100, q: 1.2, amp: perc(0.0003, 0.008), vol: vol * 0.6, seed });
}
/** Cú thụi trầm. */
export function thump(b, { at = 0, f0 = 150, f1 = 45, time = 0.08, decay = 0.08, vol = 1, noise = 0.6, lp = 3000, seed = 1 }) {
  tone(b, { at, dur: decay * 6, f: slide(f0, f1, time), amp: perc(0.001, decay), vol });
  if (noise) tone(b, { at, dur: 0.15, wave: "noise", lp: slide(lp, 400, 0.06), amp: perc(0.0005, 0.025), vol: noise * vol, seed });
}
/** Vụ nổ. size 0..1 */
export function boom(b, { at = 0, size = 0.6, seed = 1, bright = 1 }) {
  const R = rng(seed), d = 0.15 + size * 0.5;
  tone(b, { at, dur: d * 6, wave: "noise", lp: xline([0, 3500 * bright], [0.08, 1600 * bright], [d * 4, 110]), amp: perc(0.003, d), vol: 1, seed: R.seed() });
  tone(b, { at, dur: d * 4, f: slide(90 - size * 30, 28, 0.2 + size * 0.4), amp: perc(0.002, d * 0.8), vol: 1.1 });
  for (let i = 0; i < 10 + size * 40; i++) {
    const t = R.range(0.02, 0.3 + size * 1.2) ** 1.4;
    grain(b, { at: at + t, dur: R.range(0.004, 0.02), bp: R.range(1200, 5000), q: 1.5, vol: R.range(0.1, 0.45) * Math.exp(-t * 1.5) * bright, seed: R.seed() });
  }
}
/** Bong bóng nổi: âm sin trượt lên rất nhanh. */
export function bubble(b, { at = 0, f = 500, vol = 0.4, len = 0.04 }) {
  tone(b, { at, dur: len * 3, f: slide(f, f * 2.2, len), amp: perc(0.002, len * 0.6), vol });
}
/** Chim hót: một tiếng líu. */
export function chirp(b, { at = 0, f0 = 2600, f1 = 4200, len = 0.06, vol = 0.3 }) {
  tone(b, { at, dur: len * 1.3, f: xline([0, f0], [len * 0.6, f1], [len, f0 * 0.9]), amp: bell(len, 0.3), vol });
}
/** Nốt chuông. */
export function ding(b, { at = 0, f, vol = 0.4, decay = 0.4, ratio = 3.5, depth = 1.5 }) {
  tone(b, { at, dur: decay * 6, f: hz(f), fm: [ratio, (t) => depth * Math.exp(-t / (decay * 0.3))], amp: perc(0.001, decay), vol });
}
/** Một chuỗi nốt nhanh, mỗi nốt cách nhau `gap` giây. */
export function run(b, notes, { at = 0, gap = 0.06, inst }) {
  notes.forEach((n, i) => inst(b, at + i * gap, gap, hz(n), 1));
}

export { SR, rng, buf, tone, partials, grain, perc, adsr, slide, xline, line, bell, echo, reverb, mixIn };
