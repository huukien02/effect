// Động tác cơ bản của nhân vật, dựng trên bộ xương của pixelfx (src/core/rig.js). Mỗi động tác là một hàm hoặc
// một dãy dáng (pose) chạy 12 hình/giây. Nhân vật quay mặt sang phải và đứng yên một chỗ: game tự di chuyển sprite.
// Ý nghĩa các số trong pose: xem đầu file src/core/poses.js. Thêm ở đây: rot (độ) xoay cả người quanh điểm pivot (mặc định là bụng).

import { posed, poseAt, hex, READY, DUMMY_PAL } from "../../core/index.js";

const FPS = 12, TAU = Math.PI * 2;
// các màu xám của nhân vật, từ tối đến sáng: đổi palette là đổi màu giáp
const GREYS = ["k", "J", "G", "F", "D", "E", "C", "B", "A"].map((k) => DUMMY_PAL[k]);
const INDEX = new Map(GREYS.map((c, i) => [hex(c) >>> 0, i]));

function paint(p, pose, palette) {
  const { rot = 0, x = 0, y = 0, pivot: [cx, cy] = [0, -15], ...q } = pose, C = palette.map(hex);
  const color = (c) => { const i = INDEX.get(c >>> 0); return i === undefined ? c : C[i]; };
  const X = Math.round(x), Y = Math.round(y), deg = Math.round(rot);
  // y < 0 báo cho bộ xương biết là đang ở trên không, đừng cắt phần dưới mặt đất
  const r = posed(deg || Y < 0 ? { ...q, y: -1 } : q);
  if (!deg) {
    for (let i = 0; i < r.n; i++) p.px(r.xs[i] + X, r.ys[i] + Y, color(r.color[i]));
    return;
  }
  const cells = new Map(), a = (deg * Math.PI) / 180, cs = Math.cos(a), sn = Math.sin(a), R = 34;
  for (let i = 0; i < r.n; i++) cells.set(r.ys[i] * 256 + r.xs[i], r.color[i]);
  for (let v = -R; v <= R; v++)
    for (let u = -R; u <= R; u++) {
      const c = cells.get(Math.round(-u * sn + v * cs + cy) * 256 + Math.round(u * cs + v * sn + cx));
      if (c !== undefined) p.px(u + cx + X, v + cy + Y, color(c));
    }
}

// một bàn chân trong chu kỳ bước: chạm đất trong phần `duty` đầu, rồi nhấc lên đưa ra trước
function foot(ph, stride, lift, duty = 0.5) {
  ph = ((ph % 1) + 1) % 1;
  if (ph < duty) return [stride * (1 - (2 * ph) / duty), -4];
  const u = (ph - duty) / (1 - duty);
  return [-stride * Math.cos(Math.PI * u), -4 - lift * Math.sin(Math.PI * u)];
}
function legs(u, stride, lift, duty) {
  const [ffx, ffy] = foot(u, stride, lift, duty), [fbx, fby] = foot(u + 0.5, stride, lift, duty);
  return { ffx, ffy, fbx, fby };
}
const wave = (u, a = 1) => Math.sin(u * TAU) * a, cwave = (u, a = 1) => Math.cos(u * TAU) * a;
const runBody = (u) => ({ ...legs(u, 10, 9, 0.36), lean: 5, crouch: 2, y: u % 0.5 > 0.3 ? -3 : 0 });

const SWORD = { weapon: "sword", crouch: 3, fx: 8, fy: -18, sa: -0.9, bx: 3, by: -19, ffx: 7, fbx: -7 };
const FISTS = { crouch: 3, fx: 9, fy: -24, bx: 12, by: -25, ffx: 6, fbx: -7 };
const BOW = { ...READY, weapon: "bow", sa: -0.4, fx: 12, fy: -20, bx: 6, by: -17 };
const AIM = { ...BOW, lean: 1, fx: 18, fy: -28, sa: 0, bx: 10, by: -27, nocked: true, ffx: 11, fbx: -9 };
const DRAWN = { ...AIM, crouch: 4, lean: -2, bx: -3, by: -29, pull: true };
const LOOSED = { ...AIM, lean: 2, fx: 19, bx: -9, by: -32, nocked: false, pull: false };

