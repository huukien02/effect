// Đánh, vung chém, bắn, nổ.
import { def } from "./list.js";
import { buf, tone, partials, grain, perc, adsr, slide, xline, line, bell, filter, drive, echo, reverb, crush, mixIn, reverse, shape, hz } from "./synth.js";
import { whoosh, clang, shing, knock, thump, boom, bubble } from "./inst.js";

// ---------- Đánh, va chạm ----------

def("hit", "punch", "Đấm", "Cú đấm chắc tay, có tiếng thụi và tiếng bộp.", ["punch", "dam", "hit"], (R, v) => {
  const b = buf(0.4);
  thump(b, { f0: [150, 175, 130][v], f1: 48, time: 0.09, decay: 0.07, noise: 0.75, lp: [3500, 4500, 2800][v], seed: R.seed() });
  tone(b, { dur: 0.04, wave: "noise", bp: 1800, q: 1.4, amp: perc(0.0003, 0.006), vol: 0.6, seed: R.seed() });
  return drive(b, 1.8);
}, { vars: 3 });

def("hit", "kick", "Đá", "Cú đá trầm và nặng hơn cú đấm.", ["kick", "da"], (R) => {
  const b = buf(0.5);
  whoosh(b, { dur: 0.12, lo: 400, hi: 1800, vol: 0.35, seed: R.seed() });
  thump(b, { at: 0.1, f0: 120, f1: 38, time: 0.12, decay: 0.1, noise: 0.8, lp: 2200, seed: R.seed() });
  return drive(b, 2.2);
});

def("hit", "slap", "Tát", "Tiếng tát đanh, giòn.", ["slap", "tat"], (R) => {
  const b = buf(0.3);
  tone(b, { dur: 0.08, wave: "noise", bp: 2400, q: 1.1, amp: perc(0.0004, 0.014), vol: 1, seed: R.seed() });
  tone(b, { dur: 0.06, wave: "noise", hp: 5000, amp: perc(0.0002, 0.006), vol: 0.5, seed: R.seed() });
  tone(b, { dur: 0.05, f: slide(300, 180, 0.02), amp: perc(0.0005, 0.012), vol: 0.5 });
  return reverb(b, { mix: 0.12, size: 0.3 });
});

def("hit", "heavy-hit", "Đòn nặng", "Đòn trúng thật mạnh: cú thụi, tiếng rền và chút vang.", ["heavy", "smash", "nang"], (R) => {
  const b = buf(0.9);
  thump(b, { f0: 170, f1: 45, time: 0.1, decay: 0.09, noise: 0.9, lp: 5000, seed: R.seed() });
  tone(b, { dur: 0.7, f: slide(75, 32, 0.3), amp: perc(0.002, 0.16), vol: 0.8 });
  tone(b, { dur: 0.3, wave: "noise", lp: slide(4000, 300, 0.2), amp: perc(0.001, 0.06), vol: 0.5, seed: R.seed() });
  drive(b, 2.6);
  return reverb(b, { mix: 0.18, size: 0.55 });
});

def("hit", "critical", "Chí mạng", "Đòn chí mạng: cú đập nặng kèm tiếng ngân kim loại sáng.", ["crit", "critical", "chi mang"], (R) => {
  const b = buf(1.2);
  thump(b, { f0: 180, f1: 45, time: 0.1, decay: 0.09, noise: 1, lp: 6000, seed: R.seed() });
  tone(b, { dur: 0.6, f: slide(70, 30, 0.3), amp: perc(0.002, 0.15), vol: 0.7 });
  tone(b, { at: 0.005, dur: 0.9, f: 1760, fm: [1.41, (t) => 2.5 * Math.exp(-t / 0.08)], amp: perc(0.001, 0.25), vol: 0.35 });
  tone(b, { at: 0.005, dur: 0.6, f: 2637, amp: perc(0.001, 0.18), vol: 0.15 });
  tone(b, { dur: 0.15, wave: "noise", hp: 4000, amp: perc(0.0005, 0.03), vol: 0.4, seed: R.seed() });
  drive(b, 2);
  echo(b, 0.11, 0.3, 0.25);
  return reverb(b, { mix: 0.2, size: 0.6 });
});

