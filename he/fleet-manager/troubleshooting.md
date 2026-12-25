# פתרון תקלות ב-Fleet Manager

> פתרון תקלות נפוצות ב-Fleet Manager: שגיאות זיווג, רחפנים שתקועים בזיווג או לא מקוונים, נדרש זיווג מחדש, שידורים חסרים ופקודות שנכשלו.

התחילו ממה שאתם רואים. כל שורה מקשרת לפתרון, או למטה בעמוד הזה, או בעמודי [פתרון התקלות](https://docs.uavmatrix.com/he/troubleshooting/) המשותפים.

| מה אתם רואים | סיבה סבירה | לאן ללכת |
| --- | --- | --- |
| **קוד זיווג לא תקין**, **פג תוקפו של קוד הזיווג הזה**, **כבר נעשה שימוש בקוד הזיווג הזה** | הקלדה שגויה, קוד בן יותר מ-5 דקות, או קוד שכבר נוצל | [קוד זיווג לא תקין או שפג תוקפו](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/) |
| **הרישיון אינו בבעלות אף אחד מחברי הארגון** | הרישיון נקנה בכתובת דוא״ל שאינה חבר | [רישיונות שנרכשו עם כתובת דוא״ל אחרת](https://docs.uavmatrix.com/he/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **הרחפן הזה כבר מזווג לארגון** | הרחפן עדיין שייך לארגון אחר | [העברת רחפן](https://docs.uavmatrix.com/he/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro מציג **לא נמצא רישיון תקף** או **רישיון לא תקין או לא פעיל** | הרישיון לא הופעל ברחפן, פג תוקפו או הוחזר | [הרישיון לא מופעל](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/) |
| אין לחצן **זווג מכשיר** | אתם מוגדרים כצופה | [תפקידים והרשאות](https://docs.uavmatrix.com/he/fleet-manager/team/roles-and-permissions/) |
| רחפן תקוע ב**בזיווג** | הרחפן עוד לא התחבר ל-broker | [תקוע בזיווג](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/#stuck-on-pairing) |
| רחפן **לא מקוון** | אין אינטרנט, פורט 8883 חסום, או ש-UAVcast-Pro לא פועל | [רחפן לא מקוון ב-Fleet Manager](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/) |
| **נדרש זיווג מחדש** | אישור חיבור ישן | [זיווג מחדש של רחפן](https://docs.uavmatrix.com/he/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **אין MAVLINK** במפה | ל-UAVcast-Pro אין נתונים מבקר הטיסה | [אין heartbeat של MAVLink](https://docs.uavmatrix.com/he/troubleshooting/no-mavlink-heartbeat/) |
| שיוך נכשל: **שליחת התצורה לרחפן נכשלה - ייתכן שהוא לא מקוון** | הרחפן לא מקוון, או שלא אישר תוך 15 s | [השיוך לא נשמר](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/#binding-wont-save) |
| השיוך קיים, אבל אין טלמטריה או וידאו בתחנת הקרקע | חומת אש, פורט שגוי, או שידור כבוי | [אין שידור בתחנת הקרקע](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| תחנת הקרקע הצטרפה ל-VPN, אבל לא מגיעה לרחפן | סוג המכשיר, הרחפן לא ב-VPN, או UDP חסום | [מחובר ל-VPN אבל לא מגיעים לרחפן](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/) |
| הפקודות לא עובדות, **נדרש שדרוג UAVcast** | הרחפן לא מקוון, תפקיד צופה, או UAVcast-Pro ישן | [הפקודות נכשלות](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/#commands-fail) |
| **תם הזמן הקצוב לבקשה. ייתכן שאין גישה ל-UAVcast.** בפתיחת UAVcast-Pro מרחוק | קישור איטי דרך הפרוקסי | [הפרוקסי איטי או לא שלם](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| הזמנה בדוא״ל לא הגיעה מעולם | מסנן ספאם, או כתובת שגויה | [ההזמנה לא התקבלה](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/#invitation-not-received) |

## תקוע בזיווג

**בזיווג** פירושו ש-Fleet Manager קיבל את הקוד וממתין ל-heartbeat הראשון של הרחפן דרך MQTT.

1. הסתכלו בעמוד **ניהול הצי** של UAVcast-Pro. אם כתוב עדיין **ממתין לאישור ההתאמה מה-Manager...**, הרחפן לא משך את האישור שלו. בדקו שיש לו אינטרנט.

2. בדקו מהרחפן את הפורט TCP 8883 היוצא:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. אם הזנתם **קוד ישן** מאותו רחפן (למשל אחרי שלחצתם על **התחבר ל-Fleet Manager** פעמיים), UAVcast-Pro לא מחכה לו. לחצו על **נתק מ-Fleet** אם הוא מופיע, קבלו קוד חדש וזווגו שוב לאותו ארגון. הרחפן שומר על הרשומה שלו.

לרחפן יש 15 דקות אחרי פקיעת הקוד כדי למשוך את האישור שלו. אחרי זה, זווגו שוב.

## השיוך לא נשמר

Fleet Manager שומר שיוך רק אחרי שהרחפן מאשר אותו. בדקו שהרחפן מציג **מקוון**, ואז נסו שוב. אם הרחפן מקוון אבל השיוכים עדיין נכשלים, ייתכן שהוא לא ב-VPN: בדקו ב**רשת ← מכשירים מחוברים** אם הוא מופיע עם הסוג **UAV**, או השתמשו ב**שלח לרחפן**.

## אין שידור בתחנת הקרקע

1. ב**רשת ← שיוכי שידור**, בדקו ש**וידאו** ו**טלמטריה** מופעלים, ורשמו את **יציאות**.
2. בדקו שתוכנת תחנת הקרקע מאזינה בדיוק לאותם פורטים. רק הרחפן הראשון במחשב נייד משתמש ב-5600 / 14550; לכל רחפן נוסף יש פורטים משלו.
3. אפשרו UDP נכנס על הפורטים האלה בחומת האש של המחשב הנייד. ב-Windows, אפשרו ל-QGroundControl או ל-Mission Planner ברשתות **פרטיות** ו**ציבוריות**.
4. הריצו `tailscale status` במחשב הנייד ובדקו שהרחפן מופיע ברשימה.

פרטים נוספים: [אין טלמטריה בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/) ו[אין וידאו בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/).

## הפקודות נכשלות

- הרחפן חייב להיות **מקוון**.
- רק בעלים ומנהלים יכולים לשלוח פקודות. לצופים אין כפתורי פקודה, והשרת דוחה פקודות מהם.
- חימוש, ביטול חימוש וכיול לפני טיסה דורשים את UAVcast-Pro 6.3.0_rc13 ומעלה. [עדכנו את UAVcast-Pro](https://docs.uavmatrix.com/he/get-started/updating/).
- בקר הטיסה יכול לסרב לפקודה, למשל חימוש כשבדיקות ה-pre-arm נכשלו. קראו את ההודעה שלו בחלונית המפה או בלשונית **יומנים**.

## הפרוקסי איטי או לא שלם

**פתח דרך פרוקסי** מעביר כל בקשת עמוד דרך הקישור של הרחפן, עם 30 שניות לכל בקשה, ואינו תומך בתכונות חיות (WebSocket). בקישור סלולרי חלש, המתינו שהעמוד יסיים להיטען, או הצטרפו ל-VPN והשתמשו ב**פתח דרך VPN**. ראו [פתיחת UAVcast-Pro מרחוק](https://docs.uavmatrix.com/he/fleet-manager/fleet/remote-uavcast/).

## ההזמנה לא התקבלה

בקשו מהאדם שמוזמן לבדוק בתיקיית הספאם. ב**צוות**, בדקו את ההזמנה תחת **הזמנות ממתינות**. אם הכתובת שגויה, לחצו על **בטל** והזמינו שוב. הזמנות פגות אחרי 7 ימים.

## עדיין לא עובד

פתחו פנייה מכפתור התמיכה עם צילום מסך, או שלחו דוא״ל אל [support@uavmatrix.com](mailto:support@uavmatrix.com). כללו את שם הרחפן ואת מזהה המכשיר שלו (בדף הרחפן). שלחו את חבילת היומנים של UAVcast-Pro (ZIP) בדוא״ל אל [support@uavmatrix.com](mailto:support@uavmatrix.com), עם מספר הפנייה שלכם, כי פנייה מקבלת רק תמונה. ראו [תמיכה](https://docs.uavmatrix.com/he/fleet-manager/support/) ו[איסוף יומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/
