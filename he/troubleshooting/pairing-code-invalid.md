# קוד זיווג לא תקין או שפג תוקפו

> תיקון של קוד זיווג לא תקין, קוד זיווג שפג תוקפו והרישיון שאינו בבעלות חבר בארגון, בזמן זיווג רחפן ל-Fleet Manager.

הזנתם את הקוד מ-UAVcast-Pro באשף **זווג מכשיר** של Fleet Manager, והוא נדחה.

הזיווג עובד בכיוון הזה: **UAVcast-Pro מציג את הקוד, ומקלידים אותו ב-Fleet Manager**. לקוד יש 8 ספרות, והוא תקף ל-5 דקות.

![אשף זיווג רחפן של Fleet Manager עם הודעת השגיאה ״פג תוקפו של קוד הזיווג הזה״](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager דוחה קוד: השגיאה מופיעה כהודעה קופצת בשלב קוד הזיווג, כאן ״פג תוקפו של קוד הזיווג הזה״.*

| שגיאה ב-Fleet Manager | סיבה | תיקון |
| --- | --- | --- |
| **קוד הזיווג חייב להכיל 8 ספרות** / **הזן קוד תקין בן 8 ספרות** | מעט מדי ספרות, או אותיות | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-1) |
| **קוד זיווג לא תקין** | שגיאת הקלדה, או קוד שמעולם לא היה קיים | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-1) |
| **פג תוקפו של קוד הזיווג הזה** | עברו יותר מ-5 דקות | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-2) |
| **כבר נעשה שימוש בקוד הזיווג הזה** | הקוד כבר נוצל פעם אחת | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-2) |
| **הרישיון אינו בבעלות אף אחד מחברי הארגון** | הרישיון של הרחפן שייך לחשבון שמחוץ לארגון | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-3) |
| **מפתח רישיון לא תקין** / **פג תוקף הרישיון** / **התשלום על הרישיון הוחזר** | הרישיון של הרחפן לא תקף בחנות | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-4) |
| **הרחפן הזה כבר מזווג לארגון** | הרחפן מזווג לארגון אחר | [בדיקה 5](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/#check-5) |
| **יותר מדי ניסיונות. המתן דקה ונסה שוב.** | הגבלת קצב אחרי ניסיונות חוזרים | המתינו דקה |

## בדיקה 1: הקלידו את הקוד הנוכחי

1. ב-UAVcast-Pro עברו אל **ניהול צי** ולחצו על **התחבר ל-Fleet Manager**.
2. העתיקו את 8 הספרות שמופיעות תחת **קוד התאמה**.
3. ב-Fleet Manager עברו אל **צי ← זווג מכשיר**, בחרו את הארגון והזינו את הקוד תחת **הזנת קוד זיווג**.

## בדיקה 2: קבלת קוד חדש

קוד תקף ל-5 דקות ועובד פעם אחת. כש-**פג בעוד** מגיע לאפס, לחצו שוב על **התחבר ל-Fleet Manager** ב-UAVcast-Pro לקבלת קוד חדש. אם UAVcast-Pro לא יכול לקבל קוד בכלל, הוא מציג *Unable to connect to Fleet Manager. Please check your internet connection.*: קודם תקנו את האינטרנט של הרחפן.

## בדיקה 3: הרישיון שייך למישהו מחוץ לארגון

Fleet Manager מקבל רחפן רק אם רישיון UAVcast-Pro שלו נרכש על ידי חבר בארגון שאליו מזווגים. ההתאמה נעשית לפי כתובת הדוא״ל של חשבון החנות שבבעלותו הרישיון.

אפשר לתקן בכמה דרכים:

- הזמינו את החשבון שקנה את הרישיון לארגון (**צוות**), ואז זווגו שוב.
- זווגו לארגון שבו בעל הרישיון הוא חבר.
- אם הרישיון נקנה בכתובת דוא״ל אחרת שלכם, בקשו מ-**[support@uavmatrix.com](mailto:support@uavmatrix.com)** להוסיף את הכתובת הזו כדוא״ל רישיון למשתמש שלכם ב-Fleet Manager.

ראו [רישיונות ב-Fleet Manager](https://docs.uavmatrix.com/he/fleet-manager/licenses/).

## בדיקה 4: הרישיון לא תקף

פתחו ברחפן את **יישום ← ניהול רישיונות** ובדקו את **מצב הרישיון**. רישיון שפג תוקפו או שהוחזר תשלומו צריך להתחדש ב-[uavmatrix.com](https://uavmatrix.com/). אם ל-UAVcast-Pro עצמו אין רישיון פעיל, הוא לא יכול לבקש קוד (*No valid license found. Please activate your license first.*): ראו [הרישיון לא נפתח](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/).

## בדיקה 5: הרחפן כבר מזווג במקום אחר

רחפן שייך לארגון אחד. כדי להעביר אותו, הסירו אותו קודם מהארגון הישן. זיווג מחדש לאותו ארגון מותר ושומר על ההיסטוריה של הרחפן. ראו [הסרה או העברה של רחפן](https://docs.uavmatrix.com/he/fleet-manager/fleet/remove-or-transfer/).

## אם הזיווג עדיין נדחה

שלחו את נוסח השגיאה המדויק, שם המארח של הרחפן ושם הארגון אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

ראו גם: [זיווג ל-Fleet Manager ב-UAVcast-Pro](https://docs.uavmatrix.com/he/uavcast-pro/fleet-pairing/) · [זיווג הרחפן הראשון](https://docs.uavmatrix.com/he/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/
