import catalog from "./catalog.js";
import { createFrame, clearFrame, createFx, composite, painterFor, drawActor, actorAlphaOf, backdrop } from "./pixelfx/core/index.js";
import { loadFx, render, pack, zip, gml, save, spriteName } from "./export.js";

const CATS = {
  moves: "Chiêu trọn vẹn", fire: "Lửa", explosions: "Nổ", water: "Nước", ice: "Băng", lightning: "Sét", scifi: "Sci-fi",
  melee: "Cận chiến", impacts: "Va chạm", projectiles: "Đạn bay", spawn: "Xuất hiện, chết", arcane: "Phép thuật",
  holy: "Thánh", shadow: "Bóng tối", status: "Trạng thái", nature: "Thiên nhiên", weather: "Thời tiết", ui: "Giao diện (UI)",
  pickups: "Vật phẩm", transitions: "Chuyển cảnh", critters: "Sinh vật",
};
const COLORS = [["Đỏ", "#ff3b3b"], ["Cam", "#ff8a1f"], ["Vàng", "#ffd02e"], ["Xanh lá", "#3fdc5a"], ["Xanh ngọc", "#25d9c7"],
  ["Xanh dương", "#3a8dff"], ["Tím", "#a04dff"], ["Hồng", "#ff5cb8"], ["Xám", "#a9adb8"]];
const $ = (id) => document.getElementById(id);
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const byId = new Map(catalog.map((e) => [e.id, e]));
for (const e of catalog) e.find = fold([e.name, e.id, e.cat, CATS[e.cat] ?? "", ...e.tags].join(" "));

// ---- xem trước ----

class Player {
  constructor(canvas, id, opts = {}) {
    Object.assign(this, { canvas, id, opts, next: 0, last: 0 });
    loadFx(id).then((mod) => { this.mod = mod; this.setup(); }, () => { canvas.title = "Không tải được hiệu ứng"; });
  }
  setup() {
    if (!this.mod) return;
    const { size: [w, h], origin: [, oy], bg } = this.mod.meta;
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    this.frame = createFrame(w, h);
    this.img = new ImageData(w, h);
    this.bg = backdrop(this.opts.bg || bg || "dark", w, h, oy);
    this.restart();
  }
  restart() {
    const { origin: [x, y], duration = 1 } = this.mod.meta;
    this.fx = createFx(this.mod, { x, y, ...(this.opts.palette ? { palette: this.opts.palette } : {}) });
    if (reduced) this.fx.update(duration * 0.4);
    this.wait = 0;
    this.draw();
  }
  tick(now) {
    if (!this.fx || now < this.next) return;
    const dt = Math.min(0.1, (now - (this.last || now)) / 1000);
    this.last = now;
    this.next = now + 30;
    if (reduced) return;
    if (this.fx.done()) { if ((this.wait += dt) > 0.6) this.restart(); return; }
    this.fx.update(dt);
    this.draw();
  }
  draw() {
    const { fx, frame, mod } = this, m = mod.meta, D = m.duration ?? 1, o = fx.options;
    clearFrame(frame);
    fx.draw(frame, "back");
    if (m.actor && this.opts.actor !== false)
      drawActor(painterFor(frame).place(o.x, o.y, false), o.actor, actorAlphaOf(mod, m.loop ? fx.t % D : Math.min(fx.t, D), o));
    fx.draw(frame, "front");
    composite(frame, this.img.data, this.bg);
    this.canvas.getContext("2d").putImageData(this.img, 0, 0);
  }
}

// Chỉ chạy các ô đang hiện trên màn hình, và mỗi lần vẽ tối đa ~10 ms để trang luôn mượt.
const live = new Map();
let detail = null, turn = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (detail) return detail.tick(now);
  const list = [...live.values()], end = performance.now() + 10;
  for (let i = 0; i < list.length && performance.now() < end; i++) list[turn++ % list.length].tick(now);
}
requestAnimationFrame(loop);
const seen = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) live.delete(target);
    else if (!live.has(target)) live.set(target, new Player(target, target.dataset.id));
  }
}, { rootMargin: "80px" });

// ---- danh sách ----

let cat = "", shown = [], busy = false;
const picked = new Set();

function drawCats() {
  const items = [["", "Tất cả", catalog.length], ...Object.entries(CATS).map(([id, name]) => [id, name, catalog.filter((e) => e.cat === id).length])];
  $("cats").replaceChildren(...items.map(([id, name, n]) => {
    const a = document.createElement("a"), s = document.createElement("span");
    a.href = "#" + id; a.dataset.cat = id; a.textContent = name; s.textContent = n; a.append(s);
    return a;
  }));
  $("cat-select").replaceChildren(...items.map(([id, name, n]) => new Option(`${name} (${n})`, id)));
}

