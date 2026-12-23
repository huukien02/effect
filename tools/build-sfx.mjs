#!/usr/bin/env node
// Tạo web/sfx/peaks.js: độ dài và hình sóng thu nhỏ của mọi âm thanh, để trang hiện ngay mà chưa cần tạo âm.
// Chạy lại sau khi thêm hoặc sửa âm thanh trong web/sfx/:  node tools/build-sfx.mjs

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT } from "./lib/fxlib.mjs";

const dir = join(ROOT, "web", "sfx");
const { SOUNDS, render } = await import(pathToFileURL(join(dir, "all.js")).href);
const { SR } = await import(pathToFileURL(join(dir, "synth.js")).href);
const COLS = 40, out = {}, files = new Set();
const t0 = Date.now();
for (const s of SOUNDS) {
  const b = render(s), n = b.length;
  let p = "";
  const rms = [];
  for (let c = 0; c < COLS; c++) {
    let m = 0;
    const i0 = Math.floor((c * n) / COLS), e = Math.floor(((c + 1) * n) / COLS);
    for (let i = i0; i < e; i++) m += b[i] * b[i];
    rms.push(Math.sqrt(m / Math.max(1, e - i0)));
  }
  const top = Math.max(...rms) || 1;
  for (const r of rms) p += Math.round((r / top) ** 0.6 * 35).toString(36);
  out[s.id] = { d: +(n / SR).toFixed(3), p };
  if (files.has(s.key)) console.warn(`trùng tên file: ${s.key}`);
  files.add(s.key);
}
writeFileSync(join(dir, "peaks.js"), `// Tạo bởi tools/build-sfx.mjs, đừng sửa tay.\nexport default ${JSON.stringify(out)};\n`);
console.log(`${SOUNDS.length} âm thanh -> web/sfx/peaks.js (${((Date.now() - t0) / 1000).toFixed(1)} giây)`);
