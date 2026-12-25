# מה זה UAVcast-Pro?

> UAVcast-Pro הופכת מחשב נלווה מסוג Raspberry Pi או Linux לקישור 4G/LTE לטלמטריה MAVLink ולווידאו H.264. ראו איך זה עובד יחד עם Fleet Manager.

UAVcast-Pro היא תוכנה למחשב נלווה שעל הרחפן, בדרך כלל Raspberry Pi. היא קוראת MAVLink מכל בקר טיסה תואם MAVLink (ArduPilot או PX4), מזרימה וידאו H.264 ממצלמה אחת או משתיים, ושולחת את שניהם לתחנת הקרקע שלכם דרך Wi-Fi, אתרנט או מודם 4G/LTE. מגדירים אותה ומנטרים אותה מממשק ווב שרץ על הרחפן.

UAVmatrix Fleet Manager הוא לוח הבקרה בענן שמגיע איתה. מזווגים רחפן שרץ עליו UAVcast-Pro ל-Fleet Manager, ואז רואים את כל הצי על מפה אחת, פותחים טרמינל מרחוק, מתכננים משימות ומעבירים וידאו וטלמטריה לתחנות קרקע בלי הפניית פורטים. Fleet Manager כלול בכל רישיון UAVcast-Pro.

## חיבור הרכיבים

```text
 בקר טיסה ──USB/UART──►  מחשב נלווה עם UAVcast-Pro
 (ArduPilot, PX4)           │  נתב MAVLink, שרת מצלמה, מודם,
 מצלמה/מצלמות ──CSI/USB──► │  VPN, לקוח NTRIP, מקליט, ממשק ווב
                            │
                            ├── UDP 14550 (טלמטריה) ─┐
                            ├── UDP 5600  (וידאו)    ──┼─► Mission Planner / QGroundControl
                            │                          │   ברשת מקומית, ב-VPN או ב-4G
                            └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (אופציונלי)
```

- **ברחפן**: UAVcast-Pro מחזיקה בפורט הטורי של בקר הטיסה ומעבירה MAVLink לכל תחנת קרקע שתוסיפו. שרת המצלמה מקודד H.264 ושולח RTP ב-UDP לאותן תחנות. שום דבר לא מאזין לחיבורי טלמטריה נכנסים, אלא אם תוסיפו כזה.
- **בין הרחפן לקרקע**: ברשת מקומית מספיקה כתובת ה-IP של תחנת הקרקע. ב-4G לרחפן אין כתובת ציבורית, לכן שמים את שני הקצוות ב-VPN. [ה-VPN של Fleet Manager](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/), הכלול בכל רישיון, עושה זאת בשבילכם. UAVcast-Pro יכולה גם להצטרף לרשת Tailscale או ZeroTier שלכם.
- **בענן**: כשהרחפן מזווג, הוא שומר חיבור MQTT יוצא עם אימות תעודה ל-Fleet Manager. ראו [זיווג רחפן עם Fleet Manager](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/).

## יכולות

| אזור | מה זה עושה | דף |
| --- | --- | --- |
| טלמטריה | מזהה אוטומטית את פורט בקר הטיסה ואת קצב ה-baud, מנתב MAVLink לכל מספר של תחנות קרקע, ויעדים אופציונליים לקריאה בלבד | [בקר טיסה](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/), [תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) |
| וידאו | מצלמות CSI ו-USB של Raspberry Pi, שתי מצלמות עם מעבר לפי ערוץ RC או זרם כפול, שמע, צינורות GStreamer מותאמים אישית | [מצלמה ווידאו](https://docs.uavmatrix.com/he/uavcast-pro/camera/) |
| הקלטה | מקליטה על הרחפן את הווידאו והטלמטריה של כל טיסה, עם נגן לסקירת טיסה | [הקלטות](https://docs.uavmatrix.com/he/uavcast-pro/camera/recordings/) |
| מפת טיסה | מפה חיה, קוקפיט HUD, חימוש וביטול חימוש, RTL והמתנה, מתכנן משימות, בודק MAVLink, ניתוח יומני טיסה | [מפת טיסה](https://docs.uavmatrix.com/he/uavcast-pro/flight-map/) |
| קישוריות | מודמי 4G/LTE עם APN אוטומטי, ה-VPN של Fleet Manager או רשת Tailscale או ZeroTier משלכם, DNS דינמי, עדיפות Wi-Fi מול מודם | [קישוריות](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/) |
| RTK | לקוח NTRIP ששולח תיקוני RTCM3 לבקר הטיסה | [NTRIP / RTK](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/ntrip-rtk/) |
| נתונים מותאמים | חיבור חיישנים וסקריפטים ל-MAVLink והצגתם בגרפים | [מזינים](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/injectors/), [זרמי נתונים](https://docs.uavmatrix.com/he/uavcast-pro/data-streams/) |

## מה נדרש

- מחשב נלווה Linux של 64 סיביות (arm64 או amd64). Raspberry Pi 3, 4, 5 ו-Zero 2 W הם הבחירה הנפוצה. מחשבי x86 קטנים עובדים גם, וגם NVIDIA Jetson, Orange Pi ולוחות arm64 אחרים מגרסה UAVcast-Pro 6.5.3. ראו [דרישות חומרה](https://docs.uavmatrix.com/he/get-started/hardware-requirements/).
- בקר טיסה תואם MAVLink: ArduPilot או PX4. שמות מצבי הטיסה בכפתורים עוקבים אחרי ArduPilot.
- רישיון UAVcast-Pro מ[חנות UAVmatrix](https://uavmatrix.com/products/). ראו [רישוי והפעלה](https://docs.uavmatrix.com/he/get-started/license-activation/).
- לטיסות מעבר לטווח ה-Wi-Fi: מודם 4G/LTE וכרטיס SIM עם חבילת גלישה.

## הצעדים הבאים

[התחלה מהירהמ-Raspberry Pi חדש ועד טלמטריה ווידאו ב-Mission Planner או QGroundControl.](https://docs.uavmatrix.com/he/get-started/quick-start/)[התקנת UAVcast-Proפקודה אחת ב-Raspberry Pi OS, Debian או Ubuntu (arm64 ו-amd64).](https://docs.uavmatrix.com/he/get-started/installation/)[הפעלת הרישיוןהפעלה על התקן, בדיקת מקומות בהתקנים והעברת הרישיון לחומרה חדשה.](https://docs.uavmatrix.com/he/get-started/license-activation/)

Source: https://docs.uavmatrix.com/he/get-started/overview/
