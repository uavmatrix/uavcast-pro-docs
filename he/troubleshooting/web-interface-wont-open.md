# ממשק הווב לא נפתח

> לא מצליחים לפתוח את UAVcast-Pro בכתובת http://device-ip אחרי ההתקנה? מצאו את הכתובת הנכונה, בדקו את שירות uavcast-web, את פורט השרת ואת פורט 80.

תוכנית ההתקנה הסתיימה, אבל `http://<device-ip>/` מסתיים בפסק זמן, נדחה, או מציג דף של תוכנה אחרת.

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| פסק זמן, או שהדף אף פעם לא נטען | כתובת שגויה, או שהמחשב שלכם נמצא ברשת אחרת | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | שירות הווב לא פועל | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/#check-2) |
| דף אחר, למשל nginx או Apache | משהו אחר משתמש בפורט 80 | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/#check-3) |
| עבד בעבר, והפסיק אחרי שינוי הגדרות | פורט השרת שונה | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/#check-4) |
| נטען, אבל כל דף קופץ ליישום | אין רישיון פעיל עדיין | [בדיקה 5](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/#check-5) |

## בדיקה 1: שימוש בכתובת הנכונה

ממשק הווב פועל ב-**פורט 80** כברירת מחדל, ולכן הכתובת היא פשוט `http://<device-ip>/`.

1. מצאו את כתובת ה-IP של ההתקן. תוכנית ההתקנה מדפיסה אותה בסוף. בהתקן אפשר גם להריץ `hostname -I`.
2. ב-Raspberry Pi עם שם המארח ברירת המחדל, נסו את `http://raspberrypi.local/`.
3. השתמשו ב-`http://` ולא ב-`https://`. ממשק הווב לא מספק HTTPS.
4. ודאו שהמחשב שלכם נמצא באותה רשת כמו ההתקן, או באותו VPN. ב-4G חייבים להשתמש בכתובת ה-VPN של הרחפן.

## בדיקה 2: האם שירות הווב פועל?

בהתקן הריצו:

```bash
sudo systemctl status uavcast-web
```

הוא אמור להציג **active (running)**. אם לא, הפעילו אותו וקראו למה הוא נעצר:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

ממשק הווב צריך גם את שירותי הרקע. בדקו אותם באותה דרך: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` ו-`redis-server`. הרשימה המלאה נמצאת ב-[שירותים וקבצים](https://docs.uavmatrix.com/he/reference/services-and-files/).

## בדיקה 3: פורט 80 תפוס כבר

אם מותקן בהתקן שרת ווב אחר, הוא עלול לתפוס את פורט 80. בדקו מי מאזין:

```bash
sudo ss -ltnp | grep ':80 '
```

עצרו וכבו את השרת האחר (למשל `sudo systemctl disable --now nginx`), ואז הפעילו מחדש את `uavcast-web`.

## בדיקה 4: פורט השרת שונה

**יישום ← הגדרות ← פורט שרת** מעביר את ממשק הווב לפורט אחר, והכתובת הופכת ל-`http://<device-ip>:<port>/`. אם לא זוכרים את הפורט, קראו אותו בהתקן:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## בדיקה 5: כל דף מוביל ליישום

זה צפוי עד שרישיון פעיל בהתקן. הפעילו אותו תחת **יישום ← ניהול רישיונות**. אם זה נכשל, ראו [הרישיון לא נפתח](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/).

## בדיקה 6: תוכנית ההתקנה לא הסתיימה

אם `uavcast-web` לא קיים (`Unit uavcast-web.service could not be found`), ההתקנה נעצרה מוקדם. ראו [כשל בהתקנה](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/).

## אם עדיין לא עובד

שלחו אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** את הפלט של `systemctl status uavcast-web` ושל `journalctl -u uavcast-web --since yesterday`, וגם את `/opt/uavcast-pro/installer.log`.

ראו גם: [התקנת UAVcast-Pro](https://docs.uavmatrix.com/he/get-started/installation/) · [הגדרות יישום](https://docs.uavmatrix.com/he/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/
