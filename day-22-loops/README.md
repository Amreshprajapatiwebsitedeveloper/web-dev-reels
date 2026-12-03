# Day 22 — Loops

**Loop = school ki attendance:** teacher roll number bolti hai — 1, 2, 3... 30 tak. Ek hi kaam, baar baar! Loop me 3 cheezein chahiye:

| | Matlab | Code |
|---|---|---|
| **START** | kahan se shuru | `let i = 1` |
| **STOP** | kab tak chalana | `i <= 5` |
| **STEP** | har baar kitna badhe | `i++` |

```js
for (let i = 1; i <= 5; i++) {
  console.log("Roll " + i);
}
// Roll 1, Roll 2, Roll 3, Roll 4, Roll 5
```

**Real example (shopping cart total):**
```js
let cart = [499, 199, 999];
let total = 0;
for (let price of cart) {
  total += price;
}
// total = 1697
```

**Dhyan rakho:** `i++` bhool gaye to loop kabhi nahi rukega — **infinite loop**, browser hang!
