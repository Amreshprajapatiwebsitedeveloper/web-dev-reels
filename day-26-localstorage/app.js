// localStorage = browser ki diary
// load: string -> array (pehli baar kuch nahi hai to [])
let todos = JSON.parse(localStorage.getItem("todos")) || [];

function save() {
  // save: array -> string
  localStorage.setItem("todos", JSON.stringify(todos));
  document.querySelector("#raw").textContent =
    'localStorage.getItem("todos")\n→ ' + localStorage.getItem("todos");
}

function render() {
  const list = document.querySelector("#list");
  list.innerHTML = "";
  todos.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");
    li.innerHTML = `<input type="checkbox" ${t.done ? "checked" : ""}><span>${t.text}</span><button>X</button>`;
    li.querySelector("input").addEventListener("change", () => { t.done = !t.done; save(); render(); });
    li.querySelector("button").addEventListener("click", () => { todos.splice(i, 1); save(); render(); });
    list.appendChild(li);
  });
  save();
}

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.querySelector("#task");
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = "";
  render();
});

document.querySelector("#clear").addEventListener("click", () => {
  todos = [];
  localStorage.removeItem("todos");
  render();
});

render();
