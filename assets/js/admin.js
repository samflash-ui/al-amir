/* لوحة الإدارة: تعمل فقط للحسابات التي دورها admin في قاعدة البيانات */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeImg = (u) => (/^(https?:\/\/|assets\/|data:image\/)/.test(u || "") ? String(u).replace(/['"()\\\s]/g, "") : "");
const fmtDate = (d) => new Date(d).toLocaleString("en-GB");
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2400); }

const OPT = {
  type: [["game", "لعبة"], ["device", "جهاز"], ["accessory", "إكسسوار"], ["laptop", "لابتوب"]],
  platform: ["PS5", "PS4", "PS3", "PC"].map((v) => [v, v]),
  status: [["new", "جديد"], ["confirmed", "مؤكد"], ["done", "مكتمل"], ["cancelled", "ملغى"]]
};
const TYPE_L = Object.fromEntries(OPT.type);
const SETTING_FIELDS = [["whatsapp", "رقم واتساب (بصيغة دولية بدون +)"], ["phone", "رقم الهاتف"], ["address", "العنوان"],
  ["hours", "ساعات العمل (اتركها فارغة لإخفائها)"], ["map_query", "نص البحث على الخريطة (العنوان أو اسم المحل)"], ["currency", "رمز العملة"]];
const thumb = (r) => { const u = safeImg(r.img); return `<span class="th${u ? " hasimg" : ""}" style="--h:${+r.hue || 210}${u ? `;--img:url('${u}')` : ""}"></span>`; };
const itemsText = (r) => (r.items || []).map((i) => `${esc(i.title)} ×${esc(i.qty)}`).join("، ");

const TABS = {
  products: { label: "المنتجات", table: "products", order: ["created_at", false], single: "منتج", fields: [
    { k: "type", l: "النوع", t: "select", o: OPT.type, d: "game" }, { k: "title", l: "الاسم", req: 1 },
    { k: "platform", l: "المنصّة", t: "select", o: OPT.platform, d: "PS5" }, { k: "price", l: "السعر", t: "number", req: 1 },
    { k: "old_price", l: "السعر قبل الخصم (اختياري، يفعّل ظهوره في العروض)", t: "number" }, { k: "genre", l: "التصنيف" },
    { k: "description", l: "الوصف", t: "textarea" }, { k: "specs", l: "المواصفات للابتوبات (سطر لكل مواصفة)", t: "textarea" },
    { k: "img", l: "الصورة", t: "image" }, { k: "hue", l: "لون الغلاف عند عدم وجود صورة", t: "range", d: 210 },
    { k: "featured", l: "مميّز: يظهر في واجهة الصفحة الرئيسية", t: "check" }, { k: "active", l: "ظاهر في الموقع", t: "check", d: true }],
    row: (r) => `${thumb(r)}<div class="pt"><b${/[a-z]/i.test(r.title) ? ' dir="ltr"' : ""}>${esc(r.title)}</b><small>${TYPE_L[r.type] || ""} · <span dir="ltr">${esc(r.platform)}</span> · ${esc(r.price)}${r.old_price ? " (قبل: " + esc(r.old_price) + ")" : ""}${r.active ? "" : " · مخفي"}</small></div>` },
  offers: { label: "العروض", table: "offers", order: ["sort", true], single: "عرض", fields: [
    { k: "title", l: "عنوان العرض", req: 1 }, { k: "body", l: "التفاصيل", t: "textarea" }, { k: "badge", l: "الشارة (مثل: خصم 20%)" },
    { k: "link", l: "الرابط عند الضغط (مثل #/laptops أو #/item/...)" }, { k: "hue", l: "اللون", t: "range", d: 210 },
    { k: "sort", l: "الترتيب (الأصغر أولاً)", t: "number", nn: 1, d: 0 }, { k: "active", l: "ظاهر في الموقع", t: "check", d: true }],
    row: (r) => `<div class="pt"><b>${esc(r.title)}</b><small>${esc(r.badge || "")}${r.active ? "" : " · مخفي"}</small></div>` },
  services: { label: "الخدمات", table: "services", order: ["sort", true], single: "خدمة", fields: [
    { k: "title", l: "اسم الخدمة", req: 1 }, { k: "description", l: "الوصف", t: "textarea" }, { k: "price_text", l: "السعر (نص حر، مثل: يُحدَّد بعد الفحص)" },
    { k: "sort", l: "الترتيب (الأصغر أولاً)", t: "number", nn: 1, d: 0 }, { k: "active", l: "ظاهرة في الموقع", t: "check", d: true }],
    row: (r) => `<div class="pt"><b>${esc(r.title)}</b><small>${esc(r.price_text || "")}${r.active ? "" : " · مخفية"}</small></div>` },
  orders: { label: "الطلبات", kind: "inbox", table: "orders",
    line: (r) => `<b>${esc(r.customer_name || "زبون")} · <span dir="ltr">${esc(r.phone || "")}</span></b><small>${fmtDate(r.created_at)} · المجموع ${esc(r.total)}</small><small>${itemsText(r)}</small>` },
  requests: { label: "طلبات الصيانة", kind: "inbox", table: "service_requests",
    line: (r) => `<b>${esc(r.name)} · <span dir="ltr">${esc(r.phone)}</span></b><small>${fmtDate(r.created_at)} · ${esc(r.device || "")}</small><small>${esc(r.issue)}</small>` },
  settings: { label: "إعدادات الموقع", kind: "settings" }
};
let tab = "products", editing = null, rows = [];

/* ----- الدخول ----- */
function gateMsg(html) { $("gate").innerHTML = html; $("gate").hidden = false; $("app").hidden = true; }
function showLogin() {
  $("logout").hidden = true;
  gateMsg(`<form class="panel" id="loginForm"><h2>تسجيل دخول الإدارة</h2>
    <label>البريد الإلكتروني <input name="email" type="email" required dir="ltr" autocomplete="email"></label>
    <label>كلمة السر <input name="password" type="password" required autocomplete="current-password"></label>
    <button class="buy lg" type="submit">دخول</button><p class="msg" role="alert"></p></form>`);
}
async function enter(user) {
  const { data } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle();
  $("logout").hidden = false;
  if (!data || data.role !== "admin") return gateMsg('<div class="panel"><h2>لا توجد صلاحية</h2><p class="note">هذا الحساب ليس حساب إدارة. راجع ملف SETUP.md لتحويل حسابك إلى مدير.</p></div>');
  $("gate").hidden = true; $("app").hidden = false; renderTabs(); loadTab();
}
async function start() {
  if (!sb) return gateMsg('<div class="panel"><h2>قاعدة البيانات غير مربوطة</h2><p class="note">أكمل خطوات ملف SETUP.md ثم ضع قيم Supabase في assets/js/config.js.</p></div>');
  const { data } = await sb.auth.getSession();
  if (data.session) await enter(data.session.user); else showLogin();
  sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_OUT") setTimeout(showLogin, 0); });
}
document.addEventListener("submit", async (e) => {
  const f = e.target;
  if (f.id === "loginForm") {
    e.preventDefault();
    const { data, error } = await sb.auth.signInWithPassword({ email: f.elements.email.value.trim(), password: f.elements.password.value });
    if (error) f.querySelector(".msg").textContent = "البريد أو كلمة السر غير صحيحة";
    else await enter(data.user);
  }
  if (f.id === "ff") { e.preventDefault(); saveRow(); }
  if (f.id === "sf") { e.preventDefault(); saveSettings(f); }
});
$("logout").onclick = () => sb.auth.signOut();

/* ----- التبويبات ----- */
function renderTabs() { $("tabs").innerHTML = Object.entries(TABS).map(([k, t]) => `<button class="pill${k === tab ? " on" : ""}" data-tab="${k}">${t.label}</button>`).join(""); }
async function loadTab() {
  const T = TABS[tab]; editing = null; renderTabs();
  $("main").innerHTML = '<p class="empty">جارٍ التحميل…</p>';
  if (T.kind === "settings") return renderSettings();
  const { data, error } = await sb.from(T.table).select("*").order(T.order ? T.order[0] : "created_at", { ascending: T.order ? T.order[1] : false });
  if (error) return ($("main").innerHTML = `<p class="empty">تعذّر التحميل: ${esc(error.message)}</p>`);
  rows = data || [];
  if (T.kind === "inbox") return renderInbox();
  renderCrud();
}
function fieldHTML(f) {
  const id = "f_" + f.k, L = esc(f.l), rq = f.req ? " required" : "";
  switch (f.t) {
    case "textarea": return `<label>${L}<textarea id="${id}" rows="3"${rq}></textarea></label>`;
    case "select": return `<label>${L}<select id="${id}">${f.o.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("")}</select></label>`;
    case "check": return `<label class="chk"><input type="checkbox" id="${id}"> ${L}</label>`;
    case "range": return `<label>${L}<input type="range" id="${id}" min="0" max="360" value="210"></label>`;
    case "number": return `<label>${L}<input type="number" step="0.01" min="0" id="${id}"${rq}></label>`;
    case "image": return `<label>${L}<input type="file" id="${id}_file" accept="image/*"><input id="${id}" dir="ltr" placeholder="رابط الصورة (يمتلئ تلقائياً بعد الرفع)"></label><div class="prev" id="${id}_prev"></div>`;
    default: return `<label>${L}<input id="${id}"${rq}></label>`;
  }
}
function renderCrud() {
  const T = TABS[tab];
  $("main").innerHTML = `<div class="admwrap"><section class="panel"><h2 id="ftitle"></h2><form id="ff" autocomplete="off">${T.fields.map(fieldHTML).join("")}
    <div class="actions"><button class="buy lg" type="submit" id="save">حفظ</button><button class="ghost" type="button" data-new>جديد</button></div></form></section>
    <section class="panel"><div class="bar" style="margin-top:0"><h2>${T.label} (${rows.length})</h2><input id="srch" type="search" placeholder="بحث…" class="mini"></div><ul class="plist" id="list"></ul></section></div>`;
  fillForm(null); renderList();
}
function renderList() {
  const T = TABS[tab], q = ($("srch") ? $("srch").value : "").trim().toLowerCase();
  const l = rows.filter((r) => !q || String(r.title || "").toLowerCase().includes(q));
  $("list").innerHTML = l.map((r) => `<li>${T.row(r)}<button class="ghost sm" data-e="${esc(r.id)}">تعديل</button><button class="ghost sm del" data-d="${esc(r.id)}">حذف</button></li>`).join("") || '<li class="empty">لا توجد عناصر.</li>';
}
function showImgPrev() { const el = $("f_img"); if (el) $("f_img_prev").innerHTML = el.value ? thumb({ img: el.value.trim(), hue: 210 }) : ""; }
function fillForm(r) {
  const T = TABS[tab]; editing = r ? r.id : null;
  $("ftitle").textContent = (r ? "تعديل " : "إضافة ") + T.single;
  for (const f of T.fields) {
    const el = $("f_" + f.k);
    if (f.t === "check") el.checked = r ? !!r[f.k] : !!f.d;
    else el.value = r ? (r[f.k] ?? "") : (f.d ?? "");
  }
  showImgPrev();
}
function readForm(T) {
  const row = {};
  for (const f of T.fields) {
    const el = $("f_" + f.k); let v;
    if (f.t === "check") v = el.checked;
    else if (f.t === "number" || f.t === "range") { v = el.value === "" ? null : Number(el.value); if (v === null && f.nn) v = 0; }
    else v = el.value.trim();
    if (f.req && (v === "" || v === null)) throw new Error("أكمل الحقل: " + f.l);
    row[f.k] = v;
  }
  return row;
}
async function saveRow() {
  const T = TABS[tab]; let row;
  try { row = readForm(T); } catch (x) { return toast(x.message); }
  const { error } = editing ? await sb.from(T.table).update(row).eq("id", editing) : await sb.from(T.table).insert(row);
  if (error) return toast("خطأ: " + error.message);
  toast(editing ? "تم حفظ التعديل" : "تمت الإضافة"); loadTab();
}
async function uploadImage(file) {
  const blob = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => { const i = new Image(); i.onload = () => {
      const k = Math.min(1, 900 / i.width), c = document.createElement("canvas");
      c.width = Math.round(i.width * k); c.height = Math.round(i.height * k);
      c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
      c.toBlob((b) => (b ? res(b) : rej(new Error("تعذّر تجهيز الصورة"))), "image/jpeg", 0.82);
    }; i.onerror = () => rej(new Error("ملف الصورة غير صالح")); i.src = r.result; };
    r.onerror = rej; r.readAsDataURL(file);
  });
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await sb.storage.from("products").upload(path, blob, { contentType: "image/jpeg" });
  if (error) throw error;
  return sb.storage.from("products").getPublicUrl(path).data.publicUrl;
}

