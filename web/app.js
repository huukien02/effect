import effects from "./catalog.js";
import { createFrame, clearFrame, composite, backdrop } from "./pixelfx/core/index.js";
import { kits, loadFx, stage, render, pack, zip, gml, save } from "./export.js";
import { soundEntries, SOUND_CATS, fileName, duration, wavOf, paint, toggle, stop as stopSound } from "./sound.js";

// Mỗi nhân vật là một ô, bên trong có nhiều động tác.
const catalog = [
  ...effects,
  ...kits.map((c) => ({ id: c.id, cat: "chars", name: c.name, char: c, tags: [c.group, c.author, ...c.anims.map((a) => a.name)], palette: null })),
  ...soundEntries,
];
const GROUPS = [
  ["Hiệu ứng mới", {
    slashes: "Vết chém nguyên tố", earth: "Đất đá", lava: "Dung nham", wind: "Gió", poison: "Độc", blood: "Máu", beams: "Tia, laser",
    aura: "Hào quang", buff: "Tăng, giảm chỉ số", smoke: "Khói bụi", cosmic: "Vũ trụ", fun: "Vui nhộn",
  }],
  ["Hiệu ứng", {
    moves: "Chiêu kết hợp", fire: "Lửa", explosions: "Nổ", water: "Nước", ice: "Băng", lightning: "Sét", scifi: "Sci-fi",
    melee: "Cận chiến", impacts: "Va chạm", projectiles: "Đạn bay", spawn: "Xuất hiện, chết", arcane: "Phép thuật",
    holy: "Thánh", shadow: "Bóng tối", status: "Trạng thái", nature: "Thiên nhiên", weather: "Thời tiết", ui: "Giao diện (UI)",
    pickups: "Vật phẩm", transitions: "Chuyển cảnh", critters: "Sinh vật",
  }],
  ["Nhân vật", { chars: "Bộ nhân vật", player: "Người máy pixelfx" }],
  ["Âm thanh", SOUND_CATS],
];
const CATS = Object.assign({}, ...GROUPS.map(([, c]) => c));
const RANK = Object.keys(CATS);
catalog.sort((a, b) => RANK.indexOf(a.cat) - RANK.indexOf(b.cat)); // danh sách theo đúng thứ tự ở cột bên
const COLORS = [["Đỏ", "#ff3b3b"], ["Cam", "#ff8a1f"], ["Vàng", "#ffd02e"], ["Xanh lá", "#3fdc5a"], ["Xanh ngọc", "#25d9c7"],
  ["Xanh dương", "#3a8dff"], ["Tím", "#a04dff"], ["Hồng", "#ff5cb8"], ["Xám", "#a9adb8"]];
