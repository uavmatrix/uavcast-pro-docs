# התקנת UAVcast-Pro

> התקנת UAVcast-Pro בפקודה אחת על Raspberry Pi OS, Debian או Ubuntu של 64 סיביות (arm64 או amd64), ואז פתיחת ממשק הווב ויצירת משתמש מנהל.

התקנה בפקודה אחת

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

הריצו אותה על המחשב הנלווה (Raspberry Pi OS 64 ביט, Debian או Ubuntu, עם אינטרנט). השלבים שלהלן מסבירים מה היא עושה ואיך מכינים את ההתקן.

> כדי להפעיל את הרחפן צריך רישיון UAVcast-Pro. קנו אחד בחנות UAVmatrix.
>
> [קנו את UAVcast-Pro](https://uavmatrix.com/he/checkout) · [מסלולים ותמחור](https://uavmatrix.com/he/products)

UAVcast-Pro מתקינה בפקודה אחת על כל מערכת Linux של 64 סיביות מבוססת Debian: Raspberry Pi OS, Debian או Ubuntu, על arm64 או amd64. המתקין מוריד את הגרסה האחרונה, מתקין את התלויות והשירותים שלה, ומדפיס את הכתובת של ממשק הווב בסיום. זה לוקח כ-10 דקות, או כ-30 דקות ב-Raspberry Pi Zero 2 W, 2 או 3.

## לפני שמתחילים

- מערכת של 64 סיביות על המחשב הנלווה. בדקו עם `uname -m`: הפלט חייב להיות `aarch64` או `x86_64`.
- לפחות 500 MB פנויים בדיסק הראשי (`df -h /`).
- גישה לאינטרנט מההתקן בזמן ההתקנה.
- SSH או מקלדת ומסך על ההתקן, ומשתמש עם הרשאות `sudo`.

## שלב 1: כתיבת מערכת ההפעלה

**Raspberry Pi**

1. פתחו את [Raspberry Pi Imager](https://www.raspberrypi.com/software/) ובחרו את דגם ה-Pi שלכם.
2. בחרו **Raspberry Pi OS (64-bit)**. גרסת **Lite** מספיקה ומשאירה יותר מעבד לווידאו.
3. פתחו את הגדרות ההתאמה האישית של מערכת ההפעלה. הגדירו שם מארח, שם משתמש וסיסמה, את רשת ה-Wi-Fi והמדינה שלכם, והפעילו SSH.
4. כתבו את הכרטיס, הכניסו אותו ל-Pi והפעילו אותו.

גם Ubuntu Server של 64 סיביות ל-Raspberry Pi עובד.

**לוחות arm64 אחרים**

כתבו את אימג׳ Ubuntu או Debian של 64 סיביות מהיצרן (למשל Ubuntu של JetPack ב-NVIDIA Jetson), השלימו את ההגדרה הראשונית והפעילו SSH.

לוחות arm64 שאינם Raspberry Pi דורשים UAVcast-Pro 6.5.3 ומעלה; מתקינים ישנים נעצרים עם *Device is not a Raspberry Pi*.

**מחשב x86-64**

התקינו Debian או Ubuntu של 64 סיביות (Server או Desktop). המתקין לא בודק את גרסת השחרור, לכן השתמשו בגרסה עדכנית ונתמכת, למשל Ubuntu 22.04 LTS ומעלה.

אחר כך התחברו ב-SSH ועדכנו את המערכת:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## שלב 2: הרצת המתקין

על הרחפן:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

המתקין:

1. מזהה את הארכיטקטורה ומוריד את הגרסה המתאימה אל `/opt/uavcast-pro`.
2. מתקין את חבילות המערכת שהוא צריך: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python ועוד.
3. ב-Raspberry Pi, משחרר את ה-UART של ה-GPIO לבקר הטיסה (מסיר את הקונסולה הטורית מ-`cmdline.txt`, מעביר את ה-Bluetooth מה-UART) ומגדיל את מאגר הזיכרון של המצלמה לתצורה של שתי מצלמות. הקבצים המקוריים `config.txt` ו-`cmdline.txt` שלכם נשמרים כגיבוי קודם לכן.
4. מתקין את ZeroTier, Tailscale, mavlink-router ו-MediaMTX.
5. מתקין ומפעיל את שירותי UAVcast-Pro.
6. בודק שהכלים החשובים קיימים ומדפיס את כתובת הווב.

בסיום תראו:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

הפעילו מחדש כדי שהשינויים ב-UART ובמצלמה ייכנסו לתוקף:

```bash
sudo reboot
```

> **תנו ללוחות האיטיים לסיים**
>
> ב-Pi Zero 2 W סרגל ההתקדמות יכול לעמוד במקום דקות בזמן ש-apt עובד. אל תתחילו התקנה שנייה: המתקין מסרב לרוץ פעמיים, ועותק שני רק מאט את הראשון. היומן המלא נמצא ב-`/opt/uavcast-pro/installer.log`.

### התקנת גרסה מסוימת

הציגו את הגרסאות הזמינות לארכיטקטורה שלכם:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

התקינו אחת מהן עם `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

אפשר גם להחליף גרסה מאוחר יותר מממשק הווב. ראו [עדכון UAVcast-Pro](https://docs.uavmatrix.com/he/get-started/updating/).

## שלב 3: פתיחת ממשק הווב

במחשב ברשת הזהה, פתחו דפדפן ועברו לכתובת שהמתקין הדפיס, למשל `http://192.168.1.50`. ממשק הווב רץ על פורט **80**.

אם אינכם יודעים את הכתובת:

- נסו את שם המארח שהגדרתם ב-Raspberry Pi Imager, למשל `http://raspberrypi.local`. זה דורש mDNS, שעובד ברוב הרשתות הביתיות וב-macOS, Linux ו-Windows 10 ומעלה.
- חפשו את ההתקן ברשימת הלקוחות המחוברים בנתב שלכם.
- על ההתקן, הריצו `hostname -I`.

הדף הראשון שתראו הוא **יישום**, כי ל-UAVcast-Pro אין עדיין רישיון. הסרגל הצדדי נשאר אפור (*התכונה דורשת רישיון*) עד שההתקן מקבל רישיון.

## שלב 4: הפעלת הרישיון

ב-**יישום ← ניהול רישיונות**, הדביקו את המפתח שלכם ב-**הזן מפתח רישיון** ובחרו ב-**אמת**. ההתקן צריך גישה לאינטרנט לזה. התהליך המלא, מקומות בהתקנים והעברת רישיון מתוארים ב[רישוי והפעלה](https://docs.uavmatrix.com/he/get-started/license-activation/).

## שלב 5: יצירת משתמש מנהל

בהתקנה חדשה אין **משתמשים ואין כניסה**: כל מי שמגיע לממשק הווב מקבל גישת מנהל מלאה. צרו חשבון מנהל לפני שהרחפן עולה לרשת משותפת או לאינטרנט.

1. עברו ל-**משתמשים** בסרגל הצדדי (תחת **ניהול**).
2. בחרו ב-**הוסף משתמש**.
3. הזינו **שם משתמש** (לפחות 3 תווים) ו-**סיסמה** (לפחות 6 תווים). המשתמש הראשון הוא תמיד **מנהל**.
4. בחרו ב-**צור משתמש**.

מעכשיו ממשק הווב מבקש כניסה. סשנים נמשכים 7 ימים. ראו [משתמשים והרשאות](https://docs.uavmatrix.com/he/uavcast-pro/users/) לחשבונות לקריאה בלבד.

## מה מותקן

| פריט | מיקום |
| --- | --- |
| היישום, קבצי ההרצה, מסד הנתונים (`uavcast.db`), יומנים | `/opt/uavcast-pro` |
| יומן המתקין | `/opt/uavcast-pro/installer.log` |
| שירותי systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| הגדרות נתב MAVLink | `/etc/mavlink-router/main.conf` (נוצר על ידי UAVcast-Pro, אין לערוך) |

ודאו ששירות הווב פועל:

```bash
sudo systemctl status uavcast-web
```

## הסרת התקנה

לקובץ ההרצה של המתקין יש מצב הסרה. הוא עוצר ומסיר את כל שירותי UAVcast-Pro, את מסד נתוני ההגדרות ואת קובצי התוכנה ב-`/opt/uavcast-pro`, ומוחק את ZeroTier, Tailscale ו-Redis אם UAVcast-Pro התקינה אותם. חבילות כלליות כמו NetworkManager, ModemManager ו-GStreamer נשארות.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

מגרסה UAVcast-Pro 6.5.3, הקלטות טיסה ב-`/opt/uavcast-pro/recordings` נשמרות. הוסיפו `--delete-recordings` כדי למחוק גם אותן, או `--purge-deps` כדי למחוק גם את ZeroTier, Tailscale ו-Redis שהותקנו לפני UAVcast-Pro. בגרסאות קודמות, הסרה מוחקת את כל התיקייה `/opt/uavcast-pro`, כולל ההקלטות, ולכן העתיקו קודם את ההקלטות שתרצו לשמור.

> **בטלו קודם את הרישום של הרישיון**
>
> הסרת ההתקנה לא משחררת את מקום הרישיון. בטלו את הרישום של ההתקן ב-**יישום ← ניהול רישיונות** לפני שאתם מוחקים אותו, אחרת לא תוכלו לפנות את המקום בלי התקן אחר. ראו [רישוי והפעלה](https://docs.uavmatrix.com/he/get-started/license-activation/#unregister-a-device).

## שדרוג מ-UAVcast-Pro 4.x או 5.x

גרסה 6 היא כתיבה מחדש מלאה ולא יכולה לייבא הגדרות מ-4.x או 5.x. רשמו את הגדרות תחנת הקרקע, המצלמה והמודם, כתבו מערכת הפעלה חדשה של 64 סיביות והתקינו גרסה 6.

אם המתקין מדווח *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, הסירו אותה קודם. פעולה זו מוחקת את ההגדרות הישנות:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## אם ההתקנה נכשלת

| הודעה או תסמין | תיקון |
| --- | --- |
| *No installation candidate for … found!* | המערכת היא 32 סיביות, או שהארכיטקטורה לא נתמכת. בדקו את `uname -m` והתקינו מחדש עם אימג׳ של 64 סיביות. |
| *Not enough free space. … need 500MB* | פנו מקום או השתמשו בכרטיס גדול יותר. |
| *Another process is currently using the system package manager* | עדכון אוטומטי רץ כרגע. המתינו כמה דקות והריצו את המתקין שוב. |
| *Another installer is already running* | תנו למתקין הראשון לסיים. |
| *Installation completed with errors* עם ✗ אדום | הריצו את המתקין שוב. אם זה חוזר, שלחו את `/opt/uavcast-pro/installer.log` ל[-support@uavmatrix.com](mailto:-support@uavmatrix.com). |
| דף הווב לא נטען | בדקו את `sudo systemctl status uavcast-web`, נסו את כתובת ה-IP במקום שם המארח, וודאו שאין דבר אחר שמשתמש בפורט 80. |

עוד תיקונים: [ההתקנה נכשלת](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/) ו[ממשק הווב לא נפתח](https://docs.uavmatrix.com/he/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/he/get-started/installation/