def("hit", "metal-clang", "Va kim loại", "Hai món kim loại va nhau, ngân dài.", ["metal", "clang", "kim loai", "sword clash"], (R, v) => {
  const b = buf(1.6);
  clang(b, { f: [520, 690][v], decay: [1, 0.8][v], seed: R.seed() });
  thump(b, { f0: 200, f1: 90, time: 0.03, decay: 0.03, vol: 0.4, noise: 0.3, seed: R.seed() });
  return reverb(b, { mix: 0.15, size: 0.5 });
}, { vars: 2 });

def("hit", "shield-block", "Đỡ khiên", "Đòn đánh trúng khiên: tiếng bịch trầm lẫn kim loại.", ["block", "shield", "do", "khien"], (R) => {
  const b = buf(0.9);
  clang(b, { f: 310, decay: 0.55, vol: 0.8, seed: R.seed() });
  thump(b, { f0: 160, f1: 60, time: 0.06, decay: 0.06, noise: 0.9, lp: 2500, seed: R.seed() });
  drive(b, 1.6);
  return reverb(b, { mix: 0.14, size: 0.45 });
});

def("hit", "wood-hit", "Gõ gỗ", "Gậy gỗ hoặc khúc cây va nhau.", ["wood", "go", "staff"], (R, v) => {
  const b = buf(0.4);
  knock(b, { f: [330, 260][v], seed: R.seed() });
  knock(b, { at: 0.004, f: [330, 260][v] * 1.37, vol: 0.4, seed: R.seed() });
  return reverb(b, { mix: 0.12, size: 0.35 });
}, { vars: 2 });

def("hit", "rock-crush", "Đập vỡ đá", "Đá bị đập vỡ, vụn đá lăn lạo xạo.", ["rock", "stone", "da", "crush"], (R) => {
  const b = buf(1);
  thump(b, { f0: 130, f1: 50, time: 0.06, decay: 0.07, noise: 1, lp: 2200, seed: R.seed() });
  for (let i = 0; i < 26; i++) {
    const t = R.range(0, 0.55) ** 1.3;
    grain(b, { at: t, dur: R.range(0.008, 0.03), bp: R.range(700, 3200), q: 1.6, vol: R.range(0.15, 0.6) * Math.exp(-t * 2.5), seed: R.seed() });
  }
  drive(b, 1.5);
  return reverb(b, { mix: 0.12, size: 0.4 });
});

def("hit", "glass-break", "Vỡ kính", "Kính vỡ tan, mảnh vụn leng keng rơi.", ["glass", "break", "vo kinh", "shatter"], (R) => {
  const b = buf(1.4);
  tone(b, { dur: 0.25, wave: "noise", hp: 3500, amp: perc(0.0005, 0.05), vol: 0.8, seed: R.seed() });
  thump(b, { f0: 300, f1: 120, time: 0.02, decay: 0.02, vol: 0.4, noise: 0, seed: 1 });
  for (let i = 0; i < 34; i++) {
    const t = R.range(0, 0.8) ** 1.6, f = R.range(2400, 7500);
    tone(b, { at: t, dur: 0.3, f, amp: perc(0.0005, R.range(0.02, 0.09)), vol: R.range(0.06, 0.2) * Math.exp(-t * 1.5) });
    if (R.chance(0.5)) grain(b, { at: t, dur: 0.008, bp: R.range(4000, 9000), q: 2, vol: 0.2 * Math.exp(-t * 2), seed: R.seed() });
  }
  return reverb(b, { mix: 0.22, size: 0.55 });
});

def("hit", "squish", "Bẹp nhũn", "Đánh trúng thứ mềm nhũn như slime.", ["squish", "slime", "bep", "gooey"], (R) => {
  const b = buf(0.5);
  tone(b, { dur: 0.35, wave: "tri", f: (t) => slide(420, 110, 0.18)(t) * (1 + 0.12 * Math.sin(t * 190)), amp: perc(0.003, 0.07), vol: 0.8, lp: 1800 });
  tone(b, { dur: 0.2, wave: "noise", lp: slide(1800, 300, 0.1), q: 3, amp: perc(0.002, 0.04), vol: 0.6, seed: R.seed() });
  bubble(b, { at: 0.06, f: 380, vol: 0.25 });
  bubble(b, { at: 0.12, f: 520, vol: 0.18 });
  return b;
});

