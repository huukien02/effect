// Danh sách âm thanh. Mỗi âm thanh là một hàm tạo ra mẫu âm, chạy ngay trong trình duyệt.
import { rng, finish } from "./synth.js";

export const SOUND_CATS = {
  "sfx-hit": "Đánh, va chạm",
  "sfx-swing": "Vung, chém",
  "sfx-shoot": "Bắn, laser",
  "sfx-boom": "Nổ",
  "sfx-magic": "Phép thuật",
  "sfx-pickup": "Nhặt đồ, vật phẩm",
  "sfx-ui": "Giao diện (UI)",
  "sfx-move": "Nhảy, di chuyển",
  "sfx-hurt": "Bị thương, chết",
  "sfx-monster": "Quái vật, sinh vật",
  "sfx-jingle": "Nhạc ngắn",
  "sfx-amb": "Môi trường (lặp)",
  "sfx-music": "Nhạc nền (lặp)",
};

export const SOUNDS = [];
/** Thêm một âm thanh. o.vars: số biến thể (mỗi biến thể một ô), o.loop: lặp liền mạch, o.gain: to nhỏ. */
export function def(cat, key, name, desc, tags, make, o = {}) {
  const n = o.vars ?? 1;
  for (let v = 0; v < n; v++) {
    const k = n > 1 ? `${key}-${v + 1}` : key;
    SOUNDS.push({ id: `snd/${cat}/${k}`, cat: `sfx-${cat}`, key: k, name: n > 1 ? `${name} ${v + 1}` : name, desc, tags, loop: !!o.loop, gain: o.gain ?? 1, make: (R) => make(R, v) });
  }
}

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/** Tạo mẫu âm (Float32Array, 44100 Hz, một kênh) của một âm thanh. */
export function render(s) {
  return finish(s.make(rng(hash(s.id))), { loop: s.loop, gain: s.gain });
}
