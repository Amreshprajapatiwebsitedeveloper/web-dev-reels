# Website update ki, phir bhi purana kyun dikhta hai? (Browser cache)

Galti code ki nahi — **cache** ki hai!

| | Kya hota hai |
|---|---|
| 📦 **Cache** | Browser images, CSS aur JavaScript ko **apne paas save** kar leta hai, taaki har baar download na karna pade. |
| ⚡ **Fayda** | Agli baar page kholo to file **cache se** aati hai — server tak jaana hi nahi padta, website **fast**. |
| 😵 **Problem** | Server pe nayi file aa gayi, lekin browser abhi bhi **purani cached file** dikha raha hai (jab tak `Cache-Control: max-age` khatam nahi hota). |
| 🔧 **User fix** | **Ctrl + Shift + R** (Mac: Cmd + Shift + R) = hard refresh, cache bypass. Ya DevTools me "Disable cache". |
| 🏷️ **Developer fix** | File naam me **version / hash**: `style.v2.css` ya `app.3f9a1c.js` (cache busting). Naya naam = naya URL = browser nayi file leta hai. Vite / Webpack ye khud karte hain. |

**Interview me bolo:** "Static assets ko long max-age ke saath cache karo aur content hash wale filenames se cache-bust karo; HTML ko short cache ya no-cache rakho."

**Demo:** page load karo, server pe v2 deploy karo, phir normal reload vs hard refresh vs versioned file naam try karo.
