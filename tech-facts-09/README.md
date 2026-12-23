# XSS — ek comment se website kaise hack hoti hai?

Ek comment post kiya… aur jo bhi page khole, uska account hacker ke paas! Isko kehte hain **XSS (Cross Site Scripting)**.

| | Kya hota hai |
|---|---|
| ❌ **Kamzor code** | `comments.innerHTML += userText` — user ka text **HTML** ki tarah page pe chhap jaata hai. `<b>Hello</b>` bold ban jaata hai. |
| 💉 **Hacker ka comment** | Text ki jagah code: server comment ko HTML me chhaape to `<script>` chal jaata hai; `innerHTML` me `<script>` nahi chalta, lekin `<img src=x onerror=...>` chal jaata hai. Dono me **har visitor ke browser** me hacker ka JavaScript chalta hai. |
| 🍪 **Cookie chori** | Script `document.cookie` padh ke hacker ko bhej sakti hai → aapka **login session** uske haath me. |
| ✅ **Bachav** | 1) Input **escape** karo (`<` → `&lt;`) 2) `innerHTML` ki jagah **`textContent`** 3) Session cookie **HttpOnly** (JS padh hi nahi sakta) 4) Bonus: Content-Security-Policy header. |

**React / Vue** by default text escape karte hain — bas `dangerouslySetInnerHTML` / `v-html` me user input kabhi mat daalo.

**Interview me bolo:** "XSS tab hota hai jab untrusted input bina escape kiye HTML me render hota hai. Fix: output encoding, textContent, HttpOnly cookies aur CSP."

**Demo:** wahi comment pehle "innerHTML" se post karo, phir "textContent" se — dekho kab hacker ko cookie milti hai. (Sab sandbox iframe me, nakli cookie — sirf seekhne ke liye.)
