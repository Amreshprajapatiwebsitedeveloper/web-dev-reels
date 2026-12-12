// Hashing + salt demo (SHA-256 via Web Crypto). Sirf samajhne ke liye — asli apps me bcrypt/argon2 use karo.
const $ = (s) => document.querySelector(s);

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const randomSalt = () => [...crypto.getRandomValues(new Uint8Array(4))].map((b) => b.toString(16).padStart(2, "0")).join("");

let salt1 = randomSalt(), salt2 = randomSalt();
let storedHash = "";   // "database" me Riya ka hash

async function update() {
  const pw = $("#pw").value;
  $("#plainHash").textContent = await sha256(pw);
  $("#s1").textContent = salt1;
  $("#s2").textContent = salt2;
  storedHash = await sha256(salt1 + pw);
  $("#h1").textContent = "Riya: " + storedHash;
  $("#h2").textContent = "Aman: " + (await sha256(salt2 + pw));
  checkLogin();
}

async function checkLogin() {
  const tryPw = $("#login").value;
  if (!tryPw) { $("#res").textContent = ""; return; }
  const h = await sha256(salt1 + tryPw);   // same salt + naya hash
  const ok = h === storedHash;
  $("#res").className = "result " + (ok ? "ok" : "bad");
  $("#res").textContent = ok ? "✅ Hash match — ACCESS GRANTED" : "❌ Hash match nahi hua";
}

$("#pw").addEventListener("input", update);
$("#login").addEventListener("input", checkLogin);
$("#newSalt").addEventListener("click", () => { salt1 = randomSalt(); salt2 = randomSalt(); update(); });
update();
