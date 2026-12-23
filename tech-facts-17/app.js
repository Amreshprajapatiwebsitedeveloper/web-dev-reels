// Mini Git simulator — commits, branches, merge, revert (asli git ka simplified model)
const $ = (s) => document.querySelector(s);
const hash = () => Math.random().toString(16).slice(2, 9);
const commits = {};                        // id -> { msg, parents, branch }
const branches = { main: null };           // branch -> latest commit id
let HEAD = "main";
const say = (m, c = "#28d278") => { $("#info").textContent = m; $("#info").style.color = c; };

function commit(msg, parents) {
  const id = hash();
  commits[id] = { msg, parents: parents ?? (branches[HEAD] ? [branches[HEAD]] : []), branch: HEAD };
  branches[HEAD] = id;                     // branch aage badhi
  return id;
}

function draw() {
  const lines = []; const seen = new Set();
  const walk = (id, depth) => {
    if (!id || seen.has(id)) return; seen.add(id);
    const c = commits[id];
    const tags = Object.entries(branches).filter(([, v]) => v === id).map(([b]) => (b === HEAD ? `HEAD -> ${b}` : b));
    lines.push(`${"  ".repeat(depth)}* ${id}  ${c.msg}${tags.length ? "  (" + tags.join(", ") + ")" : ""}`);
    c.parents.forEach((p, i) => walk(p, depth + i));
  };
  Object.values(branches).forEach((id) => walk(id, 0));
  $("#log").textContent = lines.join("\n") || "(koi commit nahi)";
}

$("#commit").onclick = () => { const id = commit($("#msg").value || "update"); say(`📸 [${HEAD} ${id}] commit = code ki photo save`); draw(); };
$("#branch").onclick = () => { branches.feature = branches[HEAD]; HEAD = "feature"; say("🌿 nayi branch 'feature' — main code safe rehta hai", "#a07cff"); draw(); };
$("#main").onclick = () => { HEAD = "main"; say("↩️ wapas main branch pe"); draw(); };
$("#merge").onclick = () => {
  if (!branches.feature || HEAD !== "main") return say("pehle feature branch banao aur main pe aao", "#ffc428");
  const id = commit("Merge branch 'feature'", [branches.main, branches.feature]);
  say(`🔀 merge ho gaya (${id}) — feature ab main me`, "#a07cff"); draw();
};
$("#revert").onclick = () => {
  const last = branches[HEAD]; if (!last) return say("revert karne ko commit nahi", "#ffc428");
  const id = commit(`Revert "${commits[last].msg}"`);
  say(`⏪ ${last} ka change undo — naye commit ${id} se (history safe!)`, "#eb3446"); draw();
};

commit("pehla commit: index.html"); commit("login page"); draw(); say("Message likho aur git commit dabao");
