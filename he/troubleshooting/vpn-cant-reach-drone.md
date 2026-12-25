# ה-VPN מחובר, אבל אין גישה לרחפן

> Fleet Manager VPN, Tailscale או ZeroTier מציגים מחובר, אבל אי אפשר לבצע ping לרחפן? בדקו הרשאה, רשת או tailnet, אינטרנט וכתובת IP של תחנת הקרקע.

גם הרחפן וגם הלפטופ שלכם מציגים שהם ב-VPN, אבל `ping` לכתובת ה-VPN של הרחפן מסתיים בפסק זמן, ממשק הווב לא נפתח דרך ה-VPN, או שהטלמטריה והווידאו לא מגיעים.

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| רשת ZeroTier מציגה הגישה נדחתה, או שאין כתובת IP | הרחפן לא אושר ברשת | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/#check-1) |
| הרחפן תקין, אבל הלפטופ לא מקבל כתובת או מקבל כתובת שגויה | הלפטופ הצטרף לרשת או ל-tailnet אחר | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale עבד שבועות, ואז הפסיק | מפתח ההתקן פג תוקף | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/#check-3) |
| ה-VPN ברחפן אף פעם לא מתחבר בשטח | לרחפן אין אינטרנט דרך המודם | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/#check-4) |
| ה-ping עובד, אבל אין טלמטריה או וידאו | יעד תחנת הקרקע משתמש ב-IP שגוי | [בדיקה 5](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/#check-5) |

## בדיקה 1: אישור הרחפן ברשת

**ZeroTier:**

1. ב-UAVcast-Pro פתחו את **רשת פרטית וירטואלית**. ודאו ש-**הפעל VPN** הוא **כן**, ש-**שירותים** הוא **ZeroTier**, ושה-**מזהה רשת** הוא זה שמהבקר של ZeroTier שלכם.
2. הסתכלו על הרשת שלכם תחת **רשתות מחוברות**. אם תג הסטטוס שלה מציג **הגישה נדחתה**, הרחפן הצטרף אבל לא אושר.
3. בבקר ה-ZeroTier שלכם פתחו את הרשת ואשרו את המכשיר עם מזהה הצומת של הרחפן.
4. חזרו ל-UAVcast-Pro וחכו עד שהרשת תציג את הסטטוס `OK` וכתובת IP. זו הכתובת שבה משתמשים מהלפטופ.

ברשת ZeroTier פרטית, כל מכשיר שמצטרף (רחפן, לפטופ, טאבלט) חייב להיות מאושר פעם אחת בבקר לפני שהוא מקבל כתובת. (גם רשתות UAVnet הן פרטיות; UAVnet עומדת לצאת משימוש, ולכן עברו ל-VPN של Fleet Manager.)

**Tailscale:** הרחפן מציג **מחובר** עם **כתובת IPv4** (100.x.y.z) כשהוא בפנים. אם כתוב **לא מחובר**, השתמשו ב-**כניסה דרך הדפדפן ← צור כתובת כניסה**, או בלשונית **מפתח אימות** עם מפתח מלוח הניהול של Tailscale.

## בדיקה 2: החיבור של הלפטופ לאותה רשת

שני הצדדים חייבים להיות באותה רשת ZeroTier או באותו tailnet.

- **ZeroTier**: בלפטופ הצטרפו לאותו מזהה רשת, ואשרו גם את הלפטופ בבקר שלכם. ב-Windows בדקו את סמל ZeroTier במגש המערכת; ב-Linux הריצו `sudo zerotier-cli listnetworks`. הסטטוס חייב להיות `OK`.
- **Tailscale**: לקוח Tailscale נמצא בכל רגע ב-tailnet אחד. בלפטופ הריצו `tailscale status`. הרחפן חייב להופיע ברשימה. אם לא, הלפטופ מחובר לחשבון או ל-tailnet אחר.
- **Fleet Manager VPN**: אם הרחפן זווג ל-Fleet Manager עם VPN, הוא נמצא ברשת הארגון שלכם, לא ב-Tailscale האישי שלכם. חברו את הלפטופ עם הפקודה ש-Fleet Manager נותן תחת **רשת** (`tailscale up --login-server=… --authkey=…`), והריצו אותה **בלפטופ, אף פעם לא ברחפן**. ראו [חיבור תחנת קרקע](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/).

> **זיווג יכול להחליף את ה-VPN של הרחפן**
>
> כשמזווגים רחפן ב-Fleet Manager עם **החלף את ה-VPN הקיים ברשת Fleet Manager**, הרחפן עוזב את רשת ה-Tailscale הנוכחית שלו ומצטרף לרשת הארגון. לפטופים ב-tailnet הישן כבר לא יכולים להגיע אליו.

## בדיקה 3: מפתח Tailscale שפג תוקפו

מפתחות התקן של Tailscale פגים. כשהמפתח של הרחפן פג, הוא נופל מה-tailnet עד שהוא מתחבר שוב. השדה **תוקף יפוג** בדף **רשת פרטית וירטואלית** מציג את התאריך. בלוח הניהול של Tailscale אפשר לכבות את פקיעת המפתח לרחפן, כך שהוא לא ייפול באמצע פרויקט.

## בדיקה 4: הרחפן צריך קודם אינטרנט

ה-VPN עובד מעל חיבור האינטרנט של הרחפן עצמו. אם למודם אין אינטרנט, ה-VPN מציג מנותק או שאף פעם לא מקבל כתובת. תקנו את החיבור קודם: [מודם מחובר בלי אינטרנט](https://docs.uavmatrix.com/he/troubleshooting/modem-no-internet/).

## בדיקה 5: נגיש, אבל בלי נתונים

אם `ping <drone-vpn-ip>` עובד:

- **ממשק הווב**: פתחו את `http://<drone-vpn-ip>/`. גם התצוגה החיה צריכה שפורט 8889 יהיה נגיש דרך ה-VPN.
- **טלמטריה ווידאו**: הם נשלחים *מ*הרחפן *אל* הכתובת ב-**תחנות קרקע ← IP או מארח יעד**. זו חייבת להיות כתובת ה-VPN של הלפטופ, לא של הרחפן, ולא כתובת ה-Wi-Fi של הלפטופ. לאחר מכן ראו [אין טלמטריה בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-telemetry-in-gcs/) או [אין וידאו בתחנת הקרקע](https://docs.uavmatrix.com/he/troubleshooting/no-video-in-gcs/).
- **איטי, אבל עובד**: Tailscale מציג את **ממסר** בשימוש. חיבור דרך ממסר עובד, אבל מוסיף עיכוב. יש רשתות סלולריות שלא מאפשרות חיבורים ישירים, ולכן ממסר עשוי להיות הדבר הטוב ביותר שתקבלו אצל המפעיל הסלולרי הזה.

## אם עדיין אין גישה

[הורידו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) כשנבחר **מנהל VPN** ושלחו אותם אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, יחד עם הפלט של `zerotier-cli listnetworks` או `tailscale status` מהרחפן ומהלפטופ.

ראו גם: [הגדרות VPN](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/) · [רשת Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/network/)

Source: https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/
