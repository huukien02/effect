// Bị thương, quái vật, nhạc ngắn.
import { def } from "./list.js";
import { buf, tone, partials, grain, perc, adsr, slide, xline, line, bell, drive, echo, reverb, crush, mixIn, hz, play } from "./synth.js";
import { sawBass, whoosh, thump, boom, bubble, chirp, ding, run, lead, sawLead, arp, triBass, pulseBass, brass, bellI, pad, flute, drums, kick, snare, crash, tom } from "./inst.js";

// ---------- Bị thương, chết ----------

def("hurt", "hurt", "Bị đánh", "Nhân vật trúng đòn.", ["hurt", "damage", "bi danh", "ouch"], (R, v) => {
  const b = buf(0.35);
  if (v === 0) {
    tone(b, { dur: 0.2, wave: "square", duty: 0.5, f: slide(600, 180, 0.15), lp: 4000, amp: perc(0.001, 0.07), vol: 0.45 });
    tone(b, { dur: 0.1, wave: "noise", f: 4000, amp: perc(0.001, 0.03), vol: 0.35, seed: R.seed() });
  } else if (v === 1) {
    tone(b, { dur: 0.25, wave: "saw", f: slide(420, 190, 0.18), vib: [40, 2], lp: 3000, amp: perc(0.002, 0.08), vol: 0.45 });
  } else {
    thump(b, { f0: 160, f1: 60, decay: 0.05, noise: 0.6, lp: 2500, seed: R.seed() });
    tone(b, { dur: 0.22, wave: "tri", f: slide(500, 260, 0.15), amp: perc(0.003, 0.07), vol: 0.5 });
  }
  return b;
}, { vars: 3 });

def("hurt", "grunt", "Kêu đau", "Tiếng hự ngắn như người bị đau.", ["grunt", "voice", "keu", "ugh"], (R, v) => {
  const b = buf(0.4);
  const f0 = [150, 210][v];
  for (const [bp, q, k] of [[700, 3, 1], [1150, 4, 0.6], [2500, 5, 0.25]])
    tone(b, { dur: 0.3, wave: "saw", f: (t) => line([0, f0 * 1.1], [0.05, f0 * 1.15], [0.25, f0 * 0.75])(t) * (1 + 0.02 * Math.sin(t * 190)), bp, q, amp: bell(0.27, 0.18), vol: k });
  tone(b, { dur: 0.25, wave: "noise", bp: 1500, q: 1, amp: bell(0.25, 0.2), vol: 0.12, seed: R.seed() });
  return drive(b, 1.6);
}, { vars: 2 });

def("hurt", "death-8bit", "Chết 8-bit", "Chuỗi nốt rơi dần kèm rung: nhân vật gục ngã.", ["death", "die", "chet", "8bit"], () => {
  const b = buf(1.6);
  const notes = ["B4", "A#4", "A4", "G#4", "G4", "F#4", "F4"];
  notes.forEach((n, i) => tone(b, { at: i * 0.09, dur: 0.1, wave: "square", duty: 0.5, f: hz(n), vib: [12, 0.3], lp: 4000, amp: adsr(0.002, 0.05, 0.7, 0.01, 0.085), vol: 0.35 }));
  tone(b, { at: 0.63, dur: 0.8, wave: "square", duty: 0.5, f: slide(hz("E4"), hz("E3"), 0.7), vib: [9, 0.5], lp: 3000, amp: perc(0.005, 0.25), vol: 0.35 });
  return b;
});

def("hurt", "enemy-die", "Quái chết", "Quái vật bị hạ: tiếng rè rơi xuống.", ["enemy", "die", "kill", "quai chet"], (R) => {
  const b = buf(0.6);
  tone(b, { dur: 0.4, wave: "noise", f: xline([0, 3500], [0.35, 300]), amp: perc(0.002, 0.13), vol: 0.6, seed: R.seed() });
  tone(b, { dur: 0.35, wave: "square", duty: 0.25, f: slide(800, 80, 0.3), lp: 3500, amp: perc(0.002, 0.1), vol: 0.35 });
  return crush(b, 16);
});

