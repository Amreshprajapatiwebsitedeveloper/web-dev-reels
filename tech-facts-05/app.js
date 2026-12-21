// Link Checker — link ko RIGHT se LEFT padho (sirf samajhne ke liye, real security tool nahi)
const $ = (s) => document.querySelector(s);
const TRUSTED = ["yourbank.in", "google.com", "amazon.in"];      // jinhe aap jaante ho
const TWO_PART = ["co.in", "co.uk", "com.au", "org.in", "gov.in"]; // aise endings me 3 parts lete hain
const SHADY_TLD = ["xyz", "top", "click", "zip", "tk", "loan", "work"];

function realDomain(host) {
  const p = host.split(".");
  const last2 = p.slice(-2).join(".");
  return TWO_PART.includes(last2) ? p.slice(-3).join(".") : last2;   // aakhri hissa = asli domain
}

function check() {
  const raw = $("#url").value.trim();
  let u;
  try { u = new URL(raw.includes("://") ? raw : "https://" + raw); }
  catch { $("#host").textContent = "Ye valid link nahi hai"; return; }

  const host = u.hostname.toLowerCase();
  const domain = realDomain(host);
  const sub = host.slice(0, host.length - domain.length);
  $("#host").innerHTML = `${u.protocol}//${sub}<b>${domain}</b>${u.pathname}`;
  $("#domain").textContent = domain;

  const flags = [];
  if (u.protocol !== "https:") flags.push("http (taala bhi nahi)");
  if (TRUSTED.some((t) => sub.includes(t))) flags.push(`"${TRUSTED.find((t) => sub.includes(t))}" sirf SHURU me hai — asli site ${domain} hai`);
  const look = host.replace(/0/g, "o").replace(/1/g, "l");          // 0→o, 1→l karke dekho
  if (look !== host && TRUSTED.some((t) => look.includes(t.split(".")[0]))) flags.push("O ki jagah 0 / l ki jagah 1 — lookalike spelling");
  if (SHADY_TLD.includes(domain.split(".").pop())) flags.push(`.${domain.split(".").pop()} — banks aisi ending use nahi karte`);
  if (host.startsWith("xn--") || host.includes(".xn--")) flags.push("xn-- (punycode) — dusri language ke milte-julte letters");
  if (raw.includes("@")) flags.push("@ link me — @ se pehle wala hissa ignore hota hai");

  $("#flags").innerHTML = flags.length ? flags.map((f) => `<li class="bad">🚩 ${f}</li>`).join("") : `<li class="ok">✅ Koi red flag nahi mila</li>`;
  const safe = TRUSTED.includes(domain) && !flags.length;
  $("#verdict").className = "verdict " + (safe ? "ok" : "bad");
  $("#verdict").textContent = safe ? `✅ ${domain} — jaani-pehchani site` : `⚠️ Click mat karo — website ka naam khud type karo`;
}

$("#url").addEventListener("input", check);
document.querySelectorAll(".samples button").forEach((b) => b.addEventListener("click", () => { $("#url").value = b.dataset.u; check(); }));
check();
