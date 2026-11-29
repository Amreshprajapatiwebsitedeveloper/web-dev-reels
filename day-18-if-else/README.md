# Day 18 — If / Else (Computer ke faisle)

**Traffic signal jaisa:** agar laal hai → ruko, warna → chalo.

```js
let signal = "red";

if (signal === "red") {        // agar condition TRUE
  console.log("Ruko!");
} else {                       // warna (FALSE)
  console.log("Chalo!");
}
```

- `if` = agar ye condition sach hai, to ye karo
- `else` = warna ye karo
- Condition ka jawab hamesha **true** ya **false**

**Real example (food delivery app):**
```js
if (total >= 499) delivery = 0;   // FREE delivery
else delivery = 40;               // Rs 40 charge
```

**Yaad rakho:** `=` value **rakhta** hai, `===` **compare** karta hai. if me hamesha `===` lagao.
