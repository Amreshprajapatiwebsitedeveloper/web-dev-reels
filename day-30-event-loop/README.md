# Day 30 (Grand Finale) — JS Interview Trap: Event Loop order

**Interview question (senior developers bhi confuse hote hain):**
```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve()
  .then(() => console.log(3));
console.log(4);
```
Options: **A)** 1 2 3 4 **B)** 1 4 3 2 **C)** 1 4 2 3 **D)** 1 3 4 2

**Sahi jawab: B — `1 4 3 2`** (zyada tar log C bolte hain, kyunki setTimeout `0` hai)

**Step 1 — Sync code pehle:** normal code line by line chalta hai, isliye `1` aur `4` turant print hote hain. `setTimeout` aur `Promise` dono wait karte hain.

**Step 2 — Event loop me 2 queues:**

| Queue | Kaun jaata hai | Priority |
|---|---|---|
| Microtask queue (VIP line) | `Promise.then`, `queueMicrotask`, `await` ke baad ka code | Pehle |
| Macrotask queue (normal line) | `setTimeout`, `setInterval`, events | Baad me |

Call stack khaali hote hi **pehle saari microtasks** chalti hain (`3`), uske baad macrotask (`2`).

**Interview rule:** sync code → microtask → macrotask.
**Yaad rakho:** `setTimeout(fn, 0)` ka matlab *turant* nahi — matlab "kam se kam 0 ms baad, jab baari aaye".

**Demo:** apna order guess karo, Run dabao, aur dekho kaunsa log kis queue se aaya.
