# GStreamer ב-Windows

> התקינו GStreamer ב-Windows (MSVC 64-bit, Complete), הוסיפו אותו ל-PATH והפעילו וידאו H.264 ושמע Opus של UAVcast-Pro עם gst-launch-1.0 ב-PowerShell או ב-cmd. כולל חומת אש ותיקונים.

GStreamer מפעיל את זרם הווידאו של UAVcast-Pro בחלון משלו, בלי תוכנת תחנת קרקע. השתמשו בו כדי לבדוק אם הווידאו מגיע למחשב, לצפות במצלמה שנייה לצד Mission Planner או QGroundControl, או כדי לשמוע את ערוץ השמע. ההגדרה לוקחת בערך חמש דקות.

## לפני שמתחילים

ברחפן, הוסיפו יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של המחשב הזה (`ipconfig` מציג אותה; ב-4G השתמשו בכתובת ה-VPN) והפעילו את **הפעל וידאו**.

## שלב 1: התקנת GStreamer

1. היכנסו ל-[gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) והורידו את מתקין ה-**runtime** של Windows עבור **MSVC 64-bit** (לא את מתקין הפיתוח, ולא MinGW).
2. הריצו אותו ובחרו ב-**Complete** כשהוא שואל על סוג ההתקנה.
3. רשמו את תיקיית ההתקנה. מתקינים חדשים משתמשים ב-`C:\Program Files\gstreamer\1.0\msvc_x86_64`, ישנים יותר ב-`C:\gstreamer\1.0\msvc_x86_64`.

> **בחרו ב-Complete ולא ב-Typical**
>
> התקנה מסוג **Typical** משמיטה את מפענח ה-H.264 (`avdec_h264`). הפקודה שמתחת תיכשל עם *no element "avdec_h264"*. הריצו את המתקין שוב ובחרו ב-**Complete**.

## שלב 2: הוספת GStreamer ל-PATH

כדי להריץ את `gst-launch-1.0` מכל תיקייה, הוסיפו את תיקיית ה-`bin` שלו ל-PATH של המשתמש. ב-PowerShell (לא נדרשות הרשאות מנהל), עם תיקיית ההתקנה שלכם:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

סגרו את הטרמינל ופתחו אותו מחדש, ואז בדקו:

```powershell
gst-launch-1.0 --version
```

או השתמשו בהגדרות של Windows: חפשו את **Edit environment variables for your account**, בחרו ב-**Path** ← **Edit** ← **New**, והדביקו את תיקיית ה-`bin`.

## שלב 3: הפעלת הווידאו

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

שמרו על הגרשיים הבודדים סביב `caps=…`: בלעדיהם PowerShell מפצל את הערך בפסיקים.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

החלון נפתח ברגע שהפריים המפתח הראשון מגיע. סגרו אותו, או לחצו על **Ctrl+C** בטרמינל, כדי לעצור.

> **מה אמורים לראות**
>
> 1. הטרמינל מדפיס `Setting pipeline to PLAYING ...` וממתין לווידאו.
> 2. כשהחבילות הראשונות מגיעות, `-v` מדפיס שורות שמכילות `caps = application/x-rtp`.
> 3. נפתח חלון וידאו עם תמונת המצלמה.
>
> אם התהליך נעצר אחרי שלב 1, שום וידאו לא מגיע למחשב הזה: ראו את טבלת פתרון התקלות שלהלן.

למצלמה 2 ב-[זרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/), הריצו את אותה פקודה בטרמינל שני עם `port=5601`.

### גרסה עם השהיה נמוכה

בקישור טוב, הורידו את ההשהיה של ה-jitter buffer:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

ב-4G, השאירו את ה-jitter buffer שבברירת המחדל (הפקודה הראשונה); הוא מסתיר חבילות מאוחרות.

### קיצור דרך בלחיצה כפולה

שמרו את זה כ-`uavcast-video.cmd` על שולחן העבודה, ולחצו עליו פעמיים:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

אם GStreamer לא נמצא ב-PATH, הוסיפו את `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` כשורה השנייה.

## האזנה לשמע

הפעילו את **שמע** ואת **שלח שמע לתחנות הקרקע** בדף **מצלמה** של הרחפן. השמע מגיע לפורט וידאו + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

כשה-**פורמט** של השמע מוגדר ל-[AAC](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## הרשאה דרך חומת האש

בפעם הראשונה ש-`gst-launch-1.0` מאזין, Windows שואל אם לאשר אותו. סמנו את **Private** ו-**Public** (מתאמי VPN הם לעיתים קרובות Public). כדי לפתוח את הפורטים לכל תוכנה במקום זאת, ב-PowerShell עם הרשאות מנהל:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## פתרון תקלות

| הודעה או תסמין | פתרון |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer לא נמצא ב-PATH. בצעו את שלב 2 ופתחו טרמינל חדש, או הריצו מתוך תיקיית ה-`bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | התקנה מסוג Typical. התקינו מחדש עם **Complete**. |
| *no element "rtph264depay"* או *"udpsrc"* | אותה סיבה: ערכות התוספים לא הותקנו. התקינו מחדש עם **Complete**. |
| הפקודה רצה, אבל אין חלון | שום דבר לא מגיע. בדקו את כתובת היעד ברחפן (כתובת ה-VPN ב-4G), את **הפעל וידאו**, את המצלמה ואת חומת האש. עם `-v`, שורה עם `caps = application/x-rtp` מופיעה כשהחבילות מגיעות. |
| *Could not get/set settings from/on resource* או שגיאת bind | תוכנה אחרת (Mission Planner, QGroundControl, GStreamer שני) כבר מאזינה לפורט הזה. סגרו אותה. |
| התמונה נמרחת באפור או קופאת | אובדן חבילות. הורידו את קצב הסיביות ברחפן והגדירו את **קצב התאוששות של הזרם** ל-15–30 פריימים. |
| *erroneous pipeline: could not parse caps* ב-PowerShell | הגרשיים סביב `caps=…` חסרים, או שהם גרשיים כפולים עם רווחים. השתמשו בפקודת PowerShell בדיוק כמו שמוצג. |

ב-Linux או ב-Mac? ראו את [GStreamer ב-Linux](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/) או את [GStreamer ב-macOS](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/
