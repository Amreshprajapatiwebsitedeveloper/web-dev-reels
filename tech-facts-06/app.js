// Password crack-time estimate (sirf seekhne ke liye — rough brute-force math)
const $ = (s) => document.querySelector(s);
const GUESSES_PER_SEC = 1e10;                      // ek tez GPU rig: ~10 arab guesses / second (offline, fast hash)
const COMMON = ["123456", "password", "qwerty", "riya123", "india123", "abc123", "111111", "iloveyou"];

function charsetSize(pw) {
  let n = 0;
  if (/[a-z]/.test(pw)) n += 26;
  if (/[A-Z]/.test(pw)) n += 26;
  if (/[0-9]/.test(pw)) n += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) n += 33;
  return n || 1;
}

function human(sec) {
  const units = [["saal", 31536000], ["din", 86400], ["ghante", 3600], ["minute", 60], ["second", 1]];
  if (sec < 1) return "1 second se kam";
  if (sec > 31536000 * 1e6) return "lakhon saal+";
  for (const [u, s] of units) if (sec >= s) return `${Math.round(sec / s).toLocaleString("en-IN")} ${u}`;
}

function check() {
  const pw = $("#pw").value;
  const n = charsetSize(pw), L = pw.length;
  const combos = Math.pow(n, L);                    // total combinations = charset ^ length
  let sec = combos / GUESSES_PER_SEC / 2;           // average: aadhe combinations me mil jaata hai
  const common = COMMON.includes(pw.toLowerCase());
  if (common) sec = 0;                              // common list me hai -> turant
  $("#time").textContent = pw ? human(sec) : "—";
  $("#math").textContent = `${n} characters ^ ${L} length = ${combos.toExponential(2)} combinations` + (common ? "  (common password list me hai!)" : "");
  const score = Math.min(1, Math.log10(sec + 1) / 12);
  $("#fill").style.width = (score * 100) + "%";
  $("#fill").style.background = score < .35 ? "#eb3446" : score < .7 ? "#ffc428" : "#28d278";
  const tips = [];
  if (L < 12) tips.push("📏 Kam se kam 12+ characters rakho — length sabse zyada farak daalti hai");
  if (common) tips.push("🚫 Ye password leak lists me hai — kabhi use mat karo");
  if (!/[\s-]/.test(pw) && L < 16) tips.push("🧩 4 random words jodo: chai-tiger-pencil-moon");
  tips.push("🔐 Har site pe alag password — password manager use karo");
  tips.push("📱 2FA (OTP / authenticator) on karo");
  $("#tips").innerHTML = tips.map((t) => `<li>${t}</li>`).join("");
}

$("#pw").addEventListener("input", check);
document.querySelectorAll(".samples button").forEach((b) => b.addEventListener("click", () => { $("#pw").value = b.textContent; check(); }));
check();