def("hurt", "sad-trombone", "Thua cuộc", "Bốn nốt kèn buồn trượt xuống: thất bại.", ["fail", "lose", "thua", "wah wah"], () => {
  const b = buf(3);
  const notes = [["G4", 0, 0.38], ["F#4", 0.42, 0.38], ["F4", 0.84, 0.38], ["E4", 1.26, 1.1]];
  for (const [n, at, len] of notes) brass({ vol: 0.3, lp: 1600 })(b, at, len, hz(n));
  tone(b, { at: 1.4, dur: 1, wave: "saw", f: hz("E4"), vib: [6, 0.6], lp: 1400, amp: line([0, 0], [0.2, 0.15], [0.9, 0.1], [1, 0]), vol: 0.5 });
  return reverb(b, { mix: 0.2, size: 0.55 });
});

def("hurt", "shield-break", "Vỡ khiên", "Khiên vỡ toang, mảnh kim loại rơi.", ["shield break", "vo khien", "guard break"], (R) => {
  const b = buf(1.5);
  thump(b, { f0: 200, f1: 50, decay: 0.08, noise: 1, lp: 5000, seed: R.seed() });
  tone(b, { dur: 0.3, wave: "noise", hp: 3000, amp: perc(0.0005, 0.06), vol: 0.6, seed: R.seed() });
  for (let i = 0; i < 18; i++) {
    const t = R.range(0, 0.8) ** 1.4;
    partials(b, { at: t, f: R.range(1500, 4500), vol: R.range(0.08, 0.22) * Math.exp(-t * 1.5), list: [[1, 1, 0.08], [2.76, 0.5, 0.05], [5.4, 0.3, 0.03]] });
  }
  drive(b, 1.6);
  return reverb(b, { mix: 0.22, size: 0.55 });
});

def("hurt", "heartbeat", "Tim đập (sắp hết máu)", "Nhịp tim thình thịch lặp liên tục, dùng khi máu thấp.", ["heartbeat", "low health", "tim dap", "danger"], (R) => {
  const b = buf(0.9);
  for (const [at, k] of [[0, 1], [0.22, 0.7]]) {
    tone(b, { at, dur: 0.25, f: slide(75, 42, 0.07), amp: perc(0.004, 0.06), vol: k });
    tone(b, { at, dur: 0.1, wave: "noise", lp: 300, amp: perc(0.003, 0.03), vol: 0.4 * k, seed: R.seed() });
  }
  return b;
}, { loop: true });

def("hurt", "poisoned", "Trúng độc", "Bị trúng độc: ục ục và một tiếng méo trượt xuống.", ["poisoned", "trung doc", "sick", "toxic"], (R) => {
  const b = buf(1.2);
  for (let i = 0; i < 10; i++) bubble(b, { at: R.range(0, 0.6), f: R.range(200, 500), vol: 0.3, len: 0.05 });
  for (const d of [-0.4, 0, 0.4]) tone(b, { dur: 0.8, wave: "saw", f: (t) => slide(330, 160, 0.7)(t) * 2 ** (d / 12), vib: [7, 0.5], lp: 1200, amp: bell(0.8, 0.2), vol: 0.12 });
  return reverb(b, { mix: 0.2, size: 0.5 });
});

def("hurt", "burn", "Bị bỏng", "Lửa táp vào người: xèo xèo, phừng.", ["burn", "fire", "bong", "sizzle"], (R) => {
  const b = buf(1);
  tone(b, { dur: 0.7, wave: "noise", hp: 3000, amp: (t) => bell(0.7, 0.1)(t) * (0.7 + 0.3 * Math.sin(t * 70)), vol: 0.5, seed: R.seed() });
  tone(b, { dur: 0.5, wave: "noise", lp: xline([0, 300], [0.15, 2500], [0.5, 400]), amp: bell(0.5, 0.3), vol: 0.8, seed: R.seed() });
  for (let i = 0; i < 20; i++) grain(b, { at: R.range(0, 0.6), dur: 0.004, bp: R.range(2500, 7000), vol: 0.3, seed: R.seed() });
  return b;
});

