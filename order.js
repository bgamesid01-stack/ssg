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
    `<button type="button" class="pk" data-r="${r}" aria-pressed="${r === robux}"><span class="stk">${'<img src="robux.png" alt="" width="50" height="45">'.repeat(tier(i))}</span><b>${num(r)}</b><small>Robux</small><span class="pr">${rp(p)}</span></button>`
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
  msg += `${applied ? `Kode diskon: ${applied.code} (-${rp(discAmount())})\n` : ""}Total: ${rp(finalTotal())}\n\nMohon info cara pembayarannya. Terima kasih.`;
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

/* ===== kode diskon ===== */
function baseTotal() { return price(method, robux); }
function discAmount() {
  if (!applied) return 0;
  const b = baseTotal(), r = applied.rule;
  return Math.min(r.type === "persen" ? Math.floor(b * r.value / 100) : r.value, b);
}
function finalTotal() { return baseTotal() - discAmount(); }
function checkRule(rule) {
  if (rule.methods && !rule.methods.includes(method)) return "Kode tidak berlaku untuk metode ini.";
  if (rule.min && baseTotal() < rule.min) return "Minimal pembelian " + rp(rule.min) + " untuk kode ini.";
  if (rule.expires && Date.now() > Date.parse(rule.expires + "T23:59:59+07:00")) return "Kode sudah kedaluwarsa.";
  return "";
}
function showDiscount(msg, ok) {
  const m = $("cdMsg"); m.textContent = msg || ""; m.className = "cd-msg " + (msg ? (ok ? "ok" : "bad") : "");
  $("dscLine").hidden = !applied;
  if (applied) { $("dscCode").textContent = applied.code; $("dscAmt").textContent = "−" + rp(discAmount()); }
  $("cdBtn").textContent = applied ? "Lepas" : "Pakai";
  $("cdIn").disabled = !!applied;
  $("total").textContent = rp(finalTotal());
}
function refreshDiscount() {
  if (!applied) return showDiscount("", false);
  const e = checkRule(applied.rule);
  if (e) { const c = applied.code; applied = null; $("cdIn").value = ""; return showDiscount("Kode " + c + " dilepas: " + e, false); }
  showDiscount("Kode " + applied.code + " dipakai, hemat " + rp(discAmount()) + ".", true);
}
async function sha256(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
$("cdBtn").addEventListener("click", async () => {
  if (applied) { applied = null; $("cdIn").value = ""; return showDiscount("", false); }
  const code = $("cdIn").value.trim().toUpperCase();
  if (!code) return showDiscount("Masukkan kode diskon dulu.", false);
  let rule;
  try {
    const d = CONFIG.discounts || {}, pick = k => Object.prototype.hasOwnProperty.call(d, k) ? d[k] : undefined;
    rule = pick(await sha256(CONFIG.codeSalt + ":" + code)) || pick(code);
  } catch (err) { return showDiscount("Browser ini belum mendukung kode diskon.", false); }
  if (!rule) return showDiscount("Kode tidak ditemukan.", false);
  const e = checkRule(rule); if (e) return showDiscount(e, false);
  applied = { code, rule };
  showDiscount("Kode " + code + " dipakai, hemat " + rp(discAmount()) + ".", true);
});
$("cdIn").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("cdBtn").click(); } });
