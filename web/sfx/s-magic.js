// Phép thuật, nhặt đồ, giao diện, di chuyển.
import { def } from "./list.js";
import { buf, tone, partials, grain, perc, adsr, slide, xline, line, bell, drive, echo, reverb, crush, mixIn, reverse, shape, hz } from "./synth.js";
import { whoosh, clang, knock, thump, boom, bubble, ding, run, lead, arp, bellI, triBass } from "./inst.js";

const PENTA = ["C6", "D6", "E6", "G6", "A6", "C7", "D7", "E7", "G7"];

// ---------- Phép thuật ----------

def("magic", "fire-cast", "Phép lửa", "Ngọn lửa bùng lên: tiếng phừng, lách tách, rồi tắt.", ["fire", "lua", "flame", "cast"], (R) => {
  const b = buf(1.4);
  tone(b, { dur: 0.9, wave: "noise", lp: xline([0, 400], [0.35, 3500], [0.9, 600]), amp: bell(0.9, 0.35), vol: 0.9, seed: R.seed() });
  tone(b, { dur: 1, wave: "noise", lp: 260, amp: bell(1, 0.3), vol: 0.9, seed: R.seed() });
  tone(b, { at: 0.25, dur: 0.6, f: slide(140, 55, 0.3), amp: perc(0.01, 0.15), vol: 0.5 });
  for (let i = 0; i < 30; i++) grain(b, { at: R.range(0.1, 0.9), dur: R.range(0.003, 0.01), bp: R.range(2000, 6000), q: 1.4, vol: R.range(0.1, 0.4), seed: R.seed() });
  drive(b, 1.6);
  return reverb(b, { mix: 0.2, size: 0.55 });
});

def("magic", "fireball", "Quả cầu lửa", "Quả cầu lửa bay vụt qua, cháy phần phật.", ["fireball", "fire", "cau lua", "projectile"], (R) => {
  const b = buf(1.2);
  const flutter = (t) => 0.75 + 0.25 * Math.sin(t * 2 * Math.PI * 13);
  tone(b, { dur: 0.95, wave: "noise", lp: xline([0, 800], [0.4, 2500], [0.95, 500]), amp: (t) => bell(0.95, 0.4)(t) * flutter(t), vol: 1, seed: R.seed() });
  tone(b, { dur: 0.95, wave: "noise", bp: 350, q: 0.8, amp: bell(0.95, 0.45), vol: 0.8, seed: R.seed() });
  for (let i = 0; i < 24; i++) grain(b, { at: R.range(0.1, 0.85), dur: 0.006, bp: R.range(2500, 7000), vol: R.range(0.1, 0.3), seed: R.seed() });
  drive(b, 1.5);
  return reverb(b, { mix: 0.15, size: 0.5 });
});

def("magic", "ice-cast", "Phép băng", "Pha lê băng kết lại, leng keng trong trẻo.", ["ice", "bang", "frost", "crystal"], (R) => {
  const b = buf(2);
  for (let i = 0; i < 14; i++) {
    const at = i * 0.035 + R.range(0, 0.015), f = hz(PENTA[Math.min(PENTA.length - 1, Math.floor(i / 2) + R.int(0, 1))]);
    tone(b, { at, dur: 1, f, fm: [3.01, (t) => 1.3 * Math.exp(-t / 0.05)], amp: perc(0.001, 0.22), vol: 0.22 });
  }
  tone(b, { dur: 0.8, wave: "noise", hp: 6000, amp: bell(0.8, 0.3), vol: 0.2, seed: R.seed() });
  tone(b, { dur: 0.5, wave: "noise", bp: xline([0, 3000], [0.5, 8000]), q: 4, amp: bell(0.5, 0.3), vol: 0.25, seed: R.seed() });
  echo(b, 0.13, 0.35, 0.3);
  return reverb(b, { mix: 0.35, size: 0.75 });
});

def("magic", "freeze", "Đóng băng", "Băng lan ra kêu răng rắc rồi đông cứng lại.", ["freeze", "ice", "dong bang", "crackle"], (R) => {
  const b = buf(1.8);
  for (let i = 0; i < 70; i++) {
    const t = R.range(0, 0.7) ** 0.8;
    grain(b, { at: t, dur: R.range(0.002, 0.008), bp: R.range(3500, 10000), q: 2, vol: R.range(0.1, 0.4) * (0.4 + t), seed: R.seed() });
  }
  ["E7", "B6", "G6"].forEach((n, i) => tone(b, { at: 0.65 + i * 0.08, dur: 1, f: hz(n), fm: [2.76, (t) => 1.6 * Math.exp(-t / 0.06)], amp: perc(0.001, 0.3), vol: 0.25 }));
  tone(b, { dur: 0.9, wave: "noise", lp: 500, amp: bell(0.9, 0.7), vol: 0.35, seed: R.seed() });
  return reverb(b, { mix: 0.3, size: 0.7 });
});

def("magic", "lightning", "Sét đánh", "Tia sét giáng xuống: nổ đanh, xẹt điện, sấm rền.", ["lightning", "thunder", "set", "zap"], (R) => {
  const b = buf(2.6);
  tone(b, { dur: 0.08, wave: "noise", hp: 800, amp: perc(0.0003, 0.012), vol: 1.3, seed: R.seed() });
  tone(b, { dur: 0.45, wave: "saw", f: (t) => 75 + 45 * Math.sin(t * 900) * Math.sin(t * 237), lp: 3500, amp: perc(0.001, 0.1), vol: 0.6 });
  for (const at of [0.04, 0.09, 0.17]) tone(b, { at, dur: 0.05, wave: "noise", hp: 1500, amp: perc(0.0003, 0.008), vol: 0.7, seed: R.seed() });
  tone(b, { at: 0.05, dur: 2.4, wave: "noise", lp: xline([0, 900], [1.8, 120]), amp: (t) => (t < 0.08 ? t / 0.08 : Math.exp(-(t - 0.08) / 0.6)) * (0.8 + 0.2 * Math.sin(t * 17)), vol: 0.9, seed: R.seed() });
  drive(b, 1.8);
  return reverb(b, { mix: 0.3, size: 0.9, damp: 0.5 });
});

