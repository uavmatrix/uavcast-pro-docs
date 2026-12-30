# שידור חי

> איפה מוצאים את מפתח השידור ב-YouTube, איפה מדביקים אותו ב-MavCraft GCS, ואיך משדרים חי עם ה-HUD על הווידאו. גם Twitch, Facebook, כל שרת RTMP ו-SRT.

**״שידור חי״** שולח את הווידאו של הרחפן, עם ה-HUD מצויר עליו, ישירות מ-MavCraft אל YouTube, Twitch, Facebook, לשרת משלכם או למקלט שידור. אין צורך ב-OBS או בתוכנה אחרת.

פתחו את הלשונית **״וידאו״** בקצה הימני, ופתחו את הקטע **״שידור חי״**.

## שידור ל-YouTube

צריך דבר אחד מ-YouTube: **״מפתח שידור״** שלכם. הוא אומר ל-YouTube לאיזה ערוץ שייך הווידאו.

### 1. העתקת מפתח השידור

*איור של YouTube Studio: 1 כפתור Create בפינה הימנית העליונה עם Go live בתפריט שלו, 2 Stream בתפריט בצד שמאל, 3 שדה Stream key עם כפתור Copy לידו.*

*איור היכן נמצא מפתח השידור ב-YouTube Studio.*

1. ב-MavCraft, לחצו על **״פתח את YouTube Studio״** בקטע שידור חי, והתחברו לערוץ שלכם.
2. לחצו על **Create** בפינה הימנית העליונה, ואז על **Go live**.
3. לחצו על **Stream** בתפריט משמאל. בפעם הראשונה, לחצו על **Create stream** ותנו לו כותרת.
4. לצד **Stream key**, לחצו על **Copy**.

לא צריך את כתובת השידור בדף הזה. MavCraft כבר מכיר את הכתובת של YouTube, ושולח את הווידאו מוצפן.

