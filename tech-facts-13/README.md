# Website down kaise hoti hai? (DDoS)

Sale shuru hui… aur website hi band! Kabhi kabhi ye asli bheed hoti hai, aur kabhi **DDoS attack**.

| | Kya hota hai |
|---|---|
| 🏪 **Server ki limit** | Ek server ek time pe limited requests hi sambhal sakta hai — jaise dukaan me **ek hi counter**. |
| 🤖 **DDoS** | *Distributed Denial of Service*: hacker hazaaron **hacked computers / IoT devices (botnet)** se ek saath **fake requests** bhejta hai. |
| 🚫 **Result** | Counter pe nakli bheed → **asli customer andar nahi aa paate** → "503 Service Unavailable" / website down. |
| 🛡️ **Bachav** | **CDN + firewall / WAF** (Cloudflare, AWS Shield) fake traffic edge pe hi rokte hain; **rate limiting** har IP/user ki speed fix karti hai; **load balancer + auto-scaling** traffic kai servers me baant-te hain. |

**Yaad rakho:** DDoS me usually **data chori nahi hota** — website ko bheed se **band** kiya jaata hai.

**Interview me bolo:** "DoS ek source se hota hai, DDoS bahut saare distributed sources se. Mitigation: CDN/WAF, rate limiting, autoscaling aur traffic filtering."

**Demo:** asli users aur botnet traffic badhao, phir firewall, rate limiting aur load balancer on karke dekho website kaise bachti hai. (Simple maths model — sirf samajhne ke liye.)
