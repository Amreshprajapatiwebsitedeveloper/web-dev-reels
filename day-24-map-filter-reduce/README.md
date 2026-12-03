# Day 24 — map, filter, reduce (Array ke 3 superpowers)

**Food app ka "Veg only" button = `filter`!** Saari dishes me se sirf veg bachti hain.

| Method | Kaam | Deta hai |
|---|---|---|
| `map` | har item ko **badlo** | naya array (same length) |
| `filter` | kuch items **chhaanto** | naya array (chhota) |
| `reduce` | sabko **jodo** | sirf 1 value |

```js
let prices = [120, 250, 80, 300];

prices.map(p => p * 0.9);              // [108, 225, 72, 270]  10% discount
prices.filter(p => p < 200);           // [120, 80]            200 se sasti
prices.reduce((s, p) => s + p, 0);     // 750                  total bill
```

**Real example — cart ka final bill (chaining):**
```js
let cart = [
  { name: "Paneer Roll", price: 120, veg: true },
  { name: "Chicken Biryani", price: 250, veg: false },
  { name: "Samosa", price: 80, veg: true },
  { name: "Veg Pizza", price: 300, veg: true }
];

let bill = cart
  .filter(d => d.veg)          // sirf veg
  .map(d => d.price)           // sirf price
  .reduce((a, b) => a + b, 0); // jodo
// 500
```

**Yaad rakho:** `map` aur `filter` naya array dete hain — original `prices` safe rehta hai. `reduce` sirf ek value deta hai.
