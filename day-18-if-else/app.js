// ===== Demo 1: Traffic signal =====
let signal = "red";

function showSignal() {
  if (signal === "red") {                       // === compare karta hai
    document.querySelector("#signalMsg").textContent = "Ruko!";
  } else {
    document.querySelector("#signalMsg").textContent = "Chalo!";
  }
  document.querySelector("#red").classList.toggle("on", signal === "red");
  document.querySelector("#green").classList.toggle("on", signal === "green");
}

document.querySelector("#toggle").addEventListener("click", () => {
  signal = signal === "red" ? "green" : "red";  // = value rakhta hai
  showSignal();
});

// ===== Demo 2: Free delivery =====
const FREE_LIMIT = 499;

function updateBill() {
  let total = 0;
  document.querySelectorAll(".item").forEach((item) => {
    if (item.checked) total = total + Number(item.dataset.price);
  });

  let delivery;
  if (total >= FREE_LIMIT) {
    delivery = 0;
  } else {
    delivery = 40;
  }

  document.querySelector("#total").textContent = total;
  const msg = document.querySelector("#delivery");
  msg.textContent = delivery === 0 ? "FREE Delivery!" : `Delivery: Rs ${delivery}`;
  msg.className = "msg " + (delivery === 0 ? "free" : "paid");
}

document.querySelectorAll(".item").forEach((item) => item.addEventListener("change", updateBill));
showSignal();
updateBill();
