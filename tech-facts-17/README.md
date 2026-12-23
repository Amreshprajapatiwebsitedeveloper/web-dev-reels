# Git — code ka time machine

Ek change kiya aur poori website toot gayi? Git use karte ho to **ek command me wapas**!

| | Kya hota hai |
|---|---|
| 📸 **Commit** | Har commit us waqt ke poore code ki **photo (snapshot)** hai — ek unique hash (jaise `a1f3c9e`) ke saath. |
| ⏪ **Wapas jao** | `git revert <commit>` change undo karta hai (naye commit se), `git checkout <commit>` purana code dekhne ke liye. |
| 🕵️ **History** | `git log` / `git blame` — kaunsa change **kisne, kab, kyun** kiya, sab dikhta hai. |
| 🌿 **Branch** | `git checkout -b feature` — naya feature **alag line** me banao, main code safe. Kaam ho gaya to `git merge`. |
| ☁️ **GitHub** | `git push` — code online **backup**, aur poori team Pull Requests se saath kaam karti hai. |

**Basic commands:** `git init` → `git add .` → `git commit -m "msg"` → `git push`

**Interview me bolo:** "Git distributed version control hai — har developer ke paas poori history hoti hai. Branching sasti hai, isliye feature branches + pull requests standard workflow hai."

**Demo:** commit karo, branch banao, merge karo aur revert karke dekho history kaise banti hai. (Mini simulator — asli git ka simplified model.)
