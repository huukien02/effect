// Âm nền môi trường và nhạc nền: tất cả lặp liền mạch, đặt loop trong GameMaker là chạy mãi.
import { def } from "./list.js";
import { tone, partials, grain, perc, slide, xline, bell, drive, echo, reverb, filter, cycle, hz } from "./synth.js";
import { thump, bubble, chirp, song, bassOf, arpOf, padOf, lead, sawLead, flute, triBass, pulseBass, sawBass, arp, pluck, pad, bellI, epiano, musicBox, brass } from "./inst.js";

/** Âm nền lặp. draw(b, k, R) */
const amb = (key, name, desc, tags, L, draw) => def("amb", key, name, desc, tags, (R) => cycle(L, (b, k) => draw(b, k, R)), { loop: true });
/** Tiếng ồn kéo dài cả đoạn, lặp đúng chu kỳ. */
const bed = (b, k, o) => tone(b, { dur: k.dur, wave: "noise", cycle: k.cycle, ...o });

// ---------- Môi trường ----------

function rain(b, k, R, heavy = 1) {
  bed(b, k, { hp: 500, lp: 7000, vol: 0.35 * heavy, seed: R.seed() });
  bed(b, k, { lp: 900, vol: 0.22 * heavy, seed: R.seed() });
  for (let i = 0; i < k.L * 110 * heavy; i++) {
    const t = R.range(0, k.L), s = R.seed(), f = R.range(1500, 7000), d = R.range(0.006, 0.02), v = R.range(0.03, 0.16) * (R.chance(0.1) ? 2.5 : 1);
    k.at(t, (x) => grain(b, { at: x, dur: d, bp: f, q: 2.5, vol: v, seed: s }));
  }
  for (let i = 0; i < k.L * 3; i++) {
    const t = R.range(0, k.L), f = R.range(1800, 3200), v = R.range(0.04, 0.1);
    k.at(t, (x) => tone(b, { at: x, dur: 0.06, f: slide(f, f * 0.6, 0.02), amp: perc(0.001, 0.012), vol: v }));
  }
}
amb("rain", "Mưa", "Mưa rơi đều, lộp độp trên lá.", ["rain", "mua", "weather"], 8, (b, k, R) => {
  rain(b, k, R);
  reverb(b, { mix: 0.12, size: 0.5 });
});

amb("storm", "Mưa giông", "Mưa nặng hạt, sấm rền từng hồi.", ["storm", "thunder", "mua giong", "set"], 12, (b, k, R) => {
  rain(b, k, R, 1.5);
  for (const [t0, size] of [[R.range(2, 3.5), 1], [R.range(8, 9.5), 0.6]]) {
    const s = R.seed();
    k.at(t0, (x) => {
      tone(b, { at: x, dur: 0.1, wave: "noise", hp: 700, amp: perc(0.001, 0.02), vol: 0.8 * size, seed: s });
      tone(b, { at: x, dur: 5, wave: "noise", lp: xline([0, 1100], [3, 90]), amp: (t) => (t < 0.12 ? t / 0.12 : Math.exp(-(t - 0.12) / 1.1)) * (0.75 + 0.25 * Math.sin(t * 9)), vol: 1.3 * size, seed: s + 1 });
    });
  }
  reverb(b, { mix: 0.18, size: 0.75 });
});

amb("wind", "Gió", "Gió thổi từng cơn, có tiếng rít nhẹ.", ["wind", "gio", "breeze", "desert"], 10, (b, k, R) => {
  const g1 = k.lfo(2, 1), g2 = k.lfo(5, 2), g = (t) => 0.55 + 0.25 * g1(t) + 0.2 * g2(t);
  bed(b, k, { bp: (t) => 350 * 2 ** (g(t) * 1.4), q: 0.9, amp: g, vol: 0.9, seed: R.seed() });
  bed(b, k, { bp: (t) => 1000 * 2 ** g(t), q: 10, amp: (t) => g(t) ** 2, vol: 0.6, seed: R.seed() });
  bed(b, k, { lp: 140, amp: g, vol: 0.5, seed: R.seed() });
});