def("magic", "zap", "Điện giật", "Tia điện ngắn tách tách.", ["zap", "electric", "shock", "dien"], (R, v) => {
  const b = buf(0.5);
  tone(b, { dur: 0.3, wave: "square", duty: 0.3, f: (t) => [110, 160][v] * (1 + 0.6 * Math.sin(t * 1300) * Math.sin(t * 311)), lp: 5000, amp: perc(0.001, 0.08), vol: 0.45 });
  for (let i = 0; i < 9; i++) grain(b, { at: R.range(0, 0.22), dur: 0.004, bp: R.range(2500, 9000), vol: 0.5, seed: R.seed() });
  return drive(b, 1.8);
}, { vars: 2 });

def("magic", "heal", "Hồi máu", "Chuỗi chuông đi lên, ấm áp và lấp lánh.", ["heal", "hoi mau", "cure", "restore"], (R) => {
  const b = buf(2.2);
  ["C5", "E5", "G5", "C6", "E6", "G6"].forEach((n, i) => {
    tone(b, { at: i * 0.07, dur: 1.4, f: hz(n), fm: [2, (t) => 0.8 * Math.exp(-t / 0.2)], amp: perc(0.003, 0.45), vol: 0.22 });
    tone(b, { at: i * 0.07, dur: 1, wave: "tri", f: hz(n) * 2, amp: perc(0.003, 0.2), vol: 0.06 });
  });
  tone(b, { dur: 1.4, wave: "noise", hp: 7000, amp: bell(1.4, 0.4), vol: 0.1, seed: R.seed() });
  echo(b, 0.14, 0.35, 0.3);
  return reverb(b, { mix: 0.35, size: 0.8 });
});

def("magic", "shield-up", "Bật khiên", "Khiên năng lượng dựng lên, ù ù rồi ngân.", ["shield", "barrier", "khien", "protect"], (R) => {
  const b = buf(1.6);
  for (const d of [-0.1, 0.1]) tone(b, { dur: 1, wave: "saw", f: (t) => slide(110, 220, 0.3)(t) * 2 ** (d / 12), lp: xline([0, 300], [0.3, 3000], [1, 900]), q: 1.6, amp: adsr(0.01, 0.25, 0.45, 0.35, 0.55), vol: 0.3 });
  tone(b, { at: 0.25, dur: 1.2, f: 880, vib: [6, 0.3], fm: [2, 0.6], amp: perc(0.01, 0.35), vol: 0.2 });
  tone(b, { dur: 0.4, wave: "noise", bp: xline([0, 500], [0.35, 5000]), q: 3, amp: bell(0.4, 0.7), vol: 0.3, seed: R.seed() });
  return reverb(b, { mix: 0.25, size: 0.65 });
});

def("magic", "teleport", "Dịch chuyển", "Tiếng vèo lên cao kèm rung, rồi biến mất.", ["teleport", "warp", "blink", "dich chuyen"], (R) => {
  const b = buf(1.4);
  tone(b, { dur: 0.65, f: xline([0, 200], [0.6, 2200]), vib: [18, 1.2], fm: [0.5, 3], amp: bell(0.65, 0.35), vol: 0.5 });
  tone(b, { dur: 0.65, wave: "square", duty: 0.125, f: xline([0, 400], [0.6, 4400]), amp: bell(0.65, 0.4), vol: 0.1, lp: 6000 });
  tone(b, { dur: 0.65, wave: "noise", hp: xline([0, 1500], [0.6, 8000]), amp: bell(0.65, 0.6), vol: 0.2, seed: R.seed() });
  echo(b, 0.08, 0.45, 0.35);
  return reverb(b, { mix: 0.25, size: 0.6 });
});

def("magic", "buff", "Tăng sức mạnh", "Chuỗi nốt vọt lên nhanh: được buff.", ["buff", "power up", "tang", "boost"], (R) => {
  const b = buf(1.4);
  run(b, ["C5", "E5", "G5", "C6", "E6", "G6", "C7"], { gap: 0.045, inst: arp({ duty: 0.25, vol: 0.3, decay: 0.08 }) });
  whoosh(b, { dur: 0.4, lo: 500, hi: 4000, peak: 0.8, vol: 0.3, seed: R.seed() });
  tone(b, { at: 0.3, dur: 0.8, f: hz("C6"), vib: [6, 0.3, 0.1], amp: perc(0.01, 0.25), vol: 0.18, wave: "tri" });
  echo(b, 0.1, 0.3, 0.3);
  return reverb(b, { mix: 0.2, size: 0.5 });
});

def("magic", "debuff", "Giảm sức mạnh", "Chuỗi nốt thứ trượt xuống, nặng nề: bị debuff.", ["debuff", "curse", "giam", "weaken"], (R) => {
  const b = buf(1.6);
  ["G5", "Eb5", "C5", "G4", "Eb4"].forEach((n, i) => {
    for (const d of [-0.18, 0.18]) tone(b, { at: i * 0.08, dur: 0.5, wave: "saw", f: (t) => hz(n) * 2 ** (d / 12) * (1 - 0.03 * t), lp: 1500, amp: perc(0.003, 0.12), vol: 0.18 });
  });
  tone(b, { dur: 1, f: slide(220, 90, 0.9), amp: bell(1, 0.3), vol: 0.35 });
  return reverb(b, { mix: 0.3, size: 0.65 });
});

def("magic", "charge-up", "Tụ lực", "Năng lượng dồn lên, càng lúc càng cao và rung mạnh.", ["charge", "tu luc", "power", "build up"], (R) => {
  const b = buf(1.6);
  const f = xline([0, 150], [1.4, 1200]);
  tone(b, { dur: 1.5, wave: "saw", f: (t) => f(t) * (1 + 0.02 * (1 + t * 2) * Math.sin(2 * Math.PI * (6 + 12 * t) * t)), lp: xline([0, 500], [1.4, 7000]), amp: line([0, 0], [1.35, 1], [1.5, 0]), vol: 0.3 });
  tone(b, { dur: 1.5, f: (t) => f(t) * 2, amp: line([0, 0], [1.35, 0.6], [1.5, 0]), vol: 0.2 });
  tone(b, { dur: 1.5, wave: "noise", bp: (t) => f(t) * 4, q: 2, amp: line([0, 0], [1.4, 0.5], [1.5, 0]), vol: 0.3, seed: R.seed() });
  return reverb(b, { mix: 0.15, size: 0.5 });
});

