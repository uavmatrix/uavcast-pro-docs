# קישור שיתוף ופרטיות

> איך קישור שיתוף של MavCraft GCS עובד: הצפנה מקצה לקצה במחשב שלכם, הממסר של UAVmatrix ב-view.uavmatrix.com שלא יכול לקרוא את הנתונים, צופים לצפייה בלבד, תוקף הקישור, ומה בדיוק נשמר ומה לא (GDPR).

מגירת **שתף** יוצרת קישור פרטי באינטרנט, שמציג את המפה ואת כלי הטיס שתבחרו. כל מי שתשלחו לו את הקישור יכול לצפות בשידור חי בדפדפן, בטלפון או במחשב, בלי להתקין שום דבר. אף צופה לא יכול לשלוט בשום דבר.

הדף הזה מסביר איך הקישור עובד, מי מפעיל את השרת שדרכו הוא עובר, ומה בדיוק נשמר ומה לא נשמר.

## יצירת קישור

פתחו את הלשונית **שתף** בקצה הימני של תצוגת הטיסה, ובחרו:

- **כותרת:** מוצגת בראש הדף.
- **כלי טיס:** כל כלי הטיס, כולל כאלה שיתחברו מאוחר יותר, או רק אלה שתבחרו.
- **מה לשתף:** מיקום ומסלול, גובה ומהירות, מצב, משימה וגדר, וידאו, ומיקום הבית. מיקום הבית כבוי כברירת מחדל. כל מה שתשאירו כבוי לעולם לא נשלח.
- **איכות וידאו:** אוטומטי, נמוכה, בינונית או גבוהה.
- **הקישור מסתיים אחרי:** 1, 4, 8 או 24 שעות. אפשר להוסיף שעה בזמן השיתוף, עד 24 שעות בסך הכול.
- **צופים בו זמנית:** 25 כברירת מחדל, ולכל היותר 100.
- **המשך שיתוף אחרי הפעלה מחדש של MavCraft:** הקישור נשמר במחזיק המפתחות (keychain) של המחשב שלכם, וחוזר כש-MavCraft מופעל שוב. בלי האפשרות הזו, הקישור מסתיים בערך 10 דקות אחרי שסוגרים את MavCraft. עם האפשרות, בערך שעה.

לחצו על **התחלת שיתוף**, ואז העתיקו את הקישור או הציגו את קוד ה-QR שלו. **הפסקת שיתוף** מסיימת את הקישור מיד לכל הצופים.

## איך זה עובד