/** loop: pose(u) với u từ 0 đến 1. keys: [hình thứ mấy, pose, cách chuyển]. n: số hình. */
export const ANIMS = {
  // ---- di chuyển
  idle: { name: "Đứng yên", tags: ["idle", "stand"], n: 8, fps: 6, loop: (u) => { const b = u >= 0.5 ? 1 : 0; return { crouch: b, fy: -15 + b, by: -15 + b }; } },
  walk: { name: "Đi bộ", tags: ["walk"], n: 8, loop: (u) => ({ ...legs(u, 7, 4), lean: 1, fx: 1 - cwave(u, 7), fy: -16, bx: 2 + cwave(u, 7), by: -16 }) },
  run: { name: "Chạy", tags: ["run"], n: 8, loop: (u) => ({ ...runBody(u), fx: 3 - cwave(u, 10), fy: -20 + cwave(u, 3), bx: 4 + cwave(u, 10), by: -20 - cwave(u, 3) }) },
  crouch: { name: "Ngồi thấp", tags: ["crouch", "duck"], n: 8, fps: 6, loop: (u) => { const b = u >= 0.5 ? 1 : 0; return { crouch: 9 + b, lean: 5, fx: 9, fy: -13 + b, bx: 8, by: -13 + b, ffx: 5, fbx: -5 }; } },
  sneak: { name: "Đi rón rén", tags: ["sneak", "crouch walk"], n: 8, fps: 10, loop: (u) => ({ ...legs(u, 6, 4), crouch: 7, lean: 6, fx: 8 - cwave(u, 3), fy: -16, bx: 9 + cwave(u, 3), by: -16 }) },
  jump: {
    name: "Nhảy lên", tags: ["jump"], n: 6,
    keys: [[0, { crouch: 7, lean: 4, fx: -9, fy: -14, bx: -4, by: -14, ffx: 3, fbx: -3 }], [1, { crouch: 8, lean: 5, fx: -10, fy: -15, bx: -5, by: -15, ffx: 3, fbx: -3 }],
      [2, { crouch: -1, lean: 1, fx: 7, fy: -38, bx: 9, by: -38, ffx: -2, ffy: -3, fbx: -5, fby: -3, y: -4 }, "snap"],
      [5, { crouch: 0, lean: 2, fx: 8, fy: -34, bx: 11, by: -33, ffx: 6, ffy: -12, fbx: -4, fby: -7, y: -6 }]],
  },
  fall: { name: "Rơi xuống", tags: ["fall", "air"], n: 4, loop: (u) => ({ lean: -1, fx: -11, fy: -34 + wave(u, 2), bx: 13, by: -34 - wave(u, 2), ffx: 3, ffy: -7 + cwave(u, 1.4), fbx: -4, fby: -5 - cwave(u, 1.4), y: -6 }) },
  land: {
    name: "Tiếp đất", tags: ["land"], n: 5,
    keys: [[0, { crouch: 10, lean: 6, fx: -9, fy: -9, bx: 13, by: -9, ffx: 6, fbx: -6 }], [1, { crouch: 11, lean: 7, fx: -8, fy: -7, bx: 13, by: -7, ffx: 6, fbx: -6 }], [4, {}]],
  },
  dash: { name: "Lướt", tags: ["dash"], n: 4, loop: (u) => ({ lean: 11, crouch: 5, fx: -10, fy: -20 + wave(u, 1.4), bx: -8, by: -23 + cwave(u, 1.4), ffx: 9, ffy: -7, fbx: -10, fby: -6, y: -2 }) },
  slide: { name: "Trượt chân", tags: ["slide"], n: 4, loop: (u) => ({ crouch: 12, lean: -9, fx: -10, fy: -9 + wave(u, 1), bx: 5, by: -17 + cwave(u, 1), ffx: 14, ffy: -4, fbx: 5, fby: -4 }) },
  roll: { name: "Lộn vòng", tags: ["roll", "dodge"], n: 8, fps: 15, loop: (u) => ({ crouch: 9, lean: 14, fx: 8, fy: -10, bx: 9, by: -10, ffx: 5, ffy: -7, fbx: 2, fby: -7, hy: 3, rot: Math.round(u * 8) * 45, pivot: [3, -12] }) },
  climb: {
    name: "Leo thang", tags: ["climb", "ladder"], n: 8, fps: 10,
    loop: (u) => ({ yaw: -Math.PI / 2 + 0.6, turn: 0, fx: 9, fy: -33 + wave(u, 5), bx: 9, by: -33 - wave(u, 5), ffx: 5, ffy: -8 + wave(u, 4), fbx: 5, fby: -8 - wave(u, 4), crouch: 1, y: -1 }),
  },
  "wall-slide": { name: "Bám tường trượt", tags: ["wall slide", "wall"], n: 4, fps: 8, loop: (u) => ({ lean: -2, crouch: 3, fx: 9, fy: -35 + wave(u, 1), bx: 10, by: -27, ffx: 7, ffy: -9, fbx: 6, fby: -4, y: -1 }) },
  push: { name: "Đẩy đồ", tags: ["push"], n: 8, fps: 10, loop: (u) => ({ ...legs(u, 6, 3), lean: 7, crouch: 4, fx: 15, fy: -23, bx: 16, by: -25, turn: 0.3 }) },

  // ---- chiến đấu
  "sword-idle": { name: "Thủ kiếm", tags: ["sword", "idle"], n: 8, fps: 6, loop: (u) => { const b = u >= 0.5 ? 1 : 0; return { ...SWORD, crouch: 3 + b, fy: -18 + b, by: -19 + b }; } },
  "sword-run": { name: "Chạy cầm kiếm", tags: ["sword", "run"], n: 8, loop: (u) => ({ ...runBody(u), weapon: "sword", fx: -8 + wave(u, 1.5), fy: -16, sa: -2.75, bx: 4 + cwave(u, 9), by: -20 }) },
  "sword-attack": {
    name: "Chém kiếm", tags: ["sword", "attack", "slash"], n: 8,
    keys: [[0, SWORD], [1, { ...SWORD, lean: -3, fx: -8, fy: -36, sa: -2.4, bx: 9, by: -22 }, "snap"], [2, { ...SWORD, lean: -4, fx: -9, fy: -37, sa: -2.7, bx: 10, by: -22 }],
      [3, { ...SWORD, lean: 6, crouch: 5, fx: 15, fy: -22, sa: -0.1, bx: -5, by: -18, ffx: 11, fbx: -9 }, "snap"], [4, { ...SWORD, lean: 7, crouch: 6, fx: 11, fy: -12, sa: 0.75, bx: -6, by: -18, ffx: 11, fbx: -9 }, "snap"],
      [5, { ...SWORD, lean: 7, crouch: 6, fx: 10, fy: -11, sa: 0.85, bx: -6, by: -18, ffx: 11, fbx: -9 }], [7, SWORD]],
  },
  punch: {
    name: "Đấm liên hoàn", tags: ["punch", "attack", "fist"], n: 9,
    keys: [[0, FISTS], [1, { ...FISTS, lean: -2, fx: 1, fy: -24 }, "snap"], [2, { ...FISTS, lean: 5, fx: 19, fy: -27, bx: 5, by: -23, ffx: 8, fbx: -8 }, "snap"], [3, { ...FISTS, lean: 4, fx: 18, fy: -27, bx: 4, by: -23, ffx: 8, fbx: -8 }],
      [4, { ...FISTS, fx: 6, fy: -23, bx: 3, by: -24 }, "snap"], [5, { ...FISTS, lean: 6, fx: 3, fy: -23, bx: 21, by: -28, ffx: 9, fbx: -8 }, "snap"], [6, { ...FISTS, lean: 5, fx: 3, fy: -23, bx: 20, by: -28, ffx: 9, fbx: -8 }], [8, FISTS]],
  },
  kick: {
    name: "Đá", tags: ["kick", "attack"], n: 8,
    keys: [[0, FISTS], [1, { ...FISTS, ffx: 5, ffy: -15, fbx: -2, lean: -1, crouch: 2 }, "snap"], [2, { ...FISTS, ffx: 6, ffy: -17, fbx: -2, lean: -2, crouch: 2 }],
      [3, { ...FISTS, lean: -6, crouch: 1, fx: -7, fy: -23, bx: 7, by: -25, ffx: 16, ffy: -22, fbx: -2 }, "snap"], [4, { ...FISTS, lean: -6, crouch: 1, fx: -7, fy: -22, bx: 7, by: -24, ffx: 16, ffy: -21, fbx: -2 }],
      [5, { ...FISTS, ffx: 7, ffy: -13, fbx: -2, crouch: 2 }, "snap"], [7, FISTS]],
  },
  block: {
    name: "Đỡ đòn", tags: ["block", "guard", "defend"], n: 6,
    keys: [[0, SWORD], [1, { ...SWORD, crouch: 5, lean: -1, fx: 12, fy: -20, sa: -1.7, bx: 11, by: -30 }, "snap"], [2, { ...SWORD, crouch: 6, lean: -3, fx: 10, fy: -20, sa: -1.75, bx: 10, by: -30, x: -2 }, "snap"], [5, { ...SWORD, crouch: 5, lean: -1, fx: 12, fy: -20, sa: -1.7, bx: 11, by: -30 }]],
  },
  "bow-shot": {
    name: "Bắn cung", tags: ["bow", "arrow", "shoot"], n: 10,
    keys: [[0, BOW], [2, AIM], [4, DRAWN], [5, DRAWN], [6, LOOSED, "snap"], [7, LOOSED], [9, BOW]],
  },
  "gun-shoot": {
    name: "Bắn súng", tags: ["gun", "pistol", "shoot"], n: 6,
    keys: [[0, { weapon: "pistol", crouch: 2, fx: 16, fy: -27, sa: 0, bx: 3, by: -18, ffx: 6, fbx: -6 }], [1, { weapon: "pistol", crouch: 3, lean: -3, fx: 12, fy: -31, sa: -0.5, bx: 2, by: -18, ffx: 6, fbx: -6 }, "snap"],
      [5, { weapon: "pistol", crouch: 2, fx: 16, fy: -27, sa: 0, bx: 3, by: -18, ffx: 6, fbx: -6 }]],
  },
  cast: {
    name: "Niệm phép", tags: ["cast", "magic", "spell"], n: 10,
    keys: [[0, READY], [3, { crouch: 4, lean: -3, fx: -7, fy: -22, bx: -3, by: -25, ffx: 6, fbx: -7 }], [4, { crouch: 5, lean: -4, fx: -8, fy: -22, bx: -4, by: -25, ffx: 6, fbx: -7 }],
      [5, { crouch: 4, lean: 6, fx: 18, fy: -28, bx: 18, by: -29, ffx: 9, fbx: -8 }, "snap"], [7, { crouch: 4, lean: 5, fx: 17, fy: -27, bx: 17, by: -28, ffx: 9, fbx: -8 }], [9, READY]],
  },
  hurt: {
    name: "Trúng đòn", tags: ["hurt", "hit", "damage"], n: 5,
    keys: [[0, { lean: -8, crouch: 3, fx: 6, fy: -30, bx: 13, by: -28, ffx: 7, fbx: -5, hy: -2, x: -2 }], [1, { lean: -9, crouch: 4, fx: 5, fy: -31, bx: 12, by: -29, ffx: 7, fbx: -6, hy: -2, x: -3 }], [4, READY]],
  },
  death: {
    name: "Gục ngã", tags: ["death", "die", "dead"], n: 10,
    keys: [[0, { rot: 0, lean: -8, crouch: 3, fx: 6, fy: -30, bx: 13, by: -28, ffx: 6, fbx: -5 }], [2, { rot: 0, lean: -3, crouch: 8, fx: -6, fy: -14, bx: 9, by: -14, ffx: 5, fbx: -5 }], [4, { rot: 0, lean: 2, crouch: 9, fx: -4, fy: -9, bx: 9, by: -9, ffx: 4, fbx: -6 }],
      [5, { rot: -30, lean: -2, crouch: 4, fx: -9, fy: -18, bx: 11, by: -18, ffx: 3, fbx: -3, y: 3 }, "snap"], [6, { rot: -62, lean: -1, crouch: 1, fx: -9, fy: -20, bx: 10, by: -20, y: 4 }, "snap"],
      [7, { rot: -90, fx: -7, fy: -15, bx: 7, by: -15, y: 4 }, "snap"], [8, { rot: -90, fx: -7, fy: -14, bx: 7, by: -14, y: 6 }, "snap"], [9, { rot: -90, fx: -7, fy: -14, bx: 7, by: -14, y: 6 }]],
  },

  // ---- khác
  "pick-up": {
    name: "Nhặt đồ", tags: ["pick up", "collect", "item"], n: 9,
    keys: [[0, {}], [3, { crouch: 10, lean: 11, fx: 14, fy: -5, bx: 3, by: -12, ffx: 5, fbx: -5 }], [5, { crouch: 10, lean: 11, fx: 14, fy: -4, bx: 3, by: -12, ffx: 5, fbx: -5 }], [8, {}]],
  },
  victory: { name: "Ăn mừng", tags: ["victory", "win", "cheer"], n: 8, loop: (u) => { const j = Math.max(0, wave(u)); return { crouch: j > 0.1 ? 0 : 3, fx: -9, fy: -40 + (j > 0.1 ? 0 : 5), bx: 11, by: -40 + (j > 0.1 ? 0 : 5), ffy: j > 0.1 ? -5 : -4, ffx: -4, fbx: 4, y: -Math.round(j * 8) }; } },
};

/** Biến một động tác thành hiệu ứng pixelfx: { meta, draw }. */
export function make(id) {
  const a = ANIMS[id], fps = a.fps ?? FPS, loop = !!a.loop, track = a.keys?.map(([k, pose, how]) => [k / FPS, pose, how]);
  return {
    meta: {
      name: a.name, desc: a.desc ?? `Động tác "${a.name.toLowerCase()}" của nhân vật, ${a.n} hình.`, tags: ["player", "nhân vật", ...a.tags],
      size: [96, 80], origin: [44, 66], duration: (loop ? a.n : a.n - 1) / fps, loop, fps, bg: "ground", options: { palette: GREYS },
    },
    draw(p, t, o) {
      const k = Math.floor(t * fps + 1e-4);
      paint(p, loop ? a.loop((k % a.n) / a.n) : poseAt(track, Math.min(k, a.n - 1) / FPS), o.palette);
    },
  };
}