> **פעם ראשונה בערוץ הזה?**
>
> YouTube עשוי לקחת **עד 24 שעות** להפעיל שידור חי, והערוץ חייב להיות מאומת. עשו זאת יום לפני שתצטרכו. ראו [Get started with live streaming](https://support.google.com/youtube/answer/2474026) בעזרה של YouTube.

### 2. הדבקה ב-MavCraft ושידור

![הקטע שידור חי עם חמישה סימונים ממוספרים: שידור אל מוגדר ל-YouTube, שדה מפתח השידור מלא בנקודות, שלח מוגדר ל-וידאו + HUD, קצב הסיביות, וכפתור שידור חי כתום](https://docs.uavmatrix.com/he/img/mavcraft/settings/golive-youtube.webp)

1. הגדירו את **״שידור אל״** ל-**YouTube**.
2. הדביקו את המפתח ב-**״מפתח שידור״** ולחצו על **Enter**. הוא נשמר במחזיק המפתחות של המחשב הזה, ולכן עושים זאת פעם אחת בלבד.
3. בחרו מה לשלוח ב-**״שלח״**. **״וידאו + HUD״** היא הרגילה.
4. בניסיון הראשון, השאירו את הגודל וקצב הסיביות כמו שהם. ראו [איכות תמונה](https://docs.uavmatrix.com/he/mavcraft/settings/go-live/#quality).
5. לחצו על **״שידור חי״**.

### 3. בדיקה שאתם משדרים חי

![החלק התחתון של הקטע שידור חי בזמן שידור: כפתור עצור שידור ושורה עם נקודה אדומה, חי, 1280×720, 30 fps, 4.1 Mbit/s, מקודד GPU, צליל מופעל](https://docs.uavmatrix.com/he/img/mavcraft/settings/golive-live.webp)

השורה מתחת לכפתור מציגה **״חי״** כש-YouTube קיבל את הווידאו. זה לוקח כמה שניות.

תגית אדומה **LIVE** עם זמן השידור נשארת בסרגל העליון בכל דף, כך שלעולם לא תשכחו שהשידור פעיל. לחצו עליה כדי לחזור להגדרות האלה.

![התגית LIVE עם זמן השידור בסרגל העליון](data:image/webp;base64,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)

ב-YouTube Studio התמונה מופיעה כמה שניות אחר כך. אם **auto-start** כבויה לשידור שלכם, לחצו גם על **Go live** ב-YouTube Studio.

כשתסיימו, לחצו על **״עצור שידור״** ב-MavCraft.

> **נסו קודם בפרטיות**
>
> לפני בדיקה, הגדירו את השידור כ-**Private** או **Unlisted** ב-YouTube Studio. צופים רואים את כל מה שה-HUD מציג.

> **שמרו על מפתח השידור בסוד**
>
> כל מי שיש לו את המפתח שלכם יכול לשדר לערוץ שלכם. MavCraft אף פעם לא מציג מפתח שמור, והוא אף פעם לא נכתב לקבצי הגדרות או ליומנים. אם מפתח דלף, למשל בצילום מסך, לחצו על **Reset** לידו ב-YouTube Studio, והדביקו את החדש ב-MavCraft.

## Twitch, Facebook ושרתי RTMP אחרים

![הקטע שידור חי עם שידור אל מוגדר ל-RTMP, כתובת שרת שמתחילה ב-rtmps://live.example.com/app, ומפתח שידור שמוצג כנקודות](https://docs.uavmatrix.com/he/img/mavcraft/settings/golive-rtmp.webp)

1. הגדירו את **״שידור אל״** ל-**RTMP**.
2. הקלידו את כתובת ה-**״שרת״** מהטבלה שלמטה.
3. הדביקו את **״מפתח שידור״** ולחצו על **Enter**.
4. לחצו על **״שידור חי״**.

אם קיבלתם כתובת ארוכה אחת עם המפתח בסוף, הדביקו הכול ב-**״שרת״**. MavCraft מעביר את המפתח לשדה שלו.

| שירות | שרת | איפה מוצאים את המפתח |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | ה-**Server URL** שמוצגת לצד המפתח | Live Producer › Streaming software |
| Vimeo, Wowza ואחרים | כתובת RTMP או RTMPS בהגדרות האירוע | אותו דף |
| שרת MediaMTX או nginx-rtmp משלכם | `rtmp://192.168.1.10/live` | כל שם שתרצו, למשל `drone` |

בחרו כתובת שמתחילה ב-`rtmps://` כשהשירות מציע אחת. אז הווידאו מוצפן בדרך.

## SRT, למרכז שליטה או לשדרן

SRT שולח מחדש חבילות וידאו שאבדו, ולכן מתמודד טוב יותר עם רשת חלשה מ-RTMP. השתמשו בו כשהמקלט מבקש זאת.

![הקטע שידור חי עם שידור אל מוגדר ל-SRT: שרת 203.0.113.5:9000, מזהה זרם וביטוי סיסמה מוצגים כנקודות, והשהיה של 200 ms](https://docs.uavmatrix.com/he/img/mavcraft/settings/golive-srt.webp)

1. הגדירו את **״שידור אל״** ל-**SRT**.
2. ב-**״שרת״**, הקלידו את המארח והפורט של המקלט, למשל `203.0.113.5:9000`.
3. מלאו את **״מזהה זרם״** ואת **״ביטוי סיסמה״** אם קיבלתם אותם. ביטוי סיסמה הוא בין 10 ל-79 תווים, והוא מצפין את השידור.
4. הגדירו את **״השהיה״**. השתמשו בערך בארבעה חלקים מזמן ההלוך ושוב למקלט, ויותר ברשת חלשה. 200 ms הוא התחלה טובה.
5. לחצו על **״שידור חי״**.

אפשר גם להדביק כתובת SRT שלמה ב-**״שרת״**. MavCraft ממלא מתוכה את שאר השדות:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

כדי לבדוק עם [MediaMTX](https://mediamtx.org/) ברשת שלכם, השתמשו בשרת `192.168.1.10:8890` ובמזהה הזרם `publish:drone`. ואז פתחו את `http://192.168.1.10:8888/drone` בדפדפן כדי לצפות.

## איכות תמונה

| החיבור לאינטרנט שלכם | גודל | קצב פריימים | קצב סיביות |
| --- | --- | --- | --- |
| 4G חלש, כ-3 Mbit/s העלאה | 480p | 25 | 1500 kbit/s |
| 4G או 5G רגיל, 6 Mbit/s העלאה או יותר | 720p | 30 | 4000 kbit/s (ברירת המחדל) |
| מהיר, 12 Mbit/s העלאה או יותר | 1080p | 30 | 8000 kbit/s |

אלה נקודות התחלה טובות. מהירות ההעלאה שלכם צריכה להיות בערך פי אחד וחצי מקצב הסיביות, כי חיבור אף פעם לא יציב. ל-YouTube יש רשימה משלה של [קצבי סיביות מומלצים](https://support.google.com/youtube/answer/2853702).

- **״שלח״:** **״וידאו + HUD״** מצייר את המכשירים על הווידאו. **״HUD בלבד״** שולח את המכשירים בלי תמונת מצלמה. **״וידאו בלבד״** מעביר הלאה את השידור של המצלמה כמו שהוא, וזה כמעט לא צורך מעבד.
- **״HUD״:** **״מלא״** או **״מינימלי״** מכשירים בשידור. זה לא משנה את המסך שלכם.
- **״צליל״:** שולח את הצליל של הווידאו הראשי, גם כשהרמקולים שלכם כבויים. אפשר לשנות את זה גם בזמן השידור.

שאר ההגדרות נעולות בזמן שידור חי. עצרו את השידור כדי לשנות אותן.

## אם זה לא עובד

| הודעה | מה לעשות |
| --- | --- |
| **ממתין לווידאו** | הווידאו הראשי עוד לא מתנגן. הפעילו אותו תחת [וידאו › מקור](https://docs.uavmatrix.com/he/mavcraft/settings/video/#source). |
| **השרת דחה את השידור. בדקו את מפתח השידור** | העתיקו את המפתח שוב. ודאו שזה המפתח של הערוץ הזה, ושלא אופס. |
| **השרת ממשיך לסגור את החיבור** | המפתח שגוי, או ששידור חי עוד לא מופעל לערוץ. |
| **לא נמצא שם השרת** או **לא ניתן להגיע לשרת** | בדקו את כתובת השרת ואת החיבור לאינטרנט של המחשב הזה. חלק מרשתות החברות חוסמות את פורט 1935 (RTMP). נסו כתובת `rtmps://`. |
| **החיבור לאינטרנט לא מצליח לעמוד בקצב** | הורידו את **״קצב סיביות״**, ואז את **״גודל״**. |
| **המחשב הזה לא מצליח לצייר את השידור מספיק מהר** | הורידו את **״גודל״** או את **״קצב פריימים״**, או השתמשו ב-**״וידאו בלבד״**. |
| **המקלט לא עונה** (SRT) | בדקו את הכתובת, ושהמקלט פועל ומאזין בפורט ה-UDP הזה. |
| **ביטוי סיסמה שגוי, או שרק צד אחד משתמש בביטוי** (SRT) | הקלידו את אותו ביטוי סיסמה בשני הצדדים, או השאירו אותו ריק בשניהם. |
| **מתחבר מחדש** | החיבור אבד. MavCraft ממשיך לנסות לבד. |

כששודרים את [ההדגמה](https://docs.uavmatrix.com/he/mavcraft/connections/#demo), ה-HUD מסומן ב-**DEMO**, כדי שאף אחד לא יחשוב שזו טיסה אמיתית.

כדי לשלוח את התמונה לתוכנה ברשת שלכם במקום זאת, ראו [פלט HUD](https://docs.uavmatrix.com/he/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/he/mavcraft/settings/go-live/
