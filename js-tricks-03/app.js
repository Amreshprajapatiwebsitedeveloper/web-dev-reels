// 3 JavaScript Tricks: console.table, Array.from range, 0.1 + 0.2 floating point
const $ = (s) => document.querySelector(s);

// Trick 1 — console.table
const users = [
  { name: "Riya", city: "Mumbai", age: 22 },
  { name: "Aman", city: "Delhi", age: 25 },
  { name: "Sara", city: "Pune", age: 21 },
];
$("#b1").addEventListener("click", () => {
  console.table(users);                       // F12 -> Console
  const cols = Object.keys(users[0]);
  $("#o1").innerHTML =
    `<table><tr><th>(index)</th>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>` +
    users.map((u, i) => `<tr><td>${i}</td>${cols.map((c) => `<td>${u[c]}</td>`).join("")}</tr>`).join("") +
    "</table>";
});

// Trick 2 — range in one line
$("#b2").addEventListener("click", () => {
  const n = Math.min(50, Math.max(0, Number($("#len").value) || 0));
  const arr = Array.from({ length: n }, (_, i) => i + 1);
  $("#o2").textContent = `[${arr.join(", ")}]`;
});

// Trick 3 — floating point
$("#b3").addEventListener("click", () => {
  const a = Number($("#a").value), b = Number($("#b").value);
  const sum = a + b;
  const expected = Number((a + b).toFixed(10));
  const strictEqual = sum === expected;
  $("#o3").innerHTML =
    `${a} + ${b} = <b>${sum}</b><br>` +
    `<span class="${strictEqual ? "good" : "bad"}">=== ${expected}  ->  ${strictEqual}</span><br>` +
    `<span class="good">toFixed(2)  ->  "${sum.toFixed(2)}"</span><br>` +
    `<span class="good">EPSILON check  ->  ${Math.abs(sum - expected) < Number.EPSILON}</span>`;
});
