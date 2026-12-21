// SQL Injection simulator — asli database nahi, sirf samajhne ke liye ek chhota sa nakli "WHERE" evaluator
const $ = (s) => document.querySelector(s);
const users = [
  { name: "admin", pass: "S3cret!Admin" },   // row #1 — aksar admin hi pehla hota hai
  { name: "riya", pass: "chai-tiger-pencil-moon" },
];

// ---- KAMZOR: input ko seedha query string me jodna ----
function vulnerableLogin(u, p) {
  const sql = `SELECT * FROM users\nWHERE name = '${u}' AND pass = '${p}'`;
  // Nakli evaluator: SQL ka AND, OR se pehle chalta hai -> (A AND B) OR C
  const where = sql.split("WHERE ")[1];
  const row = users.find((r) => evalWhere(where, r));
  return { sql, row };
}

function evalWhere(where, r) {
  return where.split(/\s+OR\s+/i).some((part) =>            // OR ke parts me se koi ek true?
    part.split(/\s+AND\s+/i).every((cond) => {               // AND ke saare conditions true?
      const m = cond.trim().match(/^'?(\w*)'?\s*=\s*'?(.*?)'?$/);
      if (!m) return false;
      const [, a, b] = m;
      const val = (x) => (x === "name" ? r.name : x === "pass" ? r.pass : x);
      return val(a) === val(b);                              // '1'='1' -> hamesha true!
    })
  );
}

// ---- SAFE: prepared statement — input sirf DATA hai, code nahi ----
function safeLogin(u, p) {
  const sql = `SELECT * FROM users\nWHERE name = ? AND pass = ?\n-- params: [${JSON.stringify(u)}, ${JSON.stringify(p)}]`;
  const row = users.find((r) => r.name === u && r.pass === p);   // values ko as-is compare
  return { sql, row };
}

$("#go").addEventListener("click", () => {
  const u = $("#user").value, p = $("#pass").value;
  const safe = document.querySelector("input[name=mode]:checked").value === "safe";
  const { sql, row } = safe ? safeLogin(u, p) : vulnerableLogin(u, p);
  $("#sql").textContent = sql;
  const injected = row && !(row.name === u && row.pass === p);   // sahi password ke bina andar?
  $("#res").className = "big " + (injected ? "bad" : "ok");
  $("#res").textContent = !row ? "❌ Galat username / password — login fail"
    : injected ? `🚨 Welcome, ${row.name}! — bina sahi password ke andar (SQL injection!)`
    : `✅ Welcome, ${row.name}! (sahi password)`;
});
$("#go").click();
