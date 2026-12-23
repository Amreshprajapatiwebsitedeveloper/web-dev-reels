// XSS lab — comment ek SANDBOX iframe me render hota hai, taaki asli page safe rahe.
// "steal()" sirf ek nakli function hai jo parent page ko message bhejta hai — koi asli cookie kahin nahi jaati.
const $ = (s) => document.querySelector(s);

function render(mode, text) {
  const page = `<!doctype html><body style="font:15px system-ui;padding:12px">
    <p><b>riya:</b> Bahut badhiya post!</p>
    <p><b>anon_user:</b> <span id="c"></span></p>
    <script>
      try { document.cookie = "session=a7f3c9e1"; } catch (e) {}  // nakli login cookie (sandbox me cookie band hoti hai)
      function steal(){ parent.postMessage("cookie mili: session=a7f3c9e1", "*"); }
      const text = ${JSON.stringify(text).replace(/</g, "\\u003c")};   // "<" escape, taaki closing script tag page na tode
      ${mode === "bad"
        ? `document.getElementById("c").innerHTML = text;   // ❌ text HTML ban jaata hai`
        : `document.getElementById("c").textContent = text; // ✅ text sirf text rehta hai`}
    <\/script></body>`;
  $("#box").srcdoc = page;
}

window.addEventListener("message", (e) => {
  if (e.source !== $("#box").contentWindow) return;
  $("#log").innerHTML = "";
  const li = document.createElement("li");
  li.textContent = "🚨 " + e.data + "  ← XSS chal gaya!";            // yahan bhi textContent :)
  $("#log").appendChild(li);
});

document.querySelectorAll("button[data-m]").forEach((b) =>
  b.addEventListener("click", () => {
    $("#log").innerHTML = "<li style='color:#28d278'>(abhi kuch nahi mila)</li>";
    render(b.dataset.m, $("#msg").value);
  })
);
render("safe", $("#msg").value);