def("hit", "retro-hit", "Trúng đòn 8-bit", "Tiếng trúng đòn kiểu máy chơi game cũ.", ["8bit", "retro", "chiptune", "hit"], (R, v) => {
  const b = buf(0.3);
  tone(b, { dur: 0.16, wave: "square", duty: [0.5, 0.25][v], f: slide([650, 900][v], 90, 0.12), amp: perc(0.001, 0.05), vol: 0.6 });
  tone(b, { dur: 0.12, wave: "noise", f: slide(9000, 1500, 0.08), amp: perc(0.001, 0.03), vol: 0.5, seed: R.seed() });
  return crush(b, 12);
}, { vars: 2 });

def("hit", "arrow-hit", "Tên cắm", "Mũi tên cắm phập vào gỗ, thân tên còn rung.", ["arrow", "thunk", "ten"], (R) => {
  const b = buf(0.6);
  knock(b, { f: 240, seed: R.seed() });
  tone(b, { dur: 0.06, wave: "noise", bp: 800, q: 1.3, amp: perc(0.0003, 0.012), vol: 0.8, seed: R.seed() });
  tone(b, { at: 0.005, dur: 0.45, wave: "saw", f: (t) => 180 * (1 + 0.04 * Math.sin(t * 220) * Math.exp(-t / 0.12)), lp: slide(2200, 300, 0.2), amp: perc(0.002, 0.1), vol: 0.25 });
  return b;
});

// ---------- Vung, chém ----------

def("swing", "whoosh", "Vung nhẹ", "Tiếng vụt gió khi vung tay hoặc vũ khí nhẹ.", ["whoosh", "swing", "vung", "swish"], (R, v) => {
  const b = buf(0.4);
  whoosh(b, { dur: [0.22, 0.26, 0.18][v], lo: [600, 500, 800][v], hi: [3200, 2600, 4200][v], seed: R.seed() });
  return b;
}, { vars: 3 });

def("swing", "whoosh-heavy", "Vung mạnh", "Vung vũ khí nặng: tiếng vụt trầm và dài.", ["heavy", "whoosh", "swing", "hammer"], (R) => {
  const b = buf(0.6);
  whoosh(b, { dur: 0.45, lo: 250, hi: 1500, q: 1, seed: R.seed() });
  tone(b, { dur: 0.45, wave: "noise", lp: 220, amp: bell(0.45, 0.5), vol: 0.7, seed: R.seed() });
  return b;
});

def("swing", "sword-slash", "Chém kiếm", "Lưỡi kiếm xé gió và rít lên một tiếng sắc.", ["sword", "slash", "chem", "kiem"], (R, v) => {
  const b = buf(0.6);
  whoosh(b, { dur: 0.2, lo: 700, hi: 4500, q: 1.5, seed: R.seed(), peak: 0.55 });
  shing(b, { at: 0.07, f: [3000, 3400, 2700][v], vol: 0.3, decay: 0.1, seed: R.seed() });
  tone(b, { at: 0.08, dur: 0.12, wave: "noise", hp: 5000, amp: perc(0.002, 0.03), vol: 0.35, seed: R.seed() });
  return reverb(b, { mix: 0.12, size: 0.4 });
}, { vars: 3 });

def("swing", "sword-draw", "Rút kiếm", "Kiếm rút khỏi vỏ, rít dài rồi ngân.", ["sword", "draw", "unsheathe", "rut kiem"], (R) => {
  const b = buf(1.2);
  tone(b, { dur: 0.42, wave: "noise", bp: xline([0, 1800], [0.4, 6500]), q: 5, amp: line([0, 0], [0.05, 0.5], [0.35, 1], [0.42, 0]), vol: 0.7, seed: R.seed() });
  shing(b, { at: 0.38, f: 2400, vol: 0.45, decay: 0.3, seed: R.seed() });
  return reverb(b, { mix: 0.18, size: 0.5 });
});

def("swing", "spin-attack", "Xoay chém", "Ba vòng vụt liên tiếp, cao dần, kết bằng tiếng keng.", ["spin", "whirl", "xoay"], (R) => {
  const b = buf(0.9);
  [0, 0.13, 0.26].forEach((at, i) => whoosh(b, { at, dur: 0.16, lo: 500 + i * 250, hi: 2500 + i * 900, seed: R.seed() }));
  shing(b, { at: 0.36, f: 3300, vol: 0.3, decay: 0.15, seed: R.seed() });
  return reverb(b, { mix: 0.15, size: 0.45 });
});