def("hurt", "fall-pit", "Rơi xuống vực", "Tiếng huýt dài rơi xuống, rồi bịch thật xa.", ["fall", "pit", "roi", "cliff"], (R) => {
  const b = buf(2.2);
  tone(b, { dur: 1.35, f: xline([0, 1500], [1.3, 180]), vib: [6, 0.15], amp: line([0, 0], [0.05, 0.6], [1.2, 0.5], [1.35, 0]), vol: 0.5 });
  tone(b, { dur: 1.35, wave: "tri", f: xline([0, 750], [1.3, 90]), amp: line([0, 0], [0.05, 0.3], [1.35, 0]), vol: 0.3 });
  thump(b, { at: 1.5, f0: 90, f1: 40, decay: 0.08, vol: 0.4, noise: 0.3, lp: 800, seed: R.seed() });
  return reverb(b, { mix: 0.3, size: 0.75 });
});

// ---------- Quái vật, sinh vật ----------

def("monster", "slime", "Slime nhảy", "Cục slime nảy bép bép.", ["slime", "jelly", "blob", "boing"], (R, v) => {
  const b = buf(0.5);
  const f0 = [210, 300][v];
  tone(b, { dur: 0.3, f: (t) => slide(f0, f0 * 0.55, 0.15)(t) * (1 + 0.35 * Math.sin(t * 2 * Math.PI * 16) * Math.exp(-t / 0.08)), amp: perc(0.004, 0.08), vol: 0.8 });
  tone(b, { dur: 0.12, wave: "noise", lp: 700, q: 4, amp: perc(0.002, 0.03), vol: 0.5, seed: R.seed() });
  bubble(b, { at: 0.08, f: f0 * 1.6, vol: 0.2 });
  return b;
}, { vars: 2 });

function growl(b, R, { at = 0, dur = 1, f = 75, bp = 450, vol = 1 }) {
  const j = (t) => 1 + 0.12 * Math.sin(t * 47) * Math.sin(t * 13) + 0.06 * Math.sin(t * 211);
  for (const d of [-0.15, 0.15]) tone(b, { at, dur, wave: "saw", f: (t) => f * j(t) * 2 ** (d / 12), lp: 900, amp: bell(dur, 0.3), vol: 0.5 * vol });
  tone(b, { at, dur, wave: "noise", bp, q: 1.2, amp: (t) => bell(dur, 0.3)(t) * (0.6 + 0.4 * Math.sin(t * 2 * Math.PI * 23)), vol: 0.6 * vol, seed: R.seed() });
}
def("monster", "growl", "Gầm gừ", "Tiếng gừ gừ đe dọa trong cổ họng.", ["growl", "gam gu", "beast", "dog"], (R) => {
  const b = buf(1.3);
  growl(b, R, { dur: 1.1 });
  return drive(b, 3);
});

def("monster", "roar", "Gầm lớn", "Quái vật lớn gầm vang.", ["roar", "gam", "monster", "boss", "dragon"], (R) => {
  const b = buf(2.4);
  const fm = xline([0, 400], [0.4, 900], [1.4, 350]);
  for (const [f, k] of [[90, 1], [93, 0.8], [135, 0.5]]) tone(b, { dur: 1.5, wave: "saw", f: (t) => f * (1 + 0.1 * Math.sin(t * 37) * Math.sin(t * 11)) * (1 + 0.15 * bell(1.5, 0.3)(t)), bp: fm, q: 2, amp: adsr(0.08, 0.5, 0.7, 0.4, 1.1), vol: 0.5 * k });
  tone(b, { dur: 1.5, wave: "noise", bp: (t) => fm(t) * 1.5, q: 1, amp: adsr(0.05, 0.5, 0.6, 0.4, 1.1), vol: 0.5, seed: R.seed() });
  tone(b, { dur: 1.5, wave: "noise", lp: 200, amp: adsr(0.1, 0.5, 0.6, 0.4, 1.1), vol: 0.6, seed: R.seed() });
  drive(b, 2.5);
  return reverb(b, { mix: 0.3, size: 0.85 });
});