amb("campfire", "Lửa trại", "Lửa cháy tí tách, thỉnh thoảng nổ lép bép.", ["fire", "campfire", "lua trai", "crackle"], 8, (b, k, R) => {
  const f1 = k.lfo(7), f2 = k.lfo(3);
  bed(b, k, { lp: 350, amp: (t) => 0.8 + 0.2 * f1(t) * f2(t), vol: 0.7, seed: R.seed() });
  bed(b, k, { bp: 1000, q: 0.7, vol: 0.12, seed: R.seed() });
  for (let i = 0; i < k.L * 70; i++) {
    const t = R.range(0, k.L), s = R.seed(), f = R.range(1500, 6500), d = R.range(0.002, 0.008), v = R() ** 3 * 0.6 + 0.03;
    k.at(t, (x) => grain(b, { at: x, dur: d, bp: f, q: 1.3, vol: v, seed: s }));
  }
  for (let i = 0; i < k.L * 1.2; i++) {
    const t = R.range(0, k.L), s = R.seed();
    k.at(t, (x) => { thump(b, { at: x, f0: 500, f1: 250, time: 0.01, decay: 0.012, vol: 0.3, noise: 0.5, lp: 4000, seed: s }); grain(b, { at: x, dur: 0.01, bp: 2500, vol: 0.5, seed: s + 1 }); });
  }
  reverb(b, { mix: 0.1, size: 0.4 });
});

amb("ocean", "Sóng biển", "Sóng vỗ bờ, rút ra rồi lại tràn vào.", ["ocean", "sea", "waves", "song bien", "beach"], 8, (b, k, R) => {
  const e = (t) => {
    const u = (t % 4) / 4, a = Math.floor(t / 4) % 2 ? 0.8 : 1;
    return a * (u < 0.55 ? Math.sin((u / 0.55) * Math.PI / 2) ** 2 : Math.cos(((u - 0.55) / 0.45) * Math.PI / 2) ** 2);
  };
  bed(b, k, { lp: (t) => 250 + 2600 * e(t) ** 1.5, amp: (t) => 0.15 + 0.85 * e(t), vol: 1, seed: R.seed() });
  bed(b, k, { hp: 2500, amp: (t) => e(t) ** 3, vol: 0.3, seed: R.seed() });
  bed(b, k, { lp: 120, vol: 0.35, seed: R.seed() });
  reverb(b, { mix: 0.15, size: 0.6 });
});

amb("cave", "Hang động", "Hang sâu: ù ù gió, nước nhỏ giọt vang vọng.", ["cave", "hang", "drip", "underground"], 10, (b, k, R) => {
  const l = k.lfo(1);
  bed(b, k, { lp: 110, amp: (t) => 0.8 + 0.2 * l(t), vol: 0.35, seed: R.seed() });
  tone(b, { dur: k.dur, f: k.snap(55), vol: 0.05 });
  for (let i = 0; i < 7; i++) {
    const t = R.range(0, k.L), f = R.range(900, 1600), v = R.range(0.2, 0.4), s = R.seed();
    k.at(t, (x) => { tone(b, { at: x, dur: 0.12, f: slide(f, f * 1.8, 0.012), amp: perc(0.001, 0.025), vol: v }); grain(b, { at: x, dur: 0.01, bp: 3000, vol: v * 0.3, seed: s }); });
  }
  reverb(b, { mix: 0.5, size: 0.95, damp: 0.3 });
});

amb("forest", "Rừng ban ngày", "Gió nhẹ qua tán lá, chim hót xa gần.", ["forest", "rung", "birds", "nature"], 12, (b, k, R) => {
  const w = k.lfo(2), l = k.lfo(3, 1);
  bed(b, k, { bp: 500, q: 0.7, amp: (t) => 0.6 + 0.4 * w(t), vol: 0.25, seed: R.seed() });
  bed(b, k, { hp: 3500, amp: (t) => ((0.5 + 0.5 * l(t)) ** 2), vol: 0.08, seed: R.seed() });
  for (let i = 0; i < 7; i++) {
    const t0 = R.range(0, k.L), n = R.int(3, 6), base = R.range(2200, 3600), v = R.range(0.12, 0.3), notes = [];
    let t = 0;
    for (let j = 0; j < n; j++) { notes.push([t, base * R.range(0.9, 1.1), R.range(1.25, 1.7), R.range(0.05, 0.09)]); t += R.range(0.08, 0.15); }
    k.at(t0, (x) => { for (const [d, f0, r, len] of notes) chirp(b, { at: x + d, f0, f1: f0 * r, len, vol: v }); });
  }
  const tc = R.range(0, k.L);
  k.at(tc, (x) => { for (const [d, n] of [[0, "E6"], [0.35, "C6"]]) tone(b, { at: x + d, dur: 0.4, f: hz(n), amp: bell(0.3, 0.2), vol: 0.1 }); });
  reverb(b, { mix: 0.25, size: 0.7 });
});