def("swing", "whip", "Roi quất", "Roi vút lên rồi quất đánh chát.", ["whip", "roi", "crack"], (R) => {
  const b = buf(0.5);
  whoosh(b, { dur: 0.13, lo: 500, hi: 6000, peak: 0.8, vol: 0.6, seed: R.seed() });
  tone(b, { at: 0.12, dur: 0.05, wave: "noise", hp: 1800, amp: perc(0.0002, 0.005), vol: 1.4, seed: R.seed() });
  tone(b, { at: 0.12, dur: 0.1, wave: "noise", bp: 3000, q: 1, amp: perc(0.0005, 0.02), vol: 0.4, seed: R.seed() });
  drive(b, 2);
  echo(b, 0.07, 0.25, 0.2);
  return b;
});

def("swing", "axe-chop", "Bổ rìu", "Rìu bổ xuống khúc gỗ: vụt trầm rồi phập.", ["axe", "chop", "riu"], (R) => {
  const b = buf(0.7);
  whoosh(b, { dur: 0.28, lo: 300, hi: 1600, vol: 0.8, peak: 0.6, seed: R.seed() });
  knock(b, { at: 0.26, f: 200, vol: 1.2, seed: R.seed() });
  thump(b, { at: 0.26, f0: 140, f1: 60, decay: 0.05, noise: 0.5, lp: 1800, seed: R.seed() });
  drive(b, 1.5);
  return reverb(b, { mix: 0.1, size: 0.4 });
});

def("swing", "stab", "Đâm dao", "Nhát đâm nhanh, gọn.", ["stab", "dagger", "dam", "dao"], (R) => {
  const b = buf(0.4);
  whoosh(b, { dur: 0.09, lo: 900, hi: 4000, vol: 0.7, seed: R.seed() });
  tone(b, { at: 0.08, dur: 0.15, wave: "noise", lp: slide(1200, 300, 0.06), q: 2, amp: perc(0.001, 0.03), vol: 0.9, seed: R.seed() });
  tone(b, { at: 0.08, dur: 0.12, f: slide(220, 90, 0.05), amp: perc(0.001, 0.03), vol: 0.5 });
  return b;
});

def("swing", "bow-shot", "Bắn cung", "Dây cung bật tưng, mũi tên vút đi.", ["bow", "arrow", "cung", "ten"], (R) => {
  const b = buf(0.6);
  tone(b, { dur: 0.5, wave: "saw", f: (t) => 105 * (1 + 0.02 * Math.exp(-t / 0.05)), lp: slide(3200, 250, 0.25), q: 2, amp: perc(0.001, 0.11), vol: 0.5 });
  tone(b, { dur: 0.04, wave: "noise", bp: 1500, amp: perc(0.0003, 0.008), vol: 0.5, seed: R.seed() });
  whoosh(b, { at: 0.02, dur: 0.3, lo: 1200, hi: 5000, peak: 0.15, vol: 0.45, seed: R.seed() });
  return b;
});

def("swing", "quick-slice", "Chém nhanh", "Nhát chém cực nhanh, rít mỏng như lưỡi katana.", ["katana", "slice", "fast", "chem"], (R) => {
  const b = buf(0.5);
  whoosh(b, { dur: 0.08, lo: 1500, hi: 7000, vol: 0.6, peak: 0.7, seed: R.seed() });
  shing(b, { at: 0.05, f: 5200, vol: 0.22, decay: 0.08, seed: R.seed() });
  return echo(b, 0.09, 0.3, 0.25);
});

// ---------- Bắn, laser ----------

def("shoot", "laser", "Laser", "Tiếng bắn laser kinh điển: pew!", ["laser", "pew", "shoot", "ban"], (R, v) => {
  const b = buf(0.4);
  if (v === 0) {
    tone(b, { dur: 0.2, wave: "square", duty: 0.25, f: slide(1800, 160, 0.17), amp: perc(0.001, 0.07), vol: 0.5, lp: 7000 });
  } else if (v === 1) {
    tone(b, { dur: 0.25, wave: "saw", f: slide(1300, 280, 0.2), vib: [45, 1.2], amp: perc(0.001, 0.08), vol: 0.45, lp: 5000 });
    tone(b, { dur: 0.25, wave: "square", duty: 0.5, f: slide(650, 140, 0.2), amp: perc(0.001, 0.08), vol: 0.25 });
  } else {
    tone(b, { dur: 0.25, f: slide(2400, 380, 0.15), fm: [0.5, 3], amp: perc(0.001, 0.07), vol: 0.6 });
  }
  return echo(b, 0.06, 0.2, 0.2);
}, { vars: 3 });

