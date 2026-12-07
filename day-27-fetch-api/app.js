// Fetch API + async/await — free Open-Meteo API (koi API key nahi chahiye)
const card = document.querySelector("#card");

const WEATHER = { 0: "Saaf aasmaan ☀️", 1: "Zyada tar saaf 🌤️", 2: "Thode baadal ⛅", 3: "Baadal ☁️",
  45: "Kohra 🌫️", 51: "Halki boondein 🌦️", 61: "Baarish 🌧️", 63: "Tez baarish 🌧️", 80: "Bauchhaar 🌦️", 95: "Toofan ⛈️" };

async function getWeather(city) {
  card.innerHTML = '<div class="spin"></div><p>await... data aa raha hai</p>';
  try {
    // 1) city -> latitude/longitude
    let res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    let geo = await res.json();
    if (!geo.results) throw new Error("City nahi mili");
    const { latitude, longitude, name, country } = geo.results[0];

    // 2) lat/lon -> mausam
    res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    let w = await res.json();
    const cw = w.current_weather;

    card.innerHTML = `
      <h2>${name}, ${country}</h2>
      <div class="temp">${Math.round(cw.temperature)}°C</div>
      <p>${WEATHER[cw.weathercode] || "Mausam code " + cw.weathercode}</p>
      <p>Hawa: ${cw.windspeed} km/h</p>`;
  } catch (err) {
    // internet fail / galat city
    card.innerHTML = `<p class="err">Error: ${err.message}. Internet ya city check karo!</p>`;
  }
}

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  getWeather(document.querySelector("#city").value.trim() || "Mumbai");
});

getWeather("Mumbai");