def("magic", "sparkle", "Lấp lánh", "Những tiếng chuông nhỏ lấp lánh rải rác.", ["sparkle", "glitter", "lap lanh", "twinkle"], (R) => {
  const b = buf(2);
  for (let i = 0; i < 20; i++) {
    const at = R.range(0, 1), f = hz(R.pick(PENTA));
    tone(b, { at, dur: 0.7, f, fm: [2, (t) => 0.6 * Math.exp(-t / 0.04)], amp: perc(0.001, 0.12), vol: R.range(0.1, 0.25) * (1 - at * 0.6) });
  }
  return reverb(b, { mix: 0.4, size: 0.75 });
});

def("magic", "summon", "Triệu hồi", "Tiếng rền dâng lên cùng dàn hợp xướng, kết bằng tiếng nổ trầm.", ["summon", "trieu hoi", "ritual", "choir"], (R) => {
  const b = buf(3.4);
  for (const f of [55, 82.4, 110]) for (const d of [-0.08, 0.08]) tone(b, { dur: 1.5, wave: "saw", f: f * 2 ** (d / 12), lp: xline([0, 150], [1.3, 1600]), amp: line([0, 0], [1.3, 1], [1.5, 0]), vol: 0.12 });
  for (const n of ["A3", "C#4", "E4", "A4"]) for (const [bp, k] of [[800, 1], [1200, 0.5]]) tone(b, { at: 0.3, dur: 1.2, wave: "saw", f: hz(n), vib: [5, 0.15], bp, q: 3, amp: line([0, 0], [1, 1], [1.2, 0]), vol: 0.2 * k });
  boom(b, { at: 1.45, size: 0.5, seed: R.seed() });
  return reverb(b, { mix: 0.35, size: 0.85 });
});

def("magic", "poison", "Độc", "Bong bóng độc sủi ục ục.", ["poison", "doc", "toxic", "bubble"], (R) => {
  const b = buf(1.3);
  for (let i = 0; i < 18; i++) bubble(b, { at: R.range(0, 0.9), f: R.range(220, 650), vol: R.range(0.2, 0.45), len: R.range(0.03, 0.06) });
  tone(b, { dur: 1, wave: "noise", lp: 450, amp: bell(1, 0.3), vol: 0.35, seed: R.seed() });
  for (const d of [-0.3, 0.3]) tone(b, { dur: 1, wave: "saw", f: (t) => 196 * 2 ** (d / 12) * (1 - 0.1 * t), lp: 900, amp: bell(1, 0.2), vol: 0.07 });
  return reverb(b, { mix: 0.2, size: 0.5 });
});

def("magic", "dark-spell", "Phép bóng tối", "Âm u trầm dâng lên, tiếng hút ngược, rồi nện xuống.", ["dark", "shadow", "bong toi", "curse"], (R) => {
  const s = buf(1.3);
  tone(s, { dur: 0.3, wave: "noise", lp: 2500, amp: perc(0.002, 0.08), vol: 1, seed: R.seed() });
  reverb(s, { mix: 1, size: 0.9 });
  reverse(s);
  const b = buf(2.6);
  mixIn(b, s, 0, 0.8);
  for (const [f, d] of [[73.4, 0], [77.8, 0], [36.7, 0]]) tone(b, { dur: 1.6, wave: "saw", f: (t) => f * (1 - 0.05 * t) * 2 ** (d / 12), lp: 600, amp: bell(1.6, 0.7), vol: 0.22 });
  thump(b, { at: 1.25, f0: 120, f1: 35, decay: 0.15, noise: 0.7, lp: 1500, seed: R.seed() });
  drive(b, 1.6);
  return reverb(b, { mix: 0.3, size: 0.8 });
});

def("magic", "holy", "Phép thánh", "Hợp xướng trưởng ngân lên, sáng và ấm, kèm chuông.", ["holy", "thanh", "angel", "choir", "light"], (R) => {
  const b = buf(3);
  for (const n of ["C4", "E4", "G4", "C5", "E5"]) for (const d of [-0.07, 0.07]) for (const [bp, k] of [[800, 1], [1150, 0.6], [2600, 0.25]])
    tone(b, { dur: 1.9, wave: "saw", f: hz(n) * 2 ** (d / 12), vib: [5, 0.12, 0.3], bp, q: 2.5, amp: adsr(0.3, 0.6, 0.85, 0.7, 1.2), vol: 0.09 * k });
  ["G6", "C7", "E7"].forEach((n, i) => ding(b, { at: 0.2 + i * 0.15, f: n, vol: 0.12, decay: 0.5, ratio: 2, depth: 0.7 }));
  return reverb(b, { mix: 0.4, size: 0.85 });
});

def("magic", "wind-spell", "Phép gió", "Cơn gió xoáy rít qua.", ["wind", "gio", "gust", "tornado"], (R) => {
  const b = buf(1.5);
  const sweep = xline([0, 350], [0.45, 2600], [1.1, 600]);
  tone(b, { dur: 1.1, wave: "noise", bp: sweep, q: 2.5, amp: bell(1.1, 0.4), vol: 1, seed: R.seed() });
  tone(b, { dur: 1.1, wave: "noise", bp: (t) => sweep(t) * 1.6, q: 9, amp: bell(1.1, 0.5), vol: 0.6, seed: R.seed() });
  tone(b, { dur: 1.1, f: (t) => sweep(t) * 0.9, vib: [7, 0.6], amp: bell(1.1, 0.5), vol: 0.05 });
  return reverb(b, { mix: 0.2, size: 0.6 });
});

def("magic", "earth-spell", "Phép đất", "Mặt đất rung chuyển, đá trồi lên lạo xạo.", ["earth", "dat", "quake", "rock"], (R) => {
  const b = buf(1.8);
  tone(b, { dur: 1.4, wave: "noise", lp: 160, amp: bell(1.4, 0.25), vol: 1.2, seed: R.seed() });
  thump(b, { f0: 90, f1: 30, time: 0.2, decay: 0.2, noise: 0.8, lp: 1200, seed: R.seed() });
  for (let i = 0; i < 30; i++) {
    const t = R.range(0.1, 1.1);
    grain(b, { at: t, dur: R.range(0.01, 0.035), bp: R.range(600, 2500), q: 1.4, vol: R.range(0.15, 0.45), seed: R.seed() });
  }
  drive(b, 1.8);
  return reverb(b, { mix: 0.18, size: 0.6 });
});