def("shoot", "laser-big", "Laser lớn", "Phát laser nặng, rền và lan dài.", ["laser", "heavy", "cannon", "beam"], (R) => {
  const b = buf(1);
  tone(b, { dur: 0.5, wave: "saw", f: slide(950, 70, 0.4), amp: perc(0.002, 0.14), vol: 0.5, lp: 4000 });
  tone(b, { dur: 0.5, wave: "square", f: slide(475, 35, 0.4), amp: perc(0.002, 0.14), vol: 0.35, lp: 2000 });
  tone(b, { dur: 0.3, wave: "noise", hp: 2000, amp: perc(0.001, 0.06), vol: 0.3, seed: R.seed() });
  drive(b, 2);
  echo(b, 0.12, 0.3, 0.3);
  return reverb(b, { mix: 0.15, size: 0.6 });
});

def("shoot", "blaster", "Súng blaster", "Súng năng lượng viễn tưởng, tiếng chiu chiu.", ["blaster", "scifi", "gun"], (R, v) => {
  const b = buf(0.5);
  tone(b, { dur: 0.3, f: slide([900, 700][v], 140, 0.22), fm: [[1.5, 2.01][v], (t) => 4 * Math.exp(-t / 0.06)], amp: perc(0.001, 0.08), vol: 0.7 });
  tone(b, { dur: 0.03, wave: "noise", hp: 3000, amp: perc(0.0002, 0.004), vol: 0.5, seed: R.seed() });
  return reverb(b, { mix: 0.1, size: 0.4 });
}, { vars: 2 });

function gunshot(b, R, { at = 0, body = 1, tail = 1 } = {}) {
  tone(b, { at, dur: 0.03, wave: "noise", hp: 1000, amp: perc(0.0002, 0.004), vol: 1, seed: R.seed() });
  tone(b, { at, dur: 0.5, wave: "noise", lp: slide(6000, 350, 0.15 * tail), amp: perc(0.0005, 0.06 * tail), vol: 0.9, seed: R.seed() });
  tone(b, { at, dur: 0.25, f: slide(210, 50, 0.06), amp: perc(0.0005, 0.05 * body), vol: 0.9 * body });
}
def("shoot", "pistol", "Súng ngắn", "Phát súng ngắn khô, gọn.", ["pistol", "gun", "sung"], (R) => {
  const b = buf(0.8);
  gunshot(b, R);
  drive(b, 2.6);
  return reverb(b, { mix: 0.15, size: 0.45 });
});

def("shoot", "shotgun", "Súng hoa cải", "Phát súng hoa cải nặng, rồi tiếng lên đạn rắc rắc.", ["shotgun", "gun", "pump"], (R) => {
  const b = buf(1.2);
  gunshot(b, R, { body: 1.6, tail: 2 });
  tone(b, { dur: 0.6, f: slide(110, 35, 0.2), amp: perc(0.001, 0.12), vol: 0.7 });
  drive(b, 3);
  reverb(b, { mix: 0.2, size: 0.6 });
  for (const [at, f] of [[0.55, 1900], [0.68, 1500]]) {
    partials(b, { at, f, vol: 0.3, list: [[1, 1, 0.015], [1.7, 0.6, 0.01], [2.9, 0.4, 0.008]] });
    tone(b, { at, dur: 0.03, wave: "noise", bp: 2500, amp: perc(0.0003, 0.006), vol: 0.4, seed: R.seed() });
  }
  return b;
});

def("shoot", "machine-gun", "Súng liên thanh", "Một loạt 8 phát nhanh.", ["machine gun", "smg", "burst", "lien thanh"], (R) => {
  const b = buf(1.1);
  for (let i = 0; i < 8; i++) gunshot(b, R, { at: i * 0.075, body: 0.8, tail: 0.6 });
  drive(b, 2.4);
  return reverb(b, { mix: 0.15, size: 0.5 });
});

