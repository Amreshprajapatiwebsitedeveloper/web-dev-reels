# QR code itna data kaise chhupata hai?

Ek chhota sa kaala-safed square — scan karte hi website, UPI ya WiFi!

| | Kya hota hai |
|---|---|
| 🔳 **Grid** | QR code ek grid hai (21×21 se 177×177 tak). Har chhota square ek **bit**: **kaala = 1, safed = 0**. |
| 📍 **Finder squares** | **Teen kono** pe bade squares — camera inse samajhta hai code **kahan** hai, kitna bada hai aur **kis taraf ghooma** hai. |
| 🩹 **Error correction** | Reed–Solomon code: level L/M/Q/H — **H me ~30% hissa kharab** ho to bhi scan. Isliye beech me **logo** lag jaata hai. |
| 🔗 **Andar kya** | Sirf text / link / data (jaise `upi://pay?...` ya `WIFI:S:...`). QR khud kuch "karta" nahi. |
| ⚠️ **Dhyan** | Anjaan QR scan karke payment ya login mat karo — nakli QR aapko phishing site pe le ja sakta hai. |

**QR = Quick Response** — 1994 me Japan ki company Denso Wave ne car parts track karne ke liye banaya.

**Interview me bolo:** "QR ek 2D matrix barcode hai — finder patterns orientation ke liye, aur Reed-Solomon error correction se damage ke baad bhi data recover hota hai."

**Demo:** apna text daalo, error correction level badlo, finder squares highlight karo aur kisi bhi cell pe hover karke uska 1/0 dekho.
