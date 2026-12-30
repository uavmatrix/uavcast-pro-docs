# חיבור תחנת קרקע

> אחרי הזיווג, Fleet Manager מציג את הרחפן בלי VPN ובלי הגדרה. טיסה מ-MavCraft דרך הקישור הישיר של הרחפן, או מ-QGroundControl או Mission Planner דרך ה-VPN של הרחפן.

אחרי ש[הרחפן מזווג](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/), Fleet Manager כבר מציג אותו על המפה החיה, מזרים את הטלמטריה ומאפשר לשלוט בו, בלי VPN ובלי שום הגדרה. החיבור הזה עובר דרך הקישור המוצפן של הרחפן עצמו, ולכן ברוב הצוותים **אין כאן מה לעשות**: Fleet Manager הוא תחנת הקרקע שלכם, בדפדפן.

אתם צריכים את שאר העמוד הזה רק אם גם רוצים להטיס את הרחפן מתוכנת בקרה נפרדת על המחשב שלכם.

> **ה-VPN של Fleet Manager הוצא משימוש**
>
> Fleet Manager כבר לא מפעיל VPN פרטי לארגון שלכם. רחפנים מתחברים ל-Fleet Manager דרך החיבור המוצפן שלהם, ותחנת קרקע מתחברת או דרך ה-Direct link של הרחפן או דרך ה-VPN של הרחפן, כמתואר למטה. רשת Tailscale או ZeroTier משלו של הרחפן, שמוגדרת ב-UAVcast-Pro, ממשיכה לעבוד.

## הטסה מ-MavCraft

[MavCraft](https://docs.uavmatrix.com/he/mavcraft/) היא אפליקציית בקרת הקרקע של UAVmatrix ל-Windows, macOS ו-Linux. היא מתחברת ישירות לרחפן דרך **הקישור הישיר** שלו: בלי VPN, בלי הפניית פורטים ובלי לפתוח דבר בראוטר.

1. **העתיקו את ה-Connect ID של הרחפן.** ב-Fleet Manager פתחו את **Connect GCS** בסרגל הצד. לכל אחד מהרחפנים שלכם מוצג **Connect ID**, הקוד שמזהה את הקישור הישיר שלו. העתיקו את ה-Connect ID של הרחפן שאתם רוצים להטיס.
2. **הוסיפו את החיבור ב-MavCraft.** ב-MavCraft הוסיפו חיבור והדביקו את ה-Connect ID. (פתיחת הכרטיס **Open in MavCraft** של הרחפן ב-Fleet Manager ממלאת את ה-Connect ID בשבילכם.)
3. **אשרו את תחנת הקרקע ברחפן.** פתחו את UAVcast-Pro, היכנסו אל **Ground Control Stations**, ותחת **Direct link** לחצו על **Allow** עבור תחנת הקרקע שממתינה. אשרו את הקוד בן 6 הספרות ש-MavCraft מציג.

MavCraft מקבל עכשיו את הווידאו והטלמטריה של הרחפן דרך הקישור הישיר. כל תחנת קרקע מאושרת לכל רחפן בנפרד, כך שאף אדם לא מגיע לרחפן של מפעיל אחר.

## הטסה מ-QGroundControl או Mission Planner

QGroundControl ו-Mission Planner מגיעים לרחפן דרך רשת פרטית ולא דרך הקישור הישיר. Fleet Manager כבר לא מספק את הרשת הזו, לכן השתמשו ב-**VPN של הרחפן עצמו**:

1. **הפעילו VPN ב-UAVcast-Pro.** ברחפן, פתחו את UAVcast-Pro והפעילו את **Tailscale** או **ZeroTier** בהגדרות ה-VPN. ראו [רשת פרטית וירטואלית (VPN)](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/).

2. **חברו את תחנת הקרקע לאותה רשת.** חברו את המחשב הנייד שמריץ QGroundControl או Mission Planner לאותו tailnet של Tailscale או לאותה רשת ZeroTier, כך שיקבל כתובת פרטית משותפת עם הרחפן.

3. **שלחו אליה את הזרמים.** ב-UAVcast-Pro פתחו את **Ground Control Stations** והוסיפו את כתובת ה-VPN של המחשב הנייד כיעד, עם פורטי הטלמטריה והווידאו שלו. ראו [שליחת טלמטריה ווידאו לתחנת הקרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/).

4. **חברו את תוכנת הבקרה.**

   - **QGroundControl:** טלמטריה על UDP 14550 מתחברת אוטומטית. לווידאו, פתחו את **Application Settings ← Video**, הגדירו את **Source** ל-**UDP h.264 Video Stream** ואת פורט ה-UDP לפורט שהגדרתם ב-UAVcast-Pro.
   - **Mission Planner:** בחרו ב-**UDP** ברשימה הנפתחת של החיבור, לחצו על **Connect** והזינו את פורט הטלמטריה.

לכמה רחפנים על מחשב נייד אחד, ולפריסת הפורטים, ראו [שידור למספר תחנות קרקע](https://docs.uavmatrix.com/he/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/
