// Object = ID card: har value ke saath ek label (key)
let profile = {
  username: "riya.codes",
  followers: 1200,
  verified: true
};

function render() {
  // dot (.) se value nikalo
  document.querySelector("#avatar").textContent = profile.username[0].toUpperCase();
  document.querySelector("#username").innerHTML =
    "@" + profile.username + (profile.verified ? '<span class="tick">✓</span>' : "");
  document.querySelector("#followers").textContent = profile.followers.toLocaleString("en-IN");
  document.querySelector("#code").textContent = "let profile = " + JSON.stringify(profile, null, 2) + ";";
}

// Follow dabao -> followers ki value badlo
const btn = document.querySelector("#follow");
btn.addEventListener("click", () => {
  const following = btn.classList.toggle("on");
  profile.followers += following ? 1 : -1;
  btn.textContent = following ? "Following" : "Follow";
  render();
});

// key se value padho: profile[key]
const out = document.querySelector("#out");
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.key;
    out.textContent = `profile.${key} = ${JSON.stringify(profile[key])}`;
  });
});

render();
console.log(profile); // F12 → Console
