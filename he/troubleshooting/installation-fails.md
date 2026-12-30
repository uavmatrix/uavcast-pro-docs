# כשל בהתקנה

> תיקון שגיאות של תוכנית ההתקנה של UAVcast-Pro, כמו No installation candidate found או failed dependencies: בדיקת מערכת 64 סיביות, אינטרנט, דיסק ויומן ההתקנה.

הרצתם את `curl -fsSL https://install.uavmatrix.com | sudo bash` והתהליך נעצר עם שגיאה, נתקע, או הסתיים בלי ממשק ווב תקין.

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| No installation candidate for … found! | מערכת 32 סיביות או ארכיטקטורה לא נתמכת | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | אין אינטרנט, או הגדרת apt פגומה | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/#check-2) |
| נתקע זמן רב ב-Pi Zero 2 W | זיכרון מועט ואחסון איטי | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/#check-3) |
| Service failed to start | רכיב לא הצליח לעלות אחרי ההתקנה | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/installation-fails/#check-4) |

## בדיקה 1: מערכת הפעלה 64 סיביות

UAVcast-Pro v6 דורש מערכת 64 סיביות: arm64 או amd64 (מחשבי x86). ב-arm64, לוחות שאינם Raspberry Pi (Jetson ולוחות ARM אחרים) דורשים UAVcast-Pro 6.5.3 ומעלה. תוכניות התקנה ישנות יותר נעצרות עם *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # חייב להחזיר arm64 או amd64
uname -m                    # aarch64 או x86_64
```

אם אתם רואים `armhf`, `armv7l` או `i686`, המערכת שלכם 32 סיביות. צרבו את **Raspberry Pi OS (64-bit)** בעזרת Raspberry Pi Imager, ואז התקינו שוב. המערכות הנתמכות הן Raspberry Pi OS, Debian ו-Ubuntu; ראו [חומרה נתמכת](https://docs.uavmatrix.com/he/reference/supported-hardware/).

## בדיקה 2: אינטרנט ו-apt

תוכנית ההתקנה מורידה את UAVcast-Pro וחבילות מערכת, ומתקינה את ZeroTier ו-Tailscale.

1. בדקו גישה לאינטרנט: `curl -I https://install.uavmatrix.com`.
2. הריצו ידנית את `sudo apt update` ותקנו כל שגיאה שהוא מציג, למשל מאגר של צד שלישי עם מפתח שפג תוקפו.
3. הריצו את תוכנית ההתקנה שוב. אפשר להריץ אותה יותר מפעם אחת בבטחה.

## בדיקה 3: לוחות עם הספק נמוך

ב-Raspberry Pi Zero 2 W ההתקנה לוקחת הרבה יותר זמן מאשר ב-Pi 4 או 5, ותוכנית ההתקנה מציגה הערכת זמן. תנו לה לסיים. השתמשו בכרטיס SD מהיר ובאספקת חשמל יציבה: איפוס בשל תת-מתח במהלך ההתקנה משאיר התקנה חצי גמורה.

## בדיקה 4: קריאת יומן ההתקנה

תוכנית ההתקנה כותבת הכול אל `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

בדקו את שורות השגיאה האחרונות. אם תוכנית ההתקנה נכשלת לפני שהיא מצליחה ליצור את `/opt/uavcast-pro`, היומן נמצא ב-`/tmp/uavcast-installer.log`.

## התקנת גרסה מסוימת

כדי לראות את הגרסאות הזמינות לארכיטקטורה שלכם, או כדי להתקין אחת מהן:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # הצגת הגרסאות
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # התקנת 6.5.2
```

## אם ההתקנה עדיין נכשלת

שלחו אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** את `/opt/uavcast-pro/installer.log`, את הפלט של `cat /etc/os-release` ו-`dpkg --print-architecture`, ואת דגם הלוח שלכם.

ראו גם: [התקנת UAVcast-Pro](https://docs.uavmatrix.com/he/get-started/installation/)

Source: https://docs.uavmatrix.com/he/troubleshooting/installation-fails/
