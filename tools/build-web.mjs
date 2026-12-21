#!/usr/bin/env node
// Cập nhật trang tải hiệu ứng trong web/: chép src/ vào web/pixelfx/ và tạo lại web/catalog.js.
// Chỉ cần chạy lại khi thêm hoặc sửa hiệu ứng:  node tools/build-web.mjs

import { cpSync, rmSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { ANIMS } from "../src/fx/player/_anims.js";
import { ROOT, allIds, loadEffect } from "./lib/fxlib.mjs";

const web = join(ROOT, "web"), out = join(web, "pixelfx");
rmSync(out, { recursive: true, force: true });
cpSync(join(ROOT, "src", "core"), join(out, "core"), { recursive: true });
cpSync(join(ROOT, "src", "fx"), join(out, "fx"), { recursive: true });
for (const f of ["LICENSE", "NOTICE.md"]) copyFileSync(join(ROOT, f), join(out, f));

// bản thân các hiệu ứng này là cơ thể nhân vật, bỏ nhân vật ra thì không còn gì để xem
const BODY_ONLY = new Set(["scifi/glitch", "spawn/soul-rise", "status/haste", "status/petrified", "status/poisoned"]);
const list = [], names = new Set();
// động tác nhân vật lên đầu danh sách
const first = Object.keys(ANIMS).map((k) => `player/${k}`);
const ids = [...first, ...allIds().filter((id) => !id.startsWith("player/") && !BODY_ONLY.has(id))];
for (const id of ids) {
  const { meta: m } = await loadEffect(id), [cat, name] = id.split("/");
  if (names.has(name)) console.warn(`trùng tên sprite: ${name}`);
  names.add(name);
  list.push({
    id, cat, name: m.name, desc: m.desc, tags: m.tags, size: m.size, fps: m.fps, loop: m.loop,
    duration: m.duration, palette: Array.isArray(m.options.palette) ? m.options.palette : null,
  });
}
writeFileSync(join(web, "catalog.js"), `// Tạo bởi tools/build-web.mjs, đừng sửa tay.\nexport default ${JSON.stringify(list, null, 1)};\n`);
console.log(`${list.length} hiệu ứng -> web/`);
