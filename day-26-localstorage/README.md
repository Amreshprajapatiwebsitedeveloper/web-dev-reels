# Day 26 — localStorage (Browser ki Diary)

**Whiteboard vs Diary:** variable = whiteboard (page refresh pe mit jaata hai). `localStorage` = diary (page band karo, laptop band karo — data wahi rahega).

```js
localStorage.setItem("name", "Riya");     // rakho
let n = localStorage.getItem("name");     // nikalo → "Riya"
localStorage.removeItem("name");          // hatao
```

**Real example — to-do list jo refresh ke baad bhi rahe:**
```js
// save (array → string)
localStorage.setItem("todos", JSON.stringify(todos));

// load (string → array)
let todos = JSON.parse(localStorage.getItem("todos")) || [];
```

**Yaad rakho:** localStorage me password ya personal data kabhi mat rakhna — ye safe locker nahi hai!
