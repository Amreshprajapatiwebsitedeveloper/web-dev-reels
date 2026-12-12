// URL -> page journey (demo timings)
const steps = [...document.querySelectorAll("#steps li")];
const total = document.querySelector("#total");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

document.querySelector("#go").addEventListener("click", async () => {
  const url = document.querySelector("#url").value.trim() || "google.com";
  steps.forEach((li) => { li.classList.remove("on"); li.querySelector("em").textContent = ""; });
  total.textContent = `${url} khul raha hai...`;
  let sum = 0;
  for (const li of steps) {
    const ms = Number(li.dataset.ms);
    await wait(ms * 4);                 // thoda slow taaki aankh se dikhe
    sum += ms;
    li.classList.add("on");
    li.querySelector("em").textContent = `${ms} ms`;
  }
  total.textContent = `Total ≈ ${sum} ms  (< 1 second!)`;
});
