// Day 29 — JS Interview Trap: var vs let inside setTimeout
const out = document.querySelector("#out");
const why = document.querySelector("#why");
const buttons = document.querySelectorAll(".btn");

const print = (v) => { out.innerHTML += `<div>&gt; ${v}</div>`; };
const lock = (on) => buttons.forEach((b) => (b.disabled = on));

function runVar() {
  out.innerHTML = "<span class='muted'>// var loop... 1 sec wait</span>";
  why.textContent = "";
  lock(true);
  for (var i = 0; i < 3; i++) {
    setTimeout(() => print(i), 1000);   // sab ek hi i dekhte hain
  }
  setTimeout(() => {
    lock(false);
    why.innerHTML = "<b>3 3 3</b> — var ka sirf EK i hai. Loop pehle khatam (i = 3), callbacks baad me chale.";
  }, 1100);
}

function runLet() {
  out.innerHTML = "<span class='muted'>// let loop... 1 sec wait</span>";
  why.textContent = "";
  lock(true);
  for (let i = 0; i < 3; i++) {
    setTimeout(() => print(i), 1000);   // har round ka apna i (closure)
  }
  setTimeout(() => {
    lock(false);
    why.innerHTML = "<b>0 1 2</b> — let har round me naya i banata hai, har callback apna i yaad rakhta hai.";
  }, 1100);
}

document.querySelector("#runVar").addEventListener("click", runVar);
document.querySelector("#runLet").addEventListener("click", runLet);
