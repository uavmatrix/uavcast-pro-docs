# UAVcast-Pro

> מדריך לממשק הווב של UAVcast-Pro: לוח בקרה, בקר טיסה, מפת טיסה, תחנות קרקע, מצלמה, מודם, VPN, זיווג ל-Fleet Manager, משתמשים והגדרות.

הסעיף הזה מסביר כל דף בממשק הווב של UAVcast-Pro, לפי הסדר בסרגל הצד של היישום. בכל דף כתוב מה המסך מיועד לו, איך מגדירים אותו, ומופיעה רשימה של כל הגדרה עם ברירת המחדל שלה. חדשים ב-UAVcast-Pro? התחילו מ[ההתחלה המהירה](https://docs.uavmatrix.com/he/get-started/quick-start/).

## תפעול

[לוח בקרהמצב בקר הטיסה, ה-GPS, הקישורים, הווידאו והספק במבט אחד.](https://docs.uavmatrix.com/he/uavcast-pro/dashboard/)[זרמי נתוניםלוחות חיים מותאמים אישית לכל ערך MAVLink או חיישן.](https://docs.uavmatrix.com/he/uavcast-pro/data-streams/)[בקר טיסהחיבור USB או UART עם זיהוי אוטומטי של פורט ו-baud, NTRIP/RTK ומזינים.](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/)[מפת טיסהמפה חיה, תצוגת קוקפיט HUD, חימוש וביטול חימוש, מצבים, משימות, רדיו, בודק וניתוח יומנים.](https://docs.uavmatrix.com/he/uavcast-pro/flight-map/)[תחנות קרקע וווידאויעדים, והגדרה צעד אחר צעד של Mission Planner, QGroundControl, GStreamer, Android ו-VLC.](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/)

## קישוריות

[מודםמודמי HiLink ומודמי 4G/LTE רגילים, עם APN אוטומטי.](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/cellular-modem/)[רשת פרטית וירטואלית (VPN)רשת Tailscale או ZeroTier משלכם, כדי שטלמטריה וווידאו יעבדו ב-4G.](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/)[DNS דינמישמירה על שם מארח שמצביע על כתובת ה-IP הציבורית של הרחפן.](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/dynamic-dns/)[רשתותממשקים ועדיפות Wi-Fi מול מודם.](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/networks/)

## מדיה

[הגדרות מצלמהמצלמות CSI ו-USB, רזולוציה, קצב סיביות, H.264 בהשהיה נמוכה מעל UDP.](https://docs.uavmatrix.com/he/uavcast-pro/camera/)[שתי מצלמותהחלפה לפי ערוץ RC או זרם כפול.](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/)[שמעשמע ממיקרופון בתצוגה ולתחנות הקרקע.](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/)[הקלטותהקלטת וידאו וטלמטריה ברחפן עם סקירת טיסה.](https://docs.uavmatrix.com/he/uavcast-pro/camera/recordings/)

## ניהול

[ניהול ציזיווג הרחפן עם UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/)[משתמשיםכניסת מנהל ומשתמשים לקריאה בלבד.](https://docs.uavmatrix.com/he/uavcast-pro/users/)[יישוםפורט, שפה, יומנים לתמיכה, גיבוי ושחזור של מסד הנתונים.](https://docs.uavmatrix.com/he/uavcast-pro/application-settings/)

## פורטים במבט אחד

| פורט | כיוון | לשימוש ב |
| --- | --- | --- |
| TCP 80 | דפדפן ← רחפן | ממשק הווב (ניתן לשינוי) ומזינים מסוג HTTP |
| UDP 14550 | רחפן ← תחנת קרקע | טלמטריית MAVLink (לכל יעד, ניתן לשינוי) |
| UDP 5600 | רחפן ← תחנת קרקע | וידאו, מצלמה 1 (לכל יעד, ניתן לשינוי) |
| UDP 5601 | רחפן ← תחנת קרקע | וידאו, מצלמה 2 עם זרם כפול (פורט וידאו + 1 כברירת מחדל) |
| UDP 5602 | רחפן ← תחנת קרקע | שמע (פורט וידאו + 2) |
| TCP 8889, UDP 8189 | דפדפן ← רחפן | תצוגה חיה (איתות ומדיה של WebRTC) |
| TCP 8883 | רחפן ← Fleet Manager | חיבור Fleet Manager (MQTT מעל TLS) |
| TCP 2101 | רחפן ← שרת NTRIP | תיקוני RTK (הפורט של השרת) |
| UDP 14600 | חיישן ← רחפן | מזין UDP (ברירת מחדל, ניתן לשינוי) |

Source: https://docs.uavmatrix.com/he/uavcast-pro/
