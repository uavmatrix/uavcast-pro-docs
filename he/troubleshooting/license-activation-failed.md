# כשל בהפעלת הרישיון

> תיקון של מפתח רישיון לא תקין, הגעת למספר ההפעלות המרבי והפעלת הרישיון נכשלה ב-UAVcast-Pro: המפתח, האינטרנט, מקומות פנויים וחומרה שהוחלפה.

מזינים את המפתח תחת **יישום ← ניהול רישיונות**, לוחצים על **אמת**, ומקבלים שגיאה במקום **הרישיון הופעל בהצלחה**. עד שרישיון פעיל בהתקן הזה, כל דף מחזיר אתכם אל **יישום**.

> כדי להפעיל את הרחפן צריך רישיון UAVcast-Pro. קנו אחד בחנות UAVmatrix.
>
> [קנו את UAVcast-Pro](https://uavmatrix.com/he/checkout) · [מסלולים ותמחור](https://uavmatrix.com/he/products)

![דף היישום, כרטיס ניהול רישיונות עם שדה מפתח הרישיון, פרטי הרישיון וטבלת ההתקנים המופעלים](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*יישום ← ניהול רישיונות בהתקן שהרישיון הופעל בו: פרטי הרישיון וטבלת ההתקנים המופעלים, כשההתקן הזה מסומן כנוכחי.*

| מה רואים | סיבה סבירה | להתחיל ב |
| --- | --- | --- |
| מפתח רישיון לא תקין, או Invalid license key format | טעות הקלדה, רווחים מיותרים, או מפתח של מוצר אחר | [בדיקה 1](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/#check-1) |
| הגעת למספר ההפעלות המרבי | כל מקומות ההתקנים במפתח תפוסים | [בדיקה 2](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/#check-2) |
| עבד בעבר, ומבקש שוב אחרי כרטיס SD חדש או לוח חדש | ההתקן נחשב כהתקן חדש | [בדיקה 3](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/#check-3) |
| הפעלת הרישיון נכשלה, או שלא קורה כלום | אין אינטרנט, או שהשעה בהתקן שגויה | [בדיקה 4](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/#check-4) |
| Cannot connect to license service | שירות הרקע של UAVcast-Pro לא פועל | [בדיקה 5](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/#check-5) |
| מצב הרישיון: פג תוקף | רישיון לזמן מוגבל נגמר | [בדיקה 6](https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/#check-6) |

## בדיקה 1: המפתח עצמו

1. העתיקו את המפתח מהדוא״ל של ההזמנה או מהחשבון שלכם ב-[uavmatrix.com](https://uavmatrix.com/), והדביקו אותו בשדה **מפתח רישיון**. הקלדה ידנית היא מקור השגיאות הנפוץ ביותר.
2. ודאו שאין רווחים לפני המפתח או אחריו.
3. לחצו על **אמת**.

## בדיקה 2: פינוי מקום להתקן

כל רישיון מאפשר מספר קבוע של התקנים (**התקנים מותרים**). כש-**התקנים נותרים** הוא 0, ההפעלה נכשלת עם **הגעת למספר ההפעלות המרבי. בטל הפעלה של מכשיר אחר קודם, או שדרג את הרישיון.**

1. בכל התקן שבו הרישיון פעיל, פתחו את **יישום ← ניהול רישיונות ← התקנים מופעלים**.
2. מצאו את ההתקן שאינכם משתמשים בו יותר ולחצו על **בטל רישום**. המקום מתפנה מיד.
3. הפעילו את ההתקן החדש.

אם אתם לא יכולים להגיע לאף התקן מופעל, פנו אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)** עם מפתח הרישיון, והם יוכלו לפנות מקום. כדי להוסיף מקומות, רכשו עוד התקנים לרישיון ב-[uavmatrix.com](https://uavmatrix.com/).

## בדיקה 3: החלפתם את כרטיס ה-SD או את הלוח

הרישיון קשור לחומרה, כולל התקן האחסון. כרטיס SD חדש, SSD חדש או לוח חדש נחשבים כהתקן חדש ותופסים מקום חדש. בטלו את הרישום של הרשומה הישנה ב-**התקנים מופעלים** לפני המעבר או אחריו, כמו בבדיקה 2. **הרישיון כבר הופעל במכשיר הזה** אינו שגיאה: המפתח כבר היה פעיל כאן.

## בדיקה 4: גישה לאינטרנט והשעה

ההפעלה פונה לשרת הרישיונות של UAVmatrix דרך HTTPS (פורט 443), לכן בהתקן צריך להיות אינטרנט תקין באותו רגע.

1. בהתקן הריצו `curl -I https://uavmatrix.com`. אתם אמורים לקבל תשובת HTTP, ולא פסק זמן.
2. אם אתם מחוברים דרך מודם סלולרי, ודאו שיש בו אינטרנט בפועל: [מודם מחובר, אין אינטרנט](https://docs.uavmatrix.com/he/troubleshooting/modem-no-internet/).
3. בדקו את התאריך עם `date`. התקן עם שעון שגוי לא יכול לפתוח חיבורי HTTPS. לוחות בלי שעון זמן אמת מגדירים את השעה מהאינטרנט אחרי ההפעלה, לכן המתינו דקה אחרי ההפעלה ונסו שוב.

## בדיקה 5: אין חיבור לשירות הרישיונות

ההודעה הזו אומרת שממשק הווב לא מגיע לשירות הרקע של UAVcast-Pro עצמו, ולא לאינטרנט. הפעילו אותו מחדש ונסו שוב:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

אם הוא לא נשאר במצב **active (running)**, [אספו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) כשנבחר **ניהול רישיונות**.

## בדיקה 6: רישיון שפג תוקפו

פרטי הרישיון מציגים את **מצב הרישיון:** ואת **תאריך תפוגה:**. רישיון שפג תוקפו צריך להתחדש ב-[uavmatrix.com](https://uavmatrix.com/).

> **מערכת הפעלה 64 סיביות**
>
> UAVcast-Pro v6 רץ רק על מערכת 64 סיביות. אם הגעתם עד לכאן, מערכת ההפעלה תקינה; במערכת 32 סיביות תוכנית ההתקנה כבר נעצרת עם *No installation candidate*.

## אם זה עדיין נכשל

[הורידו את היומנים](https://docs.uavmatrix.com/he/troubleshooting/collect-logs/) כשנבחר **ניהול רישיונות**. הם מכילים את קוד התשובה משרת הרישיונות, למשל `code 550` כשאין מקומות פנויים. שלחו אותם יחד עם ארבע התווים הראשונים והאחרונים של המפתח שלכם אל **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

משתמשים ב-Fleet Manager? רישיון שמופעל בהצלחה עדיין עלול להידחות בזמן הזיווג. ראו [קוד זיווג לא תקין או שפג תוקפו](https://docs.uavmatrix.com/he/troubleshooting/pairing-code-invalid/).

ראו גם: [הפעלת הרישיון שלכם](https://docs.uavmatrix.com/he/get-started/license-activation/)

Source: https://docs.uavmatrix.com/he/troubleshooting/license-activation-failed/