/* ----- الطلبات الواردة ----- */
function renderInbox() {
  const T = TABS[tab];
  $("main").innerHTML = `<div class="admwrap one"><section class="panel"><div class="bar" style="margin-top:0"><h2>${T.label} (${rows.length})</h2><button class="ghost sm" data-refresh>تحديث</button></div>
    <ul class="plist">${rows.map((r) => `<li><div class="pt">${T.line(r)}</div><select data-st="${esc(r.id)}" class="mini">${OPT.status.map(([v, t]) => `<option value="${v}"${r.status === v ? " selected" : ""}>${t}</option>`).join("")}</select></li>`).join("") || '<li class="empty">لا توجد طلبات بعد.</li>'}</ul></section></div>`;
}

/* ----- الإعدادات ----- */
async function renderSettings() {
  const { data, error } = await sb.from("settings").select("*");
  if (error) return ($("main").innerHTML = `<p class="empty">تعذّر التحميل: ${esc(error.message)}</p>`);
  const cur = { ...STORE_DATA.settings, ...Object.fromEntries((data || []).map((r) => [r.key, r.value])) };
  $("main").innerHTML = `<div class="admwrap one"><form class="panel" id="sf"><h2>إعدادات الموقع</h2>
    ${SETTING_FIELDS.map(([k, l]) => `<label>${esc(l)}<input name="${k}" value="${esc(cur[k] || "")}"></label>`).join("")}
    <button class="buy lg" type="submit">حفظ الإعدادات</button></form></div>`;
}
async function saveSettings(f) {
  const rows2 = SETTING_FIELDS.map(([k]) => ({ key: k, value: f.elements[k].value.trim() }));
  const { error } = await sb.from("settings").upsert(rows2, { onConflict: "key" });
  toast(error ? "خطأ: " + error.message : "تم حفظ الإعدادات");
}