def("monster", "bat", "Dơi kêu", "Mấy tiếng chí chí cao vút của dơi.", ["bat", "doi", "squeak", "cave"], () => {
  const b = buf(0.5);
  for (const [at, f] of [[0, 6500], [0.07, 6000], [0.2, 7000]]) tone(b, { at, dur: 0.04, f: slide(f, f * 0.6, 0.03), amp: bell(0.035, 0.3), vol: 0.5 });
  return reverb(b, { mix: 0.25, size: 0.5 });
});

def("monster", "ghost", "Ma rên", "Tiếng rên u u rờn rợn, vang xa.", ["ghost", "ma", "boo", "spooky", "haunt"], (R) => {
  const b = buf(3);
  const f = xline([0, 330], [0.6, 520], [1.7, 280]);
  tone(b, { dur: 1.8, f, vib: [5, 0.6], amp: bell(1.8, 0.4), vol: 0.45 });
  tone(b, { dur: 1.8, f: (t) => f(t) * 1.5, vib: [5.5, 0.5], amp: bell(1.8, 0.45), vol: 0.12 });
  tone(b, { dur: 1.8, wave: "noise", bp: (t) => f(t) * 2.5, q: 3, amp: bell(1.8, 0.4), vol: 0.2, seed: R.seed() });
  echo(b, 0.23, 0.35, 0.3);
  return reverb(b, { mix: 0.45, size: 0.92 });
});

def("monster", "robot", "Robot bíp", "Robot lập lòe tiếng bíp bíp nói chuyện.", ["robot", "beep", "droid", "machine"], (R) => {
  const b = buf(1);
  let at = 0;
  for (let i = 0; i < 9; i++) {
    const len = R.range(0.04, 0.1), f = R.pick([600, 800, 900, 1200, 1500, 1800]);
    tone(b, { at, dur: len, wave: R.chance(0.5) ? "square" : "sine", duty: 0.3, f: R.chance(0.3) ? slide(f, f * 1.5, len) : f, lp: 4000, amp: (t) => adsr(0.003, 0.03, 0.7, 0.005, len - 0.005)(t) * (0.6 + 0.4 * Math.sin(t * 2 * Math.PI * 70)), vol: 0.35 });
    at += len + R.range(0.01, 0.05);
  }
  return b;
});

def("monster", "bird", "Chim hót", "Chim hót líu lo.", ["bird", "chim", "tweet", "chirp"], (R, v) => {
  const b = buf(1.1);
  let at = 0;
  const n = [5, 4][v];
  for (let i = 0; i < n; i++) {
    const f0 = R.range(2200, 3200) * (v ? 1.2 : 1);
    chirp(b, { at, f0, f1: f0 * R.range(1.3, 1.7), len: R.range(0.05, 0.09), vol: 0.4 });
    at += R.range(0.08, 0.16);
  }
  return reverb(b, { mix: 0.2, size: 0.55 });
}, { vars: 2 });

def("monster", "frog", "Ếch kêu", "Ộp ộp hai tiếng.", ["frog", "ech", "croak", "swamp"], () => {
  const b = buf(0.8);
  for (const at of [0, 0.35]) tone(b, { at, dur: 0.22, wave: "square", duty: 0.3, f: (t) => 115 * (1 - 0.2 * t), lp: 900, q: 2, amp: (t) => bell(0.22, 0.3)(t) * (0.5 + 0.5 * Math.tanh(3 * Math.sin(t * 2 * Math.PI * 38))), vol: 0.7 });
  return reverb(b, { mix: 0.15, size: 0.5 });
});

