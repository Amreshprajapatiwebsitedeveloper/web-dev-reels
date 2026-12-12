// 3 JavaScript Tricks: Set dedupe, destructuring swap, ?? vs ||
const $ = (s) => document.querySelector(s);

// Trick 1 — duplicates hatao
$("#b1").addEventListener("click", () => {
  const arr = $("#arr").value.split(",").map((x) => x.trim()).filter(Boolean);
  const unique = [...new Set(arr)];
  $("#o1").textContent = `[${arr.join(", ")}]  ->  [${unique.join(", ")}]`;
});

// Trick 2 — swap bina temp ke
$("#b2").addEventListener("click", () => {
  let a = $("#a").value, b = $("#b").value;
  [a, b] = [b, a];                       // destructuring swap
  $("#a").value = a;
  $("#b").value = b;
  $("#o2").textContent = `Swap ho gaya!  a = ${a},  b = ${b}`;
});

// Trick 3 — ?? vs ||
const SPECIAL = { empty: "", null: null, undefined: undefined };
const parse = (v) => (v in SPECIAL ? SPECIAL[v] : Number(v));
const show = (v) => (v === "" ? '""' : String(v));

$("#b3").addEventListener("click", () => {
  const qty = parse($("#val").value);
  const withOr = qty || 10;
  const withNullish = qty ?? 10;
  const bug = withOr !== withNullish;
  $("#o3").innerHTML =
    `qty = ${show(qty)}<br>` +
    `<span class="${bug ? "bad" : ""}">qty || 10  ->  ${show(withOr)} ${bug ? "❌ bug" : ""}</span><br>` +
    `<span class="good">qty ?? 10  ->  ${show(withNullish)} ✅</span>`;
});
