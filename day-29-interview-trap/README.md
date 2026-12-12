# Day 29 — JS Interview Trap: var + setTimeout loop

**Interview question (90% developers galat karte hain):**
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```
Options: **A)** 0 1 2 **B)** 3 3 3 **C)** 0 0 0 **D)** Error

**Sahi jawab: B — `3 3 3`** 

**Reason 1 — `var` function-scoped hai:** loop ke har round ke liye naya `i` nahi banta. Poore loop me **sirf ek `i`** hota hai, jo teeno rounds share karte hain.

**Reason 2 — Event loop:** `setTimeout` callback ko turant nahi chalata — use **callback queue** me wait karwata hai. Pehle poora loop khatam hota hai (`i` ban jaata hai `3`), uske baad teeno callbacks chalte hain aur teeno ko wahi `i = 3` milta hai.

**Fix — `var` ki jagah `let`:**
```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);   // 0 1 2
}
```
`let` block-scoped hai — har round ka **apna naya `i`** banta hai, aur har callback apna `i` yaad rakhta hai (yahi **closure** hai).

**Interview me bolo:** "Ye closure aur event loop ka sawal hai — `var` ek shared binding deta hai, `let` har iteration me nayi binding."

**Demo:** dono loops chala ke khud dekho — console output screen pe live aata hai.
