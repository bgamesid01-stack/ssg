const METHODS = {
  username: { name: "Via Username", hint: "Kirim username Roblox kamu. Tidak perlu password.", needGp: false },
  login:    { name: "Via Login", hint: "Isi username, password, dan 3 code backup akun Roblox kamu. Data hanya dikirim ke admin lewat WhatsApp.", needGp: false },
  gamepass: { name: "Via Gamepass", hint: "Buat gamepass dengan harga yang kami hitung, lalu tempel linknya di sini.", needGp: true }
};

let method = "username", robux = 1000;
let applied = null;

const list = m => CONFIG.prices[m];
const price = (m, r) => (list(m).find(p => p[0] === r) || [r, 0])[1];
const gpPrice = r => Math.ceil(r / 0.7);

function renderChips(){
  const l = list(method), tier = i => i < l.length / 3 ? 1 : i < l.length * 2 / 3 ? 2 : 3;
  $("chips").innerHTML = l.map(([r, p], i) =>
    `<button type="button" class="pk" data-r="${r}" aria-pressed="${r === robux}"><span class="stk">${'<img src="robux.png" alt="" width="50" height="45">'.repeat(tier(i))}</span><b>${num(r)}</b><small>Robux</small>${saleTag(r, p)}<span class="pr">${salePrice(r, p)}</span></button>`
  ).join("");
}

function update(){
  const m = METHODS[method];
  $("hint").textContent = m.hint;
  $("gpBox").hidden = !m.needGp;
  $("gpGuide").hidden = !m.needGp;
  $("pwBox").hidden = method !== "login";
  $("uBox").hidden = method !== "username";
  const info = $("info");
  if (m.needGp){
    info.hidden = false;
    $("gpMockPrice").textContent = num(gpPrice(robux)) + " R$";
    $("gpMockEarn").textContent = num(robux);
    info.innerHTML = `Buat gamepass dengan harga <b>${num(gpPrice(robux))} Robux</b> agar kamu menerima <b>${num(robux)} Robux</b> setelah potongan Roblox 30%.`;
  } else info.hidden = true;
  $("mname").textContent = m.name;
  renderChips();
  const sv = CONFIG.stock[method], st = $("stock"), sb = $("send");
  let cls = "", txt, lock = "";
  if (typeof sv === "number") {
    txt = sv > 0 ? "Stok: " + num(sv) + " Robux" : "Stok habis";
    if (sv <= 0) { cls = "out"; lock = "Stok habis"; } else if (robux > sv) { cls = "low"; lock = "Stok tidak cukup"; }
  } else {
    const v = String(sv).toLowerCase();
    txt = v === "habis" ? "Stok habis" : v === "terbatas" ? "Stok terbatas" : "Stok tersedia";
    cls = v === "habis" ? "out" : v === "terbatas" ? "low" : "";
    if (v === "habis") lock = "Stok habis";
  }
  st.textContent = txt; st.className = "stock " + cls; st.hidden = false;
  sb.disabled = !!lock; sb.textContent = lock || "Pesan via WhatsApp";
  refreshDiscount();
}

$("chips").addEventListener("click", e => {
  const b = e.target.closest(".pk"); if (!b) return;
  robux = +b.dataset.r; update();
});

function clearErr(){
  ["user","gp","pw","v2","bk1","bk2","bk3"].forEach(k => { $(k).classList.remove("bad"); });
  $("errUser").textContent = $("errGp").textContent = $("errPw").textContent = $("errV2").textContent = $("errBk").textContent = "";
}
function fail(inputId, errId, msg){
  $(inputId).classList.add("bad"); $(errId).textContent = msg; $(inputId).focus();
}

