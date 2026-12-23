# Authenticator app bina internet sahi OTP kaise banata hai? (TOTP)

Na SMS, na internet — phir bhi phone ka code server se perfect match! Iska raaz hai **TOTP (Time-based One-Time Password)**.

| Step | Kya hota hai |
|---|---|
| 1. **QR scan** | Server aur aapka phone ek **secret key** share karte hain (QR code ke andar). Bas **ek baar**. |
| 2. **Ghadi** | Dono ke paas same time hai. Har **30 second** ek naya "time step" banta hai: `floor(unix_time / 30)`. |
| 3. **Formula** | `HMAC-SHA1(secret, time_step)` → 6 digit code. Phone aur server dono **alag-alag** yahi calculate karte hain. |
| 4. **Match** | Dono code same → aap andar. Server thoda aage-peeche (±1 step) bhi check karta hai, ghadi ke chhote farak ke liye. |
| 🛡️ **Kyun safe** | Code har 30 sec badalta hai, isliye chori hua code jaldi bekaar. Lekin **QR code / secret / backup codes** kisi ko mat dikhao — unse koi bhi aapke codes bana sakta hai. |

**Interview me bolo:** "TOTP = HMAC(shared secret, current time / 30), RFC 6238. Offline kaam karta hai kyunki dono side same secret aur synced clock use karte hain."

**Demo:** live TOTP — phone aur server dono ek hi secret + time se code banate hain aur har 30 second badalte hain. (Demo secret — apna asli secret mat daalna.)
