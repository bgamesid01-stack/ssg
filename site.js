
/* ====== PENGATURAN: ubah bagian ini saja ====== */
const CONFIG = {
  brand: "Saputra Store Game",
  whatsapp: "6285601100402",        // nomor WA admin, format 62..., tanpa + dan tanpa spasi
  // daftar harga tiap metode, format: [jumlah Robux, harga rupiah]
  // tambah, ubah, atau hapus baris sesuka kamu
  prices: {
    username: [
      [50, 6800], [100, 13600], [200, 27200], [300, 40800], [400, 54400],
      [500, 68000], [600, 816000], [700, 95200], [800, 108800],
      [900, 122400], [1000, 136000], [1500, 204000], [2000, 272000],
      [5000, 680000]
    ],
    login: [
      [80, 15857], [160, 31714], [240, 47571], [320, 63428], [500, 79000], [1000, 158570], [1500, 237855],
      [2000, 317140], [2500, 396425]
    ],
    gamepass: [
      [100, 14500], [200, 27500], [300, 41000], [400, 54500],
      [500, 68000], [600, 81500], [700, 95000], [800, 108500],
      [900, 122000], [1000, 135500], [1500, 203000], [2000, 270500]
    ]
  },
  // Diskon sekarang diatur di file diskon.json (kode rahasia + flash sale otomatis), bukan di sini.
  // Bagian ini hanya untuk kode lama (opsional). Jangan ubah codeSalt setelah membuat kode, kalau diubah semua kode harus dibuat ulang.
  codeSalt: "ssg-2026",
  discounts: {
  },
  // info stok tiap metode. Isi "tersedia", "terbatas", "habis", atau angka stok Robux (contoh 25000, angka 0 = habis)
  stock: { username: "tersedia", login: "tersedia", gamepass: "tersedia" },
  // jam admin online (WIB), format "jam:menit". Di luar jam ini status berubah jadi OFFLINE
  adminHours: ["17:00", "21:30"],
  // link media sosial toko, tulis lengkap dengan https://  (kosongkan "" kalau tidak punya)
  socials: { instagram: "https://www.instagram.com/saputrastoregame01?lqvp=MTA5cXlubXhobmFmMA==", tiktok: "https://www.tiktok.com/@saputrastoregame?_r=1&_t=ZS-9BnCIZLyAcc", youtube: "https://youtube.com/@saputrastoregame?si=N4mwgLPkVykTw9fr" },
  // Top Rank (urut dari terbanyak, maksimal 10). GANTI dengan data pembeli asli.
  // nama sebaiknya disamarkan, contoh "bud***". Foto bersifat opsional: tambahkan avatar: "link-gambar"
  topRank: [
    { name: "St******ge", robux: 12000 },
    { name: "so*****al", robux: 8200 },
    { name: "St*****ew", robux: 6850},
    { name: "SA*****Ch", robux: 5262 },
    { name: "Fa*******st", robux: 4330 },
    { name: "Sh*******e0", robux: 4000},
    { name: "Cl*******pa", robux: 3800 },
    { name: "GH*****A4", robux: 3500 },
    { name: "Mi******ch", robux: 2100 },
    { name: "je******er", robux: 1300 }
  ]
};
/* ============================================== */

const $ = id => document.getElementById(id);
const rp = n => "Rp " + n.toLocaleString("id-ID");
const num = n => n.toLocaleString("id-ID");
const waBase = "https://wa.me/" + CONFIG.whatsapp;
document.querySelectorAll(".fbrand,#brandName").forEach(e => e.textContent = CONFIG.brand);
const yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();
const fab = $("waFab");
if (fab) fab.href = waBase + "?text=" + encodeURIComponent("Halo admin " + CONFIG.brand + ", saya mau tanya top up Robux.");

const bg = $("burger"), mn = $("menu");
if (bg && mn) {
  const set = o => { mn.hidden = !o; bg.setAttribute("aria-expanded", o); };
  bg.addEventListener("click", e => { e.stopPropagation(); set(mn.hidden); });
  mn.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", e => { if (!mn.contains(e.target)) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  const wm = $("waMenu"); if (wm && fab) wm.href = fab.href;
}

