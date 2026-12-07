// Event = doorbell. addEventListener("event", handler)

// 1) click
let count = 0;
document.querySelector("#like").addEventListener("click", () => {
  document.querySelector("#likes").textContent = ++count;
});

// 2) input — har letter pe chalega
document.querySelector("#name").addEventListener("input", (e) => {
  document.querySelector("#hi").textContent = "Hi " + e.target.value;
});

// 3) submit + validation
const form = document.querySelector("#signup");
const email = document.querySelector("#email");
const pass = document.querySelector("#pass");

function check(input, errEl, ok, msg) {
  input.classList.toggle("bad", !ok);
  input.classList.toggle("good", ok);
  errEl.textContent = ok ? "" : msg;
  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault(); // page reload ruk gaya — data safe!
  const okEmail = check(email, document.querySelector("#emailErr"),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value), "Sahi email daalo (@ missing?)");
  const okPass = check(pass, document.querySelector("#passErr"),
    pass.value.length >= 6, "Password kam se kam 6 letter ka ho");
  document.querySelector("#success").textContent =
    okEmail && okPass ? "Account ban gaya! ✅" : "";
});