def("magic", "magic-missile", "Đạn phép", "Viên đạn phép bay vút, kéo theo tiếng ngân.", ["missile", "bolt", "arcane", "dan phep"], (R) => {
  const b = buf(1.2);
  tone(b, { dur: 0.45, f: xline([0, 1600], [0.4, 500]), fm: [1.5, (t) => 2 * Math.exp(-t / 0.2)], vib: [22, 0.7], amp: perc(0.005, 0.15), vol: 0.5 });
  tone(b, { dur: 0.4, wave: "noise", bp: xline([0, 6000], [0.4, 2000]), q: 3, amp: perc(0.003, 0.1), vol: 0.25, seed: R.seed() });
  echo(b, 0.09, 0.4, 0.35);
  return reverb(b, { mix: 0.25, size: 0.6 });
});

// ---------- Nhặt đồ, vật phẩm ----------

def("pickup", "coin", "Đồng xu", "Nhặt đồng xu: ting ting.", ["coin", "xu", "money", "gold"], (R, v) => {
  const b = buf(0.7);
  if (v === 0) {
    tone(b, { dur: 0.07, wave: "square", f: hz("A5"), amp: adsr(0.001, 0.05, 0.7, 0.005, 0.065), vol: 0.35 });
    tone(b, { at: 0.07, dur: 0.5, wave: "square", f: hz("E6"), amp: perc(0.001, 0.14), vol: 0.35, lp: 7000 });
  } else if (v === 1) {
    ["E6", "G#6", "B6"].forEach((n, i) => tone(b, { at: i * 0.045, dur: 0.5, f: hz(n), fm: [3, (t) => 1 * Math.exp(-t / 0.05)], amp: perc(0.001, 0.12), vol: 0.35 }));
  } else {
    tone(b, { dur: 0.06, wave: "square", duty: 0.125, f: hz("C6"), amp: perc(0.001, 0.04), vol: 0.35 });
    tone(b, { at: 0.06, dur: 0.4, wave: "square", duty: 0.125, f: hz("C7"), amp: perc(0.001, 0.1), vol: 0.35 });
  }
  return echo(b, 0.08, 0.2, 0.2);
}, { vars: 3 });

def("pickup", "coins", "Nhiều xu", "Một nắm xu rơi leng keng.", ["coins", "money", "loot", "nhieu xu"], (R) => {
  const b = buf(1.2);
  for (let i = 0; i < 9; i++) {
    const at = R.range(0, 0.6), f = hz(R.pick(["E6", "G6", "A6", "B6", "D7"]));
    partials(b, { at, f, vol: R.range(0.15, 0.3), list: [[1, 1, 0.12], [2.4, 0.5, 0.06], [3.9, 0.3, 0.03]] });
  }
  return reverb(b, { mix: 0.15, size: 0.4 });
});

def("pickup", "gem", "Ngọc", "Nhặt viên ngọc quý: tiếng ngân trong vắt.", ["gem", "ngoc", "diamond", "jewel"], (R) => {
  const b = buf(1.6);
  ["B6", "E7", "B7"].forEach((n, i) => tone(b, { at: i * 0.06, dur: 1.2, f: hz(n), fm: [4, (t) => 2 * Math.exp(-t / 0.05)], amp: perc(0.001, 0.3), vol: 0.25 }));
  tone(b, { dur: 0.6, wave: "noise", hp: 8000, amp: perc(0.005, 0.15), vol: 0.12, seed: R.seed() });
  return reverb(b, { mix: 0.3, size: 0.7 });
});

def("pickup", "power-up", "Vật phẩm sức mạnh", "Ăn vật phẩm tăng sức mạnh: chuỗi nốt leo lên rộn ràng.", ["power up", "powerup", "upgrade", "suc manh"], (R) => {
  const b = buf(1.2);
  const notes = ["C5", "E5", "G5", "C6", "D5", "F#5", "A5", "D6", "E5", "G#5", "B5", "E6", "F#5", "A#5", "C#6", "F#6"];
  run(b, notes, { gap: 0.038, inst: lead({ duty: 0.5, vol: 0.3, vib: 0 }) });
  return echo(b, 0.07, 0.2, 0.15);
});

def("pickup", "heart", "Trái tim", "Nhặt trái tim hồi máu, hai nốt dịu.", ["heart", "tim", "life", "health"], (R) => {
  const b = buf(1.2);
  tone(b, { dur: 0.3, wave: "tri", f: hz("G5"), amp: perc(0.003, 0.08), vol: 0.5 });
  tone(b, { at: 0.1, dur: 0.9, wave: "tri", f: hz("C6"), vib: [5, 0.2, 0.15], amp: perc(0.003, 0.25), vol: 0.5 });
  tone(b, { at: 0.1, dur: 0.9, f: hz("C7"), amp: perc(0.003, 0.18), vol: 0.12 });
  return reverb(b, { mix: 0.25, size: 0.5 });
});

def("pickup", "key", "Chìa khóa", "Chùm chìa khóa leng keng.", ["key", "chia khoa", "unlock"], (R) => {
  const b = buf(1);
  for (let i = 0; i < 7; i++) {
    const at = R.range(0, 0.25);
    partials(b, { at, f: R.range(2600, 4600), vol: R.range(0.15, 0.3), list: [[1, 1, 0.04], [1.6, 0.6, 0.03], [2.7, 0.4, 0.02]] });
  }
  ding(b, { at: 0.18, f: "E6", vol: 0.3, decay: 0.35 });
  ding(b, { at: 0.24, f: "B6", vol: 0.25, decay: 0.35 });
  return reverb(b, { mix: 0.2, size: 0.45 });
});

