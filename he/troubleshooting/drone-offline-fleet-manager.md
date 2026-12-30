# הרחפן מופיע כלא מקוון ב-Fleet Manager

> רחפן מזווג מציג לא מקוון או נדרש זיווג מחדש ב-Fleet Manager? בדקו את האינטרנט של הרחפן, פורט 8883 היוצא, ניהול הצי ב-UAVcast-Pro והרישיון.

הרחפן מזווג, אבל Fleet Manager מציג אותו כ-**לא מקוון** (באפור במפת הצי), הטלמטריה שלו קפואה, או שיש עליו תג **נדרש זיווג מחדש**.

Fleet Manager מסמן רחפן כלא מקוון כששמע ממנו כלום במשך 20 שניות. הרחפן מדבר עם Fleet Manager בחיבור MQTT מוצפן, דרך חיבור האינטרנט שלו.

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| לא מקוון, וב-UAVcast-Pro ניהול הצי מציג מנותק | לרחפן אין אינטרנט, או שפורט 8883 חסום | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/#check-1) |
| תג נדרש זיווג מחדש, או שהרחפן חייב זיווג מחדש | לרחפן יש אישור ישן | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/#check-2) |
| לא מקוון מיד אחרי התקנה מחדש או איפוס של UAVcast-Pro | הזיווג הוסר מהרחפן | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/#check-3) |
| מקוון, אבל אין מיקום או סוללה | בקר הטיסה לא מחובר ל-UAVcast-Pro | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/#check-4) |

## בדיקה 1: החיבור של הרחפן ל-Fleet Manager

1. פתחו את UAVcast-Pro ברחפן ועברו אל **ניהול צי**. **חיבור Fleet** מציג **מחובר** או **מנותק**, וגם **התחבר לאחרונה**.
2. אם הוא **מנותק**, בדקו שיש לרחפן אינטרנט: השורה **סלולרי** בלוח הבקרה, או `curl -I https://fleet-manager.uavmatrix.com` בהתקן. קודם תקנו את הקישור לפי [מודם מחובר, אין אינטרנט](https://docs.uavmatrix.com/he/troubleshooting/modem-no-internet/).
3. הרחפן חייב להיות מסוגל לפתוח **חיבור TCP יוצא בפורט 8883** (MQTT מעל TLS). יש רשתות ארגוניות, Wi-Fi ציבורי וכמה תוכניות SIM ל-IoT שמאפשרות רק פורטי רשת רגילים. נסו רשת אחרת, או בקשו מהספק לפתוח את 8883.
4. בדקו את התאריך והשעה בהתקן עם `date`. החיבור משתמש באישורים, וזה נכשל בהתקן עם שעון שגוי.
5. ודאו שהרישיון ברחפן עדיין פעיל (**יישום ← ניהול רישיונות**).

## בדיקה 2: נדרש זיווג מחדש

Fleet Manager שינה את אופן החיבור של רחפנים, ורחפנים שזווגו לפני השינוי צריכים להתזווג פעם נוספת. שום דבר לא אובד: הרחפן שומר על השם וההיסטוריה שלו, ואין צורך להסיר אותו ב-Fleet Manager.

1. ב-UAVcast-Pro ברחפן פתחו את **ניהול צי** ולחצו על **נתק מ-Fleet**, ואז אשרו.
2. לחצו על **התחבר ל-Fleet Manager**. מופיע **קוד התאמה** בן 8 ספרות עם ספירה לאחור.
3. ב-Fleet Manager עברו אל **צי ← זווג מכשיר**, בחרו את הארגון והזינו את הקוד.

## בדיקה 3: הרחפן איבד את הזיווג

התקנה מחדש שכוללת **אפס מסד נתונים**, או **נתק מ-Fleet**, מסירים את הזיווג מהרחפן, ולכן הוא מפסיק לדווח. זווגו אותו שוב כמו בבדיקה 2. זיווג לאותו ארגון משתמש ברשומת הרחפן הקיימת.

## בדיקה 4: מקוון, אבל בלי טלמטריה

המיקום, הסוללה ומצב הטיסה מגיעים מבקר הטיסה. אם הרחפן מקוון אבל השדות האלה ריקים, UAVcast-Pro לא שומע את בקר הטיסה: ראו [אין heartbeat מ-MAVLink](https://docs.uavmatrix.com/he/troubleshooting/no-mavlink-heartbeat/).

## אם הרחפן עדיין לא מקוון

[הורידו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) מהרחפן עם **כל היומנים** מסומן, ושלחו אותם אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** יחד עם שם הרחפן והארגון. בעיות נוספות של Fleet Manager מכוסות ב-[פתרון תקלות ב-Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/troubleshooting/).

ראו גם: [זיווג ל-Fleet Manager ב-UAVcast-Pro](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/
