
/* ====== PENGATURAN: ubah bagian ini saja ====== */
const CONFIG = {
  brand: "Saputra Store Game",
  whatsapp: "6285601100402",        // nomor WA admin, format 62..., tanpa + dan tanpa spasi
  // daftar harga tiap metode, format: [jumlah Robux, harga rupiah]
  // tambah, ubah, atau hapus baris sesuka kamu
  prices: {
    username: [
      [50, 7500], [100, 15000], [200, 30000], [300, 45000], [400, 60000],
      [500, 75000], [600, 90000], [700, 105000], [800, 120000],
      [900, 135000], [1000, 150000], [1500, 225000], [2000, 300000],
      [5000, 750000]
    ],
    login: [
      [80, 15500], [500, 79000], [1000, 156000], [1500, 236000],
      [2000, 303000]
    ],
    gamepass: [
      [100, 14500], [200, 27500], [300, 41000], [400, 54500],
      [500, 68000], [600, 81500], [700, 95000], [800, 108500],
      [900, 122000], [1000, 135500], [1500, 203000], [2000, 270500]
    ]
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
    { name: "je*************er", robux: 300 },
    { name: "ur***ie", robux: 300 },
    { name: "Tr**********ia", robux: 200 },
    { name: "ny***ha", robux: 200},
    { name: "az******y3", robux: 150 },
    { name: "ha****39", robux: 100 },
    { name: "–", robux: 0 },
    { name: "–", robux: 0 },
    { name: "–", robux: 0 },
    { name: "–", robux: 0 }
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
