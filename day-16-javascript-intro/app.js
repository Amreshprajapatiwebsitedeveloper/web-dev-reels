// ===== Demo 1: button ka text badlo =====
const btn = document.querySelector("#btn");   // 1) button pakdo

btn.addEventListener("click", () => {         // 2) click suno
  btn.textContent = "Clicked!";               // 3) text badlo
  btn.classList.add("done");
});

// ===== Real example: Clinic appointment =====
const book = document.querySelector("#book");
const msg = document.querySelector("#msg");

book.addEventListener("click", () => {
  const name = document.querySelector("#name").value.trim();
  const date = document.querySelector("#date").value;

  // data check
  if (!name || !date) {
    msg.textContent = "Please naam aur date dono bharo.";
    msg.className = "msg error";
    return;
  }

  // bina page reload ke message
  msg.textContent = `✓ ${name}, aapki appointment request mil gayi!`;
  msg.className = "msg";
  book.textContent = "Booked!";
  book.classList.add("done");

  console.log("Appointment:", name, date);    // F12 → Console me dikhega
});
