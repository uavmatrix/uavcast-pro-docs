# דרישות חומרה

> אילו Raspberry Pi או מחשבי Linux, בקרי טיסה, מצלמות ומודמי 4G/LTE עובדים עם UAVcast-Pro, וגם דרישות חיווט, חשמל ואחסון.

UAVcast-Pro רצה על מחשב נלווה Linux של 64 סיביות שמחובר לכל בקר טיסה תואם MAVLink (ArduPilot או PX4). מוסיפים מצלמה לווידאו ומודם 4G/LTE לטיסות מעבר לטווח ה-Wi-Fi. השילוב הנפוץ ביותר הוא Raspberry Pi 4 או 5 עם מצלמת Pi ומודם USB.

## מחשב נלווה

UAVcast-Pro מותקנת על כל לוח או מחשב Linux של 64 סיביות עם מעבד **arm64** או **amd64 (x86-64)**, שמריצים Raspberry Pi OS, Debian או Ubuntu. מערכות של 32 סיביות (`armv7l`, `i686`) אינן נתמכות.

| לוח | סטטוס | הערות |
| --- | --- | --- |
| Raspberry Pi 5 | נתמך | אין מקודד H.264 בחומרה. הווידאו מקודד בתוכנה, לכן עקבו אחרי המחוון **עומס מערכת** בדף המצלמה ברזולוציות גבוהות או בשני זרמים. |
| Raspberry Pi 4 | נתמך, מומלץ | איזון טוב בין מעבד, צריכת חשמל ומחיר. 2 GB RAM ומעלה. |
| Raspberry Pi 3 / 3B+ | נתמך | מתאים לטלמטריה ולזרם 720p אחד. ההתקנה לוקחת כ-30 דקות. |
| Raspberry Pi Zero 2 W | נתמך | הקטן והקל ביותר. ההתקנה לוקחת כ-30 דקות; שמרו על וידאו צנוע. |
| Raspberry Pi Compute Module 3+/4 | נתמך | כמו דגם ה-Pi המתאים. |
| NVIDIA Jetson, Orange Pi, Banana Pi ולוחות arm64 אחרים | נתמך | השתמשו באימג׳ Ubuntu או Debian של 64 סיביות מהיצרן. UAVcast-Pro מזהה את הלוחות האלה ומציעה להם את הפורטים הטוריים לבקר הטיסה. השתמשו במצלמת USB (מצלמות CSI של Raspberry Pi דורשות Pi). |
| מחשב x86-64 (Intel NUC, מיני PC, מחשב נייד) | נתמך | משתמש בבנייה amd64. מתאמי USB טורי מופיעים כ-`/dev/ttyUSB*` או `/dev/ttyACM*`. |

הריצו `uname -m` על הלוח כדי לבדוק את הארכיטקטורה. צריך לקבל `aarch64` או `x86_64`.

> **לוחות arm64 שאינם Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi ולוחות arm64 אחרים שאינם Raspberry Pi דורשים UAVcast-Pro 6.5.3 ומעלה. מתקינים ישנים נעצרים עליהם עם *Device is not a Raspberry Pi*.

### אחסון

