# Day 23 — DOM (Document Object Model)

**DOM = TV ka remote:** button dabao, channel badal jaata hai — TV ko chhuye bina! JavaScript bhi webpage ka remote hai: pehle element ko **pakdo**, phir jo chaho **badlo**.

```js
let heading = document.querySelector("h1");  // 1. pakdo

heading.textContent = "Hello Mumbai";         // 2. text badlo
heading.style.color = "pink";                 // 3. color badlo
```

**Real example (dark mode button):**
```js
document.querySelector("#theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
```

**Yaad rakho:** `querySelector` sirf **pehla** matching element deta hai. Saare chahiye? `querySelectorAll("li")`.
