// Browser cache simulator — Cache-Control: max-age jaisa behaviour, sirf samajhne ke liye
const $ = (s) => document.querySelector(s);
const server = { "style.css": "v1" };     // server pe kya hai
const cache = {};                          // browser ka cache: url -> version
const show = (v, how, ms) => {
  $("#page").className = "page " + v;
  $("#page").textContent = v === "v2" ? "✨ NEW DESIGN (v2)" : "old design (v1)";
  $("#log").textContent = `${how}  •  ${ms} ms`;
};
const srv = () => ($("#srv").textContent = "style.css = " + server["style.css"]);

function get(url, { bypass = false } = {}) {
  if (!bypass && cache[url]) return show(cache[url], `📦 cache se mila (${url}) — server se poocha hi nahi`, 4);
  const v = url.includes(".v2.") ? server["style.css"] : server[url];   // versioned naam = naya URL
  cache[url] = v;
  show(v, `🌐 server se download (${url})${bypass ? " — cache ignore kiya" : ""}`, 320);
}

$("#load").onclick = () => get("style.css");                   // normal reload: cache valid hai to wahi
$("#hard").onclick = () => get("style.css", { bypass: true }); // hard refresh: cache bypass
$("#ver").onclick = () => get("style.v2.css");                 // naya file naam: cache me hai hi nahi
$("#deploy").onclick = () => { server["style.css"] = "v2"; srv(); $("#log").textContent = "🚀 server updated — browser ko abhi pata nahi!"; };
srv();
