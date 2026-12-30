# פתרון תקלות

> פתרון בעיות של אין וידאו, אין heartbeat של MAVLink, מודם, VPN, שגיאות רישיון וזיווג ל-Fleet Manager. מתחילים ממה שרואים ועוברים על הבדיקות.

מתחילים מהתסמין. כל עמוד למטה מפרט את הסיבות הסבירות לפי הסדר שבו הן מופיעות בשטח, עם בדיקות ממוספרות שמשתמשות בשמות המדויקים מהממשקים של UAVcast-Pro ו-Fleet Manager.

> **בדקו קודם את לוח הבקרה**
>
> פתחו את **לוח בקרה** ב-UAVcast-Pro. כרטיס הסטטוס מסכם את מצב הרחפן בשורה אחת (**כל המערכות תקינות**, או מספר הבעיות והאזהרות) ויש בו שורה לכל אחד מ-**בקר טיסה**, **תחנת קרקע**, **סלולרי**, **VPN**, **תיקוני RTK**, **וידאו** ו-**אספקת חשמל**. השורה האדומה הראשונה היא בדרך כלל המקום להתחיל.

![לוח הבקרה של UAVcast-Pro, כרטיס הסטטוס מציג 2 בעיות: אין קליטת GPS ו-VPN לא מחובר](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*לוח בקרה ← כרטיס הסטטוס. שורות עם בעיה מופיעות באדום ונספרות בתג הבעיות, כאן GPS (אין קליטה) ו-VPN (לא מחובר).*

## התאמת התסמין לבעיה

| מה רואים | הסיבה הסבירה | מעבר לדף |
| --- | --- | --- |
| הטלמטריה עובדת, אבל אזור הווידאו ב-QGroundControl או ב-Mission Planner שחור | **הפעל וידאו** כבוי לתחנת הקרקע הזו, ה-IP שגוי, או חומת אש | [אין וידאו בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/) |
| הווידאו נתקע, מופיעים בו כתמים אפורים או שהוא מפגר בשניות | קצב הסיביות גבוה מדי לקישור, או שפריימי המפתח רחוקים מדי זה מזה | [וידאו מקוטע או מעוכב](https://docs.uavmatrix.com/he/troubleshooting/choppy-or-delayed-video/) |
| בדף **בקר טיסה** מופיע **אין heartbeat**, **ממתין להתקן** או **מזהה קצב baud** | כבל, חיווט, פורט או קצב baud | [אין heartbeat מ-MAVLink](https://docs.uavmatrix.com/he/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro מציג את בקר הטיסה כ-**מחובר**, אבל תחנת הקרקע ממתינה לחיבור | הטלמטריה לא נשלחת לתחנת הקרקע, או שתחנת הקרקע לא מאזינה | [אין טלמטריה בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/) |
| **אין מצלמות זמינות** ב-**בחר מצלמה** | מערכת המצלמה של CSI חסרה, כבל הסרט, או שמצלמת USB לא נראית | [המצלמה לא זוהתה](https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/) |
| **מפתח רישיון לא תקין**, **הגעת למספר ההפעלות המרבי** או **הפעלת הרישיון נכשלה** | מפתח שגוי, אין מקום פנוי להתקן, או שאין אינטרנט | [לא ניתן להפעיל רישיון](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/) |
| המודם מציג אות ומפעיל סלולרי, אבל שום דבר לא נטען | APN, עדיפות רשת או נתוני כרטיס ה-SIM | [מודם מחובר, אין אינטרנט](https://docs.uavmatrix.com/he/troubleshooting/modem-no-internet/) |
| הדפדפן לא מגיע אל `http://<device-ip>/` אחרי ההתקנה | כתובת שגויה, השירות לא פועל, או שהפורט השתנה | [ממשק הווב לא נפתח](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/) |
| תוכנית ההתקנה נעצרת עם שגיאה | מערכת 32 סיביות, אין אינטרנט, או מעט מקום בדיסק | [ההתקנה נכשלת](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/) |
| ZeroTier או Tailscale מציגים מחובר, אבל אי אפשר לבצע ping לרחפן או לפתוח אותו | המכשיר לא אושר, רשת שגויה, או שתחנת הקרקע לא ב-VPN | [ה-VPN מחובר, אבל אין גישה לרחפן](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/) |
| הסטטוס של NTRIP לא מגיע ל-**משדר תיקונים**, או שהקליטה אף פעם לא מגיעה ל-**RTK fixed** | הגדרות שרת NTRIP, GGA, או מקלט שלא יכול לעבוד עם RTK | [תיקוני RTK לא מגיעים](https://docs.uavmatrix.com/he/troubleshooting/rtk-corrections-not-arriving/) |
| **המתח נמוך מדי - השתמש באספקת חשמל חזקה יותר** או **הואט (חום או חשמל)** | אספקת חשמל או כבל חלשים, התחממות | [תת-מתח והאטה](https://docs.uavmatrix.com/he/troubleshooting/undervoltage-and-throttling/) |
| הרחפן **לא מקוון** ב-Fleet Manager | לרחפן אין אינטרנט, פורט MQTT חסום, או שנדרש זיווג מחדש | [הרחפן לא מקוון ב-Fleet Manager](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/) |
| **קוד זיווג לא תקין**, **פג תוקפו של קוד הזיווג הזה** או **הרישיון אינו בבעלות אף אחד מחברי הארגון** | הקוד הוקלד שגוי או ישן מדי, או שהרישיון שייך למישהו מחוץ לארגון | [קוד זיווג לא תקין או שפג תוקפו](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/) |

## אם הבעיה נמשכת

1. [איסוף קובצי היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/). ההורדה כוללת תמונת מצב בשם `diagnostics.txt` של ההגדרות והחומרה שלכם, כך שצוות התמיכה לא יצטרך לבקש אותם.
2. שלחו אותם אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** יחד עם גרסת UAVcast-Pro, החומרה שאתם משתמשים בה ומה כבר ניסיתם. אפשר גם לשאול ב-[הדיסקורד של UAVmatrix](https://discord.gg/xwqMTXh).

תשובות קצרות לשאלות נפוצות נמצאות ב-[שאלות נפוצות](https://docs.uavmatrix.com/he/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/he/troubleshooting/
