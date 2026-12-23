// DDoS simulator — simple maths model, sirf concept samajhne ke liye
const $ = (s) => document.querySelector(s);
const CAPACITY = 1000;           // ek server ~1000 requests/sec sambhal sakta hai (demo number)

function update() {
  const real = +$("#real").value, bots = +$("#bots").value;
  $("#rv").textContent = real.toLocaleString("en-IN");
  $("#bv").textContent = bots.toLocaleString("en-IN");

  let botTraffic = bots;
  if ($("#fw").checked) botTraffic *= 0.05;          // CDN/firewall 95% known-bad traffic edge pe hi rok deta hai
  if ($("#rl").checked) botTraffic = Math.min(botTraffic, 300); // har bot IP ki limit -> total bot traffic capped (demo)
  const capacity = CAPACITY * ($("#lb").checked ? 3 : 1);      // load balancer: 3 servers me traffic baant do

  const total = real + botTraffic;
  const load = total / capacity;
  // server overload ho to requests randomly drop hoti hain — asli users bhi usi bheed me phas jaate hain
  const served = load <= 1 ? real : Math.round(real / load);
  const pct = real ? Math.round((served / real) * 100) : 100;

  $("#fill").style.width = Math.min(100, load * 100) + "%";
  $("#fill").style.background = load < 0.7 ? "#28d278" : load <= 1 ? "#ffc428" : "#eb3446";
  $("#info").textContent = `server tak pahunche: ${Math.round(total).toLocaleString("en-IN")} req/s  •  capacity: ${capacity.toLocaleString("en-IN")} req/s  •  load: ${Math.round(load * 100)}%`;
  $("#status").textContent = load <= 1
    ? `✅ Website chal rahi hai — ${pct}% asli users ko page mila`
    : `🚨 Overload! Sirf ${pct}% asli users ko page mila — baaki ko "503"`;
  $("#status").style.color = load <= 1 ? "#28d278" : "#eb3446";
}

document.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
update();
