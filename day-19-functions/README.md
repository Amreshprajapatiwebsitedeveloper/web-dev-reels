# Day 19 — Functions

**Function = chai machine:** input daalo (paani, patti) → button dabao (call) → output milta hai (chai).

```js
function greet(naam) {            // naam = INPUT (parameter)
  return "Namaste " + naam;       // return = OUTPUT
}

greet("Rahul");   // "Namaste Rahul"
greet("Priya");   // "Namaste Priya"   ← ek baar likho, baar-baar use karo
```

**Real example (dukaan ki billing):**
```js
function addGST(price) {
  return price * 1.18;
}
addGST(100);    // 118
addGST(1000);   // 1180
```

**Yaad rakho:**
- Function ka naam kaam bataye: `addGST`, `getTotal` ✓ — `abc`, `x1` ✗
- Jab tak **call** nahi karoge, function chalega hi nahi!
