// Array = train ke dibbe — ginti 0 se shuru
let playlist = ["Chai Lofi", "Mumbai Nights", "Coding Beats"];

function render(newIndex) {
  const list = document.querySelector("#list");
  list.innerHTML = "";
  playlist.forEach((song, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>[${i}]</span> ${song}`;
    if (i === newIndex) li.classList.add("new");
    list.appendChild(li);
  });
  document.querySelector("#count").textContent = `length = ${playlist.length}`;
}

// push = naya gaana (naya dibba) end me jodo
document.querySelector("#add").addEventListener("click", () => {
  const input = document.querySelector("#song");
  const song = input.value.trim();
  if (song === "") return;
  playlist.push(song);
  input.value = "";
  render(playlist.length - 1);
});

const out = document.querySelector("#out");
document.querySelector("#first").addEventListener("click", () => {
  out.textContent = `playlist[0] = "${playlist[0]}"`;
});
document.querySelector("#last").addEventListener("click", () => {
  out.textContent = `playlist[${playlist.length - 1}] = "${playlist[playlist.length - 1]}"`;
});

render();
console.log(playlist.length); // F12 → Console
