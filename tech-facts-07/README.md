# SQL Injection — bina password ke login kaise ho jaata hai?

Login box me password ki jagah `' OR '1'='1` likha… aur seedha admin ke account me! Ye hai **SQL injection** — interview ka favourite sawal.

| | Kya hota hai |
|---|---|
| ❌ **Kamzor code** | Input ko seedha query string me joda: `"... WHERE name = '" + user + "' AND pass = '" + pass + "'"` |
| 💉 **Hacker ka input** | Password me `' OR '1'='1` → query ban jaati hai `WHERE name = 'admin' AND pass = '' OR '1'='1'` |
| 🔓 **Result** | `'1'='1'` hamesha **true** → WHERE har row ke liye true → database pehla user de deta hai (aksar **admin**). |
| ✅ **Bachav** | **Prepared statement / parameterized query**: `db.query("SELECT * FROM users WHERE name = ? AND pass = ?", [user, pass])` — input sirf **DATA** banta hai, **CODE** nahi. |

**Aur bhi:** ORM (Prisma, Sequelize) bhi andar se parameters use karte hain; password hamesha bcrypt hash me store karo; DB user ko sirf zaroori permissions do.

**Interview me bolo:** "SQL injection tab hota hai jab untrusted input query ka hissa ban jaata hai. Fix: parameterized queries / prepared statements, kabhi string concatenation nahi."

**Demo:** "Kamzor" mode me `' OR '1'='1` daalke login dabao — phir "Safe" mode me wahi try karo. (Nakli database, sab browser me — sirf seekhne ke liye.)
