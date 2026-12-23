// UPI flow simulator — asli UPI nahi! Sirf flow samajhne ke liye: App -> NPCI -> Banks
const $ = (s) => document.querySelector(s);
const banks = { me: 10000, shop: 2500 };                 // nakli balances
const directory = { "shop@okbank": "Dukaan ka bank" };   // NPCI ka "UPI ID -> bank" lookup (nakli)
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function show() {
  $("#b1").textContent = "Rs " + banks.me.toLocaleString("en-IN");
  $("#b2").textContent = "Rs " + banks.shop.toLocaleString("en-IN");
}
function log(msg, cls = "info") {
  const li = document.createElement("li");
  li.className = cls; li.textContent = msg;            // textContent — XSS wali galti nahi :)
  $("#log").appendChild(li);
}

async function pay() {
  $("#log").innerHTML = "";
  const to = $("#to").value.trim(), amt = Number($("#amt").value), pin = $("#pin").value;
  if (!/^\d{4,6}$/.test(pin)) return log("❌ 4-6 digit demo PIN daalo", "bad");
  log("1. UPI app: request bana — " + to + ", Rs " + amt);
  await wait(400);
  log("2. PIN encrypt hua (app bhi PIN nahi padh sakta): " + "*".repeat(pin.length) + " -> x9#Qf2!k");
  await wait(400);
  log("3. Request NPCI ko gayi (seedha bank ko nahi)");
  await wait(400);
  const bank = directory[to];
  if (!bank) return log("❌ NPCI: '" + to + "' kisi bank se linked nahi — payment fail", "bad");
  log("4. NPCI ne dhoondha: " + to + " -> " + bank);
  await wait(400);
  if (amt <= 0 || amt > banks.me) return log("❌ Aapka bank: balance kam hai — paise nahi kate", "bad");
  banks.me -= amt; show();
  log("5. Aapka bank: PIN sahi ✓ — Rs " + amt + " KAATE", "bad");
  await wait(400);
  banks.shop += amt; show();
  log("6. Dukaan ka bank: Rs " + amt + " JODE", "ok");
  log("✅ Payment successful — ~2 second me!", "ok");
}

function collect() {
  $("#log").innerHTML = "";
  log("📩 Request aayi: \"Rs 2000 RECEIVE karne ke liye UPI PIN daalo\"");
  log("🚨 FRAUD! Paise LENE ke liye PIN kabhi nahi lagta. PIN daalne ka matlab hai paise DENA.", "bad");
  log("👉 Aisi request turant Decline karo aur report karo.", "ok");
}

$("#pay").addEventListener("click", pay);
$("#collect").addEventListener("click", collect);
show();
