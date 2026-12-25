// HTTPS demo: same data ko http (plain text) vs https (AES-GCM encrypted) me bhejo — hacker kya dekhta hai?
const $ = (s) => document.querySelector(s);
const body = () => `POST /login\nemail=${$("#user").value}&password=${$("#pass").value}`;
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));

$("#http").onclick = () => {                      // HTTP: data seedha text me jaata hai
  $("#packet").textContent = body();
  $("#verdict").innerHTML = '<span class="bad-t">❌ Password saaf dikh raha hai!</span>';
};

$("#https").onclick = async () => {               // HTTPS (TLS): pehle encrypt, phir bhejo
  if (!crypto.subtle) { $("#verdict").textContent = "Ye demo https ya localhost pe chalao"; return; }
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(body()));
  $("#packet").textContent = b64(enc);            // hacker ko sirf ye "kachra" dikhta hai
  $("#verdict").innerHTML = '<span class="ok">✅ Sirf kachra dikh raha hai — encrypted!</span>';
};

// Lookalike check: taala (https) nakli site ko bhi mil jaata hai — spelling dekho
const REAL = ["amazon.in", "google.com", "sbi.co.in", "paytm.com", "flipkart.com", "instagram.com"];
function dist(a, b) {                             // Levenshtein distance (kitne letters alag)
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
  return d[a.length][b.length];
}
$("#check").onclick = () => {
  let u;
  try { u = new URL($("#url").value.trim()); } catch { $("#res").textContent = "URL sahi likho (https:// ke saath)"; return; }
  const host = u.hostname.replace(/^www\./, "");
  const lock = u.protocol === "https:" ? "🔒 HTTPS: haan (connection encrypted)" : "⚠️ HTTPS: nahi — kuch bhi mat bharo!";
  const exact = REAL.find((r) => host === r || host.endsWith("." + r));
  const norm = host.replace(/0/g, "o").replace(/[1|]/g, "l").replace(/3/g, "e").replace(/5/g, "s");   // amaz0n -> amazon
  const near = REAL.map((r) => [r, dist(norm.split(".")[0], r.split(".")[0])]).sort((a, b) => a[1] - b[1])[0];
  let v = "❓ Domain list me nahi — dhyan se check karo";
  if (exact) v = "✅ Asli domain: " + exact;
  else if (near[1] <= 2 || norm.includes(near[0].split(".")[0])) v = `❌ NAKLI lag rahi hai! Asli hai "${near[0]}", ye hai "${host}"`;
  $("#res").textContent = `${lock}\nDomain: ${host}\n${v}\n\nYaad rakho: taala = encrypted, safe nahi.`;
};
$("#check").onclick();
