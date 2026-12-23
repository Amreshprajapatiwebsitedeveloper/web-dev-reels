// QR inspector — qrcode-generator library se asli QR banta hai, hum uska grid (1/0) dikhate hain
const $ = (s) => document.querySelector(s);
const cv = $("#cv"), ctx = cv.getContext("2d");
let qr, n, cellPx;

function isFinder(r, c) {                         // teen kono ke bade "position" squares (7x7)
  return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
}

function draw() {
  qr = qrcode(0, $("#ec").value);                 // 0 = size auto (version)
  qr.addData($("#txt").value || " ");
  qr.make();
  n = qr.getModuleCount();
  cellPx = cv.width / (n + 8);                    // 4 cell safed border (quiet zone) har taraf
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!qr.isDark(r, c)) continue;               // kaala = 1, safed = 0
    ctx.fillStyle = $("#finder").checked && isFinder(r, c) ? "#eb3446" : "#111";
    ctx.fillRect((c + 4) * cellPx, (r + 4) * cellPx, cellPx + 0.4, cellPx + 0.4);
  }
  const version = (n - 17) / 4;
  let ones = 0; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) ones += qr.isDark(r, c);
  $("#info").textContent = `Version ${version}  •  grid ${n}×${n} = ${n * n} cells  •  kaale (1): ${ones}  •  error correction: ${$("#ec").value}`;
}

cv.addEventListener("mousemove", (e) => {
  const b = cv.getBoundingClientRect();
  const c = Math.floor(((e.clientX - b.left) * (cv.width / b.width)) / cellPx) - 4;
  const r = Math.floor(((e.clientY - b.top) * (cv.height / b.height)) / cellPx) - 4;
  if (r < 0 || c < 0 || r >= n || c >= n) return ($("#cell").textContent = "cell: (border / quiet zone)");
  $("#cell").textContent = `cell (${r}, ${c}) = ${qr.isDark(r, c) ? "KAALA → 1" : "SAFED → 0"}${isFinder(r, c) ? "  • finder square" : ""}`;
});
["input", "change"].forEach((ev) => document.addEventListener(ev, (e) => { if (e.target !== cv) draw(); }));
draw();
