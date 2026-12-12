# google.com type karte hi 1 second me kya hota hai?

Ye sawal web developer interviews me bahut poocha jaata hai. Jawab 5 steps me:

| Step | Kya hota hai | Ek line me |
|---|---|---|
| 1. **DNS** | Browser poochta hai "google.com kahan hai?" | Naam → IP address (jaise `142.250.183.14`) |
| 2. **Connection** | Browser us IP wale server se juDta hai (TCP) | Server se line jodi |
| 3. **HTTPS (TLS)** | Encryption ka "taala" lagta hai | Beech me koi data padh nahi sakta |
| 4. **Request / Response** | Browser bhejta hai `GET /`, server bhejta hai HTML, CSS, JS | Page ka saamaan aaya |
| 5. **Render** | HTML → structure, CSS → design, JS → interactivity | Page screen pe dikha |

**DNS = internet ki phone book.** Insaan naam yaad rakhte hain, computer number (IP).

**Interview me bolo:** "DNS lookup → TCP connection → TLS handshake → HTTP request/response → browser rendering (DOM + CSSOM → render tree → paint)."

**Khud dekho:** browser me F12 → **Network** tab kholo → koi bhi website reload karo. Har request, uska time aur size dikhega.