def("shoot", "plasma-charge", "Nạp plasma", "Năng lượng dồn lên, rung dần rồi đầy.", ["charge", "plasma", "nap", "power"], (R) => {
  const b = buf(1.4);
  const f = xline([0, 110], [1.2, 900]);
  tone(b, { dur: 1.35, wave: "saw", f: (t) => f(t) * (1 + 0.025 * t * Math.sin(t * t * 140)), lp: xline([0, 400], [1.2, 6000]), amp: line([0, 0], [1.1, 1], [1.2, 0.9], [1.35, 0]), vol: 0.35 });
  tone(b, { dur: 1.35, wave: "square", duty: 0.25, f: (t) => f(t) * 1.5, lp: xline([0, 300], [1.2, 4000]), amp: line([0, 0], [1.1, 0.7], [1.35, 0]), vol: 0.2 });
  tone(b, { dur: 1.35, wave: "noise", hp: 3000, amp: line([0, 0], [1.2, 0.4], [1.35, 0]), vol: 0.25, seed: R.seed() });
  return reverb(b, { mix: 0.15, size: 0.5 });
});

def("shoot", "plasma-shot", "Bắn plasma", "Quả cầu plasma phóng ra, ục ục rung.", ["plasma", "energy", "ball", "ban"], (R) => {
  const b = buf(0.8);
  tone(b, { dur: 0.5, f: slide(520, 90, 0.35), fm: [0.25, (t) => 6 * Math.exp(-t / 0.15)], amp: perc(0.002, 0.13), vol: 0.7 });
  tone(b, { dur: 0.4, wave: "noise", lp: slide(3000, 300, 0.3), amp: perc(0.002, 0.08), vol: 0.4, seed: R.seed() });
  drive(b, 1.6);
  echo(b, 0.1, 0.3, 0.25);
  return b;
});

def("shoot", "railgun", "Railgun", "Rít cao vút rồi nổ đanh, vọng xa.", ["railgun", "sniper", "scifi"], (R) => {
  const b = buf(1.5);
  tone(b, { dur: 0.3, f: xline([0, 1500], [0.28, 7000]), amp: line([0, 0], [0.25, 0.4], [0.3, 0]), vol: 0.3 });
  tone(b, { at: 0.28, dur: 0.05, wave: "noise", hp: 1500, amp: perc(0.0002, 0.006), vol: 1.2, seed: R.seed() });
  tone(b, { at: 0.28, dur: 0.6, f: slide(1400, 200, 0.25), fm: [0.5, 2], amp: perc(0.001, 0.1), vol: 0.4 });
  tone(b, { at: 0.28, dur: 0.6, f: slide(120, 35, 0.3), amp: perc(0.001, 0.15), vol: 0.8 });
  drive(b, 2);
  echo(b, 0.18, 0.35, 0.3);
  return reverb(b, { mix: 0.2, size: 0.7 });
});

def("shoot", "rocket-launch", "Phóng tên lửa", "Tên lửa rời ống phóng, phụt lửa và vút đi xa.", ["rocket", "missile", "launch", "ten lua"], (R) => {
  const b = buf(1.6);
  thump(b, { f0: 120, f1: 40, decay: 0.08, noise: 0.8, lp: 3000, seed: R.seed() });
  tone(b, { dur: 1.4, wave: "noise", lp: xline([0, 2500], [1.3, 500]), amp: line([0, 0], [0.04, 1], [0.3, 0.8], [1.4, 0]), vol: 0.8, seed: R.seed() });
  tone(b, { dur: 1.4, wave: "noise", bp: xline([0, 900], [1.3, 400]), q: 2, amp: line([0, 0], [0.05, 0.6], [1.4, 0]), vol: 0.5, seed: R.seed() });
  drive(b, 1.5);
  return reverb(b, { mix: 0.15, size: 0.6 });
});

def("shoot", "retro-shoot", "Bắn 8-bit", "Tiếng bắn đạn kiểu máy cũ.", ["8bit", "retro", "shoot", "chiptune"], (R, v) => {
  const b = buf(0.25);
  tone(b, { dur: 0.12, wave: "square", duty: [0.5, 0.125][v], f: line([0, [950, 1400][v]], [0.1, [280, 500][v]]), amp: perc(0.001, 0.04), vol: 0.5 });
  if (v === 1) tone(b, { dur: 0.06, wave: "noise", f: 8000, amp: perc(0.0005, 0.015), vol: 0.3, seed: R.seed() });
  return crush(b, 10);
}, { vars: 2 });

