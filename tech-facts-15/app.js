// Passkey jaisa public-key login — asli Web Crypto (ECDSA P-256) se, WebAuthn ka simple model
const $ = (s) => document.querySelector(s);
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
let phone = null;                 // phone ke andar: { privateKey, site }
let server = null;                // website ke database me: { publicKey }

async function register() {
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]);
  phone = { privateKey: pair.privateKey, site: "my-site.com" };     // private key kabhi phone se bahar nahi jaati
  server = { publicKey: pair.publicKey };                           // website ko sirf public key
  const pub = await crypto.subtle.exportKey("spki", pair.publicKey);
  $("#keys").textContent = `🔒 Private key: phone ke secure chip me (export band)\n🌐 Public key website ko gayi:\n${hex(pub).slice(0, 96)}...`;
}

async function login(origin) {
  if (!phone) { $("#res").textContent = "Pehle passkey banao"; return; }
  const challenge = crypto.getRandomValues(new Uint8Array(16));     // har login pe naya random challenge
  let log = `1. ${origin} ne challenge bheja: ${hex(challenge)}\n`;
  if (origin !== phone.site) {                                      // passkey sirf apni asli site ke liye kaam karti hai
    log += `2. Phone: "${origin}" ke liye koi passkey nahi — sign mana!`;
    $("#flow").textContent = log;
    $("#res").innerHTML = "<span class='ok'>🛡️ Phishing fail — nakli site pe passkey kaam hi nahi karti</span>";
    return;
  }
  log += "2. Fingerprint / face se unlock ✓\n";
  const msg = enc.encode(origin + ":" + hex(challenge));             // origin bhi sign me shaamil
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, phone.privateKey, msg);
  log += `3. Private key ne sign kiya: ${hex(sig).slice(0, 48)}...\n`;
  const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, server.publicKey, sig, msg);
  log += `4. Website ne public key se verify kiya: ${ok ? "SAHI" : "GALAT"}\n5. Password? Kabhi bheja hi nahi!`;
  $("#flow").textContent = log;
  $("#res").innerHTML = ok ? "<span class='ok'>✅ Login successful</span>" : "<span class='bad-t'>❌ fail</span>";
}

$("#reg").onclick = register;
$("#login").onclick = () => login("my-site.com");
$("#fake").onclick = () => login("my-s1te.com");
if (typeof module !== "undefined") module.exports = { register, login };
