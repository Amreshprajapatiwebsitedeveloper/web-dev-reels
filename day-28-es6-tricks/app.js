// Day 28 — ES6 Tricks: template literals, arrow function, destructuring, spread, optional chaining

// 3) Destructuring — object se values ek saath
const user = { name: "Riya", city: "Mumbai" };
const { name, city } = user;

// 1) Template literal — + + nahi, backticks + ${}
document.querySelector("#hello").textContent = `Hi ${name} from ${city}! 👋`;

// 4) Spread — purana cart copy karke naya item jodo (original change nahi hota)
let cart = [{ item: "Atta", price: 60 }, { item: "Milk", price: 30 }];

// 2) Arrow functions — chhote, ek line me return
const rupee = (n) => `₹${n}`;
const getTotal = (list) => list.reduce((sum, { price }) => sum + price, 0);

const show = () => {
  document.querySelector("#list").innerHTML = cart
    .map(({ item, price }) => `<li><span>${item}</span><b>${rupee(price)}</b></li>`)
    .join("");
  document.querySelector("#total").textContent = `Total: ${rupee(getTotal(cart))} (${cart.length} items)`;
};

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const item = document.querySelector("#item").value.trim();
  const price = Number(document.querySelector("#price").value);
  cart = [...cart, { item, price }];   // spread
  e.target.reset();
  show();
});

// 5) Optional chaining — data na ho to crash nahi, sirf undefined
const withAddr = { name: "Riya", address: { city: "Mumbai" } };
const noAddr = { name: "Aman" };
const addr = document.querySelector("#addr");

const checkAddress = (u) => {
  const c = u?.address?.city;   // safe!
  addr.textContent = `${u.name} → u?.address?.city = ${c}  ${c ? "✅" : "(undefined, app safe ✅)"}`;
};
document.querySelector("#good").addEventListener("click", () => checkAddress(withAddr));
document.querySelector("#bad").addEventListener("click", () => checkAddress(noAddr));

// Bonus: merge objects with spread
const settings = { ...{ theme: "dark" }, ...{ lang: "hi" } };
console.log(settings); // { theme: "dark", lang: "hi" }

show();