/* ----- الأحداث ----- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.tab) { tab = d.tab; loadTab(); }
  else if ("new" in d) fillForm(null);
  else if ("refresh" in d) loadTab();
  else if (d.e) { fillForm(rows.find((r) => String(r.id) === d.e)); window.scrollTo(0, 0); }
  else if (d.d && confirm("هل تريد الحذف نهائياً؟")) {
    const { error } = await sb.from(TABS[tab].table).delete().eq("id", d.d);
    if (error) toast("خطأ: " + error.message); else { toast("تم الحذف"); loadTab(); }
  }
});
document.addEventListener("input", (e) => { if (e.target.id === "srch") renderList(); if (e.target.id === "f_img") showImgPrev(); });
document.addEventListener("change", async (e) => {
  const el = e.target;
  if (el.dataset.st) {
    const { error } = await sb.from(TABS[tab].table).update({ status: el.value }).eq("id", el.dataset.st);
    toast(error ? "خطأ: " + error.message : "تم تحديث الحالة");
  }
  if (el.id === "f_img_file" && el.files[0]) {
    toast("جارٍ رفع الصورة…");
    try { $("f_img").value = await uploadImage(el.files[0]); showImgPrev(); toast("تم رفع الصورة"); } catch (x) { toast("تعذّر الرفع: " + (x.message || x)); }
  }
});
start();
