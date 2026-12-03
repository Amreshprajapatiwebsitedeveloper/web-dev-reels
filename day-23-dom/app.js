// DOM = page ka remote: pehle PAKDO, phir BADLO
const heading = document.querySelector("#title");

// textContent badlo
document.querySelector("#setText").addEventListener("click", () => {
  const val = document.querySelector("#newText").value.trim();
  heading.textContent = val || "Hello Mumbai";
});

// style.color badlo
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    heading.style.color = chip.dataset.color;
  });
});

// Dark mode: ek line — classList.toggle
const themeBtn = document.querySelector("#theme");
themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// querySelector (sirf pehla) vs querySelectorAll (saare)
function clear() {
  document.querySelectorAll("li").forEach((li) => li.classList.remove("hit"));
}
document.querySelector("#one").addEventListener("click", () => {
  clear();
  document.querySelector("li").classList.add("hit");
});
document.querySelector("#all").addEventListener("click", () => {
  clear();
  document.querySelectorAll("li").forEach((li) => li.classList.add("hit"));
});

console.log(heading); // F12 → Console
