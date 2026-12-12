// Day 30 — Event Loop: sync -> microtask (Promise) -> macrotask (setTimeout)
const out = document.querySelector("#out");
const result = document.querySelector("#result");
const runBtn = document.querySelector("#run");
const lanes = { sync: "#l-sync", micro: "#l-micro", macro: "#l-macro" };

const log = (n, lane) => {
  if (out.querySelector(".muted")) out.textContent = "";
  out.textContent += n + " ";
  document.querySelector(lanes[lane]).textContent += n;
};

runBtn.addEventListener("click", () => {
  out.innerHTML = "<span class='muted'>// running...</span>";
  Object.values(lanes).forEach((s) => (document.querySelector(s).textContent = ""));
  result.textContent = "";
  runBtn.disabled = true;

  // ----- wahi interview wala code -----
  log(1, "sync");
  setTimeout(() => log(2, "macro"), 0);              // macrotask queue
  Promise.resolve().then(() => log(3, "micro"));     // microtask queue (VIP)
  log(4, "sync");
  // ------------------------------------

  setTimeout(() => {
    const guess = document.querySelector("#guess").value.replace(/\D/g, "");
    const actual = out.textContent.replace(/\D/g, "");   // "1432"
    result.innerHTML = guess
      ? (guess === actual ? "✅ Sahi! Aap event loop samajh gaye." : `❌ Aapka guess ${guess.split("").join(" ")} tha — sahi hai 1 4 3 2.`)
      : "Sahi order: 1 4 3 2 — sync → microtask → macrotask.";
    runBtn.disabled = false;
  }, 50);
});
