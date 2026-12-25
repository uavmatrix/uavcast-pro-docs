# המצלמה לא זוהתה

> UAVcast-Pro מציג ״אין מצלמות זמינות״? בדקו את כבל הסרט של CSI, את rpicam-hello, תמיכה במצלמות ב-Ubuntu ואת v4l2-ctl למצלמות USB.

**מצלמה ← הגדרות מצלמה** מציג **אין מצלמות זמינות** ב-**בחר מצלמה**, או שהמצלמה שאתם רוצים לא מופיעה ברשימה, או ש-**יומני פעולות** מציינים *No camera detected*.

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| מצלמת CSI של ה-Raspberry Pi (כבל סרט) חסרה | כבל, מחבר או מערכת המצלמה | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/#check-1) |
| מצלמת CSI ב-Ubuntu | ל-Ubuntu אין כברירת מחדל מערכת המצלמה של Raspberry Pi | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/#check-2) |
| מצלמת USB חסרה | לא נראית ל-Linux, או שזה לא התקן לכידת וידאו | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/#check-3) |
| המצלמה מופיעה ברשימה, אבל הווידאו אף פעם לא מתחיל | רזולוציה לא נתמכת, או תוכנה אחרת תופסת את המצלמה | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/#check-4) |

## בדיקה 1: מצלמת CSI של Raspberry Pi

1. כבו את ה-Pi. חברו מחדש את כבל הסרט משני הקצוות, כשהמגעים פונים לכיוון הנכון, וסגרו את תפסי המחבר. ל-Pi 5 ול-Pi Zero 2 W נדרש כבל צר יותר, בעל 22 פינים.

2. הדליקו את ה-Pi והריצו עליו:

   ```bash
   rpicam-hello --list-cameras
   ```

   בגרסאות ישנות יותר של Raspberry Pi OS הפקודה היא `libcamera-hello --list-cameras`.

3. אם המצלמה לא מופיעה כאן, המערכת לא רואה אותה. נסו כבל או מצלמה אחרים לפני שמשנים משהו ב-UAVcast-Pro.

4. אם היא מופיעה, הפעילו מחדש את המצלמה מדף המצלמה (**הפעל מחדש**, או **עצור** ואז **התחל**) ופתחו שוב את **בחר מצלמה**. כל מצלמת CSI מופיעה כרשומה משלה, למשל *CSI Camera 0 - imx708 (libcamera)*.

> **שתי מצלמות CSI**
>
> לשתי מצלמות דרייבר המצלמה צריך יותר זיכרון. מהגרסה v6.2.2 תוכנית ההתקנה מעלה אוטומטית את זיכרון ה-CMA ב-`config.txt` בהגדרות עם כמה מצלמות. הפעילו מחדש אחרי ההתקנה אם הוספתם את המצלמה השנייה מאוחר יותר.

## בדיקה 2: מצלמת CSI ב-Ubuntu או ב-Debian

UAVcast-Pro משתמש ב-`rpicam-vid` למצלמות CSI. תוכנית ההתקנה מתקינה את `rpicam-apps` (או `rpicam-apps-core`) ב-Raspberry Pi OS וב-Debian. ב-Ubuntu מערכת המצלמה של ה-Raspberry Pi לא ארוזה כחבילה, והיומן מציין *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

אם אתם צריכים מצלמת CSI, השתמשו ב-Raspberry Pi OS 64 סיביות. אחרת, השתמשו במצלמת USB ב-Ubuntu.

## בדיקה 3: מצלמת USB

1. חברו את המצלמה ישירות למחשב הנלווה, ולא דרך רכזת USB ללא הזנת חשמל משלה.

2. הריצו:

   ```bash
   v4l2-ctl --list-devices
   ```

3. אם המצלמה חסרה, המערכת לא רואה אותה. בדקו עם `lsusb` ונסו פורט וכבל אחרים.

4. אם היא מופיעה, הפעילו מחדש את המצלמה עם **הפעל מחדש** בדף המצלמה, ופתחו שוב את **בחר מצלמה**.

רוב מצלמות הרשת מסוג UVC עובדות, למשל Logitech C920 ו-C615. מצלמות שמוציאות רק פורמט שהמקודד לא יכול לקבל, או התקנים שאינם התקני לכידת וידאו (חלק מכרטיסי הלכידה), לא מופיעות ברשימה.

## בדיקה 4: המצלמה מופיעה, אבל הווידאו לא מתחיל

- אם היומן אומר *Camera … does not support …x… - streaming at …x… instead*, בחרו ב-**רזולוציה** רזולוציה שהמצלמה תומכת בה.
- סגרו כל תוכנה אחרת שמשתמשת במצלמה. בכל רגע רק תוכנה אחת יכולה לפתוח אותה.
- אם **להפעיל את המצלמה?** מציג *Insufficient permissions*, עדכנו לגרסה v6.5.2 או מאוחרת יותר, שבה הדבר תוקן.

## אם המצלמה עדיין לא מזוהה

[הורידו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) עם **כל היומנים** מסומן, הוסיפו את הפלט של `rpicam-hello --list-cameras` או `v4l2-ctl --list-devices`, ושלחו הכול אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

ראו גם: [הגדרות מצלמה](https://docs.uavmatrix.com/he/uavcast-pro/camera/) · [חומרה נתמכת](https://docs.uavmatrix.com/he/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/he/troubleshooting/camera-not-detected/
