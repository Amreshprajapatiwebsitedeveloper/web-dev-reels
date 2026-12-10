# Day 28 — ES6 Tricks (code chhota, kaam wahi)

**5 tricks jo pro developers roz use karte hain:**

**1) Template literals** — `+` jodna band, backticks lagao:
```js
let msg = "Hi " + name + "!";   // purana
let msg = `Hi ${name}!`;        // ES6
```

**2) Arrow function** — chhota function, ek line me auto return:
```js
function add(a, b) { return a + b; }   // purana
const add = (a, b) => a + b;           // ES6
```

**3) Destructuring** — object se values ek saath nikalo:
```js
const user = { name: "Riya", city: "Mumbai" };
const { name, city } = user;   // user.name, user.city baar baar nahi
```

**4) Spread operator `...`** — array/object copy + jodna:
```js
const newCart = [...cart, "Kela"];   // purana cart + naya item
const all = { ...a, ...b };          // do objects merge
```

**5) Bonus: Optional chaining `?.`** — data na ho to error nahi, sirf `undefined`:
```js
user.address.city     // ❌ TypeError, app crash
user?.address?.city   // ✅ undefined, app safe
```

**Demo:** mini shopping cart — item add karo (spread), total nikalo (arrow + reduce), message dikhao (template literal), user data padho (destructuring + ?.).