const $ = (id) => document.getElementById(id);
// Cột bên ngắn (đã thu gọn nhóm) thì không có gì để cuộn: chặn luôn để trang không cuộn theo.
$("cats").addEventListener("wheel", (e) => { const c = e.currentTarget; if (!e.ctrlKey && c.scrollHeight <= c.clientHeight) e.preventDefault(); }, { passive: false });
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const inCat = (e, c) => !c || e.cat === c;
// Phiên bản hiện trên ô ngoài danh sách, và tất cả thứ cần xuất khi chọn một mục.
const lively = (e) => (e.char ? `${e.id}:${(e.char.anims.find((a) => /^(run|walk)/.test(a.id)) ?? e.char.anims[0]).id}` : e.id);
const exportsOf = (e) => (e.char ? e.char.anims.map((a) => `${e.id}:${a.id}`) : [e.id]);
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
    this.restart();
  }
  restart() {
    const { duration = 1, bg } = this.mod.meta, s = stage(this.mod, this.id, this.opts), { w, h } = s, kind = this.opts.bg || bg || "dark";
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
  tick(now, gap = 30) {
    if (!this.fx || now < this.next) return;
    const dt = Math.min(0.1, (now - (this.last || now)) / 1000);
    this.last = now;
    this.next = now + gap;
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

// Chỉ chạy các ô đang hiện trên màn hình, ~15 fps (ô đang rê chuột ~30 fps), mỗi khung hình vẽ khoảng BUDGET ms.
// Đang cuộn thì tạm dừng để nhường CPU. Chỉ là xem trước: file tải về do export.js vẽ riêng, đủ fps.
const TILE_GAP = 64, BUDGET = 5, SCROLL_REST = 150;
const live = new Map();
let detail = null, turn = 0, hovered = null, scrolledAt = -Infinity;
addEventListener("scroll", () => { scrolledAt = performance.now(); }, { passive: true });
function loop(now) {
  requestAnimationFrame(loop);
  if (detail) return detail.tick(now);
  if (now - scrolledAt < SCROLL_REST) return;
  const list = [...live.values()], end = performance.now() + BUDGET;
  live.get(hovered)?.tick(now);
  for (let i = 0; i < list.length && performance.now() < end; i++) list[turn++ % list.length].tick(now, TILE_GAP);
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
  const count = (id) => catalog.filter((e) => inCat(e, id)).length;
  const link = (id, name) => {
    const a = document.createElement("a"), s = document.createElement("span");
    a.href = "#" + id; a.dataset.cat = id; a.textContent = name; s.textContent = count(id); a.append(s);
    return a;
  };
  const option = (id, name) => new Option(`${name} (${count(id)})`, id);
  $("cats").replaceChildren(link("", "Tất cả"), ...GROUPS.map(([title, cats]) => {
    const box = document.createElement("details"), h = document.createElement("summary");
    box.open = true;
    h.textContent = title;
    box.append(h, ...Object.entries(cats).map(([id, name]) => link(id, name)));
    return box;
  }));
  $("cat-select").replaceChildren(option("", "Tất cả"), ...GROUPS.map(([title, cats]) => {
    const g = document.createElement("optgroup");
    g.label = title;
    g.append(...Object.entries(cats).map(([id, name]) => option(id, name)));
    return g;
  }));
}

// Danh sách dài nên chỉ thêm ô khi cuộn gần tới cuối.
const PAGE = 48;
const more = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) drawMore(); }, { rootMargin: "800px" });
function drawMore() {
  const from = $("grid").children.length;
  more.unobserve($("more"));
  const cards = shown.slice(from, from + PAGE).map(card);
  cards.forEach(markCard);
  $("grid").append(...cards);
  drawBar();
  if ($("grid").children.length < shown.length) more.observe($("more"));
}

let searchTimer = 0;
function drawGrid() {
  clearTimeout(searchTimer);
  searchTimer = 0;
  const words = fold($("search").value).split(/\s+/).filter(Boolean);
  shown = catalog.filter((e) => inCat(e, cat) && words.every((w) => e.find.includes(w)));
  for (const a of $("cats").querySelectorAll("a")) a.dataset.cat === cat ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  $("cat-select").value = cat;
  $("heading").textContent = CATS[cat] ?? "Tất cả";
  $("hint").hidden = !(cat in SOUND_CATS);
  stopSound();
  $("count").textContent = `${shown.length} mục`;
  $("empty").hidden = shown.length > 0;
  seen.disconnect();
  live.clear();
  $("grid").replaceChildren();
  drawMore();
}

// Ô âm thanh: bấm để nghe, nút bên cạnh để tải WAV.
const secs = (d) => (d == null ? "" : `${d < 10 ? d.toFixed(1).replace(".", ",") : Math.round(d)} giây`);
function soundCard(e) {
  const card = document.createElement("article");
  card.className = "fx snd";
  card.innerHTML = `<button class="open" type="button" aria-pressed="false"><canvas width="160" height="120"></canvas><span class="icon" aria-hidden="true"></span><span class="label"></span></button><button class="dl" type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 1h2v8l3-3 1.4 1.4L8 12.8 2.6 7.4 4 6l3 3zM2 13h12v2H2z" fill="currentColor"/></svg></button><label class="pick"><input type="checkbox" class="form-check-input"></label>`;
  card.dataset.id = e.id;
  const label = card.querySelector(".label"), sub = document.createElement("small"), box = card.querySelector("input"), dl = card.querySelector(".dl");
  label.textContent = e.name;
  sub.className = "text-secondary d-block text-truncate";
  sub.textContent = [e.loop ? "Lặp" : "", secs(duration(e))].filter(Boolean).join(", ");
  label.append(sub);
  card.title = e.desc;
  card.querySelector(".open").setAttribute("aria-label", `Nghe ${e.name}`);
  dl.title = `Tải ${fileName(e)}`;
  dl.setAttribute("aria-label", `Tải ${e.name} (WAV)`);
  box.setAttribute("aria-label", `Chọn ${e.name}`);
  paint(card.querySelector("canvas"), e);
  card.querySelector(".open").onclick = () => toggle(e, card);
  dl.onclick = async () => {
    dl.disabled = true;
    try { save(new Blob([await wavOf(e)], { type: "audio/wav" }), fileName(e)); } catch (err) { console.error(err); dl.title = "Không tạo được, tải lại trang rồi thử lại"; }
    dl.disabled = false;
  };
  box.onchange = () => pick(card, box.checked);
  return card;
}

