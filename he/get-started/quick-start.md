# התחלה מהירה

> חברו בקר טיסה MAVLink ל-UAVcast-Pro וקבלו טלמטריה ווידאו חי ב-Mission Planner או QGroundControl, קודם ברשת המקומית ואז ב-4G/LTE.

המדריך הזה לוקח רחפן עם UAVcast-Pro מותקנת לטלמטריה ווידאו חיים ב-Mission Planner או ב-QGroundControl. תתחילו ברשת המקומית, שבה יש פחות דברים שיכולים להשתבש, ואחר כך תעברו ל-4G/LTE. החלק המקומי לוקח כ-10 דקות.

## לפני שמתחילים

- UAVcast-Pro מותקנת וההתקן הופעל מחדש. ראו [התקנה](https://docs.uavmatrix.com/he/get-started/installation/).
- מפתח הרישיון שלכם. ראו [רישוי והפעלה](https://docs.uavmatrix.com/he/get-started/license-activation/).
- בקר הטיסה מחובר למחשב הנלווה ב-USB או בפורט TELEM, ומקבל הזנה.
- מצלמה מחוברת (אופציונלי).
- מחשב נייד עם Mission Planner או QGroundControl **באותה רשת** כמו הרחפן. רשמו את כתובת ה-IP של המחשב הנייד (`ipconfig` ב-Windows, `ip a` ב-Linux, **System Settings ← Network** ב-macOS).

## 1. הפעלת הרישיון

> כדי להפעיל את הרחפן צריך רישיון UAVcast-Pro. קנו אחד בחנות UAVmatrix.
>
> [קנו את UAVcast-Pro](https://uavmatrix.com/he/checkout) · [מסלולים ותמחור](https://uavmatrix.com/he/products)

1. פתחו `http://<drone-ip>` בדפדפן. תגיעו אל **יישום**.
2. הדביקו את המפתח ב-**הזן מפתח רישיון** ובחרו ב-**אמת**.

הסרגל הצדדי נפתח. עכשיו עברו ל-**משתמשים**, בחרו ב-**הוסף משתמש** וצרו חשבון מנהל, כדי שממשק הווב לא יהיה פתוח לכל מי שברשת.

## 2. חיבור בקר הטיסה

1. עברו ל-**בקר טיסה ← חיבור**.
2. תחת **סוג חיבור**, בחרו **USB** או **UART / Serial** בהתאם לחיווט שלכם.
3. השאירו את **פורט** ו-**קצב baud** על **אוטומטי**.
4. אם לוח המצב מציג **החיבור נעצר**, בחרו ב-**התחבר**.
5. המתינו עד שהמצב ישתנה ל-**מחובר**. **מידע MAVLink** יתמלא בסוג הכלי, מצב הטיסה, GPS וסוללה, ובסרגל העליון יופיע **בקר הטיסה מחובר**.

![דף החיבור של בקר הטיסה: מחובר דרך USB, בדיקת החיבור עם ארבעה שלבים שעברו, ומפענח ה-MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*בקר טיסה ← חיבור עם קישור USB פעיל.*

נתקעתם על **ממתין להתקן**, **מזהה קצב baud** או **אין heartbeat**? בחרו ב-**זיהוי אוטומטי** וקראו את הלוח **בדיקת חיבור**: הוא מציין את הדבר הראשון שלא תקין. עוד ב[בקר טיסה](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/).

## 3. שליחת טלמטריה וווידאו למחשב הנייד

1. עברו ל-**תחנות קרקע**. יש כבר כרטיס יעד ריק אחד.
2. הזינו **שם**, למשל `Laptop`.
3. ב-**IP או מארח יעד**, הזינו את כתובת ה-IPv4 של המחשב הנייד, למשל `192.168.1.20`, ולחצו Enter. סימון ירוק אומר שזה נשמר.
4. השאירו את **יציאת טלמטריה** על `14550` ואת **פורט וידאו** על `5600`.
5. הפעילו את **הפעל טלמטריה**.
6. הפעילו את **הפעל וידאו** אם יש מצלמה.

השדות נשמרים כשיוצאים מהם. אין כפתור שמירה.

## 4. הפעלת המצלמה

דלגו על זה אם אין לכם מצלמה.

1. עברו ל-**מצלמה ← הגדרות מצלמה**.
2. הגדירו את **להפעיל את המצלמה?** על **כן**.
3. לחצו על המשבצת **מצ׳ 1** ובחרו את המצלמה שלכם, למשל *Raspberry Pi Camera - imx708 (CSI)* או מצלמת האינטרנט USB שלכם.
4. תחת **הגדרות מצלמה**, בחרו **רזולוציה**. התחילו עם `1280x720` או הגודל הקרוב ביותר שהמצלמה שלכם מציעה.
5. השאירו את **בחר FPS** על **אוטומטי** ואת **קצב סיביות** על `0` (אוטומטי).
6. תחת **הגדרות זרם**, סמנו את **להפעיל תצוגה חיה?** ובחרו ב-**התחל**. **תצוגה חיה** מציגה את התמונה.

## 5. פתיחת תחנת הקרקע

**QGroundControl**

QGroundControl מאזינה ל-UDP 14550 כברירת מחדל, ולכן הרחפן מופיע לבד תוך כמה שניות.

לווידאו: לחצו על סמל ה-**Q** ← **Application Settings** ← **Video** (בגרסאות ישנות, החלק **Video** תחת **General**). הגדירו את **Source** ל-**UDP h.264 Video Stream** והשאירו את פורט ה-UDP ברירת המחדל `5600`. הווידאו מופיע בתצוגת Fly.

**Mission Planner**

בפינה הימנית העליונה בחרו ב-**UDP**, בחרו ב-**Connect** ואשרו את הפורט `14550`.

![תצוגת Flight Data של Mission Planner מחוברת ב-UDP: בתיבת החיבור שבפינה הימנית העליונה מופיעים UDP, הקישור UDP14550-1-QUADRO וכפתור DISCONNECT; ה-HUD מציג DISARMED, Unhealthy AHRS ו-GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner מחובר ב-UDP 14550: תיבת החיבור (למעלה מימין) מציגה את הקישור ואת DISCONNECT. זה מערך ספסל בלי GPS, ולכן Unhealthy AHRS ו-GPS: No Fix ב-HUD.*

לווידאו: לחצו קליק ימני על ה-HUD ← **Video** ← **Set GStreamer Source**, והדביקו:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

למדריכים מלאים עם צילומי מסך ותיקונים: [Mission Planner](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/android/), ו-GStreamer ב-[Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/), ב-[Linux](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/) או ב-[macOS](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/).

> **חומת האש של Windows**
>
> Windows חוסם UDP נכנס, אלא אם האפליקציה ביקשה חריגה. אם הטלמטריה או הווידאו לא מגיעים, אשרו את Mission Planner או QGroundControl דרך חומת האש עבור רשתות **פרטיות וציבוריות**, או פתחו את UDP 14550 ו-5600.

עכשיו יש לכם טלמטריה וווידאו ברשת המקומית. בשורה **תחנת קרקע** בלוח הבקרה כתוב *שולח · … packets/s*.

## 6. טיסה ב-4G/LTE

ברשת סלולרית, לרחפן אין כתובת שהמחשב הנייד שלכם יכול להגיע אליה, לכן שניהם מצטרפים לאותו VPN. ה-VPN של Fleet Manager כלול ברישיון שלכם.

1. חברו את המודם. ב-**מודם**, הגדירו את **סוג מודם** ל-**HiLink** או ל-**רגיל (PPP)**. השאירו את **שם נקודת הגישה (APN)** ריק: UAVcast-Pro מוצאת את ה-APN. ראו [מודם סלולרי](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/cellular-modem/).
2. התחברו ל-[Fleet Manager](https://fleet-manager.uavmatrix.com/), פתחו את **רשת** ובחרו ב-**הפעלת רשת VPN** אם היא עדיין לא פעילה.
3. זווגו את הרחפן: ב-UAVcast-Pro, **ניהול ← ניהול צי ← התחבר ל-Fleet Manager**, ואז הזינו את הקוד ב-Fleet Manager תחת **צי ← זווג מכשיר**. השאירו את **הפעל VPN לרחפן הזה** מסומן.
4. חברו את המחשב הנייד ל-VPN: התקינו Tailscale והריצו את **פקודת חיבור GCS** מדף **רשת** של Fleet Manager, ואז סמנו את המחשב הנייד כ-**תחנת בקרה קרקעית (GCS)**.
5. ב-**רשת ← שיוכי שידור**, הוסיפו שיוך מהרחפן למחשב הנייד. Fleet Manager שולח את היעד לרחפן, ועמודת **יציאות** מראה באילו פורטים להאזין.
6. ב-**רשתות**, בחרו ב-**עדיפות למודם (מצב חוץ)** כדי שהתעבורה תעבור דרך המודם כשה-Wi-Fi נופל.

המדריך המלא: [טיסה מעבר לטווח הראייה ב-4G](https://docs.uavmatrix.com/he/guides/bvlos-4g/). כבר יש לכם רשת Tailscale או ZeroTier משלכם? הצטרפו אליה עם הרחפן והמחשב הנייד במקום זה, והשתמשו בכתובת ה-VPN של המחשב הנייד כיעד: ראו [VPN](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/).

> **הגדירו הגנת GCS לפני טיסה ב-LTE**
>
> קישורים סלולריים נופלים. ודאו שבקר הטיסה מוגדר עם הגנת GCS (`FS_GCS_ENABLE` ב-ArduPilot, `NAV_DLL_ACT` ב-PX4). הסרגל העליון מציג **הגנת GCS הופעלה** או **הגנת GCS כובתה**.

## הצעדים הבאים

- [שתי מצלמות, מעבר לפי RC וזרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/)
- [הקלטת כל טיסה על הרחפן](https://docs.uavmatrix.com/he/uavcast-pro/camera/recordings/)
- [תיקוני RTK ב-4G עם NTRIP](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/ntrip-rtk/)
- [זיווג הרחפן עם Fleet Manager](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/he/get-started/quick-start/
