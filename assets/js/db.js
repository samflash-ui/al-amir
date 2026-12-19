// الاتصال بقاعدة البيانات. إن لم تُضبط الإعدادات في config.js يعمل الموقع من data.js.
const sb = (typeof SUPABASE_URL === "string" && SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const TYPE_GENRE = { game: "ألعاب", device: "جهاز", accessory: "إكسسوار", laptop: "لابتوب" };
const normProduct = (p) => ({ hue: 210, img: "", specs: "", old_price: null, ...p,
  desc: p.description ?? p.desc ?? "", price: Number(p.price),
  old_price: p.old_price == null ? null : Number(p.old_price),
  genre: p.genre || TYPE_GENRE[p.type] || "" });

async function loadStore() {
  const fallback = () => ({ settings: { ...STORE_DATA.settings }, products: STORE_DATA.products.map(normProduct),
    offers: STORE_DATA.offers || [], services: STORE_DATA.services || [] });
  if (!sb) return fallback();
  try {
    const [p, o, s, st] = await Promise.all([
      sb.from("products").select("*").eq("active", true).order("created_at", { ascending: false }),
      sb.from("offers").select("*").eq("active", true).order("sort"),
      sb.from("services").select("*").eq("active", true).order("sort"),
      sb.from("settings").select("*")]);
    for (const r of [p, o, s, st]) if (r.error) throw r.error;
    return { settings: { ...STORE_DATA.settings, ...Object.fromEntries(st.data.map((r) => [r.key, r.value])) },
      products: p.data.map(normProduct), offers: o.data, services: s.data };
  } catch (e) { console.error(e); return { ...fallback(), failed: true }; }
}
