# טיסה מעבר לקו הראייה ב-4G

> טיסה עם רחפן ברשת 4G/LTE בעזרת UAVcast-Pro, מודם סלולרי ו-VPN משלכם (Tailscale או ZeroTier), עם טלמטריה וווידאו חי ב-QGroundControl או ב-Mission Planner.

המדריך הזה לוקח אתכם משולחן העבודה ועד לטיסה ברשת הסלולרית: טלמטריה וווידאו חי ב-QGroundControl או ב-Mission Planner, בכל מקום שיש קליטה משני הצדדים. מעל 4G לרחפן אין כתובת ציבורית שהמחשב הנייד שלכם יכול להגיע אליה, לכן הרחפן והמחשב הנייד מצטרפים לאותו VPN — ה-tailnet של Tailscale או רשת ZeroTier משלכם — ואף צד לא צריך כתובת IP ציבורית או הפניית פורטים.

[Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/) מציג ומפעיל את הרחפן בלי VPN בכלל; המדריך הזה מיועד למקרה שאתם רוצים גם תחנת קרקע משלכם מעליו.

**משך:** בערך שעה. **נדרש:**

- מחשב נלווה (Raspberry Pi 4 או 5, או [לוח נתמך](https://docs.uavmatrix.com/he/reference/supported-hardware/) אחר) עם UAVcast-Pro [מותקן](https://docs.uavmatrix.com/he/get-started/installation/) ו[הרישיון מופעל](https://docs.uavmatrix.com/he/get-started/license-activation/).
- בקר טיסה עם MAVLink (ArduPilot או PX4), וכבל נתונים USB או חיווט TELEM.
- מודם USB 4G/LTE וכרטיס SIM לחבילת נתונים. בטלפון, כבו קודם את קוד ה-PIN של ה-SIM, זה חוסך צרות.
- מצלמה, אם אתם רוצים וידאו.
- מחשב נייד עם QGroundControl או Mission Planner, ו[לקוח Tailscale](https://tailscale.com/download) או ZeroTier.
- tailnet של Tailscale או רשת ZeroTier משלכם, עם חשבון שמאפשר להכניס מכשירים.

> **כללים לטיסה מעבר לקו הראייה הישיר**
>
> טיסה מעבר לקו הראייה הישיר (BVLOS) דורשת אישור ברוב המדינות. UAVcast-Pro נותן לכם את הקישור; האישור התפעולי, הערכת הסיכונים וה-failsafe הם באחריותכם.

## איך כל החלקים מתחברים

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

הרחפן שולח MAVLink וווידאו H.264 אל כתובת ה-VPN של המחשב הנייד שלכם. ה-VPN הופך את המחשב הנייד לנגיש דרך 4G, כאילו שניהם נמצאים באותה רשת מקומית.

## 1. חיבור בקר הטיסה

1. חברו את בקר הטיסה למחשב הנלווה דרך USB, או חברו חיווט ליציאת TELEM (TX←RX, RX←TX, GND←GND) והפעילו MAVLink ביציאה הזו (`SERIALx_PROTOCOL = 2` ב-ArduPilot, `MAV_x_CONFIG` ב-PX4).
2. ב-UAVcast-Pro, פתחו את **בקר טיסה ← חיבור**. בחרו ב-**USB** או ב-**UART / Serial** תחת **סוג חיבור**, והשאירו את **פורט** ו-**קצב baud** על **אוטומטי**.
3. המתינו לסטטוס **מחובר** ולכלי טיס שמופיע ב-**כלי טיס**. אם הסטטוס נשאר על **אין heartbeat**, ראו [אין heartbeat ב-MAVLink](https://docs.uavmatrix.com/he/troubleshooting/no-mavlink-heartbeat/).

## 2. הגדרת המודם

1. חברו את המודם ופתחו את **מודם**.
2. ב-**להפעיל מודם סלולרי?** בחרו **כן**, ובחרו את **סוג מודם**: **HiLink** למודמים שפועלים כמתאם רשת USB (למשל Huawei E3372h), **רגיל (PPP)** לשאר.
3. במודם רגיל, השאירו את **שם נקודת גישה (APN) (אופציונלי)** ריק. UAVcast-Pro מוצא את ה-APN של כרטיס ה-SIM שלכם ושומר אותו.
4. תחת **מידע על המודם**, המתינו עד שיופיעו מפעיל סלולרי וכתובת IPv4.
5. היכנסו ל-**רשתות** ובחרו ב-**עדיפות למודם (מצב חוץ)**, כך שהתעבורה תיצא דרך המודם גם כש-WiFi זמין באזור.

פרטים נוספים: [מודם סלולרי](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/cellular-modem/). אם המודם מתחבר אבל שום דבר לא נטען: [המודם מחובר, אין אינטרנט](https://docs.uavmatrix.com/he/troubleshooting/modem-no-internet/).

## 3. העברת הרחפן ל-VPN

1. ב-UAVcast-Pro פתחו את הגדרות **VPN** והגדירו את **הפעל VPN** ל-**כן**.
2. בחרו ב-**Tailscale** או ב-**ZeroTier** והתחברו מהרחפן: ל-Tailscale השתמשו ב-**כניסה דרך הדפדפן ← צור כתובת כניסה** או ב-**מפתח אימות**; ל-ZeroTier הזינו את **מזהה הרשת** שלכם ואשרו את הרחפן בבקר ה-ZeroTier שלכם.
3. המתינו עד ש-**מידע על VPN** יציג **מחובר** עם כתובת `100.x.y.z` (Tailscale) או `10.x` (ZeroTier).

פרטים: [גישה לרחפן דרך 4G עם VPN](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/) ו[גישה מרחוק עם Tailscale](https://docs.uavmatrix.com/he/guides/remote-access-tailscale/).

## 4. חיבור המחשב הנייד לאותו VPN

1. התקינו את לקוח Tailscale או ZeroTier במחשב הנייד, והצטרפו לאותו tailnet או לאותה רשת.
2. רשמו את כתובת ה-VPN של המחשב הנייד: `tailscale ip` (או אפליקציית Tailscale), או כתובת מתאם ZeroTier.
3. בדיקה: הריצו `ping <drone VPN IP>` מהמחשב הנייד. עכשיו אפשר לפתוח את ממשק הווב של הרחפן בכתובת `http://<drone VPN IP>/`.

## 5. שליחת טלמטריה וווידאו למחשב הנייד

1. ב-UAVcast-Pro פתחו את **Ground Control Stations** ולחצו על **הוסף יעד**.
2. ב-**IP או מארח יעד**, הזינו את כתובת ה-**VPN** של המחשב הנייד, לא את כתובת ה-Wi-Fi שלו.
3. הגדירו את פורטי הטלמטריה והווידאו. ברירות המחדל הן `14550` ו-`5600`. הפעילו את **טלמטריה** ו**וידאו**.
4. במחשב הנייד, אפשרו UDP נכנס על הפורטים האלה בחומת האש (הפקודות מופיעות ב-[אין וידאו, בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/#check-3)).

## 6. הפעלת המצלמה

1. פתחו את **מצלמה ← הגדרות מצלמה**, הגדירו את **להפעיל את המצלמה?** ל**כן** ובחרו את המצלמה ב-**בחר מצלמה**.
2. ב-LTE התחילו עם **רזולוציה** 1280×720, **בחר FPS** בין 15 ל-20 ו-**קצב סיביות:** בערך 1000–1500 kbps.
3. ההגדרות נשמרות תוך כדי עריכה. לחצו על **התחל** אם המצלמה עוד לא פועלת.

## 7. פתיחת תחנת הקרקע

- **QGroundControl** מתחבר לבדו ל-UDP 14550. לווידאו, הגדירו את **Source** ל-**UDP h.264 Video Stream** בפורט הווידאו של היעד, בהגדרות הווידאו.
- **Mission Planner**: בחרו ב-**UDP**, לחצו על **Connect** והזינו את פורט הטלמטריה של היעד. לווידאו, הגדירו את מקור ה-GStreamer כמתואר בעמוד [Mission Planner](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/).

## 8. בדיקה ב-4G לפני הטיסה

1. כבו את ה-Wi-Fi של המחשב הנלווה, או הרחיקו ממנו את הרחפן, כך שהנתיב היחיד יהיה המודם.
2. בדקו את לוח הבקרה: **סלולרי** מחובר, **VPN** מחובר, **תחנת קרקע** עם *שולח*, **וידאו** פועל.
3. צפו בקישור במשך 10 דקות על הקרקע, רצוי באתר ההמראה. חפשו הקפאות של הווידאו ופערים בטלמטריה.
4. ב-**בקר טיסה ← חיבור**, בדקו את **מידע על הגנת GCS**. אם מופיעה **אזהרה - הגנה מושבתת**, הפעילו את הגנת ה-GCS בבקר הטיסה (ArduPilot: `FS_GCS_ENABL` ב-Plane, `FS_GCS_ENABLE` ב-Copter; PX4: `NAV_DLL_ACT`) ובחרו את הפעולה שלו, כך שהרחפן יפעל מעצמו כשהקישור נפסק.

> **הקליטו כל טיסה**
>
> הפעילו את **הקלט אוטומטית כשהרחפן מחומש** תחת **מצלמה ← הקלטות ← הגדרות**. תקבלו את הווידאו ואת יומן הטלמטריה של כל טיסה לניתוח מאוחר יותר: [הקלטת טיסות וניתוחן](https://docs.uavmatrix.com/he/guides/recording-flight-review/).

> **UAVnet מופסק**
>
> UAVnet, בקר ה-ZeroTier המתארח של UAVmatrix, מופסק. אם הרחפנים שלכם משתמשים היום ברשת UAVnet, העבירו אותם לרשת Tailscale או ZeroTier משלכם, כמתואר למעלה.

## הצעדים הבאים

- [שידור למספר תחנות קרקע](https://docs.uavmatrix.com/he/guides/multiple-ground-stations/)
- [הוספת תיקוני RTK משרת NTRIP](https://docs.uavmatrix.com/he/guides/rtk-ntrip-caster/)
- מנהלים כמה רחפנים? [הטמעת צי רחפנים ב-Fleet Manager](https://docs.uavmatrix.com/he/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/he/guides/bvlos-4g/
