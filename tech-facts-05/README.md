# Nakli (phishing) link 5 second me kaise pehchane?

"Aapka bank account block ho gaya hai, abhi is link pe click karo" — ek click aur account khaali. In 3 rules se nakli link pakdo:

| Rule | Kya dekhna hai |
|---|---|
| 1. **Right se left padho** | Asli website pehle `/` se theek pehle wala aakhri hissa hai. `yourbank.in.kyc-update.xyz/login` me asli site **kyc-update.xyz** hai, bank nahi! |
| 2. **Spelling dekho** | `g00gle.com`, `amaz0n.in` — O ki jagah 0 (zero). Dikhne me same, website alag. |
| 3. **Taala = safe nahi** | HTTPS ka matlab sirf connection encrypted hai. Nakli site ke paas bhi taala (SSL) hota hai. |
| 🛡️ **Kya karein** | SMS / WhatsApp ke link pe click mat karo, website ka naam **khud type karo**, aur **OTP kabhi kisi ko mat do**. |

**Bonus red flags:** `.xyz / .top` jaisi ajeeb ending, link me `@`, `xn--` (punycode lookalike letters), aur "URGENT / 24 ghante me band" jaisa dar dikhana.

**Interview me bolo:** "Hostname ko right se left padho — registrable domain (eTLD+1) hi asli owner batata hai. HTTPS sirf transport encryption hai, identity guarantee nahi."

**Demo:** koi bhi link paste karo — Link Checker asli domain highlight karega aur red flags dikhayega. (Sirf seekhne ke liye — real security tool nahi.)
