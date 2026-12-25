# GStreamer ב-macOS

> התקינו GStreamer על Mac עם Homebrew או עם החבילה הרשמית, והפעילו וידאו H.264 ושמע Opus של UAVcast-Pro עם gst-launch-1.0, כולל הנחיית חומת האש של macOS.

GStreamer מפעיל את זרם הווידאו של UAVcast-Pro בחלון מתוך הטרמינל. השתמשו בו כדי לבדוק את נתיב הווידאו, לצפות במצלמה שנייה לצד QGroundControl או לשמוע את השמע. פועל ב-Mac עם Apple silicon וגם ב-Mac עם Intel.

## לפני שמתחילים

ברחפן, הוסיפו יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של ה-Mac הזה (**System Settings ← Network**; ב-4G השתמשו בכתובת ה-VPN) והפעילו את **הפעל וידאו**.

## התקנת GStreamer

**Homebrew**

```bash
brew install gstreamer
```

חבילת Homebrew כוללת את ערכות התוספים base, good, bad, ugly ו-libav, לכן `avdec_h264` נמצא שם.

**חבילה רשמית**

1. הורידו את חבילת ה-**runtime** של macOS מ-[gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) והתקינו אותה.

2. הוסיפו אותה ל-PATH בטרמינל:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

בדקו את ההתקנה עם `gst-launch-1.0 --version`, ואת מפענח ה-H.264 עם `gst-inspect-1.0 avdec_h264` (הפקודה מדפיסה את פרטי הרכיב; *No such element or plugin* פירושו שהוא חסר).

## הפעלת הווידאו

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

בפעם הראשונה, macOS ישאל אם `gst-launch-1.0` רשאי לקבל חיבורי רשת נכנסים. לחצו על **Allow**. החלון נפתח כשהפריים המפתח הראשון מגיע; לחצו על **Ctrl+C** בטרמינל כדי לעצור.

> **מה אמורים לראות**
>
> 1. הטרמינל מדפיס `Setting pipeline to PLAYING ...` וממתין לווידאו.
> 2. כשהחבילות הראשונות מגיעות, `-v` מדפיס שורות שמכילות `caps = application/x-rtp`.
> 3. נפתח חלון וידאו עם תמונת המצלמה.
>
> אם התהליך נעצר אחרי שלב 1, שום וידאו לא מגיע למחשב הזה: ראו את טבלת פתרון התקלות שלהלן.

- **מצלמה 2** ב-[זרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/): הריצו שוב עם `port=5601`.
- **השהיה נמוכה** בקישור טוב: החליפו את `rtpjitterbuffer` ב-`rtpjitterbuffer latency=0`.
- אם לא נפתח חלון למרות שחבילות מגיעות, החליפו את `autovideosink` ב-`osxvideosink`.

## האזנה לשמע

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

כשה-**פורמט** של השמע מוגדר ל-[AAC](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

כדי לשמוע שמע צריך להפעיל את **שמע** ואת **שלח שמע לתחנות הקרקע** בדף **מצלמה** של הרחפן.

## פתרון תקלות

| הודעה או תסמין | פתרון |
| --- | --- |
| *command not found: gst-launch-1.0* | ב-Homebrew: הריצו `brew doctor`. בחבילה הרשמית: הוסיפו את תיקיית ה-`bin` של ה-framework ל-PATH כמו שמוצג למעלה. |
| *no element "avdec_h264"* | תוסף libav חסר. התקינו מחדש עם Homebrew, או התקינו את חבילת ה-runtime הרשמית המלאה. |
| הפקודה רצה, אבל אין חלון | שום דבר לא מגיע. בדקו את כתובת היעד, את **הפעל וידאו**, ושאישרתם חיבורים נכנסים (**System Settings ← Network ← Firewall ← Options**). |
| שגיאת bind בהפעלה | QGroundControl או GStreamer אחר כבר משתמש בפורט. סגרו אותו. |

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/
