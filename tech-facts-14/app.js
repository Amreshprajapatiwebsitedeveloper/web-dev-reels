// Year 2038 problem — Unix time ko 32-bit signed integer me rakhne ki limit
const $ = (s) => document.querySelector(s);
const MAX32 = 2147483647;                         // 2^31 - 1  (~214 crore)

function bits32(n) {                             // 32-bit two's complement binary
  return (n >>> 0).toString(2).padStart(32, "0");
}

function tick() {
  const now = Math.floor(Date.now() / 1000);
  $("#now").textContent = now.toLocaleString("en-IN");
  $("#bits").textContent = "32-bit: " + bits32(now);
  let s = MAX32 - now;
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  const yrs = (d / 365.2425).toFixed(1);
  $("#left").textContent = `${d.toLocaleString("en-IN")} din ${h}h ${m}m ${s}s  (~${yrs} saal)`;
}

$("#sim32").onclick = () => {
  const box = new Int32Array(1);                  // asli 32-bit signed integer
  box[0] = MAX32;
  const before = box[0];
  box[0] = box[0] + 1;                            // +1 second -> OVERFLOW!
  $("#out").textContent =
    `pehle:  ${before}  -> ${new Date(before * 1000).toUTCString()}\n` +
    `+1 sec: ${box[0]}  -> ${new Date(box[0] * 1000).toUTCString()}\n` +
    `binary: ${bits32(before)}\n     -> ${bits32(box[0])}\n` +
    `🚨 Number palat ke NEGATIVE ho gaya — ghadi 1901 me pahunch gayi!`;
};

$("#sim64").onclick = () => {
  const box = new BigInt64Array(1);               // 64-bit signed integer
  box[0] = BigInt(MAX32) + 1n;
  $("#out").textContent =
    `64-bit: ${box[0]}  -> ${new Date(Number(box[0]) * 1000).toUTCString()}\n` +
    `✅ Koi problem nahi — 64-bit time lagbhag 292 arab saal tak chalega.`;
};

tick(); setInterval(tick, 1000);
