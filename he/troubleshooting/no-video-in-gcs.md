# אין וידאו ב-QGroundControl או ב-Mission Planner

> הטלמטריה עובדת, אבל הווידאו נשאר שחור ב-QGroundControl או ב-Mission Planner? בדקו את המצלמה, את האפשרות ״הפעל וידאו״, כתובת היעד, UDP 5600 ותחנת הקרקע.

הטלמטריה מגיעה והרחפן מופיע על המפה, אבל אזור הווידאו נשאר שחור, או שחלון הווידאו של QGroundControl מציג **WAITING FOR VIDEO**. עברו על הבדיקות לפי הסדר. ברוב המקרים בדיקה 2 או 3 פותרת את הבעיה.

![תצוגת Fly view של QGroundControl מחוברת לכלי ArduPilot: סרגל כלים עם Not Ready ו-Stabilize, משימה של חמש נקודות דרך במפה עם No GPS Lock for Vehicle, וחלון הווידאו בפינה השמאלית התחתונה מציג WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*התסמין ב-QGroundControl: הטלמטריה מגיעה (Not Ready ו-Stabilize בסרגל הכלים; No GPS Lock כי במערך הניסוי הזה אין GPS), אבל חלון הווידאו בפינה השמאלית התחתונה מציג WAITING FOR VIDEO.*

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| הווידאו שחור בתחנת הקרקע ובתצוגה החיה של UAVcast-Pro | המצלמה לא פועלת ברחפן | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-1) |
| התצוגה החיה עובדת, תחנת הקרקע נשארת שחורה | הפעל וידאו כבוי לתחנת הקרקע הזו, או שה-IP שגוי | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-2) |
| עבד ב-Wi-Fi בבית, שחור דרך 4G | היעד משתמש ב-IP מקומי במקום ב-IP של ה-VPN | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-2) |
| הכול נראה תקין, ועדיין שחור ב-Windows | חומת האש חוסמת UDP נכנס בפורט 5600 | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl מציג וידאו, Mission Planner לא | ב-Mission Planner לא הוגדר מקור GStreamer | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-4) |

## בדיקה 1: וידוא שהמצלמה משדרת ברחפן

אם הרחפן לא מפיק וידאו, שום הגדרה בתחנת הקרקע לא תעזור.

1. פתחו את ממשק הווב של UAVcast-Pro ועברו ל-**מצלמה ← הגדרות מצלמה**.
2. ודאו ש-**להפעיל את המצלמה?** הוא **כן** ושמצלמה נבחרה ב-**בחר מצלמה**.
3. ודאו שהמצלמה פועלת: השורה **וידאו** בלוח הבקרה צריכה להציג **פועל**. אם היא עצורה, לחצו על **התחל** בדף המצלמה (הכפתור קורא **הפעל מחדש** כשהמצלמה פועלת).
4. הדליקו את **להפעיל תצוגה חיה?** והסתכלו על **תצוגה חיה**. אם אתם רואים תמונה, המצלמה עובדת ואפשר לעבור לבדיקה 2.
5. אם **בחר מצלמה** מציג **אין מצלמות זמינות**, עברו ל-[המצלמה לא זוהתה](https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/).

