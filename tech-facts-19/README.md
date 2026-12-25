# HTTPS ka taala 🔒 — matlab website safe hai?

Browser me chhota sa taala dekha hai? Zyaadatar log sochte hain taala = safe website. Sach thoda alag hai!

| | Kya hota hai |
|---|---|
| 🔒 **Taala = HTTPS** | Browser aur website ke beech jo bhi data jaata hai (password, card, chat) wo **encrypt** hota hai (TLS). |
| 📡 **Bina HTTPS** | Same WiFi (cafe, station) pe baitha hacker packet padh ke `password=...` **saaf saaf** dekh sakta hai. |
| 🧩 **HTTPS ke saath** | Hacker ko sirf random **kachra** (ciphertext) dikhta hai — key ke bina bekaar. |
| 📜 **SSL/TLS certificate** | Prove karta hai ki aap **usi domain** se baat kar rahe ho jo address bar me hai (koi beech me nahi). |
| ⚠️ **Dhyan** | Nakli website bhi **free** certificate (jaise Let's Encrypt) le sakti hai. Taala sirf **connection** safe karta hai, website ko **imaandaar** nahi banata — spelling check karo! |

**Yaad rakho:** taala matlab **encrypted**, safe nahi.

**Interview me bolo:** "HTTPS = HTTP over TLS. TLS handshake me certificate se server ki identity verify hoti hai aur ek shared session key banti hai, jisse data confidentiality aur integrity milti hai. Ye server ki trustworthiness guarantee nahi karta."

**Demo:** login data ko `http://` aur `https://` se bhejo aur dekho WiFi hacker ko kya dikhta hai (asli AES-GCM encryption, browser ka Web Crypto). Phir koi bhi URL daalo — taala hai ya nahi, aur domain asli hai ya lookalike.
