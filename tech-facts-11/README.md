# UPI payment 2 second me kaise ho jaata hai?

QR scan kiya, PIN daala… aur 2 second me paise pahunch gaye! Beech me kya hua?

| Step | Kya hota hai |
|---|---|
| 1. **UPI app** | App (PhonePe, GPay, Paytm, BHIM…) request **seedha bank ko nahi**, **NPCI** ko bhejta hai. |
| 2. **NPCI = traffic police** | NPCI (National Payments Corporation of India) ka UPI switch dekhta hai ki UPI ID (jaise `shop@okbank`) **kis bank** ki hai. |
| 3. **Debit** | Aapke bank ko message: PIN check karo, **paise kaato**. |
| 4. **Credit** | Saamne wale ke bank ko message: **paise jodo**. Sab kuch real-time, ~2 second me. |
| 🔐 **UPI PIN** | Phone pe **encrypt** hokar sirf aapke bank tak jaata hai — UPI app ko bhi pata nahi chalta. |
| 🚨 **Fraud alert** | Paise **lene** ke liye PIN **kabhi nahi** lagta. "Receive karne ke liye PIN daalo" = FRAUD (collect request scam). |

**Interview me bolo:** "UPI me app (PSP) request NPCI ke UPI switch ko bhejta hai, NPCI VPA ko bank se resolve karke remitter bank se debit aur beneficiary bank me credit karwata hai; PIN end-to-end encrypted rehta hai."

**Demo:** nakli balance ke saath pay karke har step ka safar dekho, aur "receive" wala fraud request bhi try karo. (Asli UPI nahi — koi asli PIN mat daalna.)
