# שאלות נפוצות

> תשובות קצרות על חומרה של UAVcast-Pro, מודמי LTE, תחנות קרקע, פורטים, עבודה בלי אינטרנט, רישיונות, עדכונים, הקלטה וזיווג ל-Fleet Manager.

## חומרה והתקנה

### צריך מודם LTE?

לא. UAVcast-Pro עובד מעל כל חיבור IP: 4G/LTE, Wi-Fi או אתרנט. המודם הוא מה שמאפשר לטוס מעבר לטווח ה-Wi-Fi. הרבה טייסים בודקים על Wi-Fi ועוברים למודם לפני הטיסה דרך **רשתות ← עדיפות רשת ← עדיפות למודם (מצב חוץ)**.

### אילו מחשבים יכולים להריץ את UAVcast-Pro?

כל לוח Linux או מחשב 64 סיביות בארכיטקטורה arm64 או amd64 שמריץ Raspberry Pi OS, Debian או Ubuntu: Raspberry Pi Zero 2 W, 3, 4 ו-5, NVIDIA Jetson, Orange Pi ומחשבי x86 קטנים. הבחירה הנוחה לוידאו היא ה-Raspberry Pi 4 או 5. ראו [חומרה נתמכת](https://docs.uavmatrix.com/he/reference/supported-hardware/).

### אילו בקרי טיסה נתמכים?

כל בקר טיסה שמדבר MAVLink דרך USB או פורט TELEM: ArduPilot (Copter, Plane, Rover, VTOL וסוגי הכלים האחרים) ו-PX4, על לוחות ממשפחת Pixhawk ו-Cube, Matek ודומים להם. טלמטריה, וידאו והעברה לתחנות קרקע עובדים עם כל אחד מהם. כפתורי מצב הטיסה במפת הטיסה וב-Fleet Manager משתמשים בשמות המצבים של ArduPilot. ב-PX4 החליפו מצבים מתחנת הקרקע שלכם.

### אפשר להתחבר דרך פורט ה-USB של בקר הטיסה?

כן, וזו האפשרות הפשוטה ביותר: מחברים ומשאירים את **פורט** על **אוטומטי**. השתמשו בכבל קצר שמעביר נתונים. ראו [אין heartbeat מ-MAVLink](https://docs.uavmatrix.com/he/troubleshooting/no-mavlink-heartbeat/) אם הבקר לא נמצא.

## תחנות קרקע ורשת

### אילו תחנות קרקע עובדות?

כל תוכנה שמקבלת MAVLink דרך UDP, כולל QGroundControl, Mission Planner ו-MAVProxy. הווידאו הוא H.264 מעל RTP/UDP, ו-QGroundControl ו-Mission Planner מנגנים אותו ישירות. גם GStreamer ו-VLC עובדים: ראו [תחנות קרקע ווידאו](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/).

### אפשר שכמה תחנות קרקע יצפו בו זמנית?

כן. הוסיפו יעד אחד לכל מחשב תחת **תחנות קרקע**, ולכל יעד מתגים משלו לווידאו ולטלמטריה. השתמשו ב-**לקריאה בלבד** לתחנות שצריכות רק לצפות. ראו [שידור לכמה תחנות קרקע](https://docs.uavmatrix.com/he/guides/multiple-ground-stations/).

### אילו פורטים UAVcast-Pro משתמש בהם?

כברירת מחדל הטלמטריה נשלחת אל UDP **14550** והווידאו אל UDP **5600** בכל תחנת קרקע. מצלמה שנייה משתמשת בפורט הווידאו + 1, והשמע בפורט הווידאו + 2. ממשק הווב נמצא בפורט **80**. הרשימה המלאה נמצאת ב-[פורטים ופרוטוקולים](https://docs.uavmatrix.com/he/reference/ports-and-protocols/).

### צריך הפניית פורטים בראוטר?

לא. ב-4G שימו את הרחפן ואת תחנת הקרקע באותו VPN: ה-VPN של Fleet Manager (כלול ברישיון שלכם), או רשת Tailscale או ZeroTier משלכם. הרחפן שולח טלמטריה ווידאו לכתובת ה-VPN של תחנת הקרקע. ראו [טיסה מעבר לטווח הראייה ב-4G](https://docs.uavmatrix.com/he/guides/bvlos-4g/).

### עדיין אפשר להתחבר דרך TCP 5760?

לא. מהגרסה v6.5.0, TCP 5760 סגור, כך שרק תחנות הקרקע שהוספתם מקבלות נתונים. הוסיפו את המחשב שלכם כיעד והשתמשו ב-UDP.

### האם זה עובד בלי אינטרנט?

כן. הקישור לבקר הטיסה, הטלמטריה והווידאו מתחילים בהפעלה בלי לחכות לאינטרנט, כך שרשת Wi-Fi מקומית או קישור רדיו עובדים. הפעלת הרישיון דורשת אינטרנט פעם אחת. אחר כך, בדיקת רישיון שנכשלה כי החיבור אבד לא משביתה את ההתקן.

## רישיון וחשבון

> כדי להפעיל את הרחפן צריך רישיון UAVcast-Pro. קנו אחד בחנות UAVmatrix.
>
> [קנו את UAVcast-Pro](https://uavmatrix.com/he/checkout) · [מסלולים ותמחור](https://uavmatrix.com/he/products)

### הרישיון שלי לא נפתח. מה עושים?

ראו [לא ניתן להפעיל רישיון](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/). הסיבות הנפוצות הן מפתח שהוקלד בטעות, אין מקום פנוי להתקן, או שאין אינטרנט בהתקן.

### מה קורה כשהרישיון פג?

UAVcast-Pro ננעל: ממשק הווב נפתח רק ב-**יישום**, והטלמטריה, הווידאו ושאר השירותים נעצרים עד שתחדשו. חדשו בחנות לפני תאריך התפוגה, ואז אמתו את המפתח ברחפן. ראו [כשרישיון פג](https://docs.uavmatrix.com/he/get-started/license-activation/#when-a-license-expires).

### האם Fleet Manager כלול ברישיון שלי?

כן. Fleet Manager, כולל ה-VPN שלו, כלול ברישיון UAVcast-Pro שלכם ללא תשלום נוסף.

### החלפתי את כרטיס ה-SD. צריך רישיון חדש?

לא, אבל ההתקן נחשב חדש ותופס מקום. בטלו את הרישום של הרשומה הישנה תחת **יישום ← ניהול רישיונות ← התקנים מופעלים**.

### האם Fleet Manager הוא מוצר נפרד?

Fleet Manager הוא לוח הבקרה של UAVmatrix באינטרנט לניהול רחפנים רבים, בכתובת [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). הוא כלול ברישיון UAVcast-Pro שלכם. מתחברים עם חשבון uavmatrix.com שלכם, ולכל רחפן שמזווגים נדרש רישיון UAVcast-Pro פעיל שבבעלות חבר בארגון שלכם. ראו [Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/).

### איך מזווגים רחפן ל-Fleet Manager?

ב-UAVcast-Pro פתחו את **ניהול צי** ולחצו על **התחבר ל-Fleet Manager**. הזינו את הקוד בן 8 הספרות ב-Fleet Manager תחת **צי ← זווג מכשיר** תוך 5 דקות. ראו [זיווג הרחפן הראשון](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/) ואם הזיווג נכשל, [קוד זיווג לא תקין או שפג תוקפו](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/).

## עדכונים ונתונים

### איך מעדכנים את UAVcast-Pro?

עברו ל-**יישום ← עדכן יישום**, בחרו גרסה תחת **בחר גרסה לעדכון** ולחצו על **עדכון עכשיו**. אם הכרטיס מציג **הפעלה מחדש ממתינה**, לחצו על **הפעל מחדש עכשיו**. אפשר גם להריץ את תוכנית ההתקנה שוב.

### אפשר לייבא הגדרות מ-v4 או v5?

לא. ב-v6 יש מסד נתונים חדש, לכן מגדירים אותו מחדש אחרי התקנה חדשה. בתוך v6 השתמשו ב-**יישום ← מסד נתונים ← גבה מסד נתונים** וב-**שחזר מסד נתונים** כדי להעביר הגדרות בין התקנות.

### האם UAVcast-Pro יכול להקליט וידאו?

כן, מהגרסה v6.5.1. ההקלטה מתבצעת ממצלמה 1 ו-2 מתוך מפת הטיסה, או אוטומטית כשהרחפן מחומש, יחד עם יומן טלמטריה. ראו [הקלטת טיסות וניתוחן](https://docs.uavmatrix.com/he/guides/recording-flight-review/).

### איפה UAVcast-Pro שומר את הקבצים שלו?

תחת `/opt/uavcast-pro`: מסד הנתונים `uavcast.db`, והתיקיות `logs/`, `recordings/` ו-`missions/`. ראו [שירותים וקבצים](https://docs.uavmatrix.com/he/reference/services-and-files/).

### שכחתי את סיסמת המנהל.

בממשק הווב אין איפוס סיסמה. מנהל אחר יכול למחוק את המשתמש שלכם תחת **משתמשים** וליצור אותו מחדש. אם הייתם המנהל היחיד, השחזור לא מתבצע באופן עצמאי: פנו אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** עם הפרטים המפורטים ב-[שכחתי את סיסמת המנהל](https://docs.uavmatrix.com/he/uavcast-pro/users/#forgot-the-admin-password).

### איפה מקבלים עזרה?

איספו את היומנים כמתואר ב-[איסוף יומנים לתמיכה](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) ושלחו בדוא״ל אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, או שאלו ב-[הדיסקורד של UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/he/troubleshooting/faq/
