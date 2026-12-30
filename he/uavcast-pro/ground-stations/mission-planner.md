# Mission Planner

> חברו את Mission Planner לרחפן UAVcast-Pro: MAVLink מעל UDP 14550, וידאו H.264 חי ב-HUD עם מקור GStreamer מדויק, חומת האש של Windows, מצלמה שנייה ושגיאות נפוצות.

Mission Planner מקבל את הטלמטריה של UAVcast-Pro בפורט UDP 14550, ומציג את הווידאו החי ב-HUD שלו דרך מקור GStreamer בפורט 5600. לטלמטריה צריך לחיצה אחת; לווידאו צריך להדביק צינור (pipeline) פעם אחת, ו-Mission Planner זוכר אותו.

## לפני שמתחילים

- ברחפן: יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של המחשב הזה (כתובת ה-VPN ב-4G), עם **הפעל טלמטריה** מופעל, ו-**הפעל וידאו** מופעל לווידאו.
- המצלמה משדרת ב-**מצלמה ← הגדרות מצלמה**.
- Mission Planner עדכני ב-Windows. מצאו את כתובת ה-IP של המחשב הזה עם `ipconfig` בשורת הפקודה.

## חיבור הטלמטריה

1. בפינה הימנית העליונה של Mission Planner, בחרו ב-**UDP** ברשימת החיבורים הנפתחת. קצב ה-baud לא נלקח בחשבון.
2. לחצו על **Connect**.
3. כשהוא שואל על פורט ההאזנה, השאירו את `14550` (או את **יציאת הטלמטריה** שהגדרתם ברחפן) ולחצו על **OK**.
4. Mission Planner מוריד את הפרמטרים, והרחפן מופיע על המפה.

![תצוגת Flight Data של Mission Planner מחוברת דרך UDP: בתיבת החיבור שבפינה הימנית העליונה מוצג UDP, הקישור UDP14550-1-QUADRO והכפתור DISCONNECT; ב-HUD מוצג DISARMED, Unhealthy AHRS ו-GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*מחובר. בתיבה שבפינה הימנית העליונה מוצג UDP והקישור UDP14550-1-QUADRO, והכפתור כבר כותב DISCONNECT. זו הגדרת בדיקה בלי GPS, ולכן ה-HUD מציג DISARMED, Unhealthy AHRS ו-GPS: No Fix.*

## הצגת הווידאו ב-HUD

1. לחצו לחיצה ימנית על ה-HUD (האופק המלאכותי) ובחרו ב-**Video ← Set GStreamer Source**.

2. הדביקו את הצינור הבא ולחצו על **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. הווידאו מחליף את רקע ה-HUD תוך כמה שניות. נתוני הטיסה נשארים מעליו.

*איור של Mission Planner: תפריט לחיצה ימנית על ה-HUD עם Video מודגש ופריט המשנה שלו Set GStreamer Source.*

*איור Mission Planner, בצורה מפושטת. (1) לחיצה ימנית על ה-HUD, (2) Video, (3) Set GStreamer Source, ואז הדבקת הצינור.*

Mission Planner משתמש בעותק משלו של GStreamer עבור ה-HUD, ולכן לא צריך להתקין אותו בנפרד לפי [GStreamer ב-Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/). אם Mission Planner מציע להוריד את GStreamer, אשרו לו.

שמרו על סוף הצינור בדיוק כמו שמוצג: Mission Planner צריך את `video/x-raw,format=BGRA ! appsink name=outsink` כדי לצייר את התמונה. שנו רק את הפורט.

### השהיה נמוכה

`rtpjitterbuffer` מחליק חבילות שמגיעות באיחור, במחיר של כ-200 ms השהיה. בקישור טוב אפשר לקצר אותו:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

בקישור 4G חלש, השאירו את ה-jitter buffer שבברירת המחדל; התמונה נשברת פחות.

## הרשאת Mission Planner דרך חומת האש של Windows

Windows שואל בפעם הראשונה ש-Mission Planner מאזין ברשת. אשרו אותו ברשתות **Private** ו-**Public**. מתאם ZeroTier או Tailscale מסווג לעיתים קרובות כ-**Public**, ולכן סימון Private בלבד חוסם את ה-VPN.

אם סגרתם את ההודעה, פתחו את הפורטים ב-PowerShell עם הרשאות מנהל:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## מצלמה שנייה (זרם כפול)

כש[זרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/) מופעל, מצלמה 2 נשלחת ל-**פורט וידאו (מצלמה 2)**, כברירת מחדל `5601`. ה-HUD של Mission Planner מציג מקור אחד. או שתחליפו את מקור ה-HUD לפורט 5601 כשצריך את מצלמה 2, או שתצפו במצלמה 2 בחלון GStreamer נפרד: ראו [GStreamer ב-Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/).

שמע (פורט וידאו + 2) לא נלקח בחשבון על ידי Mission Planner. הפעילו אותו עם GStreamer.

## בעיות נפוצות

| תסמין | סיבה ופתרון |
| --- | --- |
| מתחבר ב-Wi-Fi, ואין כלום ב-4G | היעד משתמש בכתובת הרשת המקומית. השתמשו בכתובת ה-VPN של המחשב הזה. |
| *No heartbeat packets received* | הרחפן לא שולח למחשב הזה: כתובת שגויה, **הפעל טלמטריה** כבוי, או חומת האש חוסמת את UDP 14550. |
| הטלמטריה עובדת, ה-HUD נשאר שחור | **הפעל וידאו** כבוי ליעד הזה, המצלמה לא פועלת, או UDP 5600 חסום. בדקו עם [GStreamer ב-Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/). |
| הווידאו קופא או נמרח באפור | אובדן חבילות. הורידו את קצב הסיביות ברחפן והגדירו את **קצב התאוששות של הזרם** ל-15–30 פריימים. |
| הווידאו נעצר כשתוכנה אחרת נפתחת | רק תוכנה אחת יכולה להאזין לפורט UDP. סגרו את חלון GStreamer או את QGroundControl שמשתמשים גם הם ב-5600. |

בדיקות נוספות: [אין וידאו ב-QGroundControl או ב-Mission Planner](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/) ו[אין טלמטריה בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/