(function () {
  const bar = $("wibBar"); if (!bar) return;
  const [start, end] = CONFIG.adminHours.map(t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; });
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  $("wibHours").textContent = "Buka " + CONFIG.adminHours.map(t => t.replace(":", ".")).join("–") + " WIB";
  function tick() {
    const t = fmt.format(new Date());
    const [h, m] = t.split(":").map(Number), mins = h * 60 + m, on = mins >= start && mins < end;
    $("wibTime").textContent = t + " WIB";
    $("wibState").textContent = on ? "ADMIN ONLINE" : "ADMIN OFFLINE";
    bar.classList.toggle("off", !on);
  }
  tick(); setInterval(tick, 1000);
})();

(function () {
  const ic = p => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const nets = {
    instagram: ["Instagram", '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'],
    tiktok: ["TikTok", '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2 4.2 5 4.5"/>'],
    youtube: ["YouTube", '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z"/>'],
    facebook: ["Facebook", '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5"/>']
  };
  const links = Object.keys(nets).filter(k => CONFIG.socials[k]).map(k => CONFIG.socials[k]);
  const box = $("soc");
  if (box) {
    const wa = `<a href="${waBase}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${ic('<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5A8.5 8.5 0 1 1 21 11.5z"/>')}</a>`;
    box.innerHTML = wa + Object.keys(nets).filter(k => CONFIG.socials[k]).map(k =>
      `<a href="${CONFIG.socials[k]}" target="_blank" rel="noopener noreferrer" aria-label="${nets[k][0]}">${ic(nets[k][1])}</a>`).join("");
  }
  const ld = document.querySelector('script[type="application/ld+json"]');
  if (ld && links.length) {
    try { const j = JSON.parse(ld.textContent); j["@graph"].find(x => x["@type"] === "Organization").sameAs = links; ld.textContent = JSON.stringify(j); } catch (e) {}
  }
})();

/* ===== pembaruan otomatis: pengunjung tidak perlu refresh manual ===== */
(function () {
  let store; try { store = window.sessionStorage; store.getItem("x"); } catch (e) { return; }
  if (!window.fetch) return;
  const urls = [...new Set([location.href, ...[...document.querySelectorAll("script[src],link[rel=stylesheet]")].map(e => e.src || e.href)])]
    .filter(u => { try { return new URL(u).origin === location.origin; } catch (e) { return false; } });
  const txt = (u, o) => fetch(u, o).then(r => r.ok ? r.text() : null).catch(() => null);
  const base = {};
  const ready = Promise.all(urls.map(async u => { base[u] = await txt(u); }));
  const dirty = () => [...document.querySelectorAll("input[type=text],input[type=password]")].some(i => i.value.trim()) || !!document.querySelector("input[type=checkbox]:checked");
  async function changedFiles() {
    await ready;
    const out = [];
    await Promise.all(urls.map(async u => {
      const now = await txt(u, { cache: "no-store" });
      if (base[u] !== null && now !== null && now !== base[u]) out.push(u);
    }));
    return out;
  }
  function rlState() {
    let r = { t: 0, n: 0 };
    try { r = JSON.parse(store.getItem("ssg-rl")) || r; } catch (e) {}
    const recent = Date.now() - r.t < 120000;
    return { recent, n: recent ? r.n : 0 };
  }
  async function reloadNow(files) {
    await Promise.all(files.map(u => fetch(u, { cache: "reload" }).catch(() => 0)));
    store.setItem("ssg-rl", JSON.stringify({ t: Date.now(), n: rlState().n + 1 }));
    location.reload();
  }
  function note(files, mode) {
    let b = $("upd");
    if (!b) { b = document.createElement("div"); b.id = "upd"; b.className = "upd"; b.setAttribute("role", "status"); document.body.appendChild(b); }
    b.innerHTML = mode === "auto" ? "<span>Memuat versi terbaru…</span>" : '<span>Ada pembaruan website.' + (mode === "dirty" ? " Muat ulang setelah selesai mengisi." : "") + '</span><button type="button">Muat ulang</button>';
    if (mode !== "auto") b.querySelector("button").onclick = () => reloadNow(files);
  }
  let busy = false;
  async function run() {
    if (busy) return; busy = true;
    try {
      const files = await changedFiles();
      if (!files.length) return;
      if (dirty()) note(files, "dirty");
      else if (rlState().n >= 3) note(files, "manual");
      else { note(files, "auto"); setTimeout(() => reloadNow(files), 500); }
    } finally { busy = false; }
  }
  setTimeout(run, 1500);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") run(); });
  setInterval(() => { if (document.visibilityState === "visible") run(); }, 300000);
})();