def("pickup", "extra-life", "Thêm mạng", "Được thêm một mạng: giai điệu ngắn vui tươi.", ["1up", "extra life", "them mang", "life"], (R) => {
  const b = buf(1);
  run(b, ["C5", "E5", "G5", "E5", "G5"], { gap: 0.075, inst: lead({ duty: 0.5, vol: 0.3, vib: 0 }) });
  lead({ duty: 0.5, vol: 0.3 })(b, 0.375, 0.35, hz("C6"));
  return echo(b, 0.1, 0.2, 0.15);
});

def("pickup", "chest-open", "Mở rương", "Nắp rương kẽo kẹt mở ra, ánh sáng lóe lên.", ["chest", "ruong", "treasure", "open"], (R) => {
  const b = buf(2.4);
  tone(b, { dur: 0.5, wave: "saw", f: (t) => 55 + 25 * Math.sin(t * 31) + 10 * Math.sin(t * 87), bp: 1300, q: 5, amp: bell(0.5, 0.5), vol: 0.9 });
  knock(b, { at: 0.5, f: 180, vol: 0.9, seed: R.seed() });
  ["C6", "E6", "G6", "C7", "E7"].forEach((n, i) => tone(b, { at: 0.55 + i * 0.06, dur: 1.4, wave: "tri", f: hz(n), amp: perc(0.003, 0.4), vol: 0.2 }));
  tone(b, { at: 0.55, dur: 1.2, wave: "noise", hp: 7000, amp: bell(1.2, 0.3), vol: 0.1, seed: R.seed() });
  return reverb(b, { mix: 0.3, size: 0.7 });
});

def("pickup", "potion", "Uống thuốc", "Ực ực ực, rồi một tiếng chuông.", ["potion", "drink", "thuoc", "gulp"], (R) => {
  const b = buf(1.6);
  for (const at of [0, 0.22, 0.44]) {
    tone(b, { at, dur: 0.12, f: slide(170, 420, 0.07), amp: perc(0.006, 0.035), vol: 0.6, wave: "tri" });
    tone(b, { at, dur: 0.1, wave: "noise", bp: 600, q: 2, amp: perc(0.004, 0.03), vol: 0.3, seed: R.seed() });
  }
  ding(b, { at: 0.7, f: "E6", vol: 0.3 });
  ding(b, { at: 0.76, f: "B6", vol: 0.2 });
  return reverb(b, { mix: 0.2, size: 0.5 });
});

def("pickup", "item-get", "Nhận vật phẩm", "Một hợp âm được rải nhanh, ngân lên rạng rỡ.", ["item", "get", "nhan", "reward"], (R) => {
  const b = buf(1.8);
  ["C5", "E5", "G5", "B5", "D6"].forEach((n, i) => tone(b, { at: i * 0.03, dur: 1.4, wave: "tri", f: hz(n), vib: [5, 0.15, 0.3], amp: adsr(0.005, 0.4, 0.4, 0.4, 0.6), vol: 0.22 }));
  for (let i = 0; i < 8; i++) ding(b, { at: 0.15 + R.range(0, 0.5), f: R.pick(PENTA), vol: 0.07, decay: 0.15 });
  return reverb(b, { mix: 0.3, size: 0.65 });
});

def("pickup", "star", "Ngôi sao", "Tiếng sao rơi lấp lánh trượt xuống.", ["star", "sao", "twinkle", "bonus"], (R) => {
  const b = buf(1.6);
  [...PENTA].reverse().forEach((n, i) => ding(b, { at: i * 0.04, f: n, vol: 0.2, decay: 0.2, ratio: 2, depth: 0.8 }));
  return reverb(b, { mix: 0.35, size: 0.7 });
});

def("pickup", "ammo", "Nhặt đạn", "Nhặt hộp đạn: lách cách và bíp.", ["ammo", "dan", "bullets"], (R) => {
  const b = buf(0.5);
  for (const [at, f] of [[0, 1800], [0.06, 2300]]) partials(b, { at, f, vol: 0.4, list: [[1, 1, 0.015], [1.7, 0.6, 0.01], [2.9, 0.4, 0.008]] });
  tone(b, { at: 0.12, dur: 0.07, wave: "square", f: 1500, amp: adsr(0.001, 0.05, 0.6, 0.01, 0.06), vol: 0.25, lp: 5000 });
  return b;
});

def("pickup", "eat", "Ăn", "Cắn rau ráu hai miếng.", ["eat", "food", "an", "crunch"], (R) => {
  const b = buf(0.6);
  for (const t0 of [0, 0.26]) {
    for (let i = 0; i < 14; i++) grain(b, { at: t0 + R.range(0, 0.07), dur: R.range(0.004, 0.012), bp: R.range(1200, 4500), q: 1.3, vol: R.range(0.2, 0.6), seed: R.seed() });
    tone(b, { at: t0, dur: 0.1, wave: "noise", lp: 1500, amp: perc(0.002, 0.03), vol: 0.5, seed: R.seed() });
  }
  return b;
});

// ---------- Giao diện ----------

def("ui", "click", "Bấm nút", "Tiếng tách gọn khi bấm nút.", ["click", "button", "bam", "tap"], (R, v) => {
  const b = buf(0.1);
  if (v === 0) {
    tone(b, { dur: 0.05, f: 1500, amp: perc(0.0005, 0.01), vol: 0.6 });
    tone(b, { dur: 0.01, wave: "noise", hp: 4000, amp: perc(0.0002, 0.002), vol: 0.4, seed: R.seed() });
  } else tone(b, { dur: 0.06, wave: "square", f: 800, lp: 3000, amp: perc(0.0005, 0.015), vol: 0.4 });
  return b;
}, { vars: 2, gain: 0.7 });

def("ui", "hover", "Rê chuột", "Tiếng tíc rất nhẹ khi rê qua một mục.", ["hover", "tick", "re chuot"], () => {
  const b = buf(0.06);
  tone(b, { dur: 0.04, f: 2400, amp: perc(0.0008, 0.007), vol: 0.5 });
  return b;
}, { gain: 0.45 });

