# אין טלמטריה ב-QGroundControl או ב-Mission Planner

> בקר הטיסה מחובר ב-UAVcast-Pro, אבל QGroundControl או Mission Planner ממשיכים לחכות? בדקו הפעל טלמטריה, כתובת ה-IP, UDP 14550 וה-VPN.

UAVcast-Pro מציג את בקר הטיסה כ-**מחובר**, אבל QGroundControl מציין *Waiting for vehicle connection*, או ש-Mission Planner מסתיים בפסק זמן עם *No heartbeat packets received*. הרחפן שומע את בקר הטיסה; הטלמטריה פשוט לא מגיעה לתחנת הקרקע שלכם.

אם UAVcast-Pro עצמו מציג **אין heartbeat**, תקנו את זה קודם: [אין heartbeat של MAVLink מבקר הטיסה](https://docs.uavmatrix.com/he/troubleshooting/no-mavlink-heartbeat/).

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| בלוח הבקרה, בשורה תחנת קרקע: לא הוגדר כלום, או לא שולח | אין יעד, או שהפעל טלמטריה כבוי | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/#check-1) |
| הלוח אומר שולח, אבל תחנת הקרקע לא רואה כלום | IP שגוי, חומת אש, או שתחנת הקרקע מאזינה בפורט אחר | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/#check-2) |
| עבד ב-Wi-Fi, אבל כלום לא מגיע דרך 4G | היעד הוא IP מקומי ולא כתובת ה-VPN | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/#check-3) |
| התחברתם בעבר דרך TCP 5760, והפסיק אחרי עדכון | TCP 5760 נסגר בגרסה v6.5.0 | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/#check-4) |
| הטלמטריה מופיעה, אבל פקודות ושינויי מצב לא עושים כלום | האפשרות לקריאה בלבד דלוקה ליעד הזה | [בדיקה 5](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/#check-5) |

## בדיקה 1: האם הטלמטריה נשלחת?

1. פתחו את **לוח בקרה** וקראו את השורה **תחנת קרקע** בכרטיס הסטטוס.

   - **לא הוגדר כלום**: אין יעד. הוסיפו יעד בשלב 2.
   - **לא שולח**: יעד קיים, אבל שום דבר לא יוצא.
   - **שולח אל … · n חבילות לשנייה**: הטלמטריה יוצאת מהרחפן. עברו לבדיקה 2.

2. עברו אל **תחנות קרקע**. לחצו על **הוסף יעד** אם הרשימה ריקה.

3. בכרטיס של המחשב שלכם הדליקו את **הפעל נקודת קצה** ואת **הפעל טלמטריה**. גם הווידאו וגם הטלמטריה כבויים ביעד חדש.

4. הזינו את כתובת ה-IPv4 של המחשב ב-**IP או מארח יעד**, והשאירו את **יציאת טלמטריה** על `14550`.

![החלק של הטלמטריה ביעד, עם הפעל טלמטריה דלוק ו-לקריאה בלבד כבוי](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*תחנות קרקע: יעד עם הפעל טלמטריה דלוק.*

> **כתובות לא תקינות מדולגות**
>
> UAVcast-Pro מקבל רק כתובות IPv4, כמו `192.168.1.10`. אם תנסו לשמור שם מארח, תקבלו *Enter a valid IPv4 address, for example 192.168.1.10.* כתובת חסרה או לא תקינה נשמטת מנתב הטלמטריה, וה-**בדיקת חיבור** בדף בקר טיסה מציג אותה.

## בדיקה 2: וידוא שתחנת הקרקע מאזינה

UAVcast-Pro שולח MAVLink מעל UDP אל הכתובת והפורט שהגדרתם. תחנת הקרקע חייבת להאזין בפורט הזה.

- **QGroundControl** מאזין ל-UDP 14550 כברירת מחדל. אם שיניתם את **יציאת טלמטריה**, הוסיפו קישור תקשורת UDP באותו פורט תחת **Application Settings ← Comm Links**.
- **Mission Planner**: בחרו **UDP** ברשימה הנפתחת לחיבור בפינה הימנית העליונה, לחצו על **Connect** ואשרו את הפורט `14550`.
- בפורט אחד יכולה להאזין רק תוכנה אחת. סגרו את MAVProxy, QGroundControl שנייה או כלי אחר שעלול לתפוס את 14550.
- אפשרו UDP נכנס 14550 בחומת האש. הפקודות נמצאות ב-[אין וידאו, בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-3).

## בדיקה 3: שימוש בכתובת ה-VPN דרך סלולר

ב-4G הרחפן לא יכול להגיע לכתובת מקומית כמו `192.168.1.20`. הכניסו את כתובת ה-VPN של המחשב שלכם (Fleet Manager VPN, Tailscale או ZeroTier) ב-**IP או מארח יעד**.

מהמחשב בצעו ping לכתובת ה-VPN של הרחפן. אם ה-ping נכשל, ה-VPN הוא הבעיה: ראו [ה-VPN מחובר, אבל אין גישה לרחפן](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/).

## בדיקה 4: TCP 5760 כבר לא עובד

מהגרסה v6.5.0 נתב הטלמטריה לא מקבל חיבורי TCP בפורט 5760, כך שרק תחנות הקרקע שהוספתם והדלקתם מקבלות נתונים. אם נהגתם לחבר את Mission Planner דרך TCP 5760, הוסיפו את המחשב שלכם כיעד והתחברו במקום זאת דרך UDP.

## בדיקה 5: פקודות לא מתקבלות

אם הטלמטריה מופיעה, אבל חימוש, שינויי מצב או העלאת משימות לא עושים כלום, בדקו את **לקריאה בלבד** ביעד הזה. האפשרות לקריאה בלבד חוסמת כל מה ששינה את הכלי (פקודות, שינויי מצב, כתיבת פרמטרים ומשימות), כך שתחנת הקרקע יכולה רק לצפות. זה חל מ-UAVcast-Pro 6.5.3; בגרסאות קודמות האפשרות לא חוסמת כתיבת פרמטרים. תחנות קרקע מסוימות מציגות אזהרות במצב הזה, כי חלק מהבקשות שלהן נשארות ללא מענה.

## אם עדיין אין כלום

[הורידו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) כשנבחר **מנהל Mavlink** ושלחו אותם אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. ציינו באיזו תחנת קרקע אתם משתמשים ואת כתובת ה-IP שלה.

ראו גם: [תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) · [פורטים ופרוטוקולים](https://docs.uavmatrix.com/he/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/