function card(e) {
  if (e.snd) return soundCard(e);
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
  box.onchange = () => pick(card, box.checked);
  card.onpointerenter = () => { hovered = c; };
  card.onpointerleave = () => { if (hovered === c) hovered = null; };
  seen.observe(c);
  return card;
}

function markCard(card) {
  const on = picked.has(card.dataset.id);
  card.classList.toggle("picked", on);
  card.querySelector("input").checked = on;
}
function pick(card, on) {
  on ? picked.add(card.dataset.id) : picked.delete(card.dataset.id);
  markCard(card);
  drawBar();
}
function drawPicked() {
  for (const card of $("grid").children) markCard(card);
  drawBar();
}
function drawBar() {
  $("pick-all").disabled = !shown.length;
  if (busy) return;
  $("bar").hidden = !picked.size;
  $("bar-text").textContent = `Đã chọn ${picked.size} mục`;
}

// Chờ ngừng gõ rồi mới lọc, để không dựng lại danh sách sau từng phím.
$("search").oninput = () => { clearTimeout(searchTimer); searchTimer = setTimeout(drawGrid, 180); };
$("cat-select").onchange = (e) => { location.hash = e.target.value; };
$("pick-all").onclick = () => { if (searchTimer) drawGrid(); shown.forEach((e) => picked.add(e.id)); drawPicked(); };
$("bar-clear").onclick = () => { picked.clear(); drawPicked(); };

/** Xuất nhiều mục vào một ZIP, kèm GML đặt origin và tốc độ. Trả về { done, failed }. */
async function saveZip(entries, name, say) {
  const jobs = entries.flatMap((e) => exportsOf(e).map((id) => [e, id])), files = [], code = [], failed = new Set();
  let done = 0;
  for (const [i, [e, id]] of jobs.entries()) {
    say(`Đang tạo ${i + 1}/${jobs.length}: ${e.name}`);
    if (e.snd) {
      try { files.push({ name: `sounds/${fileName(e)}`, data: await wavOf(e) }); done++; } catch (err) { console.error(id, err); failed.add(e.name); }
      continue;
    }
    try {
      const r = await render(id), dir = e.char && entries.length > 1 ? `${e.id.split("/")[1]}/` : "";
      files.push(...(await pack(r, "strip")).files.map((f) => ({ ...f, name: dir + f.name })));
      code.push(gml(r));
      done++;
    } catch (err) { console.error(id, err); failed.add(e.name); }
  }
  if (code.length) files.push({ name: "pixelfx_setup.gml", data: `// Chạy một lần khi game khởi động, sau khi đã import các sprite.\n${code.join("\n\n")}\n` });
  if (done) save(zip(files), name);
  return { done, failed: [...failed] };
}

$("bar-zip").onclick = async () => {
  busy = true;
  $("bar-zip").disabled = $("bar-clear").disabled = true;
  const { done, failed } = await saveZip([...picked].map((id) => byId.get(id)), `pixelfx-${picked.size}-muc.zip`, (s) => { $("bar-text").textContent = s; });
  busy = false;
  $("bar-zip").disabled = $("bar-clear").disabled = false;
  drawPicked();
  $("bar").hidden = false;
  $("bar-text").textContent = failed.length ? `Đã tạo ${done} file. Không tạo được: ${failed.join(", ")}` : `Đã tạo xong ZIP ${done} file`;
};

// ---- chi tiết ----

