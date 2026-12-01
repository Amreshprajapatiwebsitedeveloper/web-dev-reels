# Day 21 — Objects

**Object = ID card:** har jaankari ke saath ek label — naam, umar, shehar. Label ko kehte hain **key**, aur uske andar jo likha hai wo **value**.

```js
let student = {
  name: "Riya",
  age: 20,
  city: "Mumbai"
};

student.name;      // "Riya"   ← dot lagao, value lo
student.age = 21;  // value badal gayi (birthday mubarak!)
student["city"];   // "Mumbai" ← bracket se bhi milta hai
```

**Real example (Instagram profile):**
```js
let profile = {
  username: "riya.codes",
  followers: 1200,
  verified: true
};
profile.followers++;   // naya follower → 1201
```

**Yaad rakho:** array me item **number** se milta hai (`arr[0]`), object me **naam** se (`obj.name`).
