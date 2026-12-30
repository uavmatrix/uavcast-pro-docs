# חומרה נתמכת

> לוחות, מערכות הפעלה, בקרי טיסה, מצלמות, מודמי LTE ומקלטי RTK שעובדים עם UAVcast-Pro v6: Raspberry Pi, Jetson ולוחות arm64 אחרים, ומחשבי x86.

UAVcast-Pro v6 רצה על כל מחשב Linux של 64 סיביות שמריץ Raspberry Pi OS, Debian או Ubuntu, על **arm64** או **amd64** (לוחות arm64 שאינם Raspberry Pi מ-UAVcast-Pro 6.5.3). הטבלאות להלן מציגות מה שמזוהה ונבדק. למקורות חשמל, חיווט ועצות קנייה, ראו [דרישות חומרה](https://docs.uavmatrix.com/he/get-started/hardware-requirements/).

## מחשבים נלווים

| לוח | ארכיטקטורה | פורט טורי ל-TELEM | הערות |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | ביצועי הווידאו הטובים ביותר. דורש קירור פעיל לקידוד רציף. |
| Raspberry Pi 4 | arm64 | GPIO UART | הבחירה המומלצת לכל צורך. |
| Raspberry Pi 3 | arm64 | GPIO UART | מתאים לטלמטריה ולמצלמה אחת בהגדרות בינוניות. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | עובד, אבל ההתקנה איטית והווידאו מוגבל. מצלמה אחת, רזולוציה נמוכה. |
| Raspberry Pi Compute Module | arm64 | תלוי בלוח הנושא | תמיכת המתקין תוקנה ב-v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` במחבר 40 הפינים | מצלמות USB. מצלמות CSI של Jetson לא מטופלות על ידי שרת המצלמה; הן דורשות **צינור מותאם אישית** שנכתב ידנית. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, תלוי דגם | מצלמות USB. ייתכן שצריך להפעיל את ה-UART בעץ ההתקנים (device tree). |
| Banana Pi ולוחות arm64 אחרים | arm64 | תלוי דגם | מצלמות USB. |
| מיני PC עם x86, Intel NUC, מחשב נייד | amd64 | מתאם USB-serial | מצלמות USB. |

> **לוחות arm64 שאינם Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi ולוחות arm64 אחרים שאינם Raspberry Pi דורשים UAVcast-Pro 6.5.3 ומעלה. מתקינים ישנים נעצרים עליהם עם *Device is not a Raspberry Pi*.

**רק ב-Raspberry Pi:** מצלמות CSI (rpicam/libcamera) דורשות Raspberry Pi. ב-Pi המתקין מפעיל את ה-UART, מסיר את הקונסולה הטורית, וב-Pi 3/4/Zero 2 W מכבה את ה-Bluetooth, כך שה-UART המלא פנוי.

## מערכות הפעלה

| מערכת הפעלה | סטטוס |
| --- | --- |
| Raspberry Pi OS (64 סיביות) | מומלצת ב-Raspberry Pi. נדרשת למצלמות CSI. |
| Debian (64 סיביות) | נתמכת. |
| Ubuntu (64 סיביות), כולל Ubuntu ל-Raspberry Pi | נתמכת. מצלמות CSI ב-Pi לא עובדות על Ubuntu, כי מחסנית המצלמה של Raspberry Pi לא ארוזה בה; מצלמות USB כן. |
| כל מערכת של 32 סיביות | **לא נתמכת.** המתקין נעצר עם *No installation candidate*. |

## בקרי טיסה

UAVcast-Pro v6 עובדת עם כל בקר טיסה MAVLink דרך USB או פורט TELEM: ArduPilot (Copter, Plane, Rover, VTOL וסוגי כלי טיס אחרים) ו-PX4, על לוחות ממשפחות Pixhawk ו-Cube, Matek, Holybro, CUAV ואחרים. שמות מצבי הטיסה והכפתורים במפת הטיסה וב-Fleet Manager עוקבים אחרי ArduPilot; עם PX4, משנים מצבים מתחנת הקרקע.

## מצלמות

| סוג | דוגמאות | הערות |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 ו-3, HQ Camera, חיישני libcamera אחרים (imx219, imx708 …) | Raspberry Pi OS או Debian. שתי מצלמות CSI בלוחות עם שני מחברים (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 ומרבית מצלמות האינטרנט מסוג UVC | כל מערכת הפעלה. |
| מצלמות רשת | מצלמות IP וגימבלים עם RTSP (H.264, H.265, MJPEG) | מתווספות כ[מצלמת רשת](https://docs.uavmatrix.com/he/uavcast-pro/camera/network-camera/). |
| מקורות אחרים | לכידת HDMI | דרך **צינור מותאם אישית**. |

עד שתי מצלמות, מוחלפות או מוזרמות בו-זמנית. שמע ממיקרופון USB או ממיקרופון מובנה של מצלמה.

## מודמי LTE / 4G

| סוג | איך זה עובד | דוגמאות |
| --- | --- | --- |
| **HiLink** | המודם הוא נתב קטן ומופיע ככרטיס רשת (מנהלי ההתקן `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **רגיל (PPP)** | מנוהל על ידי ModemManager; UAVcast-Pro מחברת אותו, בוחרת את ה-APN ומתחברת מחדש | Huawei E3372s, מודולי Quectel ו-Sierra Wireless על מתאמי USB |

מודמים מסוג רגיל חייבים להיות נתמכים על ידי ModemManager: ראו [רשימת ההתקנים הנתמכים של ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). בחרו דגם שהתדרים שלו מתאימים לספק שלכם.

## מקלטי GPS ל-RTK

תיקוני NTRIP דורשים מקלט התומך ב-RTK (מבוסס פאזת נושא) בבקר הטיסה, למשל מודולים מבוססי u-blox ZED-F9P, CubePilot Here3+ או Septentrio Mosaic. מודולי ניווט רגילים כמו M8N, M9N או M10 לא יכולים להשתמש בתיקוני RTK.

Source: https://docs.uavmatrix.com/he/reference/supported-hardware/