function drawGrid() {
  const words = fold($("search").value).split(/\s+/).filter(Boolean);
  shown = catalog.filter((e) => (!cat || e.cat === cat) && words.every((w) => e.find.includes(w)));
  for (const a of $("cats").children) a.dataset.cat === cat ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  $("cat-select").value = cat;
  $("heading").textContent = CATS[cat] ?? "Tất cả";
  $("count").textContent = `${shown.length} hiệu ứng`;
  $("empty").hidden = shown.length > 0;
  seen.disconnect();
  live.clear();
  $("grid").replaceChildren(...shown.map((e) => {
    const card = document.createElement("article");
    card.className = "fx";
    card.innerHTML = `<button class="open" type="button"><canvas width="4" height="3"></canvas><span class="label"></span></button><label class="pick"><input type="checkbox" class="form-check-input"></label>`;
    card.dataset.id = e.id;
    card.querySelector(".label").textContent = e.name;
    const c = card.querySelector("canvas"), box = card.querySelector("input");
    c.dataset.id = e.id;
    box.setAttribute("aria-label", `Chọn ${e.name}`);
    card.querySelector(".open").onclick = () => { location.hash = e.id; };
    box.onchange = () => { box.checked ? picked.add(e.id) : picked.delete(e.id); drawPicked(); };
    seen.observe(c);
    return card;
  }));
  drawPicked();
}

function drawPicked() {
  for (const card of $("grid").children) {
    const on = picked.has(card.dataset.id);
    card.classList.toggle("picked", on);
    card.querySelector("input").checked = on;
  }
  $("pick-all").disabled = !shown.length;
  if (busy) return;
  $("bar").hidden = !picked.size;
  $("bar-text").textContent = `Đã chọn ${picked.size} hiệu ứng`;
}

$("search").oninput = drawGrid;
$("cat-select").onchange = (e) => { location.hash = e.target.value; };
$("pick-all").onclick = () => { shown.forEach((e) => picked.add(e.id)); drawPicked(); };
$("bar-clear").onclick = () => { picked.clear(); drawPicked(); };

$("bar-zip").onclick = async () => {
  const ids = [...picked], files = [], code = [], failed = [];
  busy = true;
  $("bar-zip").disabled = $("bar-clear").disabled = true;
  for (const [i, id] of ids.entries()) {
    $("bar-text").textContent = `Đang tạo ${i + 1}/${ids.length}: ${byId.get(id).name}`;
    try {
      const r = await render(id);
      files.push(...(await pack(r, "strip")).files);
      code.push(gml(r));
    } catch (e) { console.error(id, e); failed.push(byId.get(id).name); }
  }
  if (code.length) {
    files.push({ name: "pixelfx_setup.gml", data: `// Chạy một lần khi game khởi động, sau khi đã import các sprite.\n${code.join("\n\n")}\n` });
    save(zip(files), `pixelfx-${code.length}-hieu-ung.zip`);
  }
  busy = false;
  $("bar-zip").disabled = $("bar-clear").disabled = false;
  drawPicked();
  $("bar").hidden = false;
  $("bar-text").textContent = failed.length ? `Đã tạo ${code.length}. Không tạo được: ${failed.join(", ")}` : `Đã tạo xong ZIP ${code.length} hiệu ứng`;
};

// ---- chi tiết ----

const modal = new bootstrap.Modal($("detail"));
let current = null, palette = null, version = 0;

const hexMix = (hex, to, k) => "#" + [1, 3, 5].map((i) =>
  Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + to * k).toString(16).padStart(2, "0")).join("");
// Dải màu từ tối đến sáng quanh một màu gốc.
const ramp = (c) => [hexMix(c, 0, 0.82), hexMix(c, 0, 0.62), hexMix(c, 0, 0.38), hexMix(c, 0, 0.15), hexMix(c, 255, 0.12), hexMix(c, 255, 0.45), hexMix(c, 255, 0.78), "#ffffff"];

