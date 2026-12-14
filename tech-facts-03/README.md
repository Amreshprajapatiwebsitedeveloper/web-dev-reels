# Website aapko kaise yaad rakhti hai? (Session + Cookie)

Browser band karke agle din kholo — phir bhi logged in! Iske peeche **session** aur **cookie** hain.

| Step | Kya hota hai |
|---|---|
| 1. **Session** | Login hote hi server aapke liye ek session banata hai aur use ek **unique ID** deta hai (jaise `a7f3c9e1`). Server ye ID apne paas save karta hai: `a7f3c9e1 → Riya`. |
| 2. **Cookie** | Server ye ID ek **cookie** me daal ke browser ko bhejta hai (`Set-Cookie: sid=a7f3c9e1`). Cookie browser me save rehti hai. |
| 3. **Har request** | Aap jo bhi page kholo, browser har request ke saath wahi cookie bhejta hai. Server ID match karta hai → "ye wahi user hai" → password dobara nahi maangta. |
| ⚠️ **Khatra** | Cookie chori = account chori (session hijacking). |
| 🛡️ **Bachav** | `HttpOnly` (JavaScript cookie padh nahi sakta), `Secure` (sirf HTTPS pe jaati hai), `SameSite`, aur **logout pe session khatam**. |

**Server (Express) example:**
```js
res.cookie("sid", sessionId, {
  httpOnly: true,     // JS se document.cookie me nahi dikhegi
  secure: true,       // sirf HTTPS
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,   // 7 din
});
```

**Interview me bolo:** "Session data server pe rehta hai, browser me sirf session ID cookie me. Cookie ko HttpOnly + Secure + SameSite rakhte hain."

**Khud dekho:** F12 → **Application** tab → **Cookies** → kisi bhi logged-in website ki cookies dikhengi.

**Demo:** login karo, page badlo, logout karo — session aur cookie live dekho.