def("monster", "zombie", "Thây ma", "Tiếng rên khàn đục của thây ma.", ["zombie", "undead", "moan", "thay ma"], (R) => {
  const b = buf(1.9);
  const f = (t) => (95 - 15 * t) * (1 + 0.05 * Math.sin(t * 29) * Math.sin(t * 7));
  for (const [bp0, bp1, k] of [[500, 800, 1], [900, 1300, 0.5]]) tone(b, { dur: 1.5, wave: "saw", f, bp: xline([0, bp0], [0.8, bp1], [1.5, bp0]), q: 3, amp: bell(1.5, 0.4), vol: 0.6 * k });
  tone(b, { dur: 1.5, wave: "noise", bp: 900, q: 1, amp: bell(1.5, 0.4), vol: 0.25, seed: R.seed() });
  drive(b, 2.2);
  return reverb(b, { mix: 0.2, size: 0.6 });
});

def("monster", "buzz", "Côn trùng vo ve", "Con ong hay ruồi bay vo ve qua.", ["bee", "fly", "buzz", "insect", "ong"], () => {
  const b = buf(1.3);
  tone(b, { dur: 1.2, wave: "saw", f: (t) => 210 * (1 + 0.04 * Math.sin(t * 2 * Math.PI * 3)) * (1.08 - 0.12 * t), bp: 1300, q: 0.8, amp: (t) => bell(1.2, 0.5)(t) * (0.75 + 0.25 * Math.sin(t * 2 * Math.PI * 31)), vol: 0.8 });
  return b;
});

def("monster", "dragon-breath", "Rồng phun lửa", "Rồng gầm rồi phun một luồng lửa dài.", ["dragon", "breath", "fire", "rong"], (R) => {
  const b = buf(2.6);
  growl(b, R, { dur: 0.7, f: 70, bp: 500, vol: 0.8 });
  tone(b, { at: 0.4, dur: 1.7, wave: "noise", lp: xline([0, 600], [0.3, 3500], [1.7, 800]), amp: line([0, 0], [0.15, 1], [1.3, 0.8], [1.7, 0]), vol: 1, seed: R.seed() });
  tone(b, { at: 0.4, dur: 1.7, wave: "noise", lp: 250, amp: line([0, 0], [0.15, 1], [1.7, 0]), vol: 0.8, seed: R.seed() });
  for (let i = 0; i < 40; i++) grain(b, { at: 0.5 + R.range(0, 1.4), dur: 0.006, bp: R.range(2000, 6000), vol: R.range(0.1, 0.3), seed: R.seed() });
  drive(b, 2);
  return reverb(b, { mix: 0.25, size: 0.75 });
});

def("monster", "alien", "Người ngoài hành tinh", "Tiếng ríu rít uốn éo của sinh vật lạ.", ["alien", "ufo", "space", "creature"], () => {
  const b = buf(1.6);
  tone(b, { dur: 1.1, f: (t) => 600 + 300 * Math.sin(t * 2 * Math.PI * 4.5) + 120 * Math.sin(t * 2 * Math.PI * 11), fm: [1.5, (t) => 2 + 1.5 * Math.sin(t * 2 * Math.PI * 3)], amp: adsr(0.02, 0.3, 0.7, 0.2, 0.9), vol: 0.4 });
  echo(b, 0.12, 0.35, 0.3);
  return reverb(b, { mix: 0.2, size: 0.5 });
});

def("monster", "wolf-howl", "Sói tru", "Tiếng sói tru dài trong đêm.", ["wolf", "howl", "soi", "night"], (R) => {
  const b = buf(3.4);
  const f = xline([0, 380], [0.35, 640], [1.5, 600], [2.2, 420]);
  for (const [bp, k] of [[700, 1], [1400, 0.4]]) tone(b, { dur: 2.3, wave: "saw", f, vib: [5, 0.25, 0.4], bp, q: 2.5, amp: adsr(0.25, 0.6, 0.8, 0.5, 1.8), vol: 0.5 * k });
  tone(b, { dur: 2.3, f, vib: [5, 0.25, 0.4], amp: adsr(0.25, 0.6, 0.8, 0.5, 1.8), vol: 0.35 });
  tone(b, { dur: 2.3, wave: "noise", bp: 1500, q: 1, amp: adsr(0.2, 0.5, 0.6, 0.5, 1.8), vol: 0.08, seed: R.seed() });
  return reverb(b, { mix: 0.45, size: 0.92 });
});

