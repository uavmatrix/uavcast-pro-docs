# VPN

> הכניסו את הרחפן ואת תחנת הקרקע לרשת פרטית אחת עם ה-VPN של Fleet Manager, או עם רשת Tailscale או ZeroTier משלכם, כדי שטלמטריה וווידאו יעבדו דרך 4G/LTE.

ב-4G/LTE הרחפן מקבל כתובת מהמפעיל הסלולרי, ותחנת הקרקע לא יכולה להגיע אליה. VPN פותר את זה: הרחפן ותחנת הקרקע מצטרפים לאותה רשת פרטית ומקבלים בה כתובות קבועות, לא משנה איפה הם נמצאים ואיזו רשת הם משתמשים בה. פתחו את **רשת פרטית וירטואלית (VPN)** בסרגל הצד.

הדרך המהירה ביותר היא ה-**Fleet Manager VPN**, הכלול ברישיון UAVcast-Pro שלכם. אם כבר יש לכם רשת Tailscale (tailnet) או רשת ZeroTier משלכם, UAVcast-Pro יכול להצטרף אליה במקום.

![דף רשת פרטית וירטואלית עם VPN מופעל, Tailscale נבחר, לשונית Fleet Manager, ופאנל ״מידע על VPN״ שמציג ״לא מחובר״](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*רשת פרטית וירטואלית עם Tailscale נבחר, ברחפן שעדיין לא מזווג ולא מחובר.*

## באיזה מהם כדאי להשתמש?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| חשבון | הארגון שלכם ב-Fleet Manager (כלול ברישיון) | חשבון Tailscale משלכם | רשת ZeroTier משלכם (מנוהלת בעצמכם) |
| הגדרה ברחפן | לחיצה אחת במהלך הזיווג או אחריו | התחברות עם קישור דפדפן או מפתח אימות | הדביקו מזהה רשת |
| תחנות קרקע | מצטרפות מדף **רשת** של Fleet Manager, והזרמים מוגדרים עם קשרי זרם (stream bindings) | מצטרפים ל-tailnet שלכם | מצטרפים לרשת שלכם |
| מתאים בעיקר ל | רוב המפעילים, וכל צי | צוותים שכבר עובדים עם Tailscale | צוותים שכבר עובדים עם ZeroTier |

דרך הדף הזה אפשר לחבר את הרחפן ל-VPN אחד בכל פעם.

> **UAVnet מופסק בקרוב**
>
> UAVnet, בקר ה-ZeroTier המתארח של UAVmatrix בכתובת uavnet.uavmatrix.com, מופסק לטובת Fleet Manager. אם הרחפנים שלכם משתמשים ברשת UAVnet, העבירו אותם ל-VPN של Fleet Manager. הכפתור **פתח את בקר UAVNet** בדף הזה פותח את UAVnet.

## VPN של Fleet Manager

ה-VPN של Fleet Manager הוא הרשת הפרטית של הארגון שלכם. Fleet Manager מפעיל אותה דרך לקוח Tailscale. אינכם צריכים חשבון Tailscale.

1. ב-Fleet Manager, פתחו את **רשת** ובחרו ב-**הפעלת רשת VPN** אם היא עדיין לא מופעלת. ראו [רשת ו-VPN](https://docs.uavmatrix.com/he/fleet-manager/network/).
2. [זווגו את הרחפן](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/) והשאירו מסומן את **הפעל VPN לרחפן הזה** באשף הזיווג. רחפן שכבר מזווג מצטרף מהלשונית **Fleet Manager** בדף הזה (ראו למטה), או באמצעות **שלח לרחפן** בדף **רשת** של Fleet Manager.
3. חברו כל תחנת קרקע לרשת מדף **רשת** של Fleet Manager: [חיבור תחנת קרקע](https://docs.uavmatrix.com/he/fleet-manager/connect-gcs/).
4. שלחו אליה זרמים באמצעות [קשר זרם (stream binding)](https://docs.uavmatrix.com/he/fleet-manager/network/stream-bindings/). Fleet Manager מוסיף את היעד בדף [תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) של הרחפן בשבילכם.

הגדרת טיסה מדורגת ב-4G מופיעה ב-[טיסה מעבר לטווח הראייה ב-4G](https://docs.uavmatrix.com/he/guides/bvlos-4g/).

## Tailscale

השתמשו בזה לרשת ה-tailnet שלכם, או ל-VPN של Fleet Manager ברחפן שכבר מזווג. UAVcast-Pro מתקין את Tailscale. בחרו איך הרחפן מתחבר באחת משלוש הלשוניות.

**כניסה דרך הדפדפן**

1. הגדירו את **הפעל VPN** ל-**כן** ובחרו ב-**Tailscale** תחת **שירותים**.
2. בלשונית **כניסה דרך הדפדפן**, לחצו על **צור כתובת כניסה** ואז על **אמת את ההתקן הזה**.
3. היכנסו ל-Tailscale בלשונית החדשה ואשרו את ההתקן.
4. חזרו ל-UAVcast-Pro. הסטטוס משתנה ל-**מחובר** ומציג את **כתובת IPv4**, את **שם מארח** ואת **Tailnet**.

**מפתח אימות**

1. ב-[מסוף הניהול של Tailscale](https://login.tailscale.com/admin/settings/keys), צרו מפתח אימות. הגדירו אותו כמאושר מראש, וכזה שניתן לשימוש חוזר אם אתם מגדירים כמה רחפנים.
2. ב-UAVcast-Pro, בחרו ב-**Tailscale**, פתחו את **מפתח אימות**, הדביקו את המפתח (`tskey-auth-…`) ואופציונלית הגדירו את **שם מארח (אופציונלי)**.
3. לחצו על **התחבר עם מפתח אימות**.

השתמשו בזה לרחפנים שאין לכם דפדפן לידם, או כדי להגדיר רחפנים רבים באותו אופן.

**Fleet Manager**

אם הרחפן [מזווג ל-Fleet Manager](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/) והארגון שלכם הפעיל את ה-VPN, לחצו על **התחבר ל-VPN של Fleet Manager**. ההתחברות יכולה להימשך עד 30 שניות. לאחר מכן הסטטוס יציג **מחובר ל-Fleet Manager**.

עדיין לא מזווג? הלשונית מציגה **לא מזווג עם Fleet Manager** ומקשרת ל-**עבור לזיווג עם Fleet Manager**.

התקינו את Tailscale בתחנת הקרקע, היכנסו לאותו tailnet, והשתמשו בכתובת ה-Tailscale שלה (`100.x.y.z`) כיעד בדף תחנות קרקע.

כשמחובר, **כבה ממשק** מכבה את ממשק Tailscale בלי להתנתק, **הפעל ממשק** מחזיר אותו, ו-**התנתק** מסיר את ההתקן מה-tailnet.

> **ה-VPN של Fleet Manager מחליף את ההתחברות שלכם ל-Tailscale**
>
> ה-VPN של Fleet Manager פועל על Tailscale עם שרת ההתחברות של Fleet Manager. החיבור אליו מנתק את הרחפן מ-tailnet שלכם. אם חיבור ה-SSH שלכם עובר דרך ה-tailnet הזה, הוא ייפול. בצעו את זה מהרשת המקומית.

## ZeroTier

השתמשו בזה אם אתם מפעילים רשת ZeroTier משלכם, למשל ב-ZeroTier Central או בבקר משלכם.

### חיבור הרחפן

1. ב-UAVcast-Pro, היכנסו ל-**רשת פרטית וירטואלית (VPN)**.
2. הגדירו את **הפעל VPN** ל-**כן**.
3. ב-**שירותים**, בחרו ב-**ZeroTier**.
4. הדביקו את מזהה הרשת בן 16 התווים שלכם בשדה **מזהה רשת** ולחצו על **הצטרף לרשת**.
5. אשרו את הרחפן בבקר ה-ZeroTier שלכם אם הרשת פרטית. לאחר מכן הפאנל **רשת ZeroTier** מציג **מחובר** ואת **כתובת ההתקן**.

**הגישה נדחתה** פירושו שהחבר עדיין לא מאושר.

### חיבור תחנת הקרקע

1. התקינו את [ZeroTier One](https://www.zerotier.com/download/) במחשב של תחנת הקרקע.
2. הצטרפו לאותו מזהה רשת: ב-Windows וב-macOS מסמל ZeroTier בשורת המשימות או בשורת התפריט (**Join New Network**); ב-Linux עם `sudo zerotier-cli join <network-id>`.
3. אשרו אותו בבקר שלכם ורשמו את כתובת ה-IP שהוא מקבל.

בדף [תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/), הגדירו את **IP או מארח יעד** לכתובת ה-**ZeroTier** של תחנת הקרקע. טלמטריה וווידאו עוברים עכשיו דרך ה-VPN.

> **מעבר בין Wi-Fi ל-4G**
>
> ZeroTier ו-Tailscale עוקבים אחרי הרשת הטובה ביותר הזמינה. אפשר להתחיל על Wi-Fi בשטח, והקישור עובר למודם כש-Wi-Fi יוצא מטווח, בלי לשנות שום כתובת.

## רשימת ההגדרות

| הגדרה | ברירת מחדל | ערכים | הערות |
| --- | --- | --- | --- |
| **הפעל VPN** | **לא** | **כן**, **לא** |  |
| **שירותים** | **ZeroTier** | **ZeroTier**, **Tailscale** | מושבת עד להפעלת ה-VPN. |
| **מזהה רשת** (ZeroTier) | ריק | מזהה רשת ZeroTier בן 16 תווים | מהבקר ZeroTier שלכם. |
| **מפתח אימות** (Tailscale) | ריק | `tskey-auth-…` |  |
| **שם מארח (אופציונלי)** (Tailscale) | שם המארח של המערכת | טקסט | השם שמוצג במסוף הניהול של Tailscale. |

## פתרון תקלות

| תסמין | בדיקה |
| --- | --- |
| ZeroTier מציג **הגישה נדחתה** | אשרו את החבר בבקר ה-ZeroTier שלכם. |
| מחובר, אבל אין טלמטריה בתחנת הקרקע | היעד עדיין משתמש בכתובת ה-IP של הרשת המקומית. השתמשו בכתובת ה-VPN של תחנת הקרקע, ואשרו את UDP 14550 ו-5600 בחומת האש שלה. |
| *אין מידע על VPN זמין* | ה-VPN כבוי או שהשירות לא פועל. בדקו את **הפעל VPN** ואת **יומני פעולות**. |
| כניסת הדפדפן ל-Tailscale מציגה *אין כתובת אימות* | השתמשו בלשונית **מפתח אימות** במקום. |

הממשקים מופיעים בדף [רשתות](https://docs.uavmatrix.com/he/uavcast-pro/connectivity/networks/) כ-`zt…` (ZeroTier) או כ-`tailscale0`, עם הסימון **VPN**.

עדיין תקועים? ראו [מחובר ל-VPN אבל לא מצליחים להגיע לרחפן](https://docs.uavmatrix.com/he/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/he/uavcast-pro/connectivity/vpn/
