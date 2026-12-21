import effects from "./catalog.js";
import chars from "./chars/index.js";
import { createFrame, clearFrame, composite, backdrop } from "./pixelfx/core/index.js";
import { loadFx, stage, render, pack, zip, gml, save } from "./export.js";

// Bộ nhân vật có sẵn: mỗi nhân vật là một ô, bên trong có nhiều động tác.
const catalog = [
  ...chars.map((c) => ({ id: `chars/${c.id}`, cat: "chars", name: c.name, char: c, tags: [c.group, c.author, ...c.anims.map((a) => a.name)], palette: null, act: false })),
  ...effects,
];
const CATS = {
  chars: "Bộ nhân vật", player: "Người máy pixelfx", act: "Hiệu ứng có nhân vật",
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
const inCat = (e, c) => !c || e.cat === c || (c === "act" && e.act);
// Động tác hiện trên ô ngoài danh sách, và tất cả thứ cần xuất khi chọn một mục.
const lively = (e) => (e.char ? `${e.id}:${(e.char.anims.find((a) => /^(run|walk)/.test(a.id)) ?? e.char.anims[0]).id}` : e.id);
const exportsOf = (e) => (e.char ? e.char.anims.map((a) => `${e.id}:${a.id}`) : [e.id]);
const byId = new Map(catalog.map((e) => [e.id, e]));
for (const e of catalog) e.find = fold([e.name, e.id, e.cat, CATS[e.cat] ?? "", e.act ? CATS.act : "", ...e.tags].join(" "));

// ---- xem trước ----

class Player {
  constructor(canvas, id, opts = {}) {
    Object.assign(this, { canvas, id, opts, next: 0, last: 0 });
    loadFx(id).then((mod) => { this.mod = mod; this.setup(); }, () => { canvas.title = "Không tải được hiệu ứng"; });
  }
  setup() {
    if (!this.mod) return;
    this.restart();
  }
  restart() {
    const { duration = 1, bg } = this.mod.meta, s = stage(this.mod, this.opts), { w, h } = s, kind = this.opts.bg || bg || "dark";
    this.stage = s;
    this.fx = s.fx;
    if (!this.frame || this.frame.w !== w || this.frame.h !== h || this.kind !== kind) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.frame = createFrame(w, h);
      this.img = new ImageData(w, h);
      this.bg = backdrop(kind, w, h, s.y);
      this.kind = kind;
    }
    if (reduced) while (this.fx.t < duration * 0.4) this.fx.update(1 / 30);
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
    const { frame, fx } = this;
    this.stage.draw(clearFrame(frame));
    composite(frame, this.img.data, this.bg);
    this.canvas.getContext("2d").putImageData(this.img, ...(fx.shake ?? [0, 0]));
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
    else if (!live.has(target)) live.set(target, new Player(target, target.dataset.id, { show: "target" }));
  }
}, { rootMargin: "80px" });

// ---- danh sách ----

let cat = "", shown = [], busy = false;
const picked = new Set();

function drawCats() {
  const items = [["", "Tất cả", catalog.length], ...Object.entries(CATS).map(([id, name]) => [id, name, catalog.filter((e) => inCat(e, id)).length])];
  $("cats").replaceChildren(...items.map(([id, name, n]) => {
    const a = document.createElement("a"), s = document.createElement("span");
    a.href = "#" + id; a.dataset.cat = id; a.textContent = name; s.textContent = n; a.append(s);
    return a;
  }));
  $("cat-select").replaceChildren(...items.map(([id, name, n]) => new Option(`${name} (${n})`, id)));
}

function drawGrid() {
  const words = fold($("search").value).split(/\s+/).filter(Boolean);
  shown = catalog.filter((e) => inCat(e, cat) && words.every((w) => e.find.includes(w)));
  for (const a of $("cats").children) a.dataset.cat === cat ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  $("cat-select").value = cat;
  $("heading").textContent = CATS[cat] ?? "Tất cả";
  $("count").textContent = `${shown.length} ${cat === "chars" ? "nhân vật" : cat === "player" ? "động tác" : "mục"}`;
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
    c.dataset.id = lively(e);
    if (e.char) {
      const sub = document.createElement("small");
      sub.className = "text-secondary d-block text-truncate";
      sub.textContent = `${e.char.group}, ${e.char.anims.length} động tác`;
      card.querySelector(".label").append(sub);
    }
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
  $("bar-text").textContent = `Đã chọn ${picked.size} mục`;
}