// ---------- Nhạc ngắn ----------

/** Viết một đoạn nhạc ngắn: các bè [pat, inst] chơi cùng bpm. */
function jingle(sec, bpm, parts, beat, { rv = 0.22, size = 0.6, ec } = {}) {
  const b = buf(sec);
  for (const [pat, inst] of parts) play(b, { bpm, pat, inst });
  if (beat) drums(b, { bpm, pat: beat });
  if (ec) echo(b, ...ec);
  return reverb(b, { mix: rv, size });
}

def("jingle", "victory", "Chiến thắng", "Kèn hiệu chiến thắng rộn ràng, kết bằng hợp âm trưởng.", ["victory", "win", "chien thang", "fanfare"], () =>
  jingle(3.4, 140, [
    ["G4:2 C5:2 E5:2 G5:4 E5:2 G5:2 C6:10", lead({ duty: 0.25, vol: 0.26 })],
    [". . . . . . E4:4 C5:2 E5:2 G5:10", lead({ duty: 0.5, vol: 0.12 })],
    ["C3:2 . G3:2 . C3:2 . G3:2 C3:12", triBass({ vol: 0.55 })],
  ], "k . . . s . . . k . s . . . x+k . . ."));

def("jingle", "stage-clear", "Qua màn", "Chuỗi nốt chạy lên hai quãng tám rồi chốt hợp âm: hoàn thành màn chơi.", ["stage clear", "level complete", "qua man", "win"], () =>
  jingle(3.2, 150, [
    ["C5 E5 G5 C6 D5 F5 A5 D6 E5 G5 B5 E6 F5 A5 C6 F6 G6:12", lead({ duty: 0.25, vol: 0.24 })],
    ["C3:4 D3:4 E3:4 F3:4 G3:12", triBass({ vol: 0.55 })],
    [".:16 G5+B5+D6:12", arp({ duty: 0.5, vol: 0.1, decay: 0.5 })],
  ], "k . h . k . h . k . h . k . s s x+k . . ."));

def("jingle", "game-over", "Game over", "Giai điệu thứ buồn chậm rãi: hết lượt chơi.", ["game over", "thua", "lose", "defeat"], () =>
  jingle(4.4, 92, [
    ["E5:3 D5:3 C5:3 B4:3 A4:4 G#4:4 A4:12", lead({ duty: 0.5, vol: 0.22, vib: 4 })],
    ["A2:6 E2:6 F2:4 E2:4 A2:12", triBass({ vol: 0.5 })],
    ["A3+C4+E4:12 F3+A3+C4:4 E3+G#3+B3:4 A3+C4+E4:12", pad({ vol: 0.05 })],
  ], null, { rv: 0.35, size: 0.75 }));

def("jingle", "secret", "Tìm ra bí mật", "Hai chuỗi nốt huyền bí đi lên, ngân vang.", ["secret", "bi mat", "discover", "mystery"], () =>
  jingle(3, 132, [
    ["C5 E5 G#5 C6 D5 F#5 A#5 D6 E6:12", bellI({ vol: 0.25, decay: 0.5 })],
    ["C5 E5 G#5 C6 D5 F#5 A#5 D6 E6:12", arp({ duty: 0.25, vol: 0.07, decay: 0.12 })],
  ], null, { rv: 0.35, size: 0.75, ec: [0.15, 0.35, 0.3] }));

def("jingle", "start", "Bắt đầu", "Ba nốt sáng sủa báo trận đấu bắt đầu.", ["start", "go", "bat dau", "ready"], () =>
  jingle(2, 140, [
    ["C5:2 G5:2 C6:8", lead({ duty: 0.25, vol: 0.28 })],
    [". . . . C5+E5+G5:8", arp({ duty: 0.5, vol: 0.1, decay: 0.3 })],
    ["C3:2 G2:2 C3:8", triBass({ vol: 0.5 })],
  ], "k . k . x+k . . ."));

