# Day 17 — Variables (let / const)

**Variable = naam likha hua dabba** — jaise maa ki kitchen me "Chini", "Namak" wale dabbe. Dabbe me data rakhte hain.

```js
let naam = "Rahul";     // "naam" wale dabbe me Rahul rakha
naam = "Amit";          // ✓ let ka saman BADAL sakte ho

const city = "Mumbai";  // const = taala band dabba
city = "Pune";          // ✗ ERROR — const kabhi nahi badlega
```

| Keyword | Matlab | Kab use karo |
|---|---|---|
| `const` | Taala band dabba | **Pehle hamesha yahi** — fix value |
| `let` | Khula dabba | Jab value badalni ho |
| `var` | Purana tareeka | ✗ Mat use karo |

**Real example (online grocery cart):** items ka count `let cartCount` (badalta rehta hai), GST rate `const GST = 18` (fix hai).

**Yaad rakho:** Pehle `const` lagao, badalna ho tabhi `let`. Purana `var` mat use karo.
