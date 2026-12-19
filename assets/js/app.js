/* الأمير تك – واجهة المتجر */
const PLATFORMS = ["الكل", "PS5", "PS4", "PS3", "PC"];
const SHOP_TABS = [["all", "الكل"], ["device", "الأجهزة"], ["accessory", "الإكسسوارات"]];
const STATUS = { new: "جديد", confirmed: "مؤكد", done: "مكتمل", cancelled: "ملغى" };
const state = { platform: "الكل", q: "", sort: "new", shop: "all", hero: 0, auth: "login" };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ltr = (t) => (/[a-z]/i.test(t) ? ' dir="ltr"' : "");
const fmt = (n) => (+n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const safeImg = (u) => (/^(https?:\/\/|assets\/|data:image\/)/.test(u || "") ? String(u).replace(/['"()\\\s]/g, "") : "");
const safeLink = (u) => (/^(#\/|https?:\/\/)/.test(u || "") ? u : "#/offers");
let SETTINGS = {}, ALL = [], GAMES = [], ITEMS = [], LAPTOPS = [], OFFERS = [], SERVICES = [];
let ME = { user: null, profile: null, recovery: false };
const money = (n) => (SETTINGS.currency || "$") + fmt(n);
const wa = (t) => `https://wa.me/${SETTINGS.whatsapp}?text=${encodeURIComponent(t)}`;
const find = (id) => ALL.find((x) => x.id === id);
const disc = (g) => (g.old_price > g.price ? Math.round((1 - g.price / g.old_price) * 100) : 0);

/* ---------- السلة (تُحفظ في المتصفح) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("alamir-cart") || "{}"); } catch (e) { cart = {}; }
function saveCart() {
  try { localStorage.setItem("alamir-cart", JSON.stringify(cart)); } catch (e) {}
  $("count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}
function sorted(list) {
  const l = [...list];
  if (state.sort === "low") l.sort((a, b) => a.price - b.price);
  if (state.sort === "high") l.sort((a, b) => b.price - a.price);
  if (state.sort === "az") l.sort((a, b) => a.title.localeCompare(b.title));
  return l;
}
const sortSelect = () => `<select id="sort" aria-label="الترتيب">${[["new", "الأحدث"], ["low", "السعر: الأقل أولاً"], ["high", "السعر: الأعلى أولاً"], ["az", "الاسم"]]
  .map(([v, t]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${t}</option>`).join("")}</select>`;
const heading = (t, p) => `<section class="hero slim"><h1>${t}</h1>${p ? `<p>${p}</p>` : ""}</section>`;
const priceHTML = (g) => `<span class="pr"><strong class="price">${money(g.price)}</strong>${disc(g) ? `<s class="was">${money(g.old_price)}</s>` : ""}</span>`;

/* ---------- مكوّنات ---------- */
function cover(g, cls = "") {
  const u = safeImg(g.img), off = disc(g);
  return `<div class="cover ${cls}${u ? " hasimg" : ""}" style="--h:${+g.hue || 210}${u ? `;--img:url('${u}')` : ""}"><span class="plat" dir="ltr">${esc(g.platform)}</span>
    ${off ? `<span class="off">-${off}%</span>` : ""}<span class="name"${ltr(g.title)}>${esc(g.title)}</span></div>`;
}
function card(g) {
  const sub = g.type === "laptop" && g.specs ? g.specs.split("\n").filter(Boolean).slice(0, 2).join(" · ") : g.genre;
  return `<article class="card">
    <a class="cardlink" href="#/item/${esc(g.id)}" tabindex="-1" aria-hidden="true">${cover(g)}</a>
    <div class="cbody"><a class="ctitle" href="#/item/${esc(g.id)}"${ltr(g.title)}>${esc(g.title)}</a>
      <span class="genre">${esc(sub)}</span>
      <div class="row">${priceHTML(g)}
        <button class="addc" data-add="${esc(g.id)}" aria-label="أضف ${esc(g.title)} إلى السلة">+</button></div></div></article>`;
}
const grid = (l, empty = "لا توجد نتائج.") => (l.length ? `<div class="grid">${l.map(card).join("")}</div>` : `<p class="empty">${empty}</p>`);

/* ---------- الصفحات ---------- */
function home() {
  const q = state.q.toLowerCase(), filtered = !!q || state.platform !== "الكل";
  const feat = GAMES.filter((g) => g.featured), F = (feat.length ? feat : GAMES).slice(0, 5);
  let banner = "";
  if (F.length && !q) {
    state.hero = ((state.hero % F.length) + F.length) % F.length;
    const hero = F[state.hero];
    banner = `<section class="banner" style="--h:${+hero.hue || 210}"><div class="btxt"><span class="tag" dir="ltr">${esc(hero.platform)}</span>
      <h1${ltr(hero.title)}>${esc(hero.title)}</h1><p>${esc(hero.desc)}</p><div class="bprice">${money(hero.price)}</div>
      <div class="actions"><button class="buy lg" data-add="${esc(hero.id)}">أضف إلى السلة</button><a class="ghost lg" href="#/item/${esc(hero.id)}">التفاصيل</a></div></div>
      <a class="bart" href="#/item/${esc(hero.id)}" tabindex="-1" aria-hidden="true">${cover(hero)}</a>
      ${F.length > 1 ? `<div class="bnav"><button data-hero="-1" aria-label="السابق">›</button>
        ${F.map((_, i) => `<button class="dot${i === state.hero ? " on" : ""}" data-heroi="${i}" aria-label="العرض ${i + 1}"></button>`).join("")}
        <button data-hero="1" aria-label="التالي">‹</button></div>` : ""}</section>`;
  }
  const pills = PLATFORMS.map((p) => {
    const n = p === "الكل" ? GAMES.length : GAMES.filter((g) => g.platform === p).length;
    return `<button class="pill${p === state.platform ? " on" : ""}" data-p="${p}"><span dir="ltr">${p}</span><small>${n}</small></button>`;
  }).join("");
  let body;
  if (filtered) {
    const list = sorted(GAMES.filter((g) => (state.platform === "الكل" || g.platform === state.platform) && g.title.toLowerCase().includes(q)));
    body = `<div class="bar"><h2>${q ? "نتائج البحث" : "ألعاب <bdi>" + state.platform + "</bdi>"}</h2>${sortSelect()}</div>${grid(list, "لا توجد نتائج. جرّب اسماً آخر أو منصّة أخرى.")}`;
  } else {
    body = PLATFORMS.slice(1).map((p) => {
      const l = GAMES.filter((g) => g.platform === p); if (!l.length) return "";
      return `<section><div class="bar"><h2>ألعاب <bdi>${p}</bdi></h2><button class="more" data-p="${p}">عرض الكل ‹</button></div>
        <div class="rail">${l.map(card).join("")}</div></section>`;
    }).join("") + `<section class="promo"><div><h2>لابتوبات وأجهزة وصيانة</h2><p>تصفّح اللابتوبات والأجهزة، أو احجز صيانة جهازك.</p></div>
      <div class="actions"><a class="buy lg" href="#/laptops">اللابتوبات</a><a class="ghost lg" href="#/services">الصيانة</a></div></section>`;
  }
  return `<div class="wrap">${banner}<div class="pills" role="tablist" aria-label="المنصّة">${pills}</div>${body}</div>`;
}
function shop() {
  const tabs = SHOP_TABS.map(([k, t]) => `<button class="chip${state.shop === k ? " on" : ""}" data-shop="${k}">${t}</button>`).join("");
  const list = sorted(ITEMS.filter((g) => (state.shop === "all" || g.type === state.shop) && g.title.toLowerCase().includes(state.q.toLowerCase())));
  return `${heading("أجهزة PlayStation والإكسسوارات", "أجهزة وأيدي تحكم وسماعات وملحقات. تواصل معنا لتأكيد التوفر.")}
    <section class="list"><div class="bar"><div class="chips">${tabs}</div>${sortSelect()}</div>${grid(list)}</section>`;
}
function laptops() {
  const list = sorted(LAPTOPS.filter((g) => g.title.toLowerCase().includes(state.q.toLowerCase())));
  return `${heading("اللابتوبات", "لابتوبات للدراسة والعمل والألعاب. اضغط على أي لابتوب لرؤية مواصفاته.")}
    <section class="list"><div class="bar"><h2>${list.length} منتج</h2>${sortSelect()}</div>${grid(list, "لا توجد لابتوبات حالياً.")}</section>`;
}
function offers() {
  const sale = ALL.filter((g) => disc(g) > 0);
  const banners = OFFERS.map((o) => `<a class="ofr" style="--h:${+o.hue || 210}" href="${esc(safeLink(o.link))}">
    ${o.badge ? `<span class="badge">${esc(o.badge)}</span>` : ""}<h3>${esc(o.title)}</h3><p>${esc(o.body)}</p></a>`).join("");
  return `${heading("العروض والتخفيضات", "أحدث العروض والمنتجات المخفّضة.")}
    <section class="list">${banners ? `<div class="ofrs">${banners}</div>` : ""}
    <div class="bar"><h2>منتجات عليها تخفيض</h2></div>${grid(sale, "لا توجد عروض حالياً. تابعنا قريباً.")}</section>`;
}
function services() {
  const cards = SERVICES.map((s) => `<article class="svc"><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p>${s.price_text ? `<div class="pt">${esc(s.price_text)}</div>` : ""}</article>`).join("");
  const p = ME.profile || {};
  return `${heading("الصيانة والخدمات", "نصلّح ونحدّث أجهزتك. أرسل طلب الصيانة وسنتواصل معك.")}
    <section class="list">${cards ? `<div class="svcs">${cards}</div>` : '<p class="empty">لا توجد خدمات معروضة حالياً.</p>'}
    <div class="split"><div><h2 class="h2">اطلب صيانة</h2><p class="note">املأ البيانات وسيُفتح واتساب برسالة جاهزة${sb ? "، ويُحفظ طلبك لدينا" : ""}.</p></div>
    <form class="panel" id="reqForm">
      <label>الاسم <input name="name" required minlength="2" maxlength="80" value="${esc(p.full_name || "")}"></label>
      <label>رقم الهاتف <input name="phone" required dir="ltr" minlength="6" maxlength="20" value="${esc(p.phone || "")}"></label>
      <label>نوع الجهاز <input name="device" maxlength="120" placeholder="مثال: لابتوب HP أو PS4"></label>
      <label>وصف العطل <textarea name="issue" rows="3" required minlength="3" maxlength="1000"></textarea></label>
      <button class="buy lg" type="submit">إرسال طلب الصيانة</button><p class="msg" role="alert"></p></form></div></section>`;
}
function contact() {
  const q = encodeURIComponent(SETTINGS.map_query || SETTINGS.address || "");
  const row = (k, v) => `<div class="ci"><small>${k}</small><div>${v}</div></div>`;
  return `${heading("اتصل بنا", "يسعدنا استقبالك في المحل أو التواصل معك.")}
    <section class="list"><div class="cgrid"><div class="cinfo">
      ${row("العنوان", esc(SETTINGS.address))}
      ${row("الهاتف", `<a dir="ltr" href="tel:${esc(SETTINGS.phone)}">${esc(SETTINGS.phone)}</a>`)}
      ${row("واتساب", `<a href="${wa("مرحباً، لدي استفسار")}" target="_blank" rel="noopener">راسلنا على واتساب</a>`)}
      ${SETTINGS.hours ? row("ساعات العمل", esc(SETTINGS.hours)) : ""}
      <a class="ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">افتح في خرائط Google</a></div>
      <iframe class="map" title="موقع المحل" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe></div></section>`;
}
function specsHTML(g) {
  const l = (g.specs || "").split("\n").map((s) => s.trim()).filter(Boolean);
  return l.length ? `<ul class="specs">${l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
}
function detail(id) {
  const g = find(id);
  if (!g) return `<section class="list"><p class="empty">لم نجد هذا المنتج. <a class="lnk" href="#/">العودة للألعاب</a></p></section>`;
  const back = g.type === "game" ? ["#/", "الألعاب"] : g.type === "laptop" ? ["#/laptops", "اللابتوبات"] : ["#/shop", "الأجهزة والإكسسوارات"];
  const others = g.type === "game" ? GAMES.filter((x) => x.title === g.title && x.id !== g.id) : [];
  const rel = ALL.filter((x) => x.id !== g.id && x.type === g.type && (g.type !== "game" || x.platform === g.platform)).slice(0, 4);
  return `<section class="list"><a class="lnk" href="${back[0]}">${back[1]} ‹</a>
    <div class="detail dwrap" style="--h:${+g.hue || 210}">${cover(g, "big")}
      <div class="dinfo"><h1${/[a-z]/i.test(g.title) ? ' dir="ltr" style="text-align:start"' : ""}>${esc(g.title)}</h1>
        <p class="meta"><span class="tag" dir="ltr">${esc(g.platform)}</span><span class="tag">${esc(g.genre)}</span>${disc(g) ? `<span class="tag hot">خصم ${disc(g)}%</span>` : ""}</p>
        <p class="desc">${esc(g.desc)}</p>${specsHTML(g)}
        <div class="big">${priceHTML(g)}</div>
        <div class="actions"><button class="buy lg" data-add="${esc(g.id)}">أضف إلى السلة</button>
          <a class="ghost" target="_blank" rel="noopener" href="${wa(`مرحباً، أريد ${g.title} (${g.platform})`)}">اطلبها الآن عبر واتساب</a></div>
        ${others.length ? `<p class="meta">متوفرة أيضاً على: ${others.map((o) => `<a class="tag" dir="ltr" href="#/item/${esc(o.id)}">${esc(o.platform)}</a>`).join("")}</p>` : ""}
      </div></div>
    ${rel.length ? `<div class="bar"><h2>قد يعجبك أيضاً</h2></div>${grid(rel)}` : ""}</section>`;
}
function cartView() {
  const ids = Object.keys(cart).filter(find);
  if (!ids.length) return `<section class="list"><h1 class="ph">السلة</h1><p class="empty">السلة فارغة. <a class="lnk" href="#/">تصفّح الألعاب</a> أو <a class="lnk" href="#/laptops">اللابتوبات</a></p></section>`;
  const total = ids.reduce((s, id) => s + find(id).price * cart[id], 0);
  const rows = ids.map((id) => { const g = find(id); return `<li class="line"><div class="lt"><a href="#/item/${esc(id)}"${ltr(g.title)}>${esc(g.title)}</a><small dir="ltr">${esc(g.platform)}</small></div>
    <div class="qty"><button data-dec="${esc(id)}" aria-label="أنقص">−</button><span>${cart[id]}</span><button data-inc="${esc(id)}" aria-label="زِد">+</button></div>
    <strong class="price">${money(g.price * cart[id])}</strong><button class="x" data-del="${esc(id)}" aria-label="احذف">×</button></li>`; }).join("");
  const hint = !sb ? "" : ME.user ? " ويُحفظ طلبك في حسابك لتتابعه." : ` <a class="lnk" href="#/account">سجّل دخولك</a> ليُحفظ طلبك وتتابعه.`;
  return `<section class="list"><h1 class="ph">السلة</h1><ul class="lines">${rows}</ul>
    <div class="sum"><span>المجموع</span><span class="big"><strong class="price">${money(total)}</strong></span></div>
    <div class="actions"><button class="buy lg" data-checkout>أرسل الطلب عبر واتساب</button><button class="ghost" data-clear>أفرغ السلة</button></div>
    <p class="note">يصل طلبك إلينا برسالة واتساب جاهزة، ونؤكد معك التوفر والدفع والتسليم.${hint}</p></section>`;
}
function account() {
  const head = heading("حسابي");
  if (!sb) return `${head}<section class="list"><p class="empty">ميزة الحسابات غير مفعّلة بعد.</p></section>`;
  const field = (l, n, t = "text", x = "") => `<label>${l} <input name="${n}" type="${t}" required ${x}></label>`;
  if (ME.recovery) return `${head}<section class="list acct"><form class="panel" id="newPassForm">${field("كلمة السر الجديدة", "password", "password", 'minlength="8" autocomplete="new-password"')}
    <button class="buy lg" type="submit">حفظ كلمة السر</button><p class="msg" role="alert"></p></form></section>`;
  if (!ME.user) {
    const tabs = [["login", "دخول"], ["register", "حساب جديد"], ["forgot", "نسيت كلمة السر"]].map(([k, t]) => `<button class="chip${state.auth === k ? " on" : ""}" data-auth="${k}">${t}</button>`).join("");
    const forms = {
      login: `<form class="panel" id="loginForm">${field("البريد الإلكتروني", "email", "email", 'dir="ltr" autocomplete="email"')}${field("كلمة السر", "password", "password", 'autocomplete="current-password"')}<button class="buy lg" type="submit">دخول</button><p class="msg" role="alert"></p></form>`,
      register: `<form class="panel" id="registerForm">${field("الاسم الكامل", "name", "text", 'minlength="2" maxlength="80"')}${field("رقم الهاتف", "phone", "tel", 'dir="ltr" minlength="6" maxlength="20"')}${field("البريد الإلكتروني", "email", "email", 'dir="ltr" autocomplete="email"')}${field("كلمة السر (8 أحرف على الأقل)", "password", "password", 'minlength="8" autocomplete="new-password"')}<button class="buy lg" type="submit">إنشاء الحساب</button><p class="msg" role="alert"></p></form>`,
      forgot: `<form class="panel" id="forgotForm">${field("البريد الإلكتروني", "email", "email", 'dir="ltr"')}<button class="buy lg" type="submit">أرسل رابط الاستعادة</button><p class="msg" role="alert"></p></form>`
    };
    return `${head}<section class="list acct"><div class="chips" style="margin-bottom:16px">${tabs}</div>${forms[state.auth]}</section>`;
  }
  const p = ME.profile || {};
  return `${head}<section class="list acct"><div class="panel"><h2>${esc(p.full_name || ME.user.email)}</h2>
    <p class="note" dir="ltr" style="text-align:start">${esc(ME.user.email)}</p>
    <div class="actions" style="margin-top:14px">${p.role === "admin" ? '<a class="buy" href="admin.html">لوحة الإدارة</a>' : ""}<button class="ghost" data-logout>تسجيل الخروج</button></div></div>
    <h2 class="h2">طلباتي</h2><div id="myOrders"><p class="empty">جارٍ التحميل…</p></div>
    <h2 class="h2">طلبات الصيانة</h2><div id="myReqs"><p class="empty">جارٍ التحميل…</p></div></section>`;
}
async function fillAccount() {
  const [o, r] = await Promise.all([
    sb.from("orders").select("*").eq("user_id", ME.user.id).order("created_at", { ascending: false }),
    sb.from("service_requests").select("*").eq("user_id", ME.user.id).order("created_at", { ascending: false })]);
  const d = (x) => new Date(x).toLocaleDateString("en-GB");
  if ($("myOrders")) $("myOrders").innerHTML = (o.data || []).map((x) => `<div class="ord"><div class="ordh"><b>${d(x.created_at)}</b><span class="st">${esc(STATUS[x.status] || x.status)}</span></div>
    <p>${(x.items || []).map((i) => `${esc(i.title)} ×${esc(i.qty)}`).join("، ")}</p><strong>${money(x.total)}</strong></div>`).join("") || '<p class="empty">لا توجد طلبات بعد.</p>';
  if ($("myReqs")) $("myReqs").innerHTML = (r.data || []).map((x) => `<div class="ord"><div class="ordh"><b>${d(x.created_at)}</b><span class="st">${esc(STATUS[x.status] || x.status)}</span></div>
    <p>${esc(x.device || "")} ${x.device ? "—" : ""} ${esc(x.issue)}</p></div>`).join("") || '<p class="empty">لا توجد طلبات صيانة.</p>';
}

/* ---------- التوجيه ---------- */
const VIEWS = { "": home, shop, laptops, offers, services, contact, account, cart: cartView };
function route() {
  const [, page = "", arg] = (location.hash.slice(1) || "/").split("/");
  $("view").innerHTML = page === "item" ? detail(arg) : (VIEWS[page] || home)();
  const g = page === "item" ? find(arg) : null;
  const key = page === "item" ? (g && g.type === "game" ? "home" : g && g.type === "laptop" ? "laptops" : "shop") : page || "home";
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === key));
  document.title = (g ? g.title + " | " : "") + "الأمير تك";
  if (page === "account" && ME.user && sb) fillAccount();
}
function go() { route(); window.scrollTo(0, 0); }
window.addEventListener("hashchange", go);

/* ---------- الإجراءات ---------- */
function openWhatsApp(w, url) { if (w) w.location = url; else location.href = url; }
async function checkout() {
  const ids = Object.keys(cart).filter(find); if (!ids.length) return;
  const items = ids.map((id) => { const g = find(id); return { id, title: g.title, platform: g.platform, price: g.price, qty: cart[id] }; });
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const name = ME.profile && ME.profile.full_name;
  const msg = "مرحباً، أريد طلب:\n" + items.map((i) => `- ${i.title} (${i.platform}) ×${i.qty} = ${money(i.price * i.qty)}`).join("\n") + `\nالمجموع: ${money(total)}` + (name ? `\nالاسم: ${name}` : "");
  const w = window.open("", "_blank");
  if (sb && ME.user) {
    const { error } = await sb.from("orders").insert({ user_id: ME.user.id, customer_name: name || "", phone: (ME.profile && ME.profile.phone) || "", items, total });
    if (error) toast("تعذّر حفظ الطلب في حسابك، سيُفتح واتساب"); else { cart = {}; saveCart(); toast("تم حفظ طلبك"); route(); }
  }
  openWhatsApp(w, wa(msg));
}
async function loadProfile() {
  if (!sb || !ME.user) { ME.profile = null; return; }
  const { data } = await sb.from("profiles").select("*").eq("id", ME.user.id).maybeSingle();
  ME.profile = data || null;
}
function renderHeader() {
  const first = ME.profile && ME.profile.full_name ? ME.profile.full_name.split(" ")[0] : "";
  $("acct").textContent = ME.user ? first || "حسابي" : "دخول";
}
function renderFooter() {
  $("foot").innerHTML = `<img src="assets/img/logo.png" alt=""><div><strong>الأمير تك</strong><p>${esc(SETTINGS.address)}</p>
    <p><a href="tel:${esc(SETTINGS.phone)}" dir="ltr">${esc(SETTINGS.phone)}</a> · <a href="${wa("مرحباً، لدي استفسار")}">واتساب</a> · <a href="#/contact">اتصل بنا</a></p></div>`;
}
const setMsg = (f, t, ok) => { const m = f.querySelector(".msg"); if (m) { m.textContent = t; m.className = "msg" + (ok ? " ok" : ""); } };
const FORMS = {
  async loginForm(f, v) {
    const { error } = await sb.auth.signInWithPassword({ email: v("email"), password: f.elements.password.value });
    if (error) throw new Error("البريد الإلكتروني أو كلمة السر غير صحيحة");
  },
  async registerForm(f, v) {
    const { data, error } = await sb.auth.signUp({ email: v("email"), password: f.elements.password.value,
      options: { data: { full_name: v("name"), phone: v("phone") }, emailRedirectTo: location.origin + location.pathname } });
    if (error) throw new Error(error.message);
    if (!data.session) { f.reset(); setMsg(f, "تم إنشاء الحساب. افتح بريدك واضغط رابط التأكيد ثم سجّل دخولك.", true); }
  },
  async forgotForm(f, v) {
    const { error } = await sb.auth.resetPasswordForEmail(v("email"), { redirectTo: location.origin + location.pathname });
    if (error) throw new Error(error.message);
    setMsg(f, "إن كان البريد مسجلاً فقد أرسلنا رابط الاستعادة إليه.", true);
  },
  async newPassForm(f) {
    const { error } = await sb.auth.updateUser({ password: f.elements.password.value });
    if (error) throw new Error(error.message);
    ME.recovery = false; toast("تم تغيير كلمة السر"); route();
  },
  async reqForm(f, v) {
    const w = window.open("", "_blank");
    const row = { user_id: ME.user ? ME.user.id : null, name: v("name"), phone: v("phone"), device: v("device"), issue: v("issue") };
    try {
      if (sb) { const { error } = await sb.from("service_requests").insert(row); if (error) throw new Error("تعذّر إرسال الطلب، حاول لاحقاً"); }
    } catch (e) { if (w) w.close(); throw e; }
    openWhatsApp(w, wa(`مرحباً، أريد صيانة:\nالاسم: ${row.name}\nالهاتف: ${row.phone}\nالجهاز: ${row.device}\nالعطل: ${row.issue}`));
    f.reset(); setMsg(f, "تم إرسال طلبك. سنتواصل معك قريباً.", true);
  }
};
document.addEventListener("submit", async (e) => {
  const f = e.target, fn = FORMS[f.id]; if (!fn) return;
  e.preventDefault(); setMsg(f, "");
  const btn = f.querySelector("button[type=submit]"); if (btn) btn.disabled = true;
  try { await fn(f, (n) => f.elements[n].value.trim()); } catch (err) { setMsg(f, err.message); }
  if (btn) btn.disabled = false;
});
document.addEventListener("click", (e) => {
  const t = e.target.closest("button"); if (!t) return;
  const d = t.dataset;
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; saveCart(); toast("أُضيفت إلى السلة"); return; }
  if ("checkout" in d) { checkout(); return; }
  if ("logout" in d) { sb.auth.signOut(); return; }
  if (d.inc) cart[d.inc]++;
  else if (d.dec) { cart[d.dec]--; if (cart[d.dec] < 1) delete cart[d.dec]; }
  else if (d.del) delete cart[d.del];
  else if ("clear" in d) cart = {};
  else if (d.p) state.platform = d.p;
  else if (d.shop) state.shop = d.shop;
  else if (d.auth) state.auth = d.auth;
  else if (d.hero) state.hero = (state.hero || 0) + Number(d.hero);
  else if (d.heroi) state.hero = Number(d.heroi);
  else return;
  saveCart(); route();
});
document.addEventListener("change", (e) => { if (e.target.id === "sort") { state.sort = e.target.value; route(); } });
$("q").addEventListener("input", (e) => {
  state.q = e.target.value.trim();
  const page = (location.hash.slice(1) || "/").split("/")[1] || "";
  if (["", "shop", "laptops"].includes(page)) route(); else location.hash = "#/";
});

/* ---------- الإقلاع ---------- */
async function boot() {
  $("view").innerHTML = '<p class="empty">جارٍ التحميل…</p>';
  const S = await loadStore();
  SETTINGS = S.settings; ALL = S.products; OFFERS = S.offers; SERVICES = S.services;
  GAMES = ALL.filter((p) => p.type === "game"); LAPTOPS = ALL.filter((p) => p.type === "laptop");
  ITEMS = ALL.filter((p) => p.type === "device" || p.type === "accessory");
  Object.keys(cart).forEach((id) => { if (!find(id)) delete cart[id]; });
  if (S.failed) toast("تعذّر الاتصال بقاعدة البيانات، نعرض بيانات احتياطية");
  if (sb) {
    const { data } = await sb.auth.getSession();
    ME.user = (data.session && data.session.user) || null; await loadProfile();
    sb.auth.onAuthStateChange((ev, session) => setTimeout(async () => {
      const prev = ME.user && ME.user.id; ME.user = (session && session.user) || null;
      if (ev === "PASSWORD_RECOVERY") { ME.recovery = true; location.hash = "#/account"; }
      if (ev === "SIGNED_OUT") ME.recovery = false;
      if ((ME.user && ME.user.id) !== prev) await loadProfile();
      renderHeader();
      if (ev !== "TOKEN_REFRESHED" && ev !== "INITIAL_SESSION") route();
    }, 0));
  }
  renderHeader(); renderFooter(); saveCart(); route();
}
boot();
