# QGroundControl

> קבלו טלמטריה וווידאו H.264 חי של UAVcast-Pro ב-QGroundControl ב-Windows, macOS או Linux: חיבור אוטומטי ל-UDP 14550, מקור וידאו UDP h.264 בפורט 5600, מצב השהיה נמוכה ופתרונות.

QGroundControl מאזין ל-MAVLink בברירת מחדל בפורט UDP 14550, כך שרחפן של UAVcast-Pro מופיע ברגע שהטלמטריה שלו מגיעה. לווידאו, הגדירו פעם אחת את מקור הווידאו ל-**UDP h.264 Video Stream** בפורט 5600. ל-QGroundControl יש GStreamer מובנה, כך שאין צורך להתקין דבר נוסף. זה עובד באותו אופן ב-Windows, ב-macOS וב-Linux; לטאבלטים ראו [Android](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/android/).

## לפני שמתחילים

- ברחפן: יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של המחשב הזה (כתובת ה-VPN ב-4G), עם **הפעל טלמטריה** מופעל, ו-**הפעל וידאו** מופעל לווידאו.
- המצלמה משדרת ב-**מצלמה ← הגדרות מצלמה**.
- את QGroundControl מ-[qgroundcontrol.com](https://qgroundcontrol.com/).

## טלמטריה

הפעילו את QGroundControl. תוך כמה שניות מהחבילה הראשונה כלי הטיס מופיע, וסרגל הכלים מציג את מצב הטיסה ואת הסוללה שלו.

![תצוגת Fly של QGroundControl מחוברת לכלי טיס ArduPilot: סרגל כלים עם Not Ready ו-Stabilize, משימה של חמש נקודות דרך על המפה עם No GPS Lock for Vehicle, וחלון הווידאו בפינה השמאלית התחתונה שמציג WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*הטלמטריה עובדת: סרגל הכלים מציג את מצב כלי הטיס ואת מצב הטיסה (Not Ready, Stabilize). זו הגדרת בדיקה בלי GPS, ולכן מוצג No GPS Lock for Vehicle. חלון הווידאו (למטה משמאל) מציג WAITING FOR VIDEO עד שמגדירים את הווידאו בהמשך.*

לא מופיע כלום? בדקו שחיבור UDP אוטומטי פעיל: סמל **Q** ← **Application Settings**, ואז **AutoConnect to the following devices** ← **UDP** מסומן (ברירת המחדל). לפי גרסת QGroundControl שלכם, רשימת ה-AutoConnect נמצאת בדף **Comm Links** או בדף **General**. אם הגדרתם ברחפן **יציאת טלמטריה** שונה מ-14550, הוסיפו קישור במקום: **Application Settings** ← **Comm Links** ← **Add**, בחרו **UDP**, הקלידו את הפורט שבחרתם, ואז לחצו על **Connect**.

## וידאו

1. לחצו על סמל **Q** (בפינה השמאלית העליונה) ← **Application Settings**.
2. פתחו את הדף **Video**. בגרסאות ישנות יותר, הווידאו הוא סעיף **Video** בדף **General**.
3. הגדירו את **Source** ל-**UDP h.264 Video Stream**.
4. בדקו את כתובת ה-UDP. ברירת המחדל `0.0.0.0:5600` מאזינה בפורט 5600, שתואם ל-**פורט וידאו** ברירת המחדל של הרחפן. אם שיניתם את **פורט וידאו** ברחפן, השתמשו כאן בפורט הזה. בגרסאות העדכניות השדה נקרא **UDP URL**; בגרסאות ישנות יותר מוצג מספר **UDP Port**.
5. חזרו לתצוגת **Fly**. הווידאו מופיע בחלון הקטן בפינה. לחצו עליו כדי להחליף בין הווידאו למפה.

*איור של הגדרות היישום ב-QGroundControl: עמוד Video עם Source מוגדר ל-UDP h.264 Video Stream, כתובת ה-UDP 0.0.0.0:5600 ו-Low Latency Mode.*

*איור QGroundControl, בצורה מפושטת. (1) סמל Q ← Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL עם הפורט 5600.*

### מצב השהיה נמוכה

באותן הגדרות וידאו, הפעילו את **Low Latency Mode**. QGroundControl אז מוריד פריימים מאוחרים במקום לאגור אותם, וזה מקצר את ההשהיה בצורה ניכרת בקישור טוב. בקישור 4G חלש זה עלול לגרום לתמונה להתקטע; כבו את זה שוב אם זה קורה.

## חומת אש

- **Windows**: אשרו ל-QGroundControl ברשתות **Private** ו-**Public** כש-Windows שואל. מתאמי VPN (ZeroTier, Tailscale) מסווגים לעיתים קרובות כ-Public. כדי לפתוח את הפורטים ביד, ראו [Mission Planner: חומת האש של Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); אותם כללים חלים כאן.
- **macOS**: אשרו חיבורים נכנסים ל-QGroundControl כש-macOS שואל.
- **Linux**: אם `ufw` פעיל, הריצו `sudo ufw allow 14550/udp` ו-`sudo ufw allow 5600:5602/udp`.

## מצלמה שנייה ושמע

QGroundControl מנגן זרם וידאו אחד. כש[זרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/) מופעל, מצלמה 2 נשלחת לפורט 5601: שנו את פורט ה-UDP ל-`5601` כדי לצפות בה, או פתחו את מצלמה 2 בחלון GStreamer ([Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/)) לצד QGroundControl.

QGroundControl מתעלם מהשמע. הפעילו אותו עם GStreamer בפורט וידאו + 2 (`5602`).

## בעיות נפוצות

| תסמין | סיבה ופתרון |
| --- | --- |
| *Waiting For Vehicle Connection* | שום טלמטריה לא מגיעה למחשב הזה. בדקו את כתובת היעד (כתובת ה-VPN ב-4G), את **הפעל טלמטריה** ואת חומת האש. |
| הטלמטריה עובדת, חלון הווידאו אומר שאין וידאו | **הפעל וידאו** כבוי, המצלמה לא פועלת, המקור אינו **UDP h.264 Video Stream**, או ש-UDP 5600 חסום. |
| הווידאו מופיע, ואז קופא ב-4G | אובדן חבילות. הורידו את קצב הסיביות ברחפן, הגדירו את **קצב התאוששות של הזרם** ל-15–30 פריימים, וכבו את **Low Latency Mode**. |
| כלי הטיס מופיע פעמיים | שני יעדים מצביעים למחשב הזה, או שקישור שני מכפיל את החיבור האוטומטי. הסירו אחד מהם. |
| הווידאו נעצר כשמפעילים בדיקת GStreamer | רק תוכנה אחת יכולה להאזין לפורט UDP. סגרו אחת מהן. |

בדיקות נוספות: [אין וידאו ב-QGroundControl או ב-Mission Planner](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/qgroundcontrol/
