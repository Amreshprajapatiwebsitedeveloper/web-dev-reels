// TOTP (RFC 6238) — wahi algorithm jo Google Authenticator / Authy use karte hain
// code = HMAC-SHA1(secret, floor(time / 30)) -> 6 digits. Internet ki zaroorat nahi, sirf secret + ghadi!
const $ = (s) => document.querySelector(s);

function base32ToBytes(b32) {                    // QR wala secret Base32 me hota hai
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const ch of b32.replace(/=+$/, "").replace(/\s/g, "").toUpperCase()) {
    const v = A.indexOf(ch);
    if (v < 0) throw new Error("Base32 nahi hai");
    bits += v.toString(2).padStart(5, "0");
  }
  const out = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
  return new Uint8Array(out);
}

async function totp(secretBytes, unixSec, step = 30, digits = 6) {
  const counter = Math.floor(unixSec / step);    // har 30 second me +1
  const msg = new ArrayBuffer(8);
  new DataView(msg).setBigUint64(0, BigInt(counter));
  const key = await crypto.subtle.importKey("raw", secretBytes, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const h = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
  const off = h[h.length - 1] & 0x0f;            // "dynamic truncation"
  const bin = ((h[off] & 0x7f) << 24) | (h[off + 1] << 16) | (h[off + 2] << 8) | h[off + 3];
  return { code: String(bin % 10 ** digits).padStart(digits, "0"), counter };
}

async function tick() {
  if (typeof document === "undefined") return;
  let secret;
  try { secret = base32ToBytes($("#secret").value); } catch { $("#info").textContent = "Secret sirf A-Z aur 2-7 letters (Base32)"; return; }
  const now = Date.now() / 1000;
  const phone = await totp(secret, now);         // phone apni ghadi se
  const server = await totp(secret, now);        // server apni ghadi se — same secret, same time
  const fmt = (c) => c.slice(0, 3) + " " + c.slice(3);
  $("#c1").textContent = fmt(phone.code);
  $("#c2").textContent = fmt(server.code);
  const left = 30 - (Math.floor(now) % 30);
  $("#fill").style.width = (left / 30 * 100) + "%";
  $("#info").textContent = `time step (counter) = floor(${Math.floor(now)} / 30) = ${phone.counter}  •  naya code ${left}s me`;
  $("#match").textContent = phone.code === server.code ? "✅ MATCH — login allowed" : "❌ mismatch";
}

if (typeof document !== "undefined") { tick(); setInterval(tick, 1000); $("#secret").addEventListener("input", tick); }
if (typeof module !== "undefined") module.exports = { totp, base32ToBytes };