amb("night", "Đêm côn trùng", "Đêm yên tĩnh: dế kêu rả rích, ếch xa xa.", ["night", "crickets", "dem", "de", "insects"], 8, (b, k, R) => {
  bed(b, k, { lp: 400, vol: 0.12, seed: R.seed() });
  for (const [f, gap, v] of [[4300, 0.5, 0.18], [4800, 0.43, 0.12], [5200, 0.61, 0.09]]) {
    for (let t = R.range(0, gap); t < k.L; t += gap * R.range(0.9, 1.1)) {
      const ff = f * R.range(0.99, 1.01);
      k.at(t, (x) => { for (let p = 0; p < 3; p++) tone(b, { at: x + p * 0.026, dur: 0.014, f: ff, amp: bell(0.014, 0.5), vol: v }); });
    }
  }
  for (let i = 0; i < 3; i++) {
    const t = R.range(0, k.L);
    k.at(t, (x) => tone(b, { at: x, dur: 0.2, wave: "square", duty: 0.3, f: 120, lp: 700, q: 2, amp: (u) => bell(0.2, 0.3)(u) * (0.5 + 0.5 * Math.tanh(3 * Math.sin(u * 2 * Math.PI * 36))), vol: 0.1 }));
  }
  reverb(b, { mix: 0.22, size: 0.7 });
});

amb("stream", "Suối chảy", "Nước suối róc rách chảy qua đá.", ["stream", "river", "suoi", "water", "brook"], 8, (b, k, R) => {
  const a = k.lfo(5), c = k.lfo(3, 1);
  bed(b, k, { bp: 1400, q: 0.5, amp: (t) => 0.85 + 0.15 * a(t) * c(t), vol: 0.3, seed: R.seed() });
  bed(b, k, { lp: 600, vol: 0.3, seed: R.seed() });
  for (let i = 0; i < k.L * 120; i++) {
    const t = R.range(0, k.L), f = R.range(300, 1500), len = R.range(0.015, 0.04), v = R.range(0.03, 0.12);
    k.at(t, (x) => bubble(b, { at: x, f, vol: v, len }));
  }
  reverb(b, { mix: 0.1, size: 0.4 });
});

amb("space", "Không gian", "Tiếng nền vũ trụ: hợp âm trầm trôi chậm, lấp lánh xa xăm.", ["space", "vu tru", "ambient", "drone", "scifi"], 12, (b, k, R) => {
  const l = k.lfo(1);
  for (const n of ["A1", "E2", "A2", "C3", "G3"]) for (const d of [-0.06, 0.06]) tone(b, { dur: k.dur, wave: "saw", f: k.snap(hz(n) * 2 ** (d / 12)), lp: (t) => 500 + 300 * l(t), vol: 0.05 });
  bed(b, k, { hp: 6000, vol: 0.02, seed: R.seed() });
  for (let i = 0; i < 10; i++) {
    const t = R.range(0, k.L), f = hz(R.pick(["A5", "C6", "D6", "E6", "G6", "A6"]));
    k.at(t, (x) => tone(b, { at: x, dur: 3, f, fm: [2, (u) => 0.6 * Math.exp(-u / 0.3)], amp: perc(0.01, 0.8), vol: 0.08 }));
  }
  reverb(b, { mix: 0.5, size: 0.95 });
});

amb("factory", "Nhà máy", "Máy móc chạy ù ù, piston đập đều và hơi xì.", ["factory", "machine", "nha may", "engine", "industrial"], 8, (b, k, R) => {
  tone(b, { dur: k.dur, wave: "saw", f: k.snap(50), lp: 300, vol: 0.3 });
  tone(b, { dur: k.dur, wave: "square", f: k.snap(100), lp: 500, vol: 0.1 });
  bed(b, k, { bp: 2000, q: 3, vol: 0.03, seed: R.seed() });
  for (let t = 0; t < k.L; t += 0.5) { const s = R.seed(); k.at(t, (x) => thump(b, { at: x, f0: 90, f1: 60, decay: 0.04, vol: 0.4, noise: 0.3, lp: 900, seed: s })); }
  for (let t = 0.25; t < k.L; t += 1) k.at(t, (x) => partials(b, { at: x, f: 400, vol: 0.25, list: [[1, 1, 0.15], [2.76, 0.6, 0.1], [5.4, 0.3, 0.06]] }));
  for (const t of [2.5, 6.5]) { const s = R.seed(); k.at(t, (x) => tone(b, { at: x, dur: 0.8, wave: "noise", hp: 3000, amp: bell(0.8, 0.15), vol: 0.3, seed: s })); }
  reverb(b, { mix: 0.25, size: 0.7 });
});