def("ui", "confirm", "Xác nhận", "Hai nốt đi lên: đồng ý.", ["confirm", "ok", "accept", "xac nhan"], () => {
  const b = buf(0.5);
  tone(b, { dur: 0.08, wave: "square", duty: 0.25, f: hz("C6"), lp: 4000, amp: adsr(0.001, 0.05, 0.6, 0.01, 0.07), vol: 0.3 });
  tone(b, { at: 0.08, dur: 0.35, wave: "square", duty: 0.25, f: hz("G6"), lp: 4000, amp: perc(0.001, 0.1), vol: 0.3 });
  tone(b, { at: 0.08, dur: 0.35, wave: "tri", f: hz("G5"), amp: perc(0.001, 0.12), vol: 0.25 });
  return b;
}, { gain: 0.8 });

def("ui", "cancel", "Hủy", "Hai nốt đi xuống: quay lại.", ["cancel", "back", "huy"], () => {
  const b = buf(0.5);
  tone(b, { dur: 0.08, wave: "tri", f: hz("E6"), amp: adsr(0.001, 0.05, 0.6, 0.01, 0.07), vol: 0.5 });
  tone(b, { at: 0.08, dur: 0.3, wave: "tri", f: hz("A5"), amp: perc(0.001, 0.08), vol: 0.5 });
  return b;
}, { gain: 0.8 });

def("ui", "error", "Lỗi", "Tiếng è è báo không làm được.", ["error", "wrong", "denied", "loi"], () => {
  const b = buf(0.4);
  for (const at of [0, 0.14]) for (const f of [180, 186]) tone(b, { at, dur: 0.11, wave: "square", f, lp: 1600, amp: adsr(0.002, 0.05, 0.8, 0.01, 0.1), vol: 0.25 });
  return b;
}, { gain: 0.8 });

def("ui", "menu-open", "Mở menu", "Vụt lên kèm tiếng bíp nhẹ.", ["menu", "open", "mo"], (R) => {
  const b = buf(0.3);
  tone(b, { dur: 0.16, wave: "noise", bp: xline([0, 800], [0.15, 3500]), q: 2, amp: bell(0.16, 0.7), vol: 0.6, seed: R.seed() });
  tone(b, { at: 0.06, dur: 0.12, f: slide(600, 1200, 0.06), amp: perc(0.002, 0.04), vol: 0.4 });
  return b;
}, { gain: 0.75 });

def("ui", "menu-close", "Đóng menu", "Vụt xuống, đóng lại.", ["menu", "close", "dong"], (R) => {
  const b = buf(0.3);
  tone(b, { dur: 0.16, wave: "noise", bp: xline([0, 3500], [0.15, 800]), q: 2, amp: bell(0.16, 0.3), vol: 0.6, seed: R.seed() });
  tone(b, { dur: 0.12, f: slide(1200, 600, 0.06), amp: perc(0.002, 0.04), vol: 0.4 });
  return b;
}, { gain: 0.75 });

def("ui", "text-blip", "Chữ chạy", "Tiếng bíp từng chữ khi hội thoại hiện ra. Phát mỗi ký tự một lần.", ["text", "dialog", "typing", "blip", "chu"], (R, v) => {
  const b = buf(0.06);
  tone(b, { dur: 0.045, wave: "square", duty: [0.5, 0.25, 0.125][v], f: [520, 780, 1050][v], lp: 3500, amp: perc(0.0005, 0.015), vol: 0.4 });
  return b;
}, { vars: 3, gain: 0.6 });

def("ui", "notify", "Thông báo", "Hai tiếng chuông báo có tin.", ["notification", "alert", "thong bao", "ping"], () => {
  const b = buf(1.2);
  ding(b, { f: "G6", vol: 0.4, decay: 0.3, ratio: 2, depth: 0.6 });
  ding(b, { at: 0.12, f: "D7", vol: 0.35, decay: 0.4, ratio: 2, depth: 0.6 });
  return reverb(b, { mix: 0.2, size: 0.4 });
}, { gain: 0.85 });

def("ui", "level-up", "Lên cấp", "Chuỗi nốt leo lên rồi một hợp âm ngân: lên cấp!", ["level up", "len cap", "lvl"], (R) => {
  const b = buf(1.8);
  run(b, ["C5", "E5", "G5", "C6", "E6", "G6"], { gap: 0.055, inst: arp({ duty: 0.25, vol: 0.3, decay: 0.09 }) });
  for (const n of ["C6", "E6", "G6", "C7"]) tone(b, { at: 0.34, dur: 1, wave: "square", duty: 0.25, f: hz(n), vib: [6, 0.2, 0.2], lp: 5000, amp: adsr(0.005, 0.2, 0.5, 0.35, 0.5), vol: 0.1 });
  tone(b, { at: 0.34, dur: 1, wave: "tri", f: hz("C4"), amp: adsr(0.005, 0.3, 0.6, 0.3, 0.5), vol: 0.4 });
  for (let i = 0; i < 6; i++) ding(b, { at: 0.4 + R.range(0, 0.4), f: R.pick(PENTA), vol: 0.06, decay: 0.12 });
  echo(b, 0.12, 0.25, 0.2);
  return reverb(b, { mix: 0.2, size: 0.55 });
});

def("ui", "toggle-on", "Bật công tắc", "Tách và một nốt đi lên.", ["toggle", "switch", "on", "bat"], () => {
  const b = buf(0.15);
  tone(b, { dur: 0.01, wave: "noise", hp: 3000, amp: perc(0.0002, 0.002), vol: 0.5, seed: 4 });
  tone(b, { dur: 0.08, f: slide(650, 1100, 0.04), amp: perc(0.001, 0.025), vol: 0.5 });
  return b;
}, { gain: 0.7 });

def("ui", "toggle-off", "Tắt công tắc", "Tách và một nốt đi xuống.", ["toggle", "switch", "off", "tat"], () => {
  const b = buf(0.15);
  tone(b, { dur: 0.01, wave: "noise", hp: 3000, amp: perc(0.0002, 0.002), vol: 0.5, seed: 4 });
  tone(b, { dur: 0.08, f: slide(1100, 650, 0.04), amp: perc(0.001, 0.025), vol: 0.5 });
  return b;
}, { gain: 0.7 });

def("ui", "select", "Chọn mục", "Tiếng bíp vút lên khi chọn.", ["select", "choose", "chon"], () => {
  const b = buf(0.12);
  tone(b, { dur: 0.07, wave: "square", duty: 0.125, f: slide(900, 1500, 0.04), lp: 5000, amp: perc(0.001, 0.025), vol: 0.35 });
  return b;
}, { gain: 0.7 });

