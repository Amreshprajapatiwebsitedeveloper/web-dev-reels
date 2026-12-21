// Incognito simulation (sab browser ke andar — sirf samajhne ke liye)
const $ = (s) => document.querySelector(s);
const IP = "49.36.112.7";
let device = [];      // aapke device pe: history + cookies
let net = [];         // WiFi admin / ISP ka log
let site = [];        // website ko kya dikha
let loggedIn = false;

const time = () => new Date().toTimeString().slice(0, 5);
const li = (arr, empty) => arr.map((x) => `<li>${x}</li>`).join("") || `<li class="gone">${empty}</li>`;

function render() {
  $("#device").innerHTML = li(device, "(kuch save nahi)");
  $("#net").innerHTML = li(net, "(abhi kuch nahi)");
  $("#site").innerHTML = li(site, "(abhi kuch nahi)");
}

document.querySelectorAll(".sites button").forEach((btn) =>
  btn.addEventListener("click", () => {
    const s = btn.dataset.s;
    const incog = $("#incog").checked;
    device.push(`${incog ? "🕶️" : "🌐"} history: <b>${s}</b> + cookie${incog ? " (window band hote hi delete)" : ""}`);
    net.push(`${time()}  <b>${s}</b>  — SEEN (incognito ho ya na ho)`);
    site.push(`${s}: IP <b>${IP}</b>${loggedIn ? " + user <b>Riya</b> (login se pehchana)" : ""}`);
    render();
  })
);

$("#login").addEventListener("click", () => {
  loggedIn = true;
  site.push(`✅ Login: "Welcome back, <b>Riya</b>!" — incognito me bhi pehchan liya`);
  render();
});

$("#close").addEventListener("click", () => {
  if ($("#incog").checked) {
    device = [];          // sirf device ka data saaf hota hai
    loggedIn = false;
    net.push(`<span class="gone">window band hui — lekin ye log yahin rehta hai</span>`);
  }
  render();
});

render();
