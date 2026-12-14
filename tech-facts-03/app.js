// Session + cookie simulation (sab browser ke andar — sirf samajhne ke liye)
const $ = (s) => document.querySelector(s);
const sessions = {};          // "server" ka session store: { sid: name }
let cookie = null;            // "browser" ki cookie: sid

const newId = () => [...crypto.getRandomValues(new Uint8Array(4))].map((b) => b.toString(16).padStart(2, "0")).join("");
const log = (html) => { const li = document.createElement("li"); li.innerHTML = html; $("#log").prepend(li); };

function render() {
  $("#cookie").textContent = cookie ? `sid=${cookie}` : "(koi nahi)";
  $("#store").innerHTML = Object.entries(sessions).map(([sid, n]) => `<li><b>${sid}</b> → ${n}</li>`).join("") || "<li>(khaali)</li>";
}

$("#login").addEventListener("click", () => {
  const name = $("#name").value.trim() || "Riya";
  const sid = newId();
  sessions[sid] = name;                  // 1. server session banata hai
  cookie = sid;                          // 2. Set-Cookie: sid=...
  log(`✅ Login: server ne session <b>${sid}</b> banaya, cookie browser ko bheji`);
  render();
});

document.querySelectorAll(".pages button").forEach((btn) =>
  btn.addEventListener("click", () => {
    const page = btn.dataset.p;
    if (!cookie) return log(`<span class="bad">GET ${page} — cookie nahi → "Please login"</span>`);
    const user = sessions[cookie];       // 3. server ID match karta hai
    log(user
      ? `<span class="ok">GET ${page} + sid=${cookie} → "Welcome ${user}" (password nahi maanga)</span>`
      : `<span class="bad">GET ${page} + sid=${cookie} → session khatam, dobara login karo</span>`);
  })
);

$("#logout").addEventListener("click", () => {
  if (cookie) { delete sessions[cookie]; log(`🚪 Logout: session <b>${cookie}</b> server se delete`); }
  cookie = null;
  render();
});

render();