- **לפחות 500 MB פנויים** בדיסק הראשי, אחרת המתקין נעצר. כרטיס של 8 GB ומעלה הוא המינימום המעשי; השתמשו ב-32 GB ומעלה אם אתם מקליטים וידאו על הרחפן.
- השתמשו בכרטיס microSD טוב עם דירוג A1/A2, או הפעילו מ-SSD. ההקלטות יכולות להישמר גם בכונן USB או ב-SSD (ראו [הקלטות](https://docs.uavmatrix.com/he/uavcast-pro/camera/recordings/)).

> **הרישיון קשור להתקן האחסון**
>
> UAVcast-Pro מזהה התקן לפי המספר הסידורי של המעבד ועוד המספר הסידורי של דיסק ההפעלה (כרטיס SD או SSD). מעבר לכרטיס SD חדש נחשב להתקן חדש. בטלו קודם את הרישום של הישן. ראו [העברת הרישיון לחומרה חדשה](https://docs.uavmatrix.com/he/get-started/license-activation/#move-to-new-hardware).

### חשמל

Raspberry Pi דורש מתח יציב של **5.1 V** שמספיק גם ל-Pi וגם לכל מה שמחובר לפורטי ה-USB שלו. מודם 4G יכול למשוך הרבה מעל 500 mA בזמן שידור, ומצלמת USB מוסיפה עוד.

- הזינו את ה-Pi ממקור BEC או מווסת 5 V ייעודי, בעוצמה שמתאימה לכל העומס. פורט TELEM או USB של בקר טיסה לא יכול להזין את ה-Pi.
- אם המודם מפיל את המתח של ה-Pi, הזינו אותו מ-hub USB עם ספק כוח או מספק 5 V נפרד.
- בדקו את השורה **אספקת חשמל** ב[לוח הבקרה](https://docs.uavmatrix.com/he/uavcast-pro/dashboard/). *המתח נמוך מדי - השתמש באספקת חשמל חזקה יותר* משמעו שה-Pi מקבל מתח נמוך כרגע. *הואט (חום או חשמל)* משמעו שהמעבד מואט.

## בקר טיסה

UAVcast-Pro עובדת עם **כל בקר טיסה MAVLink**: ArduPilot (Copter, Plane, Rover, Sub) ו-PX4, על לוחות ממשפחות Pixhawk ו-Cube, Matek, Holybro, CUAV, mRo ורוב הלוחות האחרים. מומלץ MAVLink 2.

שמות מצבי הטיסה והכפתורים של המצבים (במפת הטיסה וב-Fleet Manager) עוקבים אחרי מצבי ArduPilot עבור Copter, Plane, Rover ו-Sub. בבקר טיסה של PX4, הטלמטריה, הווידאו, הניתוב לתחנות הקרקע, המפה וה-HUD עובדים באותו אופן. כדי לשנות מצבי טיסה של PX4, השתמשו בתחנת הקרקע שלכם.

חברו אותו באחת משתי דרכים:

| חיבור | חיווט | מתי להשתמש |
| --- | --- | --- |
| **USB** | כבל USB מפורט ה-USB של בקר הטיסה למחשב הנלווה. | הפשוט ביותר. אין קצב baud להגדיר. השתמשו בכבל נתונים קצר ואיכותי. |
| **UART / Serial** | TELEM port TX ← RX של המחשב, RX ← TX של המחשב, GND ← GND. או כבל USB-serial (FTDI). | כשפורט ה-USB משמש למשהו אחר, או להתקנה נקייה יותר. הפעילו MAVLink בפורט הזה: `SERIALx_PROTOCOL = 2` (MAVLink2) ב-ArduPilot, `MAV_x_CONFIG` ב-PX4. |

**רק ב-Raspberry Pi:** ה-UART של ה-GPIO הוא `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). המתקין משחרר אותו לבקר הטיסה: הוא מבטל את הקונסולה הטורית לכניסה, וב-Pi 3, 4 ו-Zero 2 W הוא מעביר את ה-Bluetooth מה-UART. לעולם אל תחברו את פין 5 V של בקר הטיסה ל-Pi כששניהם מזינים מספק נפרד.

בלוחות אחרים, השתמשו ב-UART של הלוח (למשל `ttyTHS*` ב-Jetson, `ttyS*` ב-Orange Pi) או במתאם USB-serial.

| פורט TELEM של בקר הטיסה | מחבר GPIO של Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, למשל pin 6 |

TX תמיד הולך ל-RX. אל תחברו את פין 5 V של פורט ה-TELEM.

UAVcast-Pro מוצאת את הפורט וקצב ה-baud לבד. ראו [חיבור בקר הטיסה](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/).

## מצלמות

| מצלמה | הערות |
| --- | --- |
| מודולי מצלמה של Raspberry Pi (v1, v2, v3, HQ, Global Shutter) ומצלמות CSI אחרות של libcamera | ההשהיה הטובה ביותר. Raspberry Pi 5 ומודולי Compute יכולים להפעיל שתי מצלמות CSI. |
| מצלמות אינטרנט USB (UVC) כמו Logitech C920 או C615 | חיבור והפעלה, בלי הגדרה. מזוהות כ-`/dev/video*`. |
| מקורות HDMI (GoPro, גימבלים למצלמה) | דרך גשר HDMI ל-CSI (מוצג כמצלמת CSI) או מקל לכידת HDMI ל-USB (מוצג כמצלמת USB). |
| מצלמות IP וגימבלים עם RTSP | מתווספות כ[מצלמת רשת](https://docs.uavmatrix.com/he/uavcast-pro/camera/network-camera/). |
| כל מה ש-GStreamer יכול לקרוא | דרך [צינור מותאם אישית](https://docs.uavmatrix.com/he/uavcast-pro/camera/custom-pipeline/). |

אפשר להפעיל שתי מצלמות בו-זמנית: להחליף ביניהן לפי ערוץ RC, או להזרים את שתיהן יחד. ראו [שתי מצלמות ומעבר לפי RC](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/). לשמע עובד כל מיקרופון USB, או מצלמת אינטרנט עם מיקרופון מובנה. ראו [שמע](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/).

## מודמי 4G/LTE

UAVcast-Pro תומכת בשני סוגים של מודם USB:

| סוג | איך זה עובד | דוגמאות |
| --- | --- | --- |
| **HiLink** | המודם הוא נתב קטן. הוא מופיע ככרטיס רשת (בדרך כלל `eth1` או `usb0`) ומתחבר לבד. אין מה להגדיר ב-UAVcast-Pro. | Huawei E3372**h** (קושחת HiLink), E8372, רוב המקלות מסוג ״מודם LTE ל-USB עם ממשק ווב״ |
| **רגיל (PPP)** | מנוהל על ידי ModemManager ו-NetworkManager. UAVcast-Pro מחברת אותו, מוצאת את ה-APN ומתחברת מחדש אחרי ניתוקים. | Huawei E3372**s** (קושחת מקל), Quectel EC25 / EG25 / EM06 ומודולי Sierra Wireless במתאם USB |

כל מודם שמופיע ב[רשימת ההתקנים הנתמכים של ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) אמור לעבוד כמודם רגיל. השתמשו בכרטיס SIM עם חבילת גלישה לאזור שלכם, ובדקו אם הספק חוסם תעבורה נכנסת (VPN עוקף את זה). ראו [מודם סלולרי](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/cellular-modem/).

## מחשב תחנת הקרקע

כל מחשב שמריץ Mission Planner, QGroundControl או תחנת קרקע אחרת של MAVLink. כברירת מחדל הוא מקבל טלמטריה ב-UDP 14550 ווידאו ב-UDP 5600. לווידאו ב-Mission Planner צריך להתקין את GStreamer; ב-QGroundControl הוא כלול.

Source: https://docs.uavmatrix.com/he/get-started/hardware-requirements/