/* ===== diskon: baca diskon.json, waktu WIB dari server, banner flash sale ===== */
const DISKON = { flash: [], kode: {}, skew: 0 };
const escHtml = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function wibParts() {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(Date.now() + DISKON.skew));
  const g = t => p.find(x => x.type === t).value;
  return { mo: +g("month"), d: +g("day"), hm: g("hour") + ":" + g("minute"), iso: g("year") + "-" + g("month") + "-" + g("day") + "T" + g("hour") + ":" + g("minute") };
}
function timeError(rule) {
  const n = wibParts(), norm = (v, end) => v.length <= 10 ? v + (end ? "T23:59" : "T00:00") : v;
  if (rule.start && n.iso < norm(rule.start, false)) return "Promo belum dimulai.";
  if (rule.end && n.iso > norm(rule.end, true)) return "Promo sudah berakhir.";
  if (rule.date) { const [m, d] = String(rule.date).split(".").map(Number); if (n.mo !== m || n.d !== d) return "Promo hanya berlaku pada tanggal " + rule.date + "."; }
  if (rule.hours && (n.hm < rule.hours[0] || n.hm > rule.hours[1])) return "Promo hanya berlaku jam " + rule.hours.join("–") + " WIB.";
  return "";
}
const quotaLeft = r => typeof r.quota === "number" ? Math.max(r.quota - (r.used || 0), 0) : Infinity;
async function loadDiskon() {
  try {
    const res = await fetch("diskon.json", { cache: "no-store" });
    if (!res.ok) throw 0;
    const d = Date.parse(res.headers.get("Date") || ""); if (!isNaN(d)) DISKON.skew = d - Date.now();
    const j = JSON.parse((await res.text()).replace(/,\s*([}\]])/g, "$1"));
    DISKON.flash = Array.isArray(j.flash) ? j.flash : [];
    DISKON.kode = Object.assign({}, CONFIG.discounts || {}, j.kode || {});
  } catch (e) { DISKON.flash = []; DISKON.kode = Object.assign({}, CONFIG.discounts || {}); }
}
function renderFlash() {
  const old = $("flash"); if (old) old.remove();
  const live = r => !timeError(r) && quotaLeft(r) > 0;
  const auto = DISKON.flash.find(live), kode = Object.values(DISKON.kode).find(r => r.announce && live(r)), f = auto || kode, h = document.querySelector("header");
  if (!f || !h) return;
  const off = f.type === "persen" ? f.value + "%" : rp(f.value);
  const names = { username: "username", login: "login", gamepass: "gamepass" };
  const scope = (f.items ? " untuk paket " + f.items.map(num).join(", ") + " Robux" : "") + (f.methods ? " via " + f.methods.map(m => names[m] || m).join(", ") : "");
  const q = typeof f.quota === "number" ? ", sisa kuota " + quotaLeft(f) : "";
  const el = document.createElement("div"); el.id = "flash"; el.className = "flash";
  const link = auto ? '<a href="order.html">Beli sekarang</a>' : '<a href="' + waBase + "?text=" + encodeURIComponent("Halo admin " + CONFIG.brand + ", saya mau minta kode " + (f.name || "diskon") + ".") + '" target="_blank" rel="noopener">Minta kode ke admin</a>';
  el.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L3 14h8l-1 8 10-12h-8z"/></svg><span><b>' + escHtml(f.name || "Promo") + "</b>: diskon " + off + escHtml(scope) + q + "</span>" + link;
  h.after(el);
}
const diskonReady = loadDiskon().then(renderFlash);
async function refreshDiskon() { await loadDiskon(); renderFlash(); document.dispatchEvent(new Event("diskon")); }
setInterval(() => { if (document.visibilityState === "visible") refreshDiskon(); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refreshDiskon(); });
