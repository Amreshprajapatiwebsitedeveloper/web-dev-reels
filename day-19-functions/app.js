// ===== Function 1: greet =====
function greet(naam) {               // naam = INPUT (parameter)
  return "Namaste " + naam + "!";    // return = OUTPUT
}

// ===== Function 2: addGST (dukaan ki billing) =====
function addGST(price) {
  return Math.round(price * 1.18);
}

// Function tabhi chalta hai jab CALL karo 👇
document.querySelector("#greetBtn").addEventListener("click", () => {
  const naam = document.querySelector("#naam").value.trim() || "Dost";
  document.querySelector("#greetOut").textContent = greet(naam);
});

function showGST(price) {
  document.querySelector("#gstOut").textContent = `Rs ${price} + GST = Rs ${addGST(price)}`;
}

document.querySelector("#gstBtn").addEventListener("click", () => {
  showGST(Number(document.querySelector("#price").value));
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelector("#price").value = chip.dataset.p;
    showGST(Number(chip.dataset.p));   // ek hi function, har product ke liye
  });
});

console.log(greet("Rahul"));   // F12 → Console: Namaste Rahul!
console.log(addGST(1000));     // 1180
