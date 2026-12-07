# Day 25 — Events + Form Validation

**Event = doorbell:** bell dabana **event** hai, darwaza kholna **handler**. User kuch kare (click, type, submit) → JavaScript kaam kare.

```js
// click event
btn.addEventListener("click", () => {
  likes.textContent = ++count;
});

// input event — har letter type karte hi chalega
name.addEventListener("input", (e) => {
  hi.textContent = "Hi " + e.target.value;
});
```

**Real example — signup form validation:**
```js
form.addEventListener("submit", (e) => {
  e.preventDefault();                 // page reload ruk gaya
  if (!email.value.includes("@")) {
    error.textContent = "Sahi email daalo";
    return;
  }
  success.textContent = "Account ban gaya!";
});
```

**Yaad rakho:** form submit hote hi page reload hota hai. `e.preventDefault()` nahi lagaya to sab data gayab!