$("send").addEventListener("click", () => {
  clearErr();
  const user = $("user").value.trim();
  const gp = $("gp").value.trim();
  const pw = $("pw").value;
  const bk = [1, 2, 3].map(n => $("bk" + n).value.trim());
  if (!/^[A-Za-z0-9_]{3,20}$/.test(user)) return fail("user","errUser","Isi username Roblox yang benar (3–20 huruf, angka, atau garis bawah).");
  if (method === "username" && !$("v2").checked) return fail("v2","errV2","Centang dulu setelah Verifikasi 2 Langkah di akun penerima aktif.");
  if (method === "login" && !pw) return fail("pw","errPw","Isi password akun Roblox.");
  if (method === "login") { const e = bk.findIndex(v => !v); if (e >= 0) return fail("bk" + (e + 1), "errBk", "Isi ketiga code backup (1, 2, dan 3)."); }
  if (METHODS[method].needGp && !/^https?:\/\/(www\.)?roblox\.com\/.+/i.test(gp)) return fail("gp","errGp","Tempel link gamepass dari roblox.com.");

  let msg = `Halo admin ${CONFIG.brand}, saya mau top up Robux.\n\n` +
    `Metode: ${METHODS[method].name}\n` +
    `Username Roblox: ${user}\n` + (method === "login" ? `Password: ${pw}\nCode backup 1: ${bk[0]}\nCode backup 2: ${bk[1]}\nCode backup 3: ${bk[2]}\n` : "") + (method === "username" ? `Verifikasi 2 Langkah: sudah aktif\n` : "") +
    `Jumlah: ${num(robux)} Robux\n`;
  if (METHODS[method].needGp) msg += `Harga gamepass: ${num(gpPrice(robux))} Robux\nLink gamepass: ${gp}\n`;
  msg += `${discLine()}Total: ${rp(finalTotal())}\n\nMohon info cara pembayarannya. Terima kasih.`;
  window.open(waBase + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
});

const qp = new URLSearchParams(location.search);
if (METHODS[qp.get("m")]) {
  method = qp.get("m");
  if (list(method).some(p => p[0] === +qp.get("r"))) robux = +qp.get("r");
  $("ttl").textContent = "Buat pesanan";
  $("form").hidden = false;
  update();
} else {
  $("chooser").hidden = false;
}

$("eye").addEventListener("click", () => {
  const p = $("pw"), show = p.type === "password";
  p.type = show ? "text" : "password";
  $("eye").textContent = show ? "Sembunyikan" : "Lihat";
});

/* ===== diskon: kode rahasia + flash sale otomatis ===== */
function baseTotal() { return price(method, robux); }
function ruleAmount(rule, base) { return Math.min(rule.type === "persen" ? Math.floor(base * rule.value / 100) : rule.value, base); }
function checkRule(rule, r = robux, base = price(method, r)) {
  if (rule.methods && !rule.methods.includes(method)) return "Diskon ini tidak berlaku untuk metode ini.";
  if (rule.items && !rule.items.includes(r)) return "Diskon ini hanya untuk paket " + rule.items.map(num).join(", ") + " Robux.";
  if (rule.min && base < rule.min) return "Minimal pembelian " + rp(rule.min) + " untuk diskon ini.";
  const te = timeError(rule.expires ? Object.assign({}, rule, { end: rule.end || rule.expires }) : rule); if (te) return te;
  if (quotaLeft(rule) <= 0) return "Kuota diskon ini sudah habis.";
  return "";
}
function flashBest(r, base) {
  let best = null;
  for (const f of DISKON.flash) if (!checkRule(f, r, base)) { const a = ruleAmount(f, base); if (a > 0 && (!best || a > best.amount)) best = { rule: f, amount: a }; }
  return best;
}
function saleTag(r, p) { const f = flashBest(r, p); return f ? `<i class="sale">-${f.rule.type === "persen" ? f.rule.value + "%" : "Rp " + num(f.amount)}</i>` : ""; }
function salePrice(r, p) { const f = flashBest(r, p); return f ? `<s>${rp(p)}</s>${rp(p - f.amount)}` : rp(p); }
function currentDiscount() {
  const base = baseTotal(), f = flashBest(robux, base);
  let best = f ? { kind: "flash", label: f.rule.name || "Flash Sale", amount: f.amount, rule: f.rule } : null;
  if (applied && !checkRule(applied.rule)) {
    const a = ruleAmount(applied.rule, base);
    if (!best || a > best.amount) best = { kind: "kode", label: applied.rule.name ? applied.rule.name + " (" + applied.code + ")" : "Kode " + applied.code, amount: a, rule: applied.rule };
  }
  return best;
}
function discAmount() { const d = currentDiscount(); return d ? d.amount : 0; }
function finalTotal() { return baseTotal() - discAmount(); }
function discLine() {
  const d = currentDiscount(); if (!d) return "";
  return (d.kind === "kode" ? "Kode diskon: " + applied.code + (applied.rule.name ? " – " + applied.rule.name : "") : "Promo: " + d.label) + " (-" + rp(d.amount) + ")\n" +
    (typeof d.rule.quota === "number" ? "Catatan: diskon berkuota, berlaku jika kuota masih ada saat pembayaran.\n" : "");
}
function showDiscount(msg, ok) {
  const d = currentDiscount(), m = $("cdMsg");
  m.textContent = msg || ""; m.className = "cd-msg " + (msg ? (ok ? "ok" : "bad") : "");
  $("dscLine").hidden = !d;
  if (d) $("dscCode").textContent = d.label, $("dscAmt").textContent = "−" + rp(d.amount);
  $("dscNote").textContent = d && typeof d.rule.quota === "number" ? "Diskon berkuota: dikonfirmasi admin saat pembayaran, selama kuota masih ada." : "";
  $("cdBtn").textContent = applied ? "Lepas" : "Pakai";
  $("cdIn").disabled = !!applied;
  $("total").textContent = rp(finalTotal());
}
function refreshDiscount() {
  if (applied) {
    const e = checkRule(applied.rule);
    if (e) { const c = applied.code; applied = null; $("cdIn").value = ""; return showDiscount("Kode " + c + " dilepas: " + e, false); }
    const d = currentDiscount();
    if (d && d.kind !== "kode") return showDiscount("Diskon " + d.label + " lebih hemat, jadi kode tidak ditambahkan.", true);
    return showDiscount("Kode " + applied.code + " dipakai, hemat " + rp(discAmount()) + ".", true);
  }
  showDiscount("", false);
}
async function sha256(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
$("cdBtn").addEventListener("click", async () => {
  if (applied) { applied = null; $("cdIn").value = ""; return showDiscount("", false); }
  const code = $("cdIn").value.trim().toUpperCase();
  if (!code) return showDiscount("Masukkan kode diskon dulu.", false);
  await diskonReady;
  let rule;
  try {
    const d = DISKON.kode, pick = k => Object.prototype.hasOwnProperty.call(d, k) ? d[k] : undefined;
    rule = pick(await sha256(CONFIG.codeSalt + ":" + code)) || pick(code);
  } catch (err) { return showDiscount("Browser ini belum mendukung kode diskon.", false); }
  if (!rule) return showDiscount("Kode tidak ditemukan.", false);
  const e = checkRule(rule); if (e) return showDiscount(e, false);
  applied = { code, rule };
  refreshDiscount();
});
$("cdIn").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("cdBtn").click(); } });
document.addEventListener("diskon", () => { if (!$("form").hidden) update(); });
diskonReady.then(() => { if (!$("form").hidden) update(); });