def("shoot", "reload", "Nạp đạn", "Tháo băng đạn, lắp vào, kéo khóa nòng.", ["reload", "nap dan", "clip"], (R) => {
  const b = buf(0.95);
  const click = (at, f, vol = 0.5) => {
    partials(b, { at, f, vol, list: [[1, 1, 0.012], [1.73, 0.7, 0.009], [2.8, 0.5, 0.006], [4.1, 0.3, 0.004]] });
    tone(b, { at, dur: 0.02, wave: "noise", bp: f * 1.2, q: 1.5, amp: perc(0.0002, 0.004), vol: vol * 0.9, seed: R.seed() });
  };
  click(0, 1700);
  click(0.32, 1200, 0.6);
  click(0.345, 2100, 0.4);
  tone(b, { at: 0.58, dur: 0.12, wave: "noise", bp: xline([0, 1500], [0.1, 3500]), q: 3, amp: bell(0.12, 0.7), vol: 0.35, seed: R.seed() });
  click(0.7, 2400, 0.7);
  click(0.72, 1500, 0.4);
  return reverb(b, { mix: 0.1, size: 0.3 });
});

// ---------- Nổ ----------

def("boom", "explosion-small", "Nổ nhỏ", "Vụ nổ nhỏ, gọn.", ["explosion", "no", "boom", "small"], (R, v) => {
  const b = buf(1.4);
  boom(b, { size: [0.3, 0.4][v], seed: R.seed() });
  drive(b, 1.8);
  return reverb(b, { mix: 0.18, size: 0.5 });
}, { vars: 2 });

def("boom", "explosion-big", "Nổ lớn", "Vụ nổ lớn, rền vang và mảnh vỡ rơi lả tả.", ["explosion", "big", "no lon", "bomb"], (R) => {
  const b = buf(3);
  boom(b, { size: 1, seed: R.seed() });
  tone(b, { dur: 2.5, wave: "noise", lp: 140, amp: perc(0.02, 0.7), vol: 0.6, seed: R.seed() });
  drive(b, 2.4);
  return reverb(b, { mix: 0.25, size: 0.85, damp: 0.5 });
});

def("boom", "explosion-far", "Nổ xa", "Tiếng nổ vọng lại từ xa: trầm, mờ, không có tiếng rít.", ["distant", "far", "explosion", "no xa"], (R) => {
  const b = buf(3);
  tone(b, { dur: 2.6, wave: "noise", lp: xline([0, 700], [1.6, 80]), amp: (t) => (t < 0.03 ? t / 0.03 : Math.exp(-(t - 0.03) / 0.5)), vol: 1, seed: R.seed() });
  tone(b, { dur: 1.5, f: slide(60, 28, 0.6), amp: perc(0.02, 0.35), vol: 0.9 });
  return reverb(b, { mix: 0.45, size: 0.92, damp: 0.6, pre: 0.04 });
});

def("boom", "retro-explosion", "Nổ 8-bit", "Tiếng nổ rè rè kiểu máy chơi game cũ.", ["8bit", "retro", "explosion"], (R, v) => {
  const b = buf(1);
  tone(b, { dur: 0.9, wave: "noise", f: xline([0, [6000, 3500][v]], [0.7, 180]), amp: perc(0.001, [0.22, 0.3][v]), vol: 0.9, seed: R.seed() });
  return crush(b, 14);
}, { vars: 2 });

def("boom", "firework", "Pháo hoa", "Pháo bay lên rít dài, nổ bùng rồi lách tách.", ["firework", "phao hoa", "celebrate"], (R) => {
  const b = buf(3);
  tone(b, { dur: 0.75, f: xline([0, 700], [0.7, 2600]), vib: [9, 0.3], amp: line([0, 0], [0.1, 0.25], [0.68, 0.35], [0.72, 0]), vol: 0.5 });
  tone(b, { dur: 0.75, wave: "noise", hp: 4000, amp: line([0, 0], [0.1, 0.2], [0.7, 0]), vol: 0.3, seed: R.seed() });
  boom(b, { at: 0.72, size: 0.45, seed: R.seed(), bright: 1.2 });
  for (let i = 0; i < 90; i++) {
    const t = 0.85 + R.range(0, 1.6) ** 1.2;
    grain(b, { at: t, dur: R.range(0.002, 0.008), bp: R.range(3000, 9000), q: 1.5, vol: R.range(0.05, 0.3) * Math.exp(-(t - 0.85) * 1.2), seed: R.seed() });
  }
  return reverb(b, { mix: 0.3, size: 0.8 });
});