def("ui", "pause", "Tạm dừng", "Ba nốt đi xuống: game dừng lại.", ["pause", "tam dung", "stop"], () => {
  const b = buf(0.8);
  run(b, ["C6", "G5", "E5"], { gap: 0.07, inst: (o, at, len, f) => tone(o, { at, dur: 0.4, wave: "tri", f, amp: perc(0.002, 0.1), vol: 0.5 }) });
  return reverb(b, { mix: 0.15, size: 0.4 });
}, { gain: 0.8 });

def("ui", "countdown", "Đếm ngược", "Bíp, bíp, bíp... BÍP! Đếm ngược 3 giây.", ["countdown", "dem nguoc", "timer", "race start"], () => {
  const b = buf(4);
  for (const at of [0, 1, 2]) tone(b, { at, dur: 0.16, wave: "square", duty: 0.5, f: 880, lp: 4000, amp: adsr(0.002, 0.05, 0.8, 0.02, 0.14), vol: 0.3 });
  tone(b, { at: 3, dur: 0.7, wave: "square", duty: 0.5, f: 1760, lp: 5000, amp: adsr(0.002, 0.2, 0.7, 0.1, 0.55), vol: 0.3 });
  return b;
});

def("ui", "purchase", "Mua hàng", "Tiếng két tiền: ting cùng tiếng xu.", ["buy", "purchase", "shop", "cash", "mua"], (R) => {
  const b = buf(1.4);
  partials(b, { f: 2100, vol: 0.4, list: [[1, 1, 0.35], [2.01, 0.5, 0.25], [3.02, 0.25, 0.15]] });
  tone(b, { dur: 0.03, wave: "noise", hp: 3000, amp: perc(0.0002, 0.005), vol: 0.5, seed: R.seed() });
  for (let i = 0; i < 6; i++) partials(b, { at: 0.12 + R.range(0, 0.35), f: hz(R.pick(["E6", "G6", "B6", "D7"])), vol: 0.15, list: [[1, 1, 0.1], [2.4, 0.5, 0.05]] });
  return reverb(b, { mix: 0.15, size: 0.4 });
});

def("ui", "achievement", "Thành tựu", "Hợp âm rải lấp lánh, ngân dài: mở khóa thành tựu.", ["achievement", "trophy", "unlock", "thanh tuu"], (R) => {
  const b = buf(2.6);
  ["C5", "G5", "C6", "E6", "G6", "C7"].forEach((n, i) => tone(b, { at: i * 0.05, dur: 1.8, wave: "tri", f: hz(n), amp: perc(0.003, 0.6), vol: 0.2 }));
  ["E6", "G6", "C7"].forEach((n, i) => ding(b, { at: 0.35 + i * 0.1, f: n, vol: 0.15, decay: 0.5, ratio: 2, depth: 0.5 }));
  return reverb(b, { mix: 0.4, size: 0.75 });
});

// ---------- Nhảy, di chuyển ----------

def("move", "jump", "Nhảy", "Tiếng nhảy vút lên.", ["jump", "nhay", "hop"], (R, v) => {
  const b = buf(0.3);
  if (v === 0) tone(b, { dur: 0.18, wave: "square", duty: 0.25, f: slide(220, 680, 0.13), lp: 5000, amp: adsr(0.002, 0.08, 0.5, 0.05, 0.12), vol: 0.35 });
  else if (v === 1) tone(b, { dur: 0.16, wave: "tri", f: slide(300, 900, 0.1), amp: adsr(0.002, 0.07, 0.6, 0.05, 0.1), vol: 0.6 });
  else tone(b, { dur: 0.2, f: slide(330, 760, 0.12), fm: [1, 1.2], amp: adsr(0.002, 0.08, 0.5, 0.06, 0.13), vol: 0.5 });
  return b;
}, { vars: 3 });

def("move", "double-jump", "Nhảy đôi", "Bật lần hai trên không, cao hơn và có tiếng gió.", ["double jump", "nhay doi", "air"], (R) => {
  const b = buf(0.35);
  tone(b, { dur: 0.16, wave: "square", duty: 0.125, f: slide(450, 1200, 0.1), lp: 6000, amp: adsr(0.002, 0.07, 0.5, 0.05, 0.1), vol: 0.3 });
  whoosh(b, { dur: 0.2, lo: 800, hi: 4000, vol: 0.35, seed: R.seed() });
  return b;
});

def("move", "land", "Tiếp đất", "Rơi xuống đất bịch một tiếng, bụi bay nhẹ.", ["land", "tiep dat", "fall", "thud"], (R) => {
  const b = buf(0.4);
  thump(b, { f0: 115, f1: 45, time: 0.05, decay: 0.05, noise: 0.7, lp: 1200, seed: R.seed() });
  tone(b, { dur: 0.2, wave: "noise", hp: 2500, amp: perc(0.005, 0.04), vol: 0.15, seed: R.seed() });
  return b;
});

def("move", "step-grass", "Bước trên cỏ", "Tiếng chân giẫm cỏ sột soạt.", ["footstep", "grass", "buoc", "co"], (R, v) => {
  const b = buf(0.2);
  for (let i = 0; i < 10; i++) grain(b, { at: R.range(0, 0.05), dur: R.range(0.004, 0.012), bp: R.range(2000, 5500), q: 1.2, vol: R.range(0.2, 0.5), seed: R.seed() });
  tone(b, { dur: 0.08, wave: "noise", lp: [1400, 1700, 1200][v], amp: perc(0.002, 0.025), vol: 0.5, seed: R.seed() });
  return b;
}, { vars: 3, gain: 0.8 });

def("move", "step-stone", "Bước trên đá", "Tiếng giày nện trên nền đá cứng.", ["footstep", "stone", "buoc", "da"], (R, v) => {
  const b = buf(0.3);
  tone(b, { dur: 0.02, wave: "noise", hp: 1500, amp: perc(0.0003, 0.004), vol: 0.6, seed: R.seed() });
  tone(b, { dur: 0.1, f: slide([170, 150, 190][v], 90, 0.03), amp: perc(0.001, 0.025), vol: 0.6 });
  tone(b, { dur: 0.05, wave: "noise", bp: 800, amp: perc(0.0005, 0.012), vol: 0.5, seed: R.seed() });
  return reverb(b, { mix: 0.12, size: 0.35 });
}, { vars: 3, gain: 0.8 });