![דף הגדרות המצלמה של UAVcast-Pro עם CAM 1 מופעלת ופאנל תצוגה חיה שמציג אין וידאו זמין](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*מצלמה ← הגדרות מצלמה עם CAM 1 מופעלת. התצוגה החיה מציגה אין וידאו זמין, עד שמסמנים את התיבה ״להפעיל תצוגה חיה?״.*

> **התצוגה המקדימה אינה הזרם לתחנת הקרקע**
>
> התצוגה המקדימה בדפדפן עוברת דרך שרת המדיה המובנה (WebRTC בפורט 8889). תחנת הקרקע מקבלת זרם H.264 נפרד מעל UDP. תצוגה שעובדת מוכיחה שהמצלמה עובדת, לא שזרם ה-UDP מגיע ללפטופ שלכם.

אם **יומני פעולות** בדף המצלמה מציינים שמצלמה *does not support* רזולוציה, בחרו ערך אחר ב-**רזולוציה**. UAVcast-Pro עובר לגודל הנתמך הגדול ביותר ומתעד באיזה גודל השתמש.

## בדיקה 2: בדיקת היעד של תחנת הקרקע

UAVcast-Pro שולח וידאו רק ליעדים שבהם הווידאו דלוק. לטלמטריה ולווידאו יש מתגים נפרדים, ו-**שניהם כבויים ביעד חדש**.

1. עברו אל **תחנות קרקע** ומצאו את הכרטיס של המחשב שמריץ את תחנת הקרקע שלכם.
2. ודאו ש-**הפעל נקודת קצה** ו-**הפעל וידאו** דלוקים שניהם.
3. בדקו את **IP או מארח יעד**. זו חייבת להיות כתובת ה-IPv4 של מחשב תחנת הקרקע כפי שהרחפן רואה אותה. שמות מארח לא מתקבלים.
4. ודאו ש-**פורט וידאו** הוא `5600`, או הפורט שבו תחנת הקרקע מאזינה.
5. השדות נשמרים כשיוצאים מהם או לוחצים על Enter. סימן ירוק מאשר את השמירה.

![פורט וידאו 5600 ומתג הפעל וידאו דלוק](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*תחנות קרקע: יעד עם הפעל וידאו דלוק ופורט וידאו 5600.*

> **טסים דרך 4G? השתמשו בכתובת ה-VPN**
>
> בקישור סלולרי הרחפן לא יכול להגיע לכתובת המקומית של הלפטופ שלכם (כמו `192.168.1.20`). השתמשו בכתובת שהלפטופ שלכם מקבל ב-VPN (Fleet Manager VPN, Tailscale או ZeroTier). ב-Windows הריצו `ipconfig` ומצאו את מתאם Tailscale או ZeroTier.

משתמשים ב-Fleet Manager? היעדים נוצרים עבורכם כשמוסיפים קישור זרם, וכל רחפן נוסף באותה תחנת קרקע מקבל פורטים משלו. בדקו את פורט הווידאו המופיע בקישור, ולא את 5600. ראו [קישורי זרם](https://docs.uavmatrix.com/he/fleet-manager/network/stream-bindings/).

## בדיקה 3: מתן הרשאה ל-UDP 5600 בחומת האש

הווידאו מגיע כתעבורת UDP נכנסת. ב-Windows זה חסום כברירת מחדל, גם כשהטלמטריה עוברת, כי תחנת הקרקע ביקשה חריגה.

**Windows**

פתחו את **PowerShell as Administrator** והריצו:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

מתאמי ZeroTier ו-Tailscale מסווגים לעיתים קרובות כרשת *Public*. כלל שנוצר כך חל על כל הפרופילים.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

חומת האש של macOS מאפשרת UDP נכנס לאפליקציות שאתם מאשרים. אם לחצתם על *דחה* כש-QGroundControl הופעל לראשונה, אפשרו לה שוב ב-**System Settings ← Network ← Firewall ← Options**.

## בדיקה 4: הגדרת הווידאו בתחנת הקרקע

**QGroundControl**

1. לחצו על סמל **Q**, ואז על **Application Settings**.
2. פתחו את הגדרות הווידאו (**Video**, או **General ← Video** בגרסאות ישנות יותר).
3. הגדירו את **Source** ל-**UDP h.264 Video Stream**, ובדקו שכתובת ה-UDP משתמשת בפורט `5600` (**UDP URL** `0.0.0.0:5600` בגרסאות הנוכחיות, **UDP Port** `5600` בגרסאות ישנות יותר).
4. חזרו ל-Fly view. אריח הווידאו אמור להציג תמונה תוך כמה שניות.

**Mission Planner**

Mission Planner מציג את הווידאו ב-HUD. אם הוא נשאר שחור, הגדירו את המקור ידנית:

1. לחצו לחיצה ימנית על ה-HUD ובחרו **Video ← Set GStreamer Source**.
2. הדביקו את הצינור הבא ואשרו:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## בדיקה 5: בדיקת הזרם בלי תחנת קרקע

הבדיקה הזו מוציאה מהתמונה את תוכנת תחנת הקרקע. אם נפתח חלון עם וידאו, הרחפן, הרשת וחומת האש תקינים, והבעיה נמצאת בהגדרות תחנת הקרקע.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **ב-Windows: בחרו בהתקנה המלאה**
>
> כשאתם מתקינים את GStreamer (MSVC 64-bit runtime), בחרו **Complete**. ההתקנה Typical משמיטה את מפענח ה-H.264, והפקודה נכשלת עם `no element "avdec_h264"`.

סגרו את הבדיקה לפני שאתם פותחים שוב את תחנת הקרקע: בכל רגע רק תוכנה אחת יכולה להאזין בפורט 5600. הגדרת המקלט צעד אחר צעד: [Mission Planner](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/qgroundcontrol/), ו-GStreamer ב-[Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/), ב-[Linux](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/) או ב-[macOS](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/).

> **יש וידאו, אבל מקוטע ב-4G?**
>
> ראו [וידאו מקוטע או מעוכב](https://docs.uavmatrix.com/he/troubleshooting/choppy-or-delayed-video/).

## אם עדיין אין וידאו

[הורידו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) כשנבחר **שרת מצלמה** ברשימת היומנים, ושלחו אותם אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** יחד עם גרסת UAVcast-Pro, דגם המצלמה ותחנת הקרקע שאתם משתמשים בה.

ראו גם: [הגדרות מצלמה](https://docs.uavmatrix.com/he/uavcast-pro/camera/) · [תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/