$("search").oninput = drawGrid;
$("cat-select").onchange = (e) => { location.hash = e.target.value; };
$("pick-all").onclick = () => { shown.forEach((e) => picked.add(e.id)); drawPicked(); };
$("bar-clear").onclick = () => { picked.clear(); drawPicked(); };

/** Xuất nhiều mục vào một ZIP, kèm GML đặt origin và tốc độ. Trả về { done, failed }. */
async function saveZip(entries, name, say) {
  const jobs = entries.flatMap((e) => exportsOf(e).map((id) => [e, id])), files = [], code = [], failed = new Set();
  for (const [i, [e, id]] of jobs.entries()) {
    say(`Đang tạo ${i + 1}/${jobs.length}: ${e.name}`);
    try {
      const r = await render(id), dir = e.char && entries.length > 1 ? `${e.char.id}/` : "";
      files.push(...(await pack(r, "strip")).files.map((f) => ({ ...f, name: dir + f.name })));
      code.push(gml(r));
    } catch (err) { console.error(id, err); failed.add(e.name); }
  }
  if (code.length) {
    files.push({ name: "pixelfx_setup.gml", data: `// Chạy một lần khi game khởi động, sau khi đã import các sprite.\n${code.join("\n\n")}\n` });
    save(zip(files), name);
  }
  return { done: code.length, failed: [...failed] };
}

$("bar-zip").onclick = async () => {
  busy = true;
  $("bar-zip").disabled = $("bar-clear").disabled = true;
  const { done, failed } = await saveZip([...picked].map((id) => byId.get(id)), `pixelfx-${picked.size}-muc.zip`, (s) => { $("bar-text").textContent = s; });
  busy = false;
  $("bar-zip").disabled = $("bar-clear").disabled = false;
  drawPicked();
  $("bar").hidden = false;
  $("bar-text").textContent = failed.length ? `Đã tạo ${done} sprite. Không tạo được: ${failed.join(", ")}` : `Đã tạo xong ZIP ${done} sprite`;
};

// ---- chi tiết ----

const modal = new bootstrap.Modal($("detail"));
let current = null, palette = null, version = 0;
// mục đang mở, dưới dạng thứ sẽ xuất: với nhân vật là động tác đang chọn
const animNow = () => current.char.anims[$("d-anim").selectedIndex];
const keyNow = () => (current.char ? `${current.id}:${animNow().id}` : current.id);
const specNow = () => { if (!current.char) return current; const a = animNow(); return { fps: a.fps, loop: a.loop, duration: (a.loop ? a.n : a.n - 1) / a.fps, size: [a.w, a.h] }; };
const showNow = () => (current?.act ? $("d-show").value : "fx");

const hexMix = (hex, to, k) => "#" + [1, 3, 5].map((i) =>
  Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + to * k).toString(16).padStart(2, "0")).join("");
// Dải màu từ tối đến sáng quanh một màu gốc.
const ramp = (c) => [hexMix(c, 0, 0.82), hexMix(c, 0, 0.62), hexMix(c, 0, 0.38), hexMix(c, 0, 0.15), hexMix(c, 255, 0.12), hexMix(c, 255, 0.45), hexMix(c, 255, 0.78), "#ffffff"];

