# Fleet Manager

> Fleet Manager של UAVmatrix מציג את כל רחפני UAVcast-Pro על מפה חיה אחת, עם שליטה מרחוק, משימות, חיבורים לתחנות קרקע ותפקידי צוות.

אפליקציית הווב של UAVmatrix, Fleet Manager, נמצאת בכתובת [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) ומיועדת לניהול רחפנים רבים ממקום אחד. כל רחפן שמריץ UAVcast-Pro אפשר לזווג לארגון שלכם. אחר כך רואים אותו על מפה חיה, פותחים את המסוף שלו, שולחים אליו פקודות, מעלים משימות ומנתבים את הוידאו והטלמטריה שלו לתחנות הקרקע שבהן הטייסים משתמשים.

![לוח הבקרה של Fleet Manager עם כרטיסי נתונים, רשימת מצב הרחפנים ופעילות אחרונה](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*לוח הבקרה: כרטיסי הנתונים, רשימת מצב הרחפנים ופעילות אחרונה מכמה חברי צוות.*

## מה אפשר לעשות איתו

[הוספת הרחפן הראשוןלזווג רחפן UAVcast-Pro עם קוד בן 8 ספרות, תוך כשתי דקות.](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/)[מעקב אחרי הצי בזמן אמתכל רחפן על מפה אחת, עם טבעות מצב, שביל של 5 דקות ומצב מעקב.](https://docs.uavmatrix.com/he/fleet-manager/map/)[שליטה ברחפנים מרחוקמצבי טיסה, חימוש וביטול חימוש, משימות וכיול לפני טיסה מהדפדפן.](https://docs.uavmatrix.com/he/fleet-manager/fleet/remote-control/)[חיבור תחנת קרקעהטסה מ-MavCraft דרך הקישור הישיר של הרחפן, או מ-QGroundControl או Mission Planner דרך ה-VPN שלכם.](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/)[הזמנת הצוות שלכםתפקידי בעלים, מנהל וצופה לכל ארגון.](https://docs.uavmatrix.com/he/fleet-manager/team/)[תכנון משימותציירו נקודות דרך, שמרו משימות לארגון והעלו אותן לכל רחפן.](https://docs.uavmatrix.com/he/fleet-manager/missions/)

## איך זה מתחבר

ב-Fleet Manager אין תקשורת ישירה עם בקר הטיסה. את זה עושה UAVcast-Pro במחשב הנלווה של הרחפן, והוא שומר חיבור מוצפן אחד ל-Fleet Manager:

1. **זיווג.** UAVcast-Pro מבקש מ-Fleet Manager קוד זיווג. אתם מקלידים את הקוד ב-Fleet Manager. לאחר מכן Fleet Manager מעביר לרחפן אישור לקוח משלו.
2. **ערוץ בקרה.** הרחפן מתחבר אל ה-MQTT broker של Fleet Manager דרך TLS בפורט **8883**, ומאומת באמצעות האישור הזה. טלמטריה, heartbeats, פקודות, סשנים של מסוף והגישה מרחוק לממשק הווב של UAVcast-Pro, כולם עוברים בחיבור הזה. זה עובד דרך NAT ורשתות סלולריות, כי הרחפן תמיד מתחבר החוצה.
3. **תוכנת בקרה קרקעית (אופציונלי).** כדי להטיס את הרחפן גם מתוכנה על המחשב שלכם, MavCraft מתחבר דרך הקישור הישיר של הרחפן, ו-QGroundControl או Mission Planner דרך ה-VPN של הרחפן עצמו. Fleet Manager לא צריך אף אחד מאלה כדי להציג את הרחפן ולשלוט בו. ראו [חיבור תחנת קרקע](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/).

## מושגים

| מונח | מה הוא אומר ב-Fleet Manager |
| --- | --- |
| **ארגון** | החברה או הצוות שלכם. רחפנים, משימות והחברים שייכים לארגון אחד. כל משתמש יכול להיות הבעלים של ארגון אחד, ולהיות חבר בכל מספר של ארגונים אחרים. |
| **UAV** | רחפן (או רובר, סירה או כלי רכב אחר) שמריץ UAVcast-Pro, מזווג לארגון אחד בכל רגע נתון. Fleet Manager מזהה אותו לפי מזהה מכשיר ש-UAVcast-Pro מפיק מהמספר הסידורי של המעבד ומדיסק האתחול של המחשב הנלווה, כך שהזהות נשמרת גם אחרי הפעלה מחדש ושינויים ברשת. |
| **זיווג** | חיבור רחפן לארגון באמצעות קוד בן 8 ספרות שמציג UAVcast-Pro. הקוד תקף ל-5 דקות. |
| **תחנת קרקע (GCS)** | מחשב נייד או מחשב שמריץ MavCraft, QGroundControl, Mission Planner או תוכנה דומה, ומקבל את הווידאו והטלמטריה של הרחפן. ראו [חיבור תחנת קרקע](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/). |
| **Connect ID** | הקוד שמזהה את הקישור הישיר של הרחפן. הדביקו אותו ב-MavCraft כדי להטיס את הרחפן בלי VPN. |
| **תפקידים** | **בעלים**, **מנהל** או **צופה**, נקבעים לכל ארגון. צופים יכולים לצפות; מנהלים והבעלים יכולים לזווג, לשלוט ולהגדיר. ראו [תפקידים והרשאות](https://docs.uavmatrix.com/he/fleet-manager/team/roles-and-permissions/). |
| **רישיונות ומקומות** | לכל רחפן מזווג נדרש רישיון UAVcast-Pro פעיל שבבעלות חבר בארגון. חברי צוות לא תופסים מקומות. ראו [רישיונות](https://docs.uavmatrix.com/he/fleet-manager/licenses/). |
| **מצב והתראות** | אזהרות מקוון, לא מקוון, אין MAVLink ו-GPS על המפה וברשימת הצי, וכן הודעות מערכת. ראו [אינדיקטורים והתראות](https://docs.uavmatrix.com/he/fleet-manager/alerts-and-status/). |

## מה צריך

Fleet Manager כלול ברישיון UAVcast-Pro שלכם: בלי מנוי נפרד ובלי מקומות נוספים.

> Fleet Manager כלול ברישיון UAVcast-Pro. לכל רחפן שתזווגו נדרש רישיון אחד.
>
> [קנו את UAVcast-Pro](https://uavmatrix.com/he/checkout) · [מסלולים ותמחור](https://uavmatrix.com/he/products)

- חשבון UAVmatrix (אותו חשבון שבו אתם משתמשים ב-[uavmatrix.com](https://uavmatrix.com/) לקניית רישיונות).
- לפחות מחשב נלווה אחד עם UAVcast-Pro מותקן ורישיון מופעל. ראו [התקנה](https://docs.uavmatrix.com/he/get-started/installation/) ו[הפעלת הרישיון](https://docs.uavmatrix.com/he/get-started/license-activation/).
- אינטרנט ברחפן, עם HTTPS יוצא (443) ו-TCP **8883** פתוחים.

## להתחיל כאן

1. [הגדרת הארגון שלכם](https://docs.uavmatrix.com/he/fleet-manager/set-up-organization/)
2. [הוספת הרחפן הראשון](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/)
3. [חיבור תחנת קרקע](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/)
4. [הזמנת הצוות שלכם](https://docs.uavmatrix.com/he/fleet-manager/team/)

Source: https://docs.uavmatrix.com/he/fleet-manager/