def("move", "step-wood", "Bước trên gỗ", "Tiếng chân bước trên sàn gỗ cộp cộp.", ["footstep", "wood", "buoc", "go"], (R, v) => {
  const b = buf(0.3);
  knock(b, { f: [210, 190, 235][v], vol: 0.8, seed: R.seed() });
  thump(b, { f0: 120, f1: 70, decay: 0.03, vol: 0.5, noise: 0.2, lp: 1500, seed: R.seed() });
  return reverb(b, { mix: 0.1, size: 0.35 });
}, { vars: 3, gain: 0.8 });

def("move", "dash", "Lướt", "Lướt nhanh một đoạn: vụt gió kèm tiếng rít.", ["dash", "luot", "sprint", "roll"], (R) => {
  const b = buf(0.45);
  whoosh(b, { dur: 0.22, lo: 900, hi: 5000, peak: 0.25, seed: R.seed() });
  tone(b, { dur: 0.2, wave: "square", duty: 0.125, f: slide(300, 900, 0.1), lp: 3000, amp: perc(0.002, 0.05), vol: 0.15 });
  return echo(b, 0.06, 0.25, 0.2);
});

def("move", "spring", "Lò xo", "Boing! Bật nảy lò xo.", ["spring", "boing", "bounce", "lo xo"], () => {
  const b = buf(0.7);
  tone(b, { dur: 0.6, f: (t) => 280 * (1 + 0.8 * t) * (1 + 0.25 * Math.sin(t * 2 * Math.PI * 14) * Math.exp(-t / 0.25)), amp: perc(0.002, 0.17), vol: 0.6 });
  tone(b, { dur: 0.6, wave: "tri", f: (t) => 560 * (1 + 0.8 * t) * (1 + 0.25 * Math.sin(t * 2 * Math.PI * 14) * Math.exp(-t / 0.25)), amp: perc(0.002, 0.1), vol: 0.15 });
  return b;
});

def("move", "splash", "Tõm nước", "Rơi tõm xuống nước, bọt sủi lên.", ["splash", "water", "tom", "dive"], (R) => {
  const b = buf(1.2);
  tone(b, { dur: 0.3, wave: "noise", bp: 1100, q: 0.8, amp: perc(0.002, 0.07), vol: 1, seed: R.seed() });
  tone(b, { dur: 0.8, wave: "noise", lp: xline([0, 4000], [0.6, 800]), amp: perc(0.01, 0.18), vol: 0.5, seed: R.seed() });
  thump(b, { f0: 160, f1: 60, decay: 0.04, vol: 0.5, noise: 0, seed: 1 });
  for (let i = 0; i < 10; i++) bubble(b, { at: R.range(0.08, 0.6), f: R.range(400, 1100), vol: R.range(0.1, 0.25), len: 0.03 });
  return reverb(b, { mix: 0.15, size: 0.45 });
});

def("move", "swim", "Bơi", "Tiếng quẫy nước, bì bõm.", ["swim", "boi", "paddle", "water"], (R) => {
  const b = buf(1);
  for (const at of [0, 0.42]) {
    tone(b, { at, dur: 0.38, wave: "noise", lp: xline([0, 500], [0.15, 1800], [0.38, 400]), amp: bell(0.38, 0.35), vol: 1, seed: R.seed() });
    for (let i = 0; i < 4; i++) bubble(b, { at: at + R.range(0.1, 0.35), f: R.range(500, 1000), vol: 0.12, len: 0.025 });
  }
  return b;
});

def("move", "climb", "Leo thang", "Từng bước leo thang gỗ.", ["climb", "ladder", "leo", "thang"], (R) => {
  const b = buf(0.9);
  [0, 0.2, 0.4, 0.6].forEach((at, i) => knock(b, { at, f: i % 2 ? 260 : 230, vol: 0.7, seed: R.seed() }));
  return reverb(b, { mix: 0.1, size: 0.3 });
});

def("move", "slide", "Trượt", "Trượt dài trên mặt đất, sột sột.", ["slide", "truot", "skid"], (R) => {
  const b = buf(0.7);
  tone(b, { dur: 0.6, wave: "noise", bp: 1500, q: 0.8, amp: (t) => bell(0.6, 0.15)(t) * (0.7 + 0.3 * Math.sin(t * 190) * Math.sin(t * 53)), vol: 1, seed: R.seed() });
  tone(b, { dur: 0.6, wave: "noise", lp: 400, amp: bell(0.6, 0.15), vol: 0.5, seed: R.seed() });
  return b;
});

def("move", "wing-flap", "Vỗ cánh", "Ba nhịp vỗ cánh phành phạch.", ["wings", "flap", "fly", "vo canh"], (R) => {
  const b = buf(0.6);
  for (const at of [0, 0.15, 0.3]) tone(b, { at, dur: 0.11, wave: "noise", lp: 800, amp: bell(0.11, 0.3), vol: 1, seed: R.seed() });
  return b;
});

def("move", "door-open", "Mở cửa gỗ", "Chốt cửa lách cách, cánh cửa kẽo kẹt mở ra.", ["door", "cua", "creak", "open"], (R) => {
  const b = buf(1.4);
  partials(b, { f: 1500, vol: 0.4, list: [[1, 1, 0.015], [1.8, 0.5, 0.01]] });
  tone(b, { at: 0.12, dur: 0.9, wave: "saw", f: (t) => 70 + 18 * Math.sin(t * 9) + 9 * Math.sin(t * 41) + 4 * Math.sin(t * 113), bp: xline([0, 1100], [0.9, 1700]), q: 6, amp: bell(0.9, 0.4), vol: 0.9 });
  knock(b, { at: 1.05, f: 150, vol: 0.4, seed: R.seed() });
  return reverb(b, { mix: 0.15, size: 0.5 });
});

void clang; void boom; void crush; void shape; void echo; void bellI; void triBass; void grain;
