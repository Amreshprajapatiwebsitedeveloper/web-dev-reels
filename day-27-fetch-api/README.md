# Day 27 — Fetch API + async/await

**Online khana order:** order bheja (request) → wait kiya (await) → khana aaya (response). Server se data mangwana bhi bilkul aisa hi hai!

```js
async function getUser() {
  let res = await fetch(URL);       // request bhejo, ruko
  let data = await res.json();      // jawab ko JSON me badlo
  name.textContent = data.name;     // screen pe dikha do
}
```

- `fetch()` → server ko request bhejta hai
- `await` → "ruko, data aane do"
- jis function me `await` ho, wo `async` hona chahiye

**Real example — weather app** (free Open-Meteo API, koi key nahi):
```js
let res = await fetch(api + city);
let w = await res.json();
temp.textContent = w.temp + "°C";
```

**Yaad rakho:** internet fail bhi ho sakta hai — `try { } catch (err) { }` lagao aur user ko message dikhao.
