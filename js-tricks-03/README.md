# 3 JavaScript Tricks — time bachao (aur ek shock!)

**Trick 1 — `console.table()` se data saaf dekho:**
```js
const users = [
  { name: "Riya", city: "Mumbai", age: 22 },
  { name: "Aman", city: "Delhi", age: 25 },
  { name: "Sara", city: "Pune", age: 21 },
];
console.log(users);     // ek lambi line — padhna mushkil
console.table(users);   // ✅ rows + columns wali saaf table
```
Browser me F12 dabao → Console tab me table dikhegi.

**Trick 2 — Ek line me range array:**
```js
Array.from({ length: 5 }, (_, i) => i + 1);   // [1, 2, 3, 4, 5]
Array.from({ length: 5 }, (_, i) => i * 2);   // [0, 2, 4, 6, 8]
```
`length` badlo → koi bhi range. Loop + `push` likhne ki zaroorat nahi.

**Trick 3 — `0.1 + 0.2 === 0.3` → `false` 😱 (interview favourite):**
```js
0.1 + 0.2;            // 0.30000000000000004
0.1 + 0.2 === 0.3;    // false
```
**Kyun?** Computer decimal numbers ko binary me store karta hai, aur `0.1` jaise numbers binary me *exact* store nahi ho paate.

**Fix:**
```js
// 1) Paison ka hisaab → paise (integer) me calculate karo
const total = 10 + 20;            // 30 paise
(total / 100).toFixed(2);         // "0.30"

// 2) Sirf dikhana ho → toFixed
(0.1 + 0.2).toFixed(2);           // "0.30"

// 3) Compare karna ho → chhota sa tolerance
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON;   // true
```

**Demo:** teeno tricks live try karo.