amb("swamp", "Đầm lầy", "Đầm lầy: ếch ộp, bọt sủi, côn trùng rỉ rả.", ["swamp", "marsh", "dam lay", "frogs"], 10, (b, k, R) => {
  const z = k.lfo(7);
  bed(b, k, { lp: 300, vol: 0.15, seed: R.seed() });
  bed(b, k, { bp: 4500, q: 6, amp: (t) => 0.5 + 0.5 * z(t), vol: 0.05, seed: R.seed() });
  for (let i = 0; i < 8; i++) {
    const t = R.range(0, k.L), f = R.range(100, 160), v = R.range(0.15, 0.3), len = R.range(0.15, 0.28);
    k.at(t, (x) => tone(b, { at: x, dur: len, wave: "square", duty: 0.3, f, lp: 800, q: 2, amp: (u) => bell(len, 0.3)(u) * (0.5 + 0.5 * Math.tanh(3 * Math.sin(u * 2 * Math.PI * 34))), vol: v }));
  }
  for (let i = 0; i < 20; i++) { const t = R.range(0, k.L), f = R.range(150, 400); k.at(t, (x) => bubble(b, { at: x, f, vol: 0.2, len: 0.06 })); }
  reverb(b, { mix: 0.2, size: 0.6 });
});

amb("dungeon", "Ngục tối", "Ngục tối lạnh lẽo: gió hút, giọt nước, xích sắt lạch cạch xa xa.", ["dungeon", "nguc toi", "dark", "castle"], 12, (b, k, R) => {
  const l = k.lfo(1, 2);
  bed(b, k, { bp: 250, q: 1, amp: (t) => 0.6 + 0.4 * l(t), vol: 0.35, seed: R.seed() });
  tone(b, { dur: k.dur, f: k.snap(41.2), vol: 0.1 });
  for (let i = 0; i < 4; i++) {
    const t = R.range(0, k.L), f = R.range(800, 1300);
    k.at(t, (x) => tone(b, { at: x, dur: 0.12, f: slide(f, f * 1.8, 0.012), amp: perc(0.001, 0.025), vol: 0.25 }));
  }
  const tc = R.range(0, k.L), ticks = Array.from({ length: 9 }, () => [R.range(0, 0.4), R.range(1500, 3000)]);
  k.at(tc, (x) => { for (const [d, f] of ticks) partials(b, { at: x + d, f, vol: 0.08, list: [[1, 1, 0.03], [1.7, 0.6, 0.02]] }); });
  reverb(b, { mix: 0.45, size: 0.9 });
});

amb("lava", "Dung nham sôi", "Dung nham sôi ùng ục, rền trầm và xèo xèo.", ["lava", "volcano", "dung nham", "magma"], 8, (b, k, R) => {
  const l = k.lfo(3), h = k.lfo(4, 1);
  bed(b, k, { lp: 90, amp: (t) => 0.8 + 0.2 * l(t), vol: 0.6, seed: R.seed() });
  bed(b, k, { hp: 4000, amp: (t) => (0.5 + 0.5 * h(t)) ** 2, vol: 0.05, seed: R.seed() });
  for (let i = 0; i < k.L * 3; i++) {
    const t = R.range(0, k.L), f = R.range(60, 110), s = R.seed();
    k.at(t, (x) => { tone(b, { at: x, dur: 0.3, f: slide(f, f * 2.2, 0.08), amp: perc(0.004, 0.05), vol: 0.5 }); grain(b, { at: x + 0.06, dur: 0.03, bp: 400, vol: 0.3, seed: s }); });
  }
  drive(b, 1.3);
  reverb(b, { mix: 0.2, size: 0.6 });
});

// ---------- Nhạc nền ----------

const mus = (key, name, desc, tags, cfg) => def("music", key, name, desc, tags, () => song(cfg), { loop: true });
const room = (mix = 0.15, size = 0.6) => (b) => reverb(b, { mix, size });
const dly = (sec, fb = 0.3, mix = 0.25) => (b) => echo(b, sec, fb, mix);

