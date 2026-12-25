# שירותים, קבצים ואפשרויות המתקין

> שירותי systemd ש-UAVcast-Pro מתקינה, היכן היא שומרת את מסד הנתונים, היומנים וההקלטות, אפשרויות המתקין לגרסאות ופקודות SSH שימושיות.

למקרים שבהם עובדים על ההתקן דרך SSH: אילו שירותים מרכיבים את UAVcast-Pro, איפה נמצאים הקבצים שלה, ואיך מתקינים גרסה מסוימת.

## שירותים

UAVcast-Pro רצה כקבוצה של שירותי systemd. כל אחד מהם מפעיל את עצמו מחדש אם הוא נכשל.

| שירות | מה הוא עושה |
| --- | --- |
| `uavcast-web` | ממשק הווב (Node.js). מאזין לפורט 80, אלא אם שיניתם את **פורט שרת**. |
| `uavcast-factory` | ה-API ברקע: רישיון, מודם, VPN, רשת, יומנים, אחסון הקלטות וחיבור ל-Fleet Manager. |
| `mavlink-manager` | החיבור לבקר הטיסה ונתב הטלמטריה לתחנות הקרקע. מתחיל בלי לחכות לאינטרנט. |
| `uavcast-camera` | לכידת מצלמה, קידוד H.264 וזרם הווידאו ב-UDP. מתחיל בלי לחכות לאינטרנט. |
| `mediamtx` | שרת מדיה לתצוגה המקדימה בדפדפן, ל-RTSP ולהקלטות. |
| `uavcast-ntrip` | לקוח NTRIP לתיקוני RTK. |
| `uavcast-dns` | מעדכן DNS דינמי. |
| `redis-server` | אפיק הודעות פנימי שהשירותים האחרים תלויים בו. |
| `zerotier-one`, `tailscaled` | לקוחות VPN, מותקנים על ידי המתקין של UAVcast-Pro. |

פקודות שימושיות:

```bash
sudo systemctl status uavcast-web            # האם הוא פועל?
sudo systemctl restart uavcast-camera        # הפעלה מחדש של שירות אחד
journalctl -u mavlink-manager -f             # מעקב אחרי היומן של שירות בזמן אמת
journalctl -u uavcast-web --since yesterday  # קריאת היסטוריה אחרונה
```

## קבצים ותיקיות

הכול נמצא תחת `/opt/uavcast-pro`.

| נתיב | תוכן |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | מסד נתוני ההגדרות (SQLite). גבו אותו מ-**יישום ← מסד נתונים ← גבה מסד נתונים**. |
| `/opt/uavcast-pro/logs/` | יומני השירותים, מסתובבים אוטומטית. הורידו אותם מ-**יישום ← רישום**. |
| `/opt/uavcast-pro/recordings/` | הקלטות מצלמה ויומני טלמטריה באחסון הפנימי (אלא אם **מיקום אחסון** מצביע על כונן USB או תיקייה אחרת). |
| `/opt/uavcast-pro/missions/` | משימות שמורות. |
| `/opt/uavcast-pro/installer.log` | יומן ההתקנה האחרונה. |
| `/etc/systemd/system/uavcast-web.service` | שירות ממשק הווב, כולל `SERVER_PORT`. |

## אפשרויות המתקין

המתקין הוא פקודה אחת. הריצו אותו שוב בכל עת כדי לתקן או לעדכן התקנה.

```bash
# התקנה או עדכון לגרסה האחרונה
curl -fsSL https://install.uavmatrix.com | sudo bash

# רשימת הגרסאות הזמינות לארכיטקטורה של ההתקן הזה
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# התקנת גרסה מסוימת
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| אפשרות | משמעות |
| --- | --- |
| `-l` | מציג את הגרסאות הזמינות לארכיטקטורה הזו (arm64 או amd64). |
| `-b <version>` | מתקין את הגרסה הזו במקום הגרסה האחרונה. |

המתקין מזהה את הארכיטקטורה ואת מערכת ההפעלה, מתקין חבילות מערכת, את ZeroTier, Tailscale וחבילות המצלמה, מגדיר את ה-UART של Raspberry Pi, מכין את השירותים ומפעיל את ממשק הווב. היומן שלו הוא `/opt/uavcast-pro/installer.log`.

אפשר גם לעדכן מממשק הווב: **יישום ← עדכן יישום**, בחרו גרסה ב-**בחר גרסה לעדכון**, ואז **עדכון עכשיו**.

## נקודות אינטגרציה

ל-UAVcast-Pro אין API REST ציבורי. כדי לשלב אותה, השתמשו ב:

- **MAVLink מעל UDP** לכל יעד של תחנת קרקע (פורט 14550 כברירת מחדל), לכל תוכנה שתומכת ב-MAVLink.
- **וידאו** מעל RTP/UDP (פורט 5600) או RTSP מהרחפן (פורט 8554). ראו [VLC ו-RTSP](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **מזינים** להזרקת ערכי חיישנים שלכם לזרם MAVLink דרך HTTP, UDP או טורי. ראו [מזינים](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/he/reference/services-and-files/
