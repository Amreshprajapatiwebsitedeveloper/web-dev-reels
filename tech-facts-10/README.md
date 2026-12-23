# API kya hai? (Restaurant waiter wala example)

App me weather dekhte ho ya online khana order karte ho — ye data aata kahan se hai? Jawab: **API**.

| Restaurant | Software |
|---|---|
| 🧑 **Customer (aap)** | **App / website** — jo data maangta hai |
| 🛎️ **Waiter** | **API** — order (request) le jaata hai, khana (response) le aata hai |
| 🍳 **Kitchen** | **Server + database** — jahan asli kaam hota hai; aapko andar jaane ki zaroorat nahi |
| 📝 **Order** | **Request**: `GET /api/weather?city=Mumbai` |
| 🍛 **Khana** | **Response** — mostly **JSON**: `{"city":"Mumbai","temp":28}` |

**Kyun zaroori:** ek hi server ki API se **website, Android app aur iPhone app** teeno chal jaate hain. Payment (UPI), maps, login with Google — sab APIs hain.

**Interview me bolo:** "API ek contract hai jo batata hai kaunsi request bhejo aur kya response milega. REST API me HTTP methods (GET, POST, PUT, DELETE) aur JSON use hota hai."

**Demo:** city chuno aur "Request bhejo" — asli public weather API (Open-Meteo) ko request jaati hai, aur aap REQUEST, JSON RESPONSE aur app ka UI teeno dekh sakte ho.
