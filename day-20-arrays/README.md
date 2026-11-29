# Day 20 — Arrays

**Array = train:** aage engine, peeche line se dibbe — aur har dibbe ka number. Ek variable me bahut saari values.

```js
let fruits = ["Aam", "Kela", "Seb"];

fruits[0];             // "Aam"   ← ginti 0 se shuru!
fruits[2];             // "Seb"
fruits.push("Angoor"); // naya dibba jud gaya
fruits.length;         // 4
```

**Real example (music app playlist):**
```js
let playlist = ["Chai Lofi", "Mumbai Nights", "Coding Beats"];
playlist.push("Monsoon Vibes");
playlist.length;   // 4
```

**Yaad rakho:** ginti **0** se shuru hoti hai. Last item chahiye? `arr[arr.length - 1]`
