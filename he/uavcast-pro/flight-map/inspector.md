# בודק MAVLink

> השתמשו בבודק MAVLink של UAVcast-Pro כדי לראות כל הודעה מבקר הטיסה, עם הקצב שלה, מזהה המערכת ומזהה הרכיב, ולאתר תקלות בטלמטריה ובמזריקים.

הבודק מציג כל הודעת MAVLink ש-UAVcast-Pro מקבל, מקובצות לפי כלי טיס, עם הקצב שלהן וערכי השדות האחרונים. השתמשו בו כדי לבדוק שבקר הטיסה שולח את מה שציפיתם לו, כדי למצוא את שמות השדות המדויקים של הודעה, או כדי לוודא ש[מזריק](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/injectors/) מייצר הודעות `NAMED_VALUE_FLOAT`. פתחו את **מפת טיסה ← בודק**.

![בודק MAVLink עם מצב החיבור ורשימת ההודעות של מערכת 1, שמציגה שמות הודעות, קצבים ב-Hz וספירות](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*מפת טיסה ← בודק, עם ההודעות מבקר הטיסה (מערכת 1) ו-ATTITUDE פתוח.*

## מה רואים

בראש הדף, **מצב חיבור MAVLink**: **חיבור**, **כלי טיס**, **לוויינים של GPS**, **סה״כ הודעות** ו-**System ID**.

מתחת, **בודק הודעות**: קבוצה אחת לכל כלי טיס (*כלי טיס (System ID: 1)*), ובתוכה שורה לכל הודעה עם:

- שם ההודעה,
- **COMP**: מזהה הרכיב ששלח אותה (1 = טייס אוטומטי, 194 = ברירת המחדל למזריקים),
- הקצב ב-**Hz** ומספר ההודעות שהתקבלו.

פתחו הודעה כדי לראות את השדות והערכים הנוכחיים שלה.

## בדיקות נפוצות

| שאלה | מה לחפש |
| --- | --- |
| האם ה-GPS שולח נתונים? | `GPS_RAW_INT` בקצב של 2 עד 10 Hz, ו-`GPS_RTK` אם אתם משתמשים ב-[RTK](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/ntrip-rtk/). |
| למה הטלמטריה איטית בתחנת הקרקע? | קצבים נמוכים ב-`ATTITUDE`, ב-`VFR_HUD` או ב-`GLOBAL_POSITION_INT`. העלו את קצבי הזרם של `SRx_` בפורט ה-MAVLink של בקר הטיסה. |
| האם המזריק שלי עובד? | `NAMED_VALUE_FLOAT` תחת COMP 194 (או ה-compid שהגדרתם). |

אם הרשימה מציגה *ממתין להודעות...*, הקישור לבקר הטיסה לא מחובר. ראו [בקר טיסה](https://docs.uavmatrix.com/he/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/he/uavcast-pro/flight-map/inspector/
