// 3 JavaScript Tricks: arr.at(-1), toLocaleString("en-IN"), structuredClone
const $ = (s) => document.querySelector(s);

// Trick 1 — at() se last / second-last element
$("#b1").addEventListener("click", () => {
  const arr = $("#arr").value.split(",").map((x) => x.trim()).filter(Boolean);
  const i = Number($("#idx").value);
  $("#o1").textContent = `arr.at(${i})  ->  ${arr.at(i) ?? "undefined"}`;
});

// Trick 2 — Indian number format
$("#b2").addEventListener("click", () => {
  const n = Number($("#num").value);
  const plain = n.toLocaleString("en-IN");
  const rupee = n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  $("#o2").innerHTML = `${n}  ->  <b>${plain}</b><br>currency: <b>${rupee}</b>`;
});

// Trick 3 — shallow copy bug vs deep copy
const makeUser = () => ({ name: "Riya", address: { city: "Mumbai" } });

function test(deep) {
  const user = makeUser();
  const copy = deep ? structuredClone(user) : { ...user };
  copy.address.city = "Pune";
  const ok = user.address.city === "Mumbai";
  $("#o3").innerHTML =
    `copy.address.city = "${copy.address.city}"<br>` +
    `<span class="${ok ? "good" : "bad"}">user.address.city = "${user.address.city}" ${ok ? "✅ original safe" : "❌ original bhi badal gaya!"}</span>`;
}
$("#b3a").addEventListener("click", () => test(false));
$("#b3b").addEventListener("click", () => test(true));
