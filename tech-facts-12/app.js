// Disk simulator — delete karne par data nahi mitta, sirf index se entry hat-ti hai
const $ = (s) => document.querySelector(s);
const N = 32;
let blocks = Array(N).fill(null);        // har block me kya data hai (null = kabhi kuch nahi likha)
let free = Array(N).fill(true);          // file system ki nazar me block khaali hai?
let index = {};                          // file name -> blocks
const say = (m, c = "#ffc428") => { $("#msg").textContent = m; $("#msg").style.color = c; };

function draw() {
  $("#disk").innerHTML = "";
  blocks.forEach((data, i) => {
    const d = document.createElement("div");
    d.className = "b " + (!free[i] ? (data === "NEW" ? "newf" : "used") : data && data !== "NEW" ? "ghost" : "");
    d.textContent = data ? data : "";
    $("#disk").appendChild(d);
  });
  $("#index").innerHTML = Object.keys(index).length
    ? Object.entries(index).map(([f, b]) => `<li>${f} → blocks ${b.join(", ")}</li>`).join("")
    : "<li style='color:#80889c'>(khaali)</li>";
}

function write(name, label, count) {
  const spots = [];
  for (let i = 0; i < N && spots.length < count; i++) if (free[i]) spots.push(i);   // pehle khaali blocks
  spots.forEach((i) => { blocks[i] = label; free[i] = false; });
  index[name] = spots;
}

$("#save").onclick = () => { if (index["photo.jpg"]) return say("photo pehle se hai"); write("photo.jpg", "IMG", 6); say("📷 photo.jpg 6 blocks me save hui"); draw(); };
$("#del").onclick = () => {
  const b = index["photo.jpg"]; if (!b) return say("delete karne ko photo nahi hai");
  b.forEach((i) => (free[i] = true));    // sirf "khaali" mark kiya…
  delete index["photo.jpg"];             // …aur index se naam hataya. Data (blocks[i]) wahin hai!
  say("🗑️ Deleted — lekin peele outline wale blocks me data ABHI BHI hai"); draw();
};
$("#new").onclick = () => { write("notes" + Date.now() % 1000 + ".txt", "NEW", 3); say("📄 nayi file ne pehle 3 khaali blocks overwrite kiye"); draw(); };
$("#rec").onclick = () => {
  const found = blocks.map((d, i) => (free[i] && d === "IMG" ? i : -1)).filter((i) => i >= 0);
  if (!found.length) return say("🔍 kuch nahi mila — data overwrite ho chuka", "#eb3446");
  found.forEach((i) => (free[i] = false));
  index["photo_recovered.jpg"] = found;
  say(`🔍 Recovery software ko ${found.length}/6 IMG blocks mile — ${found.length === 6 ? "poori photo wapas!" : "photo aadhi-adhuri"}`, "#28d278"); draw();
};
$("#wipe").onclick = () => { blocks = blocks.map((d, i) => (free[i] ? null : d)); say("🧹 khaali blocks pe zero likh diye — ab recovery impossible", "#28d278"); draw(); };

write("notes.doc", "DOC", 2); draw(); say("Pehle 📷 photo save karo, phir delete → recover try karo");