![MavCraft מצפינה את התצוגה במחשב שלכם ושולחת את הנתונים הנעולים לממסר של UAVmatrix ב-view.uavmatrix.com. הממסר מעביר אותם לדפדפנים שפותחים את הקישור. המפתח עובר רק בתוך הקישור שאתם שולחים בעצמכם.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft יוצרת סוד** במחשב שלכם: 22 תווים אקראיים. ממנו MavCraft גוזרת שני דברים: **מזהה ערוץ**, שאומר לממסר איזה קישור זה, ו**מפתח AES-256-GCM**, שנועל את הנתונים.
2. **MavCraft מצפינה הכול במחשב שלכם**: את כלי הטיס, המשימה, הגדרות הגדר והוידאו, לפני שדבר כלשהו יוצא ממנו.
3. **הנתונים הנעולים נשלחים לממסר של UAVmatrix** בכתובת `view.uavmatrix.com`, שמעביר אותם לכל מי שצופה באותו קישור. לממסר יש רק את מזהה הערוץ. המפתח לעולם לא אצלו, ולכן הוא לא יכול לקרוא מיקומים, שמות, וידאו או כל דבר אחר ששיתפתם.
4. **את הקישור אתם שולחים בעצמכם**, בצ'אט, באימייל או בקוד QR. הוא נראה כך: `https://view.uavmatrix.com/#…`. המפתח נמצא בחלק שאחרי `#`. דפדפנים אף פעם לא שולחים את החלק הזה לשרת, כך שהמפתח לעולם לא מגיע לממסר, ל-Cloudflare או למישהו אחר שנמצא באמצע.
5. **הדפדפן פותח את הנתונים** עם המפתח מהקישור, ומציג את המפה, כלי הטיס והוידאו.

### צפייה בלבד

הדפדפן של צופה יכול לשלוח חזרה דבר אחד בלבד: אות keep-alive שמראה שהוא עדיין פתוח. אין דרך לשלוח פקודות, לשנות הגדרות או להגיע לכלי הטיס דרך קישור שיתוף. MavCraft עצמה יודעת רק כמה אנשים צופים, ומתי הקישור מסתיים.

### סיום קישורים

קישור מסתיים כשלוחצים על **הפסקת שיתוף**, כשהזמן שלו נגמר (24 שעות לכל היותר), או כש-MavCraft לא פעילה כבר 10 דקות (שעה עם **המשך שיתוף אחרי הפעלה מחדש של MavCraft**). אחר כך הדף מציין שהקישור הסתיים. קישור שהסתיים לא ניתן לפתיחה מחדש, ואף אחד לא יכול להחזיר אותו. לכן צרו קישור חדש אם רוצים לשתף שוב.

### מי מפעיל את הממסר

הממסר מופעל על ידי **UAVmatrix**, שמופעלת על ידי **Kodea Solutions Egeland ENK** (נורבגיה, org. nr. 911 782 162). הוא פועל על שרת שנשכר מ-**Hetzner Online GmbH**, כשלפניו עומד **Cloudflare** להגנה מפני התקפות. Cloudflare ו-Hetzner רואים לעולם רק נתוני שיתוף מוצפנים, בדיוק כמו הממסר.

הממסר הוא חלק משירות UAVmatrix. MavCraft עצמה חינמית ובקוד פתוח, וקוד ההצפנה נמצא ב-[מאגר MavCraft הציבורי](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## פרטיות ו-GDPR

בנינו את קישור השיתוף כך שאנחנו **לא יכולים לראות מה אתם משתפים**. איננו שומרים שום מידע אישי על מי ששיתף או על מי שצופה. כדי להפעיל את השירות ולהגן עליו מפני שימוש לרעה, הממסר כן מטפל בכמות קטנה של נתונים טכניים, שמופיעים כאן במלואם.

### מה הממסר לא יכול לראות

- מיקומי כלי טיס, מסלולים, גבהים, שמות, משימות, גדרות, מיקום הבית או וידאו. הם מוצפנים במפתח שאין לנו לעולם.
- המפתח של הקישור, או הקישור המלא.
- הכותרת של השיתוף.

### מה הממסר שומר בזמן שקישור פתוח

- **מזהה הערוץ** של כל קישור פתוח, גיבוב (hash) של הטוקן הסודי ש-MavCraft משתמשת בו כדי לנהל אותו, מתי הוא נוצר, מתי הוא מסתיים, והמגבלה על מספר הצופים. הוא נשמר בדיסק של השרת (`shares.json`) רק כדי שקישורים פתוחים ימשיכו לעבוד אם הממסר יופעל מחדש. אין בו מפתח, ואין בו שום דבר עליכם. הוא נמחק כשהקישור מסתיים.
- **המזהה של קישור שהסתיים** עד 25 שעות אחרי שהוא מסתיים, כדי שאף אחד לא יוכל לפתוח קישור חדש עם אותו מזהה. אחר כך הוא נמחק.
- **הפריים המוצפן האחרון** מכל סוג (כלי טיס, משימה, מסלולים), בזיכרון בלבד, כדי שמי שפותח את הקישור יראה את המפה מיד. הוא עדיין מוצפן, ונעלם כשהקישור מסתיים.
- **כתובות IP, בזיכרון בלבד,** כדי להגביל כמה קישורים כתובת אחת יכולה ליצור בשעה, וכמה צפיות פתוחות כתובת אחת יכולה להחזיק. הן לעולם לא נכתבות לדיסק או ליומנים, ונשכחות כשהצפייה נסגרת או אחרי השעה.

### ספירות שימוש אנונימיות

הממסר שומר **מונים לכל יום**, בלי שום דבר שמזהה אדם, קישור או כתובת IP. הם עוזרים לנו לראות אם התכונה בשימוש ועובדת היטב:

- כמה קישורים נוצרו, כמה נצפו, כמה פעמים נפתח קישור, המספר הגבוה ביותר של צופים בו זמנית, וכמה זמן נמשכו הקישורים.
- איך הקישורים הסתיימו (הופסקו, פג תוקפם, או ש-MavCraft לא פעילה).
- גרסת MavCraft ומערכת ההפעלה של השולח (למשל `0.2.30`, `windows`).
- **מדינה** של השולח ושל כל צופה, בשתי אותיות (למשל `NO`). המידע מגיע מכותרת המדינה של Cloudflare. כתובת ה-IP עצמה לא נשמרת.
- **סוג מכשיר** של הצופה (טלפון, טאבלט או מחשב) ו**דפדפן** (Chrome, Edge, Safari, Firefox או אחר), שנקראים מ-User-Agent של הדפדפן. ה-User-Agent עצמו לא נשמר.
- אם וידאו שותף ונצפה, וכמה נתונים מוצפנים הועברו הלאה.

המונים האלה נשמרים **400 ימים**, ואז נמחקים. מכיוון שהם רק סיכומים יומיים, אי אפשר לאתר אותם חזרה אליכם או לקישור.

### מה לא נשמר

- **אין יומני גישה.** רישום הגישה של שרת הווב כבוי עבור `view.uavmatrix.com`.
- **אין עוגיות ואין סקריפטים למעקב** בדף הצופה. הוא זוכר רק את הבחירה שלכם במפה בהירה או כהה בתוך הדפדפן שלכם (local storage).
- **אין חשבון.** לא מתחברים לחשבון כדי לשתף או כדי לצפות.

### שירותים אחרים שמעורבים

- **Cloudflare** מטפל בחיבור ל-`view.uavmatrix.com` ורואה את כתובת ה-IP של המבקר, כמו בכל אתר שעומד מאחורי Cloudflare. הוא רואה רק נתוני שיתוף מוצפנים. ראו [מדיניות הפרטיות של Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **אריחי המפה** בדף הצופה נטענים מ-[OpenFreeMap](https://openfreemap.org/), ישירות על ידי הדפדפן של הצופה. כמו כל שירות מפות, הוא רואה את כתובת ה-IP של הצופה ואיזה אזור במפה מוצג.

### הזכויות שלכם

הבסיס המשפטי לנתונים הטכניים שלמעלה הוא האינטרס הלגיטימי שלנו בהפעלת שירות תקין ומאובטח (GDPR, סעיף 6(1)(f)). מכיוון שאיננו שומרים מידע אישי על שולחים או צופים, בדרך כלל אין שום דבר שנוכל לחפש, לתקן או למחוק לגביכם. אם יש לכם שאלות, פנו אלינו בכתובת [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) או קראו את [מדיניות הפרטיות של UAVmatrix](https://uavmatrix.com/privacy-policy).

### שמרו על הקישור פרטי

כל מי שיש לו את הקישור יכול לצפות עד שהוא מסתיים, לכן שתפו אותו רק עם אנשים שאתם סומכים עליהם. אם קישור הגיע לאדם הלא נכון, לחצו על **הפסקת שיתוף** וצרו קישור חדש.

Source: https://docs.uavmatrix.com/he/mavcraft/share/