// Giáp nhân vật cần nhiều màu đậm hơn, nếu không sẽ bị trắng bệch.
const armor = (c) => [...[0.88, 0.74, 0.64, 0.52, 0.42, 0.34, 0.2, 0].map((k) => hexMix(c, 0, k)), hexMix(c, 255, 0.4)];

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
// có nhân vật thì dài hơn vì thêm đoạn lấy đà và thu thế, nên không ghi số frame
function labelFps() {
  const e = specNow();
  for (const o of $("d-fps").options)
    o.textContent = `${o.value} fps${showNow() === "fx" ? `, ${Math.round(e.duration * o.value) + (e.loop ? 0 : 1)} frame` : ""}${+o.value === e.fps ? " (gốc)" : ""}`;
}
/** Bắt đầu xem mục hoặc động tác đang chọn. */
function showCurrent() {
  const s = specNow(), old = $("d-canvas"), canvas = old.cloneNode();
  $("d-info").textContent = `${current.char ? current.char.group : CATS[current.cat]}, ${s.size[0]}×${s.size[1]} px, ${+s.duration.toFixed(2)} giây, ${s.loop ? "lặp liên tục" : "chạy một lần"}`;
  $("d-fps").replaceChildren(...[...new Set([s.fps, 24, 15, 12])].filter((f) => f <= s.fps).map((f) => new Option("", f)));
  labelFps();
  old.replaceWith(canvas);
  detail = new Player(canvas, keyNow(), { show: showNow(), bg: $("d-bg").value });
}
function openDetail(e) {
  current = e;
  $("d-anim-wrap").hidden = $("d-set").hidden = !e.char;
  $("d-anim").replaceChildren(...(e.char?.anims ?? []).map((a) => new Option(a.name)));
  $("d-name").textContent = e.name;
  $("d-desc").textContent = e.desc ?? "";
  if (e.char) {
    const a = document.createElement("a");
    a.href = e.char.source; a.textContent = "OpenGameArt"; a.target = "_blank"; a.rel = "noopener";
    $("d-desc").append(`Tác giả: ${e.char.author}. Giấy phép CC0, dùng tự do kể cả thương mại. Nguồn: `, a, ".");
  }
  $("d-bg").value = "";
  $("d-show-wrap").hidden = !e.act;
  $("d-show").value = "body";
  $("d-colors").hidden = !e.palette;
  showCurrent();
  if (e.palette) {
    const recolor = e.cat === "player" ? armor : ramp;
    const swatch = (label, bg, get) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "swatch"; b.title = label; b.setAttribute("aria-label", label); b.style.background = bg;
      b.onclick = () => setPalette(get(), b);
      return b;
    };
    const custom = document.createElement("input");
    custom.type = "color"; custom.className = "swatch"; custom.value = "#7cff6b"; custom.title = "Tự chọn màu"; custom.setAttribute("aria-label", "Tự chọn màu");
    custom.oninput = () => setPalette(recolor(custom.value), custom);
    const orig = swatch("Màu gốc", `linear-gradient(135deg, ${e.palette.join(",")})`, () => null);
    $("swatches").replaceChildren(orig, ...COLORS.map(([n, c]) => swatch(n, c, () => recolor(c))), custom);
    setPalette(null, orig);
  } else {
    $("swatches").replaceChildren();
    setPalette(null);
  }
  modal.show();
}

$("d-anim").onchange = () => { showCurrent(); changed(); };
$("d-set").onclick = async () => {
  const e = current, btn = $("d-set");
  btn.disabled = true;
  const { done, failed } = await saveZip([e], `${e.char.id}.zip`, (s) => { btn.textContent = s; });
  btn.disabled = false;
  btn.textContent = "Tải trọn bộ nhân vật (ZIP)";
  if (current === e) $("d-status").textContent = failed.length ? "Một số động tác không tạo được. Tải lại trang rồi thử lại." : `Đã tạo ZIP ${done} động tác.`;
};
$("d-bg").onchange = (e) => { detail.opts.bg = e.target.value; detail.setup(); };
$("d-show").onchange = () => { detail.opts.show = showNow(); detail.setup(); labelFps(); changed(); };
for (const el of [$("d-fps"), $("d-trim"), ...document.getElementsByName("fmt")]) el.addEventListener("change", changed);

$("d-download").onclick = async () => {
  const id = keyNow(), v = version, want = document.querySelector("[name=fmt]:checked").value, btn = $("d-download");
  const say = (s) => { if (v === version) $("d-status").textContent = s; };
  btn.disabled = true;
  btn.textContent = "Đang tạo…";
  try {
    const r = await render(id, {
      fps: +$("d-fps").value, palette, show: showNow(), trim: $("d-trim").checked,
      onProgress: (k) => { btn.textContent = `Đang tạo… ${Math.round(k * 100)}%`; },
    });
    const { format, files } = await pack(r, want);
    if (format === "strip") save(new Blob([files[0].data], { type: "image/png" }), files[0].name);
    else save(zip(files), `${r.name}.zip`);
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
