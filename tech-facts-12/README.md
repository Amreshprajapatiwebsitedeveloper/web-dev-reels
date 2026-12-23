# Delete ki hui file wapas kaise aa jaati hai?

File delete ki, Recycle Bin bhi khaali kar diya… phir bhi wo **wapas aa sakti hai**! Kaise?

| | Kya hota hai |
|---|---|
| 📚 **Disk = library** | Hard disk blocks me data rakhti hai. Ek **index** (file table — NTFS me MFT) batata hai kaun si file kin blocks me hai. |
| 🗑️ **Delete** | File **mitti nahi**. Sirf index se naam hat-ta hai aur blocks **"khaali" mark** ho jaate hain. |
| 💾 **Data wahin** | Jab tak un blocks pe **nayi file nahi likhi jaati**, purana data wahin pada rehta hai. |
| 🔍 **Recovery** | Recovery software khaali blocks scan karke purani files dhoondh leta hai (file signature se). |
| 🛡️ **Bechne se pehle** | **Encryption ON** (BitLocker / FileVault / Android-iPhone default) + **factory reset** — key mit jaati hai to data bekaar. Ya poori disk **overwrite / secure erase** karo. |

**Note:** Modern **SSD** me TRIM command ke baad deleted blocks jaldi saaf ho jaate hain, isliye SSD se recovery mushkil hoti hai — HDD, pen drive aur memory card se aasaan.

**Interview me bolo:** "Delete sirf file system metadata hata-ta hai, data blocks free mark hote hain. Secure delete ke liye overwrite ya crypto-erase chahiye."

**Demo:** photo save → delete → recover karo; phir nayi file likh ke ya wipe karke dekho recovery kaise fail hoti hai.
