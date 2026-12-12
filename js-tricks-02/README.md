# 3 JavaScript Tricks — roz kaam aayengi

**Trick 1 — Last element (`at`):**
```js
const arr = [10, 20, 30, 40, 50];
arr[arr.length - 1];   // 50  (lamba tarika)
arr.at(-1);            // 50  ✅
arr.at(-2);            // 40  (second last)
```

**Trick 2 — Indian format me price (`toLocaleString`):**
```js
const n = 150000;
n.toLocaleString("en-IN");   // "1,50,000"
(12345678).toLocaleString("en-IN");   // "1,23,45,678"
// Rupee sign ke saath:
n.toLocaleString("en-IN", { style: "currency", currency: "INR" });   // "₹1,50,000.00"
```

**Trick 3 — Object copy ka bug (interview favourite):**
```js
const user = { name: "Riya", address: { city: "Mumbai" } };

const copy = { ...user };          // ❌ shallow copy
copy.address.city = "Pune";
console.log(user.address.city);    // "Pune"  — original bhi badal gaya!

const safe = structuredClone(user);   // ✅ deep copy
safe.address.city = "Pune";
console.log(user.address.city);    // "Mumbai" — original safe
```
Spread (`...`) sirf upar wali level copy karta hai; andar ke objects ka **reference share** hota hai. `structuredClone` poori deep copy banata hai.

**Demo:** teeno tricks ko khud try karo.
