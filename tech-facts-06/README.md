# Aapka password kitni der me crack hoga?

`riya123` jaisa password hacker 1 second se kam me tod deta hai. Kyun? Aur bachav kya hai?

| | Kya hota hai |
|---|---|
| ⚡ **Brute force** | Hacker ek-ek combination try karta hai. Leak hua password-hash mile to ek tez GPU computer har second **arabon guesses** kar leta hai. |
| 📏 **Length = taakat** | Combinations = (characters ka set) ^ (length). `riya2026` (8 chars) ~2 minute me toot sakta hai, lekin `chai-tiger-pencil-moon` (4 random words, 22 chars) saalon tak nahi. |
| 🔁 **Reuse = khatra** | Ek hi password har jagah? Ek website leak hui to hackers wahi email + password baaki sites pe try karte hain (credential stuffing). |
| 🛡️ **Bachav** | Lamba **passphrase**, **password manager** (har site ka alag password), aur **2FA / OTP** on. |

**Interview me bolo:** "Password entropy length ke saath exponentially badhti hai. Server pe password bcrypt/argon2 jaise slow hash me store karo, aur users ke liye 2FA rakho."

**Demo:** koi bhi (nakli) password type karo — crack time ka rough estimate aur tips dikhenge. Sab kuch browser me hi chalta hai, kahin bheja nahi jaata. Apna asli password mat daalna!
