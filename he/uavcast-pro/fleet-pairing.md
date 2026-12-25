# זיווג עם Fleet Manager

> חברו רחפן שמריץ UAVcast-Pro ל-UAVmatrix Fleet Manager: קבלו קוד התאמה ברחפן, הזינו אותו ב-Fleet Manager, בדקו את החיבור, ושנו שם או נתקו.

זיווג מחבר רחפן שמריץ UAVcast-Pro לארגון שלכם ב-[UAVmatrix Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/), לוח הבקרה בענן של הצי שלכם. אחרי הזיווג הרחפן שומר חיבור מוצפן עם אימות תעודות ל-Fleet Manager, ומתחבר מחדש לבד אחרי הפעלה מחדש או שינוי ברשת. מתחילים את הזיווג ברחפן ומסיימים אותו ב-Fleet Manager. זה לוקח כשתי דקות.

## לפני שמתחילים

- UAVcast-Pro עם **רישיון מופעל** ברחפן. בלי רישיון הזיווג נדחה (*לא נמצא רישיון תקף. יש להפעיל קודם את הרישיון.*).
- משתמש **״מנהל״** ב-UAVcast-Pro. **״ניהול צי״** מוסתר ממשתמשים לקריאה בלבד.
- חשבון Fleet Manager עם התפקיד **״בעלים״** או **״מנהל״** בארגון. הרישיון של הרחפן חייב להשתייך לחבר באותו ארגון.
- חיבור לאינטרנט ברחפן, ויציאות יוצאות של TCP **8883** (MQTT מעל TLS) ושל HTTPS (443) פתוחות.

## זיווג הרחפן

1. בממשק הווב של הרחפן, עברו אל **ניהול ← ניהול צי**.
2. לחצו על **״התחבר ל-Fleet Manager״**. הרחפן מבקש קוד מ-Fleet Manager ומציג **״קוד התאמה״** עם **״פג בעוד״** ספירה לאחור, ואז *ממתין לאישור ההתאמה מה-Manager...*.
3. בלשונית אחרת, היכנסו ל-[fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) ועברו אל **צי ← זווג מכשיר**.
4. הזינו את הקוד מהרחפן, ואשרו שפרטי המכשיר (שם המארח, הארכיטקטורה וגרסת UAVcast-Pro) תואמים לרחפן שלפניכם.
5. סיימו את השלבים ב-Fleet Manager (בחירת ה-VPN והשם).
6. חזרו לרחפן: הדף עובר ל-**״חיבור Fleet״** עם סטטוס **״מחובר״**.

![כרטיס ״התחבר ל-Fleet Manager״ עם הכפתור ״התחבר ל-Fleet Manager״](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*ניהול ← ניהול צי ברחפן שעדיין לא מזווג. לחיצה על ״התחבר ל-Fleet Manager״ מחליפה את הכרטיס הזה בקוד ההתאמה בן 8 הספרות ובספירה לאחור של ״פג בעוד״.*

> **הקוד תקף 5 דקות**
>
> אם הוא פג לפני שהזנתם אותו, לחצו שוב על **״התחבר ל-Fleet Manager״** לקבלת קוד חדש.

הצד של Fleet Manager, כולל ארגונים, VPN ומה עושים עם הרחפן אחרי שהוא בצי, מוסבר ב[הוספת הרחפן הראשון ל-Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/).

## אחרי הזיווג

כרטיס **״חיבור Fleet״** מציג:

| שדה | משמעות |
| --- | --- |
| **מחובר** / **מנותק** | האם הרחפן מדבר עם Fleet Manager כרגע. |
| **שם מכשיר** | השם שמוצג ב-Fleet Manager. אפשר לערוך אותו כאן או ב-Fleet Manager. *מנוהל על ידי Fleet Manager* אומר שהשם נקבע שם. |
| **שם מארח**, **מזהה התקן** | איך Fleet Manager מזהה את הרחפן הזה. |
| **כתובת ה-Manager** | מופע Fleet Manager שהרחפן מזווג אליו. |
| **התחבר לאחרונה** | מתי הרחפן הגיע ל-Fleet Manager בפעם האחרונה. |

Fleet Manager מקבל מהרחפן: טלמטריה חיה (מיקום, סוללה, GPS, מצב טיסה), סטטוס מערכת של UAVcast-Pro, ושליטה מרחוק בשירותים. יעדי תחנות קרקע ש-Fleet Manager יוצר דרך **״שיוכי שידור״** מופיעים ב[תחנות בקרה קרקעיות](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם סמל ענן.

כדי לחבר את הרחפן ל-VPN של הארגון שלכם מאוחר יותר, השתמשו בלשונית **״Fleet Manager״** ב[רשת פרטית וירטואלית (VPN)](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/).

## ביטול זיווג

1. עברו אל **ניהול ← ניהול צי**.
2. לחצו על **״נתק מ-Fleet״** ואשרו.

הפעולה מסירה את הזיווג ואת התעודות של הרחפן. כדי להשתמש ברחפן ב-Fleet Manager שוב, זווגו אותו מחדש עם קוד חדש. הסירו את הרחפן מהצי גם ב-Fleet Manager, כדי שלא יישאר רשום כלא מקוון.

## פתרון תקלות

| תסמין | מה לבדוק |
| --- | --- |
| *לא נמצא רישיון תקף. יש להפעיל קודם את הרישיון.* | הפעילו את הרישיון ב-**יישום**. ראו [רישיון והפעלה](https://docs.uavmatrix.com/he/get-started/license-activation/). |
| Fleet Manager מציין שהרישיון לא שייך לחבר בארגון | הרישיון נרכש עם דוא״ל שאינו חבר. הוסיפו את הדוא״ל הזה ב-Fleet Manager (ראו [רישיונות](https://docs.uavmatrix.com/he/fleet-manager/licenses/)), או הזמינו את החשבון לארגון. |
| הקוד פג | לחצו שוב על **״התחבר ל-Fleet Manager״**. |
| הרחפן מזווג, אבל הסטטוס נשאר **מנותק** | הרחפן לא מגיע ל-Fleet Manager בפורט TCP 8883. יש רשתות שחוסמות אותו. בדקו את חיבור האינטרנט של הרחפן ואת חומת האש. |

עזרה נוספת: [קוד התאמה לא תקין](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/) ו[רחפן לא מקוון ב-Fleet Manager](https://docs.uavmatrix.com/he/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/
