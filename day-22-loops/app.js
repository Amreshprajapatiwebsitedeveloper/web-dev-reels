// Loop = attendance: START, STOP, STEP
document.querySelector("#run").addEventListener("click", () => {
  const roll = document.querySelector("#roll");
  const count = Math.min(30, Number(document.querySelector("#count").value) || 1);
  roll.innerHTML = "";
  for (let i = 1; i <= count; i++) {          // start; stop; step
    const li = document.createElement("li");
    li.className = "pop";
    li.style.animationDelay = `${i * 0.05}s`;
    li.innerHTML = `<span>Roll ${i}</span><b>Present</b>`;
    roll.appendChild(li);
  }
});

// for...of = cart ke har item pe jao, price jodo
let cart = [
  { name: "T-shirt", price: 499 },
  { name: "Cap", price: 199 },
  { name: "Shoes", price: 999 }
];

function render() {
  const list = document.querySelector("#cart");
  list.innerHTML = "";
  let total = 0;
  for (let item of cart) {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name}</span><b>Rs ${item.price}</b>`;
    list.appendChild(li);
  }
  document.querySelector("#total").textContent = total;
}

document.querySelector("#add").addEventListener("click", () => {
  const name = document.querySelector("#name").value.trim();
  const price = Number(document.querySelector("#price").value);
  if (!name || !price) return;
  cart.push({ name, price });
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
  render();
});

render();
console.log(cart.length); // F12 → Console