{
  const ch = ["C", "G", "Am", "F", "C", "G", "F", "G"], bpm = 128;
  mus("adventure", "Phiêu lưu", "Nhạc 8-bit vui tươi, hăng hái cho màn chơi chính. Đô trưởng, 128 bpm.", ["adventure", "phieu luu", "overworld", "happy", "8bit"], {
    bpm, bars: 8, master: room(0.12, 0.5), beat: "k . h . s . h k . k h . s . h .",
    parts: [
      { inst: lead({ duty: 0.25, vol: 0.2 }), fx: dly((60 / bpm) * 0.75, 0.25, 0.2), pat: "E5:2 G5:2 C6:4 B5:2 G5:2 E5:4 D5:2 G5:2 B5:4 A5:2 G5:2 D5:4 C5:2 E5:2 A5:4 G5:2 E5:2 C5:4 A4:2 C5:2 F5:4 E5:2 D5:2 C5:4 E5:2 G5:2 C6:4 D6:2 C6:2 G5:4 A5:2 B5:2 D6:4 C6:2 B5:2 G5:4 A5:2 C6:2 F6:4 E6:2 C6:2 A5:4 G5:6 F5:2 E5:4 D5:4" },
      { inst: triBass({ vol: 0.5 }), pat: bassOf(ch, "8") },
      { inst: arp({ vol: 0.06 }), pat: arpOf(ch, "up", 4) },
    ],
  });
}
{
  const ch = ["Am", "F", "G", "E", "Am", "F", "G", "E"], bpm = 152;
  mus("battle", "Chiến đấu", "Nhạc đánh nhau dồn dập, gấp gáp. La thứ, 152 bpm.", ["battle", "chien dau", "fight", "combat", "action"], {
    bpm, bars: 8, master: room(0.12, 0.5), beat: "k . h k s . h . k . h k s . h s",
    parts: [
      { inst: lead({ duty: 0.25, vol: 0.2 }), fx: dly((60 / bpm) * 0.5, 0.2, 0.18), pat: "A5:3 E5:1 A5:2 C6:2 B5:2 A5:2 G5:2 E5:2 F5:3 C5:1 F5:2 A5:2 G5:2 F5:2 E5:2 C5:2 G5:3 D5:1 G5:2 B5:2 A5:2 G5:2 D6:4 B5:4 G#5:4 E5:4 B4:4 C6:3 B5:1 A5:2 E6:2 D6:2 C6:2 B5:2 A5:2 A5:3 G5:1 F5:2 C6:2 A5:2 F5:2 G5:2 A5:2 B5:3 A5:1 G5:2 D6:2 B5:2 G5:2 A5:2 B5:2 E6:2 D6:2 C6:2 B5:2 G#5:8" },
      { inst: pulseBass({ vol: 0.26 }), pat: bassOf(ch, "drive") },
      { inst: arp({ vol: 0.05, duty: 0.25 }), pat: arpOf(ch, "updown", 4) },
    ],
  });
}
{
  const ch = ["Dm", "Bb", "Gm", "A"], bpm = 84;
  mus("dungeon-theme", "Hầm ngục", "Nhạc hầm ngục u ám, chậm, chuông vang vọng. Rê thứ, 84 bpm.", ["dungeon", "ham nguc", "dark", "cave", "creepy"], {
    bpm, bars: 4, master: room(0.35, 0.85), beat: "T . . . . . . . s? . . . . . T? .",
    parts: [
      { inst: bellI({ vol: 0.2, decay: 0.7 }), fx: dly((60 / bpm) * 0.75, 0.4, 0.3), pat: "D5:4 .:2 F5:2 A5:4 G5:2 F5:2 D5:4 .:2 F5:2 Bb5:4 A5:2 F5:2 G5:4 .:2 Bb5:2 D6:4 C6:2 Bb5:2 A5:6 G5:2 E5:4 C#5:4" },
      { inst: pad({ vol: 0.05, lp: 900 }), pat: padOf(ch, 3) },
      { inst: triBass({ vol: 0.5 }), pat: bassOf(ch, "2") },
    ],
  });
}
{
  const ch = ["F", "C", "Dm", "Bb", "F", "C", "Bb", "C"], bpm = 104;
  mus("village", "Làng yên bình", "Nhạc làng quê nhẹ nhàng, tiếng sáo ấm áp. Fa trưởng, 104 bpm.", ["village", "town", "lang", "peaceful", "calm"], {
    bpm, bars: 8, master: room(0.18, 0.6), beat: "k . h . c . h . k . h k c . h .", beatVel: 0.7,
    parts: [
      { inst: flute({ vol: 0.26 }), pat: "A5:4 C6:2 A5:2 G5:2 F5:2 G5:4 G5:4 E5:2 G5:2 C6:4 Bb5:2 G5:2 A5:4 F5:2 D5:2 F5:2 A5:2 D6:4 D6:4 C6:2 Bb5:2 A5:2 F5:2 D5:4 C5:2 F5:2 A5:4 G5:2 A5:2 C6:4 E5:2 G5:2 C6:4 D6:2 C6:2 G5:4 F5:2 Bb5:2 D6:4 C6:2 Bb5:2 F5:4 G5:6 A5:2 G5:4 E5:4" },
      { inst: triBass({ vol: 0.45 }), pat: bassOf(ch, "15") },
      { inst: pluck({ vol: 0.07, decay: 0.15 }), pat: arpOf(ch, "alberti", 4) },
    ],
  });
}
{
  const ch = ["Em", "Em", "C", "D", "Em", "Em", "C", "B"], bpm = 168;
  mus("boss", "Đánh boss", "Nhạc trùm cuối căng thẳng, bè trầm chạy liên tục. Mi thứ, 168 bpm.", ["boss", "danh boss", "intense", "final", "epic"], {
    bpm, bars: 8, master: (b) => { drive(b, 1.2); reverb(b, { mix: 0.12, size: 0.6 }); }, beat: "k k h k s . h k k . h k s . s s",
    parts: [
      { inst: sawLead({ vol: 0.12 }), fx: dly((60 / bpm) * 0.75, 0.2, 0.15), pat: "E5:2 E5:1 G5:1 B5:2 E6:2 D6:2 B5:2 G5:2 A5:2 B5:4 A5:2 G5:2 F#5:4 E5:4 E5:2 E5:1 G5:1 C6:2 E6:2 D6:2 C6:2 B5:2 G5:2 A5:4 F#5:4 D6:4 A5:4 E5:2 E5:1 G5:1 B5:2 E6:2 D6:2 B5:2 G5:2 A5:2 G5:2 A5:2 B5:4 E6:4 G6:4 E6:4 D6:2 C6:2 B5:4 G5:4 F#6:4 D#6:4 B5:4 A5:2 F#5:2" },
      { inst: sawBass({ vol: 0.28 }), pat: bassOf(ch, "16") },
      { inst: arp({ vol: 0.045, duty: 0.25 }), pat: arpOf(ch, "updown", 3) },
    ],
  });
}
{
  const ch = ["Cmaj7", "Am7", "Fmaj7", "G7"], bpm = 92;
  mus("menu", "Menu", "Nhạc màn hình chính nhẹ nhàng, hợp âm êm và chuông nhỏ. 92 bpm.", ["menu", "title", "main", "soft", "calm"], {
    bpm, bars: 4, master: room(0.25, 0.7), beat: "k . . . h? . . . k? . k . h? . . .", beatVel: 0.6,
    parts: [
      { inst: epiano({ vol: 0.12 }), pat: padOf(ch, 4) },
      { inst: musicBox({ vol: 0.14 }), fx: dly((60 / bpm) * 0.75, 0.3, 0.25), pat: "E6:8 D6:4 B5:4 C6:8 B5:4 G5:4 A5:8 G5:4 E5:4 F5:8 D5:4 G5:4" },
      { inst: triBass({ vol: 0.45 }), pat: bassOf(ch, "4") },
      { inst: pluck({ vol: 0.05, decay: 0.12 }), pat: arpOf(ch, "wide", 4) },
    ],
  });
}
{
  const ch = ["Am", "Fmaj7", "Dm7", "E7"], bpm = 76;
  mus("mystery", "Bí ẩn", "Nhạc bí ẩn, hộp nhạc lửng lơ trên nền hợp âm trầm. 76 bpm.", ["mystery", "bi an", "puzzle", "investigation", "eerie"], {
    bpm, bars: 4, master: room(0.4, 0.88), beat: "h? . . . . . . . h? . . . . . . .",
    parts: [
      { inst: musicBox({ vol: 0.16 }), fx: dly((60 / bpm) * 0.75, 0.4, 0.3), pat: ".:4 E5:4 C6:4 B5:4 A5:8 E5:4 .:4 .:4 F5:4 D6:4 C6:4 B5:8 G#5:4 D5:4" },
      { inst: pad({ vol: 0.05, lp: 1000, att: 0.6 }), pat: padOf(ch, 3) },
      { inst: triBass({ vol: 0.45 }), pat: bassOf(ch, "1") },
    ],
  });
}
{
  const ch = ["Fmaj7", "Em7", "Dm7", "Cmaj7"], bpm = 82;
  mus("chill", "Thư giãn", "Nhạc lo-fi thư thả, piano điện ấm và trống nhẹ. 82 bpm.", ["chill", "lofi", "relax", "thu gian", "cozy"], {
    bpm, bars: 4, master: (b) => { filter(b, "lp", 5000); reverb(b, { mix: 0.18, size: 0.6 }); }, beat: "k . h . s . h . . k h . s . h .", beatVel: 0.7,
    parts: [
      { inst: epiano({ vol: 0.13 }), pat: ch.map((c) => { const p = padOf([c], 4).split(":")[0]; return `${p}:6 . . ${p}:8`; }).join(" ") },
      { inst: flute({ vol: 0.2 }), pat: "C6:3 A5:3 G5:2 E5:8 D5:3 E5:3 G5:2 B5:8 A5:3 F5:3 E5:2 C5:8 B4:3 C5:3 E5:2 G5:8" },
      { inst: triBass({ vol: 0.45 }), pat: bassOf(ch, "15") },
    ],
  });
}
{
  const ch = ["Em", "C", "G", "D"], bpm = 112;
  mus("space-theme", "Không gian", "Nhạc vũ trụ: hợp âm rải nhịp nhàng, vang dội. Mi thứ, 112 bpm.", ["space", "khong gian", "scifi", "synth", "galaxy"], {
    bpm, bars: 4, master: room(0.3, 0.8), beat: "k . . . s . . . k . k . s . . h",
    parts: [
      { inst: pluck({ vol: 0.09, decay: 0.12 }), fx: dly((60 / bpm) * 0.75, 0.45, 0.35), pat: arpOf(ch, "updown", 4) },
      { inst: pad({ vol: 0.045, lp: 1500 }), pat: padOf(ch, 3) },
      { inst: sawLead({ vol: 0.09, lp: 2000 }), fx: dly((60 / bpm) * 0.5, 0.35, 0.3), pat: "B5:8 G5:4 E5:4 E6:8 D6:4 C6:4 D6:8 B5:4 G5:4 A5:8 F#5:4 D5:4" },
      { inst: triBass({ vol: 0.45 }), pat: bassOf(ch, "8") },
    ],
  });
}
{
  const ch = ["Bb", "Eb", "F7", "Bb"], bpm = 116;
  mus("march", "Hành khúc", "Kèn đồng và trống lẫy diễu hành, oai hùng. Si giáng trưởng, 116 bpm.", ["march", "hanh khuc", "army", "kingdom", "heroic"], {
    bpm, bars: 4, master: room(0.2, 0.65), beat: "k . s? s? s . s? s? k . s? s? s s! s s",
    parts: [
      { inst: brass({ vol: 0.17 }), pat: "F5:3 F5:1 Bb5:4 D6:4 Bb5:4 G5:3 G5:1 Eb6:4 Bb5:4 G5:4 A5:3 A5:1 C6:4 F6:4 Eb6:4 D6:8 Bb5:4 .:4" },
      { inst: brass({ vol: 0.09, lp: 1400 }), pat: padOf(ch, 4).replace(/:16/g, ":16") },
      { inst: sawBass({ vol: 0.3, lp: 500 }), pat: bassOf(ch, "4") },
    ],
  });
}
{
  const ch = ["C", "Am", "Dm", "G"], bpm = 120;
  mus("shop", "Cửa hàng", "Nhạc cửa hàng nhí nhảnh, nảy tưng tưng. Đô trưởng, 120 bpm.", ["shop", "cua hang", "store", "cute", "bouncy"], {
    bpm, bars: 4, master: room(0.15, 0.5), beat: "k . h . c . h . k . h k c . h .", beatVel: 0.75,
    parts: [
      { inst: lead({ duty: 0.5, vol: 0.17, vib: 0 }), pat: "G5 . E5 . C5 . E5 G5 C6:2 . . B5 . G5 . A5 . E5 . C5 . E5 A5 C6:2 . . B5 . A5 . F5 . D5 . A4 . D5 F5 A5:2 . . G5 . F5 . G5 . D5 . B4 . D5 G5 B5:4 A5 . G5 ." },
      { inst: triBass({ vol: 0.5 }), pat: bassOf(ch, "15") },
      { inst: arp({ vol: 0.05, duty: 0.25 }), pat: arpOf(ch, "alberti", 4) },
    ],
  });
}
{
  const ch = ["G", "Em", "C", "D"], bpm = 70;
  mus("lullaby", "Ru ngủ", "Hộp nhạc êm dịu cho cảnh đêm hoặc lúc nghỉ ngơi. Son trưởng, 70 bpm.", ["lullaby", "night", "ru ngu", "sleep", "music box"], {
    bpm, bars: 4, master: room(0.35, 0.8),
    parts: [
      { inst: musicBox({ vol: 0.18 }), pat: "B5:4 D6:4 G5:4 B5:4 G5:4 B5:4 E5:4 G5:4 C6:4 E6:4 G5:4 E5:4 F#5:4 A5:4 D6:8" },
      { inst: pad({ vol: 0.035, lp: 900, att: 0.8 }), pat: padOf(ch, 4) },
      { inst: triBass({ vol: 0.3 }), pat: bassOf(ch, "1") },
      { inst: musicBox({ vol: 0.05 }), pat: arpOf(ch, "alberti", 4).split(" ").map((n, i) => (i % 2 ? "." : n)).join(" ") },
    ],
  });
}
{
  const ch = ["Am", "Am", "G", "G", "F", "F", "E", "E"], bpm = 140;
  mus("chase", "Rượt đuổi", "Nhạc rượt đuổi nhanh, bè trầm chạy và trống dồn. La thứ, 140 bpm.", ["chase", "ruot duoi", "run", "escape", "fast"], {
    bpm, bars: 8, master: room(0.12, 0.5), beat: "k . h h s . h h k k h h s . h s",
    parts: [
      { inst: lead({ duty: 0.125, vol: 0.18 }), fx: dly((60 / bpm) * 0.5, 0.25, 0.2), pat: "A5 . A5 C6 . A5 E5 . A5 . G5 A5 . C6 B5 A5 E6:4 D6:2 C6:2 B5:4 A5:4 G5 . G5 B5 . G5 D5 . G5 . F5 G5 . B5 A5 G5 D6:4 C6:2 B5:2 A5:4 G5:4 F5 . F5 A5 . F5 C5 . F5 . E5 F5 . A5 G5 F5 C6:4 B5:2 A5:2 G5:4 F5:4 E5 . E5 G#5 . E5 B4 . E5 . D5 E5 . G#5 B5 D6 E6:8 D6:4 B5:4" },
      { inst: pulseBass({ vol: 0.25 }), pat: bassOf(ch, "drive") },
      { inst: arp({ vol: 0.045 }), pat: arpOf(ch, "up", 4) },
    ],
  });
}
{
  const ch = ["E", "F", "E", "Dm", "E", "F", "G", "E"], bpm = 108;
  mus("desert", "Sa mạc", "Nhạc sa mạc huyền bí, thang âm phương Đông. Mi Phrygian, 108 bpm.", ["desert", "sa mac", "egypt", "arabian", "sand"], {
    bpm, bars: 8, master: room(0.25, 0.7), beat: "T . . k t . k . T . k . t t . .",
    parts: [
      { inst: flute({ vol: 0.24 }), fx: dly((60 / bpm) * 0.75, 0.3, 0.25), pat: "E5:2 F5:2 G#5:4 F5:2 E5:2 E5:4 F5:2 G#5:2 A5:4 G#5:2 F5:2 E5:4 G#5:2 A5:2 B5:4 A5:2 G#5:2 F5:4 D5:2 E5:2 F5:4 E5:2 D5:2 E5:4 E5:2 F5:2 G#5:4 B5:2 C6:2 B5:4 A5:2 G#5:2 A5:4 C6:2 A5:2 F5:4 B5:2 A5:2 G5:4 F5:2 D5:2 B4:4 G#5:2 F5:2 E5:12" },
      { inst: triBass({ vol: 0.45 }), pat: bassOf(ch, "15") },
      { inst: pad({ vol: 0.035, lp: 1000 }), pat: padOf(ch, 3) },
    ],
  });
}

void pulseBass; void arp; void bellI;