def("boom", "fuse-bomb", "Ngòi nổ", "Ngòi cháy xèo xèo rồi bom nổ.", ["fuse", "bomb", "ngoi", "tnt"], (R) => {
  const b = buf(2.6);
  tone(b, { dur: 1.2, wave: "noise", hp: 3500, amp: (t) => 0.5 + 0.3 * Math.sin(t * 61) * Math.sin(t * 23), vol: 0.35, seed: R.seed() });
  for (let i = 0; i < 40; i++) grain(b, { at: R.range(0, 1.15), dur: 0.004, bp: R.range(3000, 7000), vol: R.range(0.1, 0.3), seed: R.seed() });
  boom(b, { at: 1.2, size: 0.55, seed: R.seed() });
  drive(b, 1.8);
  return reverb(b, { mix: 0.2, size: 0.6 });
});

def("boom", "implosion", "Nổ hút vào", "Tiếng nổ chạy ngược: mọi thứ bị hút vào rồi đóng sập.", ["implode", "reverse", "hut", "suck"], (R) => {
  const e = buf(1.3);
  boom(e, { size: 0.5, seed: R.seed() });
  reverb(e, { mix: 0.4, size: 0.7 });
  reverse(e);
  shape(e, (t) => Math.min(1, t / 0.6));
  const b = buf(1.8);
  mixIn(b, e);
  thump(b, { at: 1.28, f0: 160, f1: 40, decay: 0.1, noise: 1, lp: 3000, seed: R.seed() });
  return drive(b, 1.6);
});

def("boom", "magic-explosion", "Nổ phép", "Vụ nổ phép thuật, kèm tiếng chuông ngân lấp lánh.", ["magic", "explosion", "arcane", "no phep"], (R) => {
  const b = buf(2.4);
  boom(b, { size: 0.45, seed: R.seed() });
  const notes = ["C7", "G6", "E6", "C6", "G5", "E5"];
  notes.forEach((n, i) => tone(b, { at: 0.03 + i * 0.05, dur: 1.2, f: hz(n), fm: [2, (t) => 1.2 * Math.exp(-t / 0.1)], amp: perc(0.001, 0.35), vol: 0.18 }));
  tone(b, { dur: 1.5, wave: "noise", hp: 6000, amp: perc(0.01, 0.4), vol: 0.15, seed: R.seed() });
  return reverb(b, { mix: 0.35, size: 0.8 });
});

def("boom", "electric-blast", "Nổ điện", "Vụ nổ kèm tiếng điện xẹt rè rè.", ["electric", "shock", "no dien", "emp"], (R) => {
  const b = buf(1.6);
  boom(b, { size: 0.4, seed: R.seed() });
  tone(b, { dur: 0.7, wave: "saw", f: (t) => 60 + 30 * Math.sin(t * 900) * Math.sin(t * 237), lp: 3500, amp: perc(0.002, 0.18), vol: 0.5 });
  for (let i = 0; i < 18; i++) grain(b, { at: R.range(0, 0.6), dur: 0.006, bp: R.range(2000, 8000), vol: 0.35, seed: R.seed() });
  drive(b, 2.2);
  return reverb(b, { mix: 0.2, size: 0.55 });
});

def("boom", "debris", "Đổ sập", "Tường đổ: đá gạch rơi ầm ầm rồi lắng dần.", ["collapse", "debris", "rubble", "do sap"], (R) => {
  const b = buf(2.4);
  tone(b, { dur: 2, wave: "noise", lp: xline([0, 900], [1.8, 150]), amp: (t) => (t < 0.05 ? t / 0.05 : Math.exp(-(t - 0.05) / 0.55)), vol: 0.8, seed: R.seed() });
  thump(b, { f0: 110, f1: 40, decay: 0.15, noise: 0.6, lp: 1500, seed: R.seed() });
  for (let i = 0; i < 70; i++) {
    const t = R.range(0, 1.8) ** 1.4;
    if (R.chance(0.3)) thump(b, { at: t, f0: R.range(120, 220), f1: 60, time: 0.03, decay: 0.03, vol: 0.35 * Math.exp(-t), noise: 0.3, lp: 1500, seed: R.seed() });
    grain(b, { at: t, dur: R.range(0.006, 0.03), bp: R.range(500, 2800), q: 1.4, vol: R.range(0.1, 0.4) * Math.exp(-t * 1.2), seed: R.seed() });
  }
  drive(b, 1.5);
  return reverb(b, { mix: 0.2, size: 0.65 });
});

void adsr; void filter;
