# תחנות קרקע

> הוסיפו יעדים לתחנות קרקע ב-UAVcast-Pro כדי לשדר טלמטריה MAVLink (UDP 14550) ווידאו H.264 (UDP 5600) ל-Mission Planner, ל-QGroundControl או למספר מחשבים.

יעד אומר ל-UAVcast-Pro לאן לשלוח טלמטריה וווידאו. כל יעד מורכב מכתובת IP, פורט טלמטריה ופורט וידאו. UAVcast-Pro שולח לכל היעדים הפעילים בו זמנית דרך UDP, כך ש-Mission Planner על מחשב נייד אחד ו-QGroundControl על טאבלט יכולים לקבל את הרחפן יחד. פתחו את **תחנות קרקע** בסרגל הצד.

![דף תחנת קרקע עם שני כרטיסי יעד ולחצן ״הוסף יעד״](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*שני כרטיסי יעד: אחד כבוי וריק, ואחד פעיל עם טלמטריה ווידאו מופעלים.*

## הוספת יעד

1. לחצו על **הוסף יעד**. כרטיס חדש מופיע. (התקנה חדשה כבר כוללת כרטיס ריק אחד.)
2. הזינו **שם**, למשל `Pilot laptop`.
3. הזינו את כתובת IPv4 של המחשב של תחנת הקרקע ב-**IP או מארח יעד** ולחצו על Enter. סימון ירוק פירושו שהיא נשמרה.
4. בדקו את **יציאת טלמטריה** (ברירת מחדל `14550`) ואת **פורט וידאו** (ברירת מחדל `5600`). השתמשו בפורטים שתחנת הקרקע שלכם מאזינה להם.
5. הפעילו את **הפעל טלמטריה** ואם אתם רוצים וידאו, את **הפעל וידאו**.

כל שדה נשמר כשלוחצים על Enter או יוצאים ממנו. אין כפתור שמירה. ניתוב הטלמטריה מתעדכן בתוך כמה שניות.

> **השתמשו בכתובת IPv4 ולא בשם מארח**
>
> למרות התווית **IP או מארח יעד**, UAVcast-Pro מקבל רק כתובת IPv4 כמו `192.168.1.20` או כתובת VPN כמו `10.147.17.5`. שמות מארח נדחים עם ההודעה *הזינו כתובת IPv4 תקינה, למשל 192.168.1.10.*

## איזו כתובת IP להשתמש

| איפה נמצאת תחנת הקרקע | איזו כתובת להזין |
| --- | --- |
| באותה רשת Wi-Fi או Ethernet כמו הרחפן | כתובת הרשת המקומית של תחנת הקרקע, למשל `192.168.1.20`. |
| בכל מקום, דרך 4G/LTE | כתובת ה-**VPN** של תחנת הקרקע (ZeroTier, Tailscale או Fleet Manager). ראו [VPN](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/). |
| כמה מחשבים | יעד אחד לכל מחשב. |

## הגדרות היעד

| הגדרה | ברירת מחדל | ערכים | הערות |
| --- | --- | --- | --- |
| **הפעל נקודת קצה** | מופעל | מופעל, כבוי | מתג ראשי. כיבוי עוצר טלמטריה, וידאו ושמע ליעד הזה, אבל שומר על ההגדרות שלו. |
| **שם** | ריק | עד 49 תווים | מוצג בכרטיס וב-לוח הבקרה. |
| **IP או מארח יעד** | ריק | כתובת IPv4 | נדרש לפני שאפשר להפעיל טלמטריה או וידאו. |
| **יציאת טלמטריה** | `14550` | 1–65535 | פורט ה-UDP שתחנת הקרקע מאזינה בו ל-MAVLink. |
| **פורט וידאו** | `5600` | 1–65535 | פורט UDP לווידאו H.264 ב-RTP (מצלמה 1). |
| **פורט וידאו (מצלמה 2)** | ריק = פורט וידאו + 1 | 1–65535 | מוצג רק כש[זרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/) מופעל. |
| **הפעל וידאו** | כבוי | מופעל, כבוי | שולח את זרם המצלמה ליעד הזה. |
| **הפעל טלמטריה** | כבוי | מופעל, כבוי | שולח MAVLink ליעד הזה, ומקבל ממנו פקודות בחזרה. |
| **לקריאה בלבד** | כבוי | מופעל, כבוי | דורש את **הפעל טלמטריה**. תחנת הקרקע מקבלת טלמטריה, אבל לא יכולה לשנות דבר בכלי הטיס: פקודות, חימוש, שינויי מצב, כתיבת פרמטרים, כתיבת משימות, RC override ושליטה ידנית ממנה חסומים. זה חל מ-UAVcast-Pro 6.5.3; בגרסאות קודמות, לקריאה בלבד לא חוסם כתיבת פרמטרים. |

השמע, כשמפעילים את **שלח שמע לתחנות הקרקע** בדף המצלמה, נשלח לכל יעד שמקבל וידאו, בפורט **פורט וידאו + 2** (למשל `5602`). ראו [שמע](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/).

לכן כל יעד תופס שלושה פורטים בצד הווידאו: **פורט וידאו**, + 1 (מצלמה 2) ו-+ 2 (שמע). אם שני יעדים מצביעים על אותו מחשב, הפרידו בין פורטי הווידאו שלהם ב-3, למשל `5600` ו-`5603`. ראו [שתי תחנות על מחשב אחד](https://docs.uavmatrix.com/he/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## הגדרת צד הקליטה

בחרו את התוכנה שאתם משתמשים בה בקרקע. בכל דף מופיעות ההגדרות המדויקות, שלב חומת האש ופתרונות לשגיאות הנפוצות.

| תחנת קרקע | טלמטריה | וידאו | דף |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | מקור GStreamer בפורט 5600 | [Mission Planner](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, מתחבר לבד | UDP h.264 בפורט 5600 | [QGroundControl](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/qgroundcontrol/) |
| טאבלט או טלפון Android | QGroundControl, UDP 14550 | UDP h.264 בפורט 5600 | [Android](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/android/) |
| GStreamer ב-Windows | – | `gst-launch-1.0` בפורט 5600 | [GStreamer ב-Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer ב-Linux | – | `gst-launch-1.0` בפורט 5600 | [GStreamer ב-Linux](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer ב-macOS | – | `gst-launch-1.0` בפורט 5600 | [GStreamer ב-macOS](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, או משיכת RTSP מהרחפן | – | קובץ SDP, או RTSP בפורט 8554 | [VLC ו-RTSP](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### מה הרחפן שולח

| זרם | פורמט | פורט בתחנת הקרקע |
| --- | --- | --- |
| טלמטריה | MAVLink מעל UDP | **יציאת טלמטריה** (ברירת מחדל `14550`) |
| וידאו מצלמה 1 | H.264 ב-RTP, payload type 96, מעל UDP | **פורט וידאו** (ברירת מחדל `5600`) |
| וידאו מצלמה 2 (זרם כפול) | H.264 ב-RTP, payload type 96, מעל UDP | **פורט וידאו (מצלמה 2)** (ברירת מחדל פורט וידאו + 1, `5601`) |
| שמע (אופציונלי) | Opus ב-RTP, payload type 97, 48 kHz, מעל UDP. עם [AAC](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/#aac): payload type 98 | פורט וידאו + 2 (`5602`) |

הרחפן דוחף כל זרם אל היעד. אין צורך להתחבר לרחפן, אבל חומת האש של תחנת הקרקע חייבת לאפשר לחבילות ה-UDP להיכנס.

## כמה תחנות קרקע

הוסיפו יעד אחד לכל מחשב. אם שתי תחנות קרקע רצות על **אותו** מחשב (למשל QGroundControl וכלי רישום), תנו להן יציאות טלמטריה שונות, כמו `14550` ו-`14551`, והגדירו כל יישום לפורט שלו.

השתמשו ב-**לקריאה בלבד** עבור צופים, מפעילי מטען או מסך שני: הם רואים הכול, אבל לא יכולים לפקד על כלי הטיס.

## יעדים מ-Fleet Manager

כשהרחפן מזווג ל-Fleet Manager ויוצרים שם קשר זרם (stream binding), Fleet Manager מוסיף את היעד בשבילכם. הכרטיסים האלה מציגים אייקון ענן (*מנוהל על ידי Fleet Manager*). שנו אותם ב-Fleet Manager ולא כאן. ראו [זיווג עם Fleet Manager](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/).

## בדיקה שהנתונים זורמים

- השורה **תחנת קרקע** ב-[לוח הבקרה](https://docs.uavmatrix.com/he/uavcast-pro/dashboard/) מציגה *שולח · 16 חבילות לשנייה* או *שולח ל-2 · … חבילות לשנייה*.
- **בקר טיסה ← חיבור ← בדיקת חיבור** מציג כל יעד עם קצב החבילות שלו.
- *הוגדר 1 · ממתין לבקר טיסה* פירושו שהיעד תקין, אבל עדיין לא מגיעה טלמטריה מבקר הטיסה.

משתמשים לקריאה בלבד רואים את הדף הזה, אבל לא יכולים לשנות אותו.

## פתרון תקלות

- [אין טלמטריה בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/)
- [אין וידאו ב-QGroundControl או ב-Mission Planner](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/