def("jingle", "shop-bell", "Vào cửa hàng", "Chuông cửa reo và một câu nhạc vui.", ["shop", "store", "cua hang", "welcome"], () => {
  const b = jingle(2.6, 150, [
    [". . . . E5 G5 C6 . B5 . G5 . A5:6", lead({ duty: 0.5, vol: 0.22 })],
    [". . . . C3 . G3 . E3 . G3 . F3:6", triBass({ vol: 0.5 })],
  ], null, { rv: 0.2 });
  ding(b, { f: "E6", vol: 0.25, decay: 0.4, ratio: 2.4, depth: 1 });
  ding(b, { at: 0.08, f: "C6", vol: 0.2, decay: 0.4, ratio: 2.4, depth: 1 });
  return b;
});

def("jingle", "boss-appear", "Boss xuất hiện", "Ba hồi kèn trầm nặng nề, trống dồn: trùm cuối tới.", ["boss", "warning", "danger", "xuat hien"], (R) => {
  const b = jingle(4, 100, [
    ["C3+G3:3 . C3+G3:3 . Db3+Ab3:3 . C3+G3:12", brass({ vol: 0.3, lp: 1500 })],
    ["C2:3 . C2:3 . Db2:3 . C2:12", sawBass({ vol: 0.4 })],
  ], "T . . . T . . . T . . . x+T . t t", { rv: 0.3, size: 0.8 });
  tone(b, { dur: 3.5, wave: "noise", lp: 120, amp: line([0, 0], [1.5, 0.5], [3.5, 0]), vol: 0.5, seed: R.seed() });
  return drive(b, 1.4);
});

def("jingle", "quest", "Nhận nhiệm vụ", "Câu nhạc ngắn trang trọng khi nhận nhiệm vụ mới.", ["quest", "mission", "nhiem vu", "journal"], () =>
  jingle(2.8, 120, [
    ["G4:2 D5:2 B4:2 G5:8", flute({ vol: 0.3 })],
    ["G4 B4 D5 G5 B4 D5 G5 B5 D6:8", bellI({ vol: 0.1, decay: 0.4 })],
    ["G2:6 D3:2 G2:8", triBass({ vol: 0.5 })],
  ], null, { rv: 0.3 }));

def("jingle", "lose-life", "Mất mạng", "Bốn nốt rơi xuống: mất một mạng.", ["lose life", "mat mang", "die"], () =>
  jingle(2, 160, [
    ["E5:2 C5:2 A4:2 F4:8", lead({ duty: 0.5, vol: 0.26, vib: 7 })],
    ["E3:2 C3:2 A2:2 F2:8", triBass({ vol: 0.45 })],
  ], null, { rv: 0.2 }));

def("jingle", "puzzle-solved", "Giải đố", "Chuông vang đi lên: câu đố đã được giải.", ["puzzle", "solved", "giai do", "correct"], () =>
  jingle(2.6, 140, [
    ["C6 E6 G6 C7:8", bellI({ vol: 0.25, decay: 0.6, ratio: 2, depth: 1 })],
    ["C5+E5+G5:2 . . C5+E5+G5+C6:8", pad({ vol: 0.05, att: 0.02 })],
  ], null, { rv: 0.35, size: 0.7 }));

def("jingle", "coin-combo", "Combo xu", "Chuỗi xu ăn liên tiếp, nốt cao dần.", ["combo", "coin", "streak", "chuoi"], () => {
  const b = buf(1.4);
  ["C6", "D6", "E6", "G6", "A6", "C7"].forEach((n, i) => {
    tone(b, { at: i * 0.1, dur: 0.05, wave: "square", f: hz(n) * 0.75, amp: perc(0.001, 0.03), vol: 0.25 });
    tone(b, { at: i * 0.1 + 0.04, dur: 0.25, wave: "square", f: hz(n), amp: perc(0.001, 0.07), vol: 0.25, lp: 7000 });
  });
  return echo(b, 0.08, 0.2, 0.2);
});

void whoosh; void boom; void mixIn; void kick; void snare; void crash; void tom; void sawLead; void pulseBass; void run; void slide;
