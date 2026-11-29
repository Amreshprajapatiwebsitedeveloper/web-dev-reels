# Day 16 — JavaScript kya hai?

**HTML = body (dhaancha) • CSS = kapde (sundar) • JavaScript = dimaag (kaam karna)**

JavaScript se website click sunti hai, data check karti hai, aur page badalti hai — bina reload ke.

```html
<button id="btn">Click Me</button>

<!-- script hamesha BODY ke END me -->
<script src="app.js"></script>
</body>
```

```js
// app.js
const btn = document.querySelector("#btn");   // button pakdo

btn.addEventListener("click", () => {         // click suno
  btn.textContent = "Clicked!";               // text badlo
});
```

**Real example (clinic website):** "Book Appointment" click → turant message "Appointment request mil gayi!" — bina page reload.

**Yaad rakho:** `<script>` body ke end me (pehle HTML load ho). Galti dekhni ho to **F12 → Console**.
