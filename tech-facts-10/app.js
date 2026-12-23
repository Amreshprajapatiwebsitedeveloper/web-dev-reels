// API demo — Open-Meteo ki free weather API (koi API key nahi chahiye)
// App (aap) -> REQUEST -> API (waiter) -> server (kitchen) -> RESPONSE (JSON) -> App UI
const $ = (s) => document.querySelector(s);

async function order() {
  const [lat, lon] = $("#city").value.split(",");
  const name = $("#city").selectedOptions[0].text;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`;
  $("#req").textContent = `GET ${url}`;
  $("#res").textContent = "⏳ waiter kitchen gaya hai...";
  $("#ui").textContent = "—";
  try {
    const r = await fetch(url);                         // 1) request bhejo
    const data = await r.json();                        // 2) JSON response padho
    $("#res").textContent = JSON.stringify(data.current, null, 2);
    const c = data.current;                             // 3) data se UI banao
    $("#ui").textContent = `${name}: ${c.temperature_2m}°C, hawa ${c.wind_speed_10m} km/h`;
  } catch (e) {
    $("#res").textContent = "❌ Request fail (internet / API band?) — " + e.message;
  }
}

$("#go").addEventListener("click", order);
order();
