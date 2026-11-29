// const = taala band dabba (fix value) — PEHLE yahi use karo
const GST = 18;                  // GST rate fix hai

// let = khula dabba (value badlegi)
let cartCount = 0;               // items ka count badalta rahega
let subtotal = 0;

// var — purana tareeka, mat use karo ✗

document.querySelector("#gst").textContent = GST;

const buttons = document.querySelectorAll(".add");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount = cartCount + 1;                 // ✓ let badal sakte hain
    subtotal = subtotal + Number(btn.dataset.price);

    const tax = Math.round((subtotal * GST) / 100);   // const — is click ke liye fix
    document.querySelector("#count").textContent = cartCount;
    document.querySelector("#subtotal").textContent = subtotal;
    document.querySelector("#tax").textContent = tax;
    document.querySelector("#total").textContent = subtotal + tax;

    const badge = document.querySelector("#count");
    badge.classList.add("pop");
    setTimeout(() => badge.classList.remove("pop"), 200);
  });
});

// Try karo (F12 → Console):  GST = 20;  → ERROR: Assignment to constant variable.
