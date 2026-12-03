// Array ke 3 superpowers: map, filter, reduce
const cart = [
  { name: "Paneer Roll", price: 120, veg: true },
  { name: "Chicken Biryani", price: 250, veg: false },
  { name: "Samosa", price: 80, veg: true },
  { name: "Veg Pizza", price: 300, veg: true }
];

function render() {
  const vegOnly = document.querySelector("#vegOnly").checked;
  const discount = document.querySelector("#discount").checked;
  const max = Number(document.querySelector("#max").value) || Infinity;

  // filter -> kuch items chhaanto (original cart safe rehta hai)
  let items = cart.filter(d => (!vegOnly || d.veg) && d.price <= max);

  // map -> har item badlo (10% discount)
  items = items.map(d => ({ ...d, final: discount ? Math.round(d.price * 0.9) : d.price }));

  // reduce -> sab jodo, ek value
  const bill = items.reduce((sum, d) => sum + d.final, 0);

  document.querySelector("#menu").innerHTML = items.map(d => `
    <li class="${d.veg ? "veg" : "nonveg"}">
      <span class="mark"></span>${d.name}
      ${discount ? `<span class="old">Rs ${d.price}</span>` : ""}
      <span class="price">Rs ${d.final}</span>
    </li>`).join("") || "<li>Koi dish nahi mili</li>";

  document.querySelector("#bill").textContent = bill;
  document.querySelector("#code").textContent =
`cart
  .filter(d => ${vegOnly ? "d.veg && " : ""}d.price <= ${max === Infinity ? "Infinity" : max})
  .map(d => d.price${discount ? " * 0.9" : ""})
  .reduce((a, b) => a + b, 0);   // ${bill}`;
}

document.querySelectorAll("input").forEach(el => el.addEventListener("input", render));
render();
console.log(cart.length); // original array safe: 4