function changed() {
  version++;
  $("d-status").textContent = "";
  $("d-gml").hidden = true;
}
function setPalette(p, btn) {
  palette = p;
  for (const s of $("swatches").children) s.setAttribute("aria-pressed", String(s === btn));
  if (detail) { detail.opts.palette = p; if (detail.mod) detail.restart(); }
  changed();
}
function openDetail(e) {
  current = e;
  $("d-name").textContent = e.name;
  $("d-desc").textContent = e.desc;
  $("d-info").textContent = `${CATS[e.cat]}, ${e.size[0]}×${e.size[1]} px, ${e.duration} giây, ${e.loop ? "lặp liên tục" : "chạy một lần"}`;
  $("d-bg").value = "";
  $("d-fps").replaceChildren(...[...new Set([e.fps, 24, 15, 12])].filter((f) => f <= e.fps).map((f) =>
    new Option(`${f} fps, ${Math.round(e.duration * f) + (e.loop ? 0 : 1)} frame${f === e.fps ? " (gốc)" : ""}`, f)));
  $("d-colors").hidden = !e.palette;
  const old = $("d-canvas"), canvas = old.cloneNode();
  old.replaceWith(canvas);
  detail = new Player(canvas, e.id, { actor: $("d-actor").checked });
  $("d-actor-wrap").hidden = true;
  loadFx(e.id).then((m) => { if (current === e) $("d-actor-wrap").hidden = !m.meta.actor; }, () => {});
  if (e.palette) {
    const swatch = (label, bg, get) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "swatch"; b.title = label; b.setAttribute("aria-label", label); b.style.background = bg;
      b.onclick = () => setPalette(get(), b);
      return b;
    };
    const custom = document.createElement("input");
    custom.type = "color"; custom.className = "swatch"; custom.value = "#7cff6b"; custom.title = "Tự chọn màu"; custom.setAttribute("aria-label", "Tự chọn màu");
    custom.oninput = () => setPalette(ramp(custom.value), custom);
    const orig = swatch("Màu gốc", `linear-gradient(135deg, ${e.palette.join(",")})`, () => null);
    $("swatches").replaceChildren(orig, ...COLORS.map(([n, c]) => swatch(n, c, () => ramp(c))), custom);
    setPalette(null, orig);
  } else {
    $("swatches").replaceChildren();
    setPalette(null);
  }
  modal.show();
}

$("d-bg").onchange = (e) => { detail.opts.bg = e.target.value; detail.setup(); };
$("d-actor").onchange = (e) => { detail.opts.actor = e.target.checked; if (detail.mod) detail.draw(); };
for (const el of [$("d-fps"), $("d-trim"), ...document.getElementsByName("fmt")]) el.addEventListener("change", changed);

$("d-download").onclick = async () => {
  const e = current, v = version, want = document.querySelector("[name=fmt]:checked").value, btn = $("d-download");
  const say = (s) => { if (v === version) $("d-status").textContent = s; };
  btn.disabled = true;
  btn.textContent = "Đang tạo…";
  try {
    const r = await render(e.id, {
      fps: +$("d-fps").value, palette, trim: $("d-trim").checked,
      onProgress: (k) => { btn.textContent = `Đang tạo… ${Math.round(k * 100)}%`; },
    });
    const { format, files } = await pack(r, want);
    if (format === "strip") save(new Blob([files[0].data], { type: "image/png" }), files[0].name);
    else save(zip(files), `${spriteName(e.id)}.zip`);
    say(`Đã tạo ${r.frames.length} frame, mỗi frame ${r.w}×${r.h} px.` +
      (format !== want ? " Dải ngang quá rộng nên đã chuyển sang từng frame. Giảm fps nếu bạn vẫn muốn dải ngang." : ""));
    if (v === version) { $("d-code").textContent = gml(r); $("d-gml").hidden = false; }
  } catch (err) {
    console.error(err);
    say("Không tạo được file. Tải lại trang rồi thử lại.");
  }
  btn.disabled = false;
  btn.textContent = "Tải về";
};
$("d-copy").onclick = async () => {
  try { await navigator.clipboard.writeText($("d-code").textContent); $("d-copy").textContent = "Đã chép"; }
  catch { $("d-copy").textContent = "Không chép được"; }
  setTimeout(() => { $("d-copy").textContent = "Sao chép"; }, 1500);
};
$("detail").addEventListener("hidden.bs.modal", () => {
  detail = null;
  current = null;
  changed();
  if (byId.has(location.hash.slice(1))) history.replaceState(null, "", "#" + cat);
});

// ---- địa chỉ: #ice là một nhóm, #ice/frost-nova là một hiệu ứng ----

function route() {
  const h = decodeURIComponent(location.hash.slice(1)), e = byId.get(h);
  if (e) return openDetail(e);
  modal.hide();
  const c = h in CATS ? h : "";
  if (c !== cat) { cat = c; drawGrid(); scrollTo(0, 0); }
}
drawCats();
drawGrid();
addEventListener("hashchange", route);
route();
