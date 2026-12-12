# 3 JavaScript Tricks — code chhota + smart

**Trick 1 — Array se duplicates hatao (1 line):**
```js
const arr = [1, 2, 2, 3, 3, 3];
const unique = [...new Set(arr)];   // [1, 2, 3]
```
`Set` sirf unique values rakhta hai, aur `...` (spread) use wapas array bana deta hai. Loop + `includes` likhne ki zaroorat nahi.

**Trick 2 — Swap bina temp variable ke:**
```js
let a = 5, b = 10;
[a, b] = [b, a];   // a = 10, b = 5
```
Ye array destructuring hai — right side pe naya array banta hai, left side pe values wapas assign ho jaati hain.

**Trick 3 — `??` vs `||` (interview favourite):**
```js
let qty = 0;          // user ne 0 chuna
qty || 10   // 10  ❌ bug — 0 kho gaya
qty ?? 10   // 0   ✅ sahi
```
`||` har *falsy* value (`0`, `""`, `false`, `null`, `undefined`) pe default deta hai.
`??` (nullish coalescing) **sirf `null` aur `undefined`** pe default deta hai.

| value | `\|\| 10` | `?? 10` |
|---|---|---|
| null | 10 | 10 |
| undefined | 10 | 10 |
| 0 | 10 | 0 |
| "" | 10 | "" |

**Demo:** teeno tricks ko khud try karo — apni values daalo aur result live dekho.
