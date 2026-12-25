# GStreamer ב-Linux

> התקינו GStreamer ב-Ubuntu, ב-Debian או ב-Fedora והפעילו וידאו H.264 ושמע Opus של UAVcast-Pro עם gst-launch-1.0, כולל מצלמה שנייה, השהיה נמוכה ו-ufw.

GStreamer מפעיל את זרם הווידאו של UAVcast-Pro בחלון אחד, בפקודה אחת. השתמשו בו כדי לבדוק את נתיב הווידאו, לצפות במצלמה שנייה או לשמוע את השמע. פועל בכל Linux עם שולחן עבודה, כולל Raspberry Pi שמשמש כתחנת קרקע.

## לפני שמתחילים

ברחפן, הוסיפו יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של המחשב הזה (`ip -4 addr`; ב-4G השתמשו בכתובת ה-VPN) והפעילו את **הפעל וידאו**.

## התקנת GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` מספק את מפענח ה-H.264 (`avdec_h264`). בלעדיו הפקודה שמתחת תיכשל.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

מאגרי Fedora הרשמיים מוותרים על רוב התמיכה ב-H.264 מסיבות פטנטים, ולכן `avdec_h264` עלול להיות חסר גם אחרי זה. אם הבדיקה שלהלן נכשלת, הפעילו את [RPM Fusion](https://rpmfusion.org/) ועקבו אחרי המדריך למולטימדיה שלו כדי להשיג את ספריות הקודקים המלאות.

בדקו שמפענח ה-H.264 קיים:

```bash
gst-inspect-1.0 avdec_h264
```

הפקודה מדפיסה את פרטי הרכיב. *No such element or plugin* פירושו שהמפענח חסר.

## הפעלת הווידאו

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

החלון נפתח כשהפריים המפתח הראשון מגיע. לחצו על **Ctrl+C** כדי לעצור.

> **מה אמורים לראות**
>
> 1. הטרמינל מדפיס `Setting pipeline to PLAYING ...` וממתין לווידאו.
> 2. כשהחבילות הראשונות מגיעות, `-v` מדפיס שורות שמכילות `caps = application/x-rtp`.
> 3. נפתח חלון וידאו עם תמונת המצלמה.
>
> אם התהליך נעצר אחרי שלב 1, שום וידאו לא מגיע למחשב הזה: ראו את טבלת פתרון התקלות שלהלן.

- **מצלמה 2** ב-[זרם כפול](https://docs.uavmatrix.com/he/uavcast-pro/camera/multi-camera/): הריצו שוב עם `port=5601`.
- **השהיה נמוכה** בקישור טוב: החליפו את `rtpjitterbuffer` ב-`rtpjitterbuffer latency=0`. ב-4G השאירו את ברירת המחדל.

## האזנה לשמע

כש-**שלח שמע לתחנות הקרקע** מופעל, השמע מגיע לפורט וידאו + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

כשה-**פורמט** של השמע מוגדר ל-[AAC](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## חומת אש

רוב הפצות שולחן העבודה לא חוסמות UDP נכנס. אם `ufw` פעיל:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## פתרון תקלות

| הודעה או תסמין | פתרון |
| --- | --- |
| *no element "avdec_h264"* | התקינו את `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | התקינו את `gstreamer1.0-plugins-good`. |
| הפקודה רצה, אבל אין חלון | שום דבר לא מגיע. בדקו את כתובת היעד ברחפן, את **הפעל וידאו** ואת חומת האש. `sudo tcpdump -ni any udp port 5600` מראה אם חבילות מגיעות למחשב. |
| שגיאת bind בהפעלה | תוכנה אחרת (QGroundControl, GStreamer נוסף) מאזינה לפורט. סגרו אותה. |
| החלון נפתח, התמונה נמרחת באפור | אובדן חבילות. הורידו את קצב הסיביות ברחפן והגדירו את **קצב התאוששות של הזרם** ל-15–30 פריימים. |

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/
