# שאלות נפוצות ל-Fleet Manager

> תשובות לשאלות הנפוצות על Fleet Manager: מגבלת רחפנים, רישיונות, VPN, תחנות קרקע, ArduPilot ו-PX4, שמירת נתונים והעברת רחפנים.

### מה צריך כדי להשתמש ב-Fleet Manager?

צריך חשבון UAVmatrix, ורחפנים שמריצים UAVcast-Pro עם רישיון מופעל. הרישיון של כל רחפן חייב להיות בבעלות חבר בארגון שלכם. ראו [רישיונות ומקומות](https://docs.uavmatrix.com/he/fleet-manager/licenses/).

### האם Fleet Manager עולה כסף נוסף?

לא. Fleet Manager כלול ברישיון UAVcast-Pro שלכם. אין מנוי נפרד, וחברי הצוות חינם.

### כמה רחפנים אפשר לנהל?

ל-Fleet Manager עצמו אין הגבלה. לכל רחפן נדרשת הפעלה משלו של רישיון UAVcast-Pro, כך שמספר הרחפנים תלוי ברישיונות ובמקומות להתקן שיש לכם.

### האם חברי צוות צריכים רישיון?

לא. אפשר להזמין כמה מנהלים וצופים שצריך. ראו [הזמנת חברי הצוות](https://docs.uavmatrix.com/he/fleet-manager/team/).

### אילו תפקידים יש?

**בעלים**, **מנהל** ו**צופה**. אין תפקיד ״חבר״. ראו [תפקידים והרשאות](https://docs.uavmatrix.com/he/fleet-manager/team/roles-and-permissions/).

### מאיפה מגיע קוד הזיווג?

מהרחפן. ב-UAVcast-Pro פתחו את **ניהול הצי ← התחבר ל-Fleet Manager**. מוצג קוד בן 8 ספרות התקף ל-5 דקות. מקלידים אותו ב-Fleet Manager תחת **צי ← זווג מכשיר**. ראו [הוספת הרחפן הראשון](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/).

### האם Fleet Manager עובד ברשת 4G/LTE?

כן. הרחפן מתחבר החוצה אל Fleet Manager בפורט TCP 8883, ולכן הוא עובד מאחורי NAT של מפעיל סלולרי בלי כתובת IP ציבורית. המפעיל לא צריך לחסום את פורט 8883.

### האם אני צריך VPN?

לא. Fleet Manager כבר לא מפעיל VPN משלו. הוא מציג את הרחפן על המפה, מקבל ממנו טלמטריה ושולט בו דרך החיבור המוצפן שלו, בלי שום הגדרה. כדי לטוס מ-MavCraft מתחברים דרך ה-Direct link של הרחפן, שלא דורש VPN. רק QGroundControl ו-Mission Planner צריכים רשת אל הרחפן, ולשם משתמשים ב-VPN של הרחפן עצמו, Tailscale או ZeroTier. ראו [חיבור תחנת קרקע](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/).

### האם תחנת קרקע אחת יכולה לקבל כמה רחפנים?

כן. ב-MavCraft מחברים כל רחפן לפי ה-Connect ID שלו. ל-QGroundControl או ל-Mission Planner דרך ה-VPN שלכם מוסיפים יעד ב-UAVcast-Pro לכל רחפן, עם הפורטים שלו. ראו [שידור למספר תחנות קרקע](https://docs.uavmatrix.com/he/guides/multiple-ground-stations/).

### אפשר להמשיך להשתמש ברשת ZeroTier או Tailscale משלי?

כן. מגדירים Tailscale או ZeroTier ב-UAVcast-Pro, ו-Fleet Manager לא נוגע בהם. הזיווג כבר לא כולל שלב VPN, וכיוון ש-Fleet Manager לא מפעיל VPN משלו, הרשת שלכם היא הדרך ש-QGroundControl או Mission Planner מגיעים דרכה לרחפן.

### האם זה עובד עם ArduPilot ו-PX4?

Fleet Manager עובד עם כל בקר טיסה MAVLink ש-UAVcast-Pro מדבר איתו, ArduPilot או PX4: המפה החיה, הטלמטריה, המצב והמסוף זהים. פקדי מצב הטיסה משתמשים במצבים של ArduPilot עבור Copter, Plane, Rover ו-Sub, ורשימת פקודות המשימה עוקבת אחרי השמות של ArduPilot. לכן ב-PX4 החליפו מצבים ותכננו משימות מתחנת הקרקע שלכם.

### אפשר לטוס ברחפן רק דרך Fleet Manager?

דרך Fleet Manager אפשר לשנות מצבים, לחמש, ולהתחיל, להשהות ולעצור משימות. הוא לא נבנה לשליטה ידנית במקלות. תמיד השאירו טייס עם תחנת קרקע או שלט RC בשליטה, ופעלו לפי התקנות המקומיות שלכם.

### כמה זמן נשמרת היסטוריית הטיסות?

עד שנה כברירת מחדל. בעלים ומנהלים יכולים לקצר את התקופה ל-7, 14, 30, 60 או 90 ימים, או ל-6 חודשים. ראו [היסטוריית טיסות](https://docs.uavmatrix.com/he/fleet-manager/map/flight-history/#how-long-history-is-kept).

### אפשר לייצא יומני טיסה?

לא כרגע. Fleet Manager מציג מחדש טיסות על המפה, אבל לא מייצא קבצים ולא שומר קבצי `.tlog`, DataFlash או וידאו.

### האם Fleet Manager שולח התראות בדוא״ל?

עדיין לא. המצב מוצג בזמן אמת על המפה, ברשימת הצי ובדפי הרחפנים. ראו [אינדיקטורים והתראות](https://docs.uavmatrix.com/he/fleet-manager/alerts-and-status/).

### מה קורה כשרחפן מאבד את החיבור?

אחרי 20 שניות בלי נתונים הוא מוצג כ**לא מקוון**, ומתחבר מחדש לבד כשהקישור שלו חוזר. מנגנוני ה-failsafe של בקר הטיסה קובעים מה כלי הטיס עושה; Fleet Manager לא שולח פקודות כשהחיבור נפסק.

### איך מעבירים רחפן לארגון אחר?

מסירים אותו מהארגון הנוכחי (הפעולה מוחקת את ההיסטוריה שלו שם), ואז מזווגים אותו לארגון החדש. ראו [הסרה או העברה של רחפן](https://docs.uavmatrix.com/he/fleet-manager/fleet/remove-or-transfer/).

### קניתי רישיונות עם כתובת דוא״ל אחרת. מה עכשיו?

הזמינו את הכתובת הזאת לארגון, או בקשו מהתמיכה להוסיף אותה לחשבון שלכם ככתובת רישיון נוספת. ראו [רישיונות שנרכשו עם כתובת דוא״ל אחרת](https://docs.uavmatrix.com/he/fleet-manager/licenses/#licenses-bought-with-another-email).

### יש אפליקציה לנייד?

יש [תצוגה קלה](https://docs.uavmatrix.com/he/fleet-manager/lite-view/) שמותאמת לטלפון, בדפדפן.

### האם המידע שלי בטוח?

לכל רחפן יש אישור לקוח TLS משלו, והוא מתחבר ל-Fleet Manager דרך החיבור המוצפן שלו, והתפקידים נאכפים בשרת. ראו [אבטחה ופרטיות](https://docs.uavmatrix.com/he/fleet-manager/security/).

Source: https://docs.uavmatrix.com/he/fleet-manager/faq/
