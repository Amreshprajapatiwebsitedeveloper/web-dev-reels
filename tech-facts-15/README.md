# Passkeys — password ka end?

Password yaad rakhne ka jhanjhat khatam! **Passkey** — Google, Apple aur Microsoft sab support karte hain.

| | Kya hota hai |
|---|---|
| 🔑 **Do keys** | Passkey banate hi ek **key-pair** banta hai: **private key** sirf aapke phone / laptop me (secure chip), **public key** website ke paas. |
| 🎯 **Challenge** | Login pe website ek random **challenge** bhejti hai. |
| 👆 **Unlock + sign** | Phone fingerprint / face / PIN se unlock hota hai, aur private key challenge pe **digital signature** karti hai. |
| ✅ **Verify** | Website public key se signature check karti hai — sahi to aap andar. **Password kabhi network pe gaya hi nahi.** |
| 🛡️ **Kyun safe** | Website leak ho to sirf public key milti hai (bekaar). Passkey **domain se bandhi** hoti hai, isliye **nakli (phishing) site pe kaam hi nahi karti**. |

**Interview me bolo:** "Passkeys WebAuthn/FIDO2 par based hain — public-key cryptography, origin-bound credentials, aur device par user verification. Phishing-resistant aur server pe koi shared secret nahi."

**Demo:** asli Web Crypto (ECDSA P-256) se key-pair banao, login karo, aur nakli domain pe try karke dekho. (WebAuthn ka simplified model — sirf samajhne ke liye.)