const modal = new bootstrap.Modal($("detail"));
let current = null, palette = null, version = 0;
// mục đang mở, dưới dạng thứ sẽ xuất: với nhân vật là động tác đang chọn
const animNow = () => current.char.anims[$("d-anim").selectedIndex];
const keyNow = () => (current.char ? `${current.id}:${animNow().id}` : current.id);
const specNow = () => { if (!current.char) return current; const a = animNow(); return { fps: a.fps, loop: a.loop, still: a.n === 1, duration: (a.loop ? a.n : a.n - 1) / a.fps, size: [a.w, a.h] }; };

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
function labelFps() {
  const e = specNow();
  for (const o of $("d-fps").options)
    o.textContent = `${o.value} fps, ${Math.round(e.duration * o.value) + (e.loop ? 0 : 1)} frame${+o.value === e.fps ? " (gốc)" : ""}`;
}
/** Bắt đầu xem mục hoặc động tác đang chọn. */
function showCurrent() {
  const s = specNow(), old = $("d-canvas"), canvas = old.cloneNode();
  $("d-info").textContent = `${current.char ? current.char.group : CATS[current.cat]}, ${s.size[0]}×${s.size[1]} px, ${s.still ? "ảnh tĩnh" : `${+s.duration.toFixed(2)} giây, ${s.loop ? "lặp liên tục" : "chạy một lần"}`}`;
  $("d-fps-wrap").hidden = !!s.still;
  $("d-fps").replaceChildren(...[...new Set([s.fps, 24, 15, 12])].filter((f) => f <= s.fps).map((f) => new Option("", f)));
  labelFps();
  old.replaceWith(canvas);
  detail = new Player(canvas, keyNow(), { bg: $("d-bg").value });
}
const setLabel = (e) => `Tải cả ${e.char?.anims.length} động tác (ZIP)`;
function openDetail(e) {
  current = e;
  $("d-anim-wrap").hidden = $("d-set").hidden = !e.char;
  $("d-set").textContent = setLabel(e);
  $("d-anim").replaceChildren(...(e.char?.anims ?? []).map((a) => new Option(a.name)));
  $("d-name").textContent = e.name;
  $("d-desc").textContent = e.desc ?? "";
  if (e.char) {
    const a = document.createElement("a");
    a.href = e.char.source; a.textContent = "OpenGameArt"; a.target = "_blank"; a.rel = "noopener";
    $("d-desc").append(`Tác giả: ${e.char.author}. Giấy phép CC0, dùng tự do kể cả thương mại. Nguồn: `, a, ".");
  }
  $("d-bg").value = "";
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
  const { done, failed } = await saveZip([e], `${e.id.split("/")[1]}.zip`, (s) => { btn.textContent = s; });
  btn.disabled = false;
  btn.textContent = setLabel(current ?? e);
  if (current === e) $("d-status").textContent = failed.length ? "Một số hình không tạo được. Tải lại trang rồi thử lại." : `Đã tạo ZIP ${done} sprite.`;
};
$("d-bg").onchange = (e) => { detail.opts.bg = e.target.value; detail.setup(); };
for (const el of [$("d-fps"), $("d-trim"), ...document.getElementsByName("fmt")]) el.addEventListener("change", changed);

$("d-download").onclick = async () => {
  const id = keyNow(), v = version, want = document.querySelector("[name=fmt]:checked").value, btn = $("d-download");
  const say = (s) => { if (v === version) $("d-status").textContent = s; };
  btn.disabled = true;
  btn.textContent = "Đang tạo…";
  try {
    const r = await render(id, {
      fps: +$("d-fps").value, palette, trim: $("d-trim").checked,
      onProgress: (k) => { btn.textContent = `Đang tạo… ${Math.round(k * 100)}%`; },
    });
    const { format, files } = await pack(r, want);
    if (format === "strip") save(new Blob([files[0].data], { type: "image/png" }), files[0].name);
    else save(zip(files), `${r.name}.zip`);
    say((r.frames.length > 1 ? `Đã tạo ${r.frames.length} frame, mỗi frame ${r.w}×${r.h} px.` : `Đã tạo ảnh ${r.w}×${r.h} px.`) +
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
  if (e && !e.snd) return openDetail(e);
  modal.hide();
  const c = e?.snd ? e.cat : h in CATS ? h : "";
  if (c !== cat) { cat = c; drawGrid(); scrollTo(0, 0); }
}
drawCats();
drawGrid();
addEventListener("hashchange", route);
route();
