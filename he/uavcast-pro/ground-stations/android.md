# Android וטאבלטים

> קבלת טלמטריה וווידאו חי של UAVcast-Pro בטלפון או בטאבלט Android עם QGroundControl, דרך Wi-Fi או 4G עם VPN, ואפשרות הדפדפן ל-iPad.

QGroundControl ל-Android מקבל טלמטריה של UAVcast-Pro ב-UDP 14550 ווידאו ב-UDP 5600, בדיוק כמו בגרסת המחשב. ב-4G, התקינו בטאבלט את האפליקציה Tailscale או ZeroTier, כדי שהרחפן יוכל להגיע אליו.

## הגדרת QGroundControl ב-Android

1. התקינו את **QGroundControl** מ-[Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. חברו את הטאבלט לרשת שאליה הרחפן שולח:

   - **אותו Wi-Fi**: מצאו את כתובת ה-IP של הטאבלט תחת **Settings ← Wi-Fi ← (הרשת שלכם) ← Advanced** או נתיב דומה.
   - **דרך 4G**: התקינו את האפליקציה [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) או [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), הצטרפו לאותה רשת כמו הרחפן (ראו [VPN](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/)), ורשמו את כתובת ה-VPN של הטאבלט.

3. ברחפן, הוסיפו יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של הטאבלט, עם **הפעל טלמטריה** ו-**הפעל וידאו** מופעלים.

4. פתחו את QGroundControl. כלי הטיס מופיע כשהטלמטריה מגיעה.

5. לווידאו: סמל **Q** ← **Application Settings** ← **Video** (בגרסאות ישנות יותר, סעיף **Video** בתוך **General**), הגדירו את **Source** ל-**UDP h.264 Video Stream** ובדקו שכתובת ה-UDP משתמשת בפורט `5600`.

כשהכול עובד, תצוגת **Fly** מציגה את הרחפן על המפה עם מצב הטיסה והסוללה בסרגל הכלים, ואת תמונת המצלמה בחלון הווידאו הקטן בפינה. הקישו על החלון כדי להחליף בין הווידאו למפה.

> **שמרו על חיבור אפליקציית ה-VPN**
>
> Android עלול לעצור אפליקציות VPN ברקע כדי לחסוך בסוללה. הוציאו את ZeroTier או את Tailscale מאופטימיזציית הסוללה, והשאירו את ה-VPN פועל בזמן הטיסה.

הפרטים על הגדרות הווידאו, על מצב השהיה נמוכה ועל בעיות נפוצות נמצאים ב-[דף QGroundControl](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone ומכשירים אחרים: השתמשו בדפדפן

ממשק הווב של UAVcast-Pro רץ בכל דפדפן מודרני. ב-iPad או בטלפון, פתחו את `http://<drone-ip>` (כתובת ה-VPN ב-4G) והשתמשו ב-[מפת הטיסה](https://docs.uavmatrix.com/he/uavcast-pro/flight-map/): מפה חיה, HUD של הקוקפיט, וידאו מהמצלמה, חימוש/ביטול חימוש ו-RTL. הווידאו שם הוא התצוגה המקדימה החיה (WebRTC), ולכן הדפדפן חייב להגיע לפורט 8889 ברחפן.

## בעיות נפוצות

| תסמין | פתרון |
| --- | --- |
| כלי הטיס לא מופיע ב-4G | אפליקציית ה-VPN בטאבלט כבויה, או שהיעד משתמש בכתובת ה-Wi-Fi. השתמשו בכתובת ה-VPN של הטאבלט. |
| עובד עד שהמסך נכבה | Android השהה את אפליקציית ה-VPN. כבו עבורה את אופטימיזציית הסוללה. |
| הטלמטריה עובדת, אין וידאו | בדקו את **הפעל וידאו**, את המצלמה ואת הגדרות מקור הווידאו ב-QGroundControl. |

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/android/
