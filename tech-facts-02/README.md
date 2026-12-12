# Kya website ke paas aapka password hota hai? (Hashing + Salt)

**Jawab: nahi!** Sahi bani website me developer ko bhi aapka password nahi pata hota.

| Step | Kya hota hai |
|---|---|
| ❌ **Plain text** | Password seedha database me → database leak = sabke password hacker ke paas. **Kabhi mat karo.** |
| 1. **Hashing** | Password ek "mixer" (hash function) me jaata hai → lamba ulta-pulta code bahar aata hai. Ye **one-way** hai — hash se wapas password nahi banta. |
| 2. **Salt** | Do logon ka same password = same hash (khatra). Isliye har user ke password me ek **random salt** milate hain → same password ka bhi hash alag. |
| 3. **Login** | Aapke daale password ka phir se hash banta hai (same salt ke saath). Database wale hash se **match** hua → aap andar. |

**Node.js me (bcrypt):**
```js
import bcrypt from "bcrypt";

// Signup — hash + salt (bcrypt khud salt banata hai)
const hash = await bcrypt.hash("Riya@123", 10);   // "$2b$10$...."
// database me sirf `hash` save karo

// Login — compare
const ok = await bcrypt.compare("Riya@123", hash);   // true / false
```

**Interview me bolo:** "Passwords ko hashing + salting ke saath store karte hain — bcrypt / argon2 jaise slow hash algorithms se. MD5/SHA-1 password ke liye nahi."

**Demo:** browser me apna password daalo — SHA-256 hash, salt ke saath aur bina salt ke, live dekho. (Demo sirf samajhne ke liye hai; asli apps me bcrypt/argon2 use karo.)
