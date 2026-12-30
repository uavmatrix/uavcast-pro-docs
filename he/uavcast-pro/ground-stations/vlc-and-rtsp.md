# VLC ו-RTSP

> הפעילו וידאו H.264 ב-RTP של UAVcast-Pro ב-VLC עם קובץ SDP, או משכו את המצלמה מהרחפן מעל RTSP בפורט 8554 למחשב הקלטה, קיר וידאו או תוכנה של צד שלישי.

VLC יכול לנגן את הזרם של UAVcast-Pro בעזרת קובץ SDP קטן שמתאר אותו. אם אתם מעדיפים למשוך את הווידאו מהרחפן ולא שידחפו אליכם, שרת המדיה של הרחפן מציע כל מצלמה גם מעל RTSP. שתי הדרכים מוסיפות יותר השהיה מ-QGroundControl, מ-Mission Planner או מ-GStreamer, ולכן השתמשו בהן לצפייה ולהקלטה, לא לטיסה.

## הפעלת זרם ה-UDP ב-VLC

1. ברחפן, הוסיפו יעד ב-[תחנות קרקע](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/) עם כתובת ה-IP של המחשב הזה, ו-**הפעל וידאו** מופעל.

2. שמרו את זה כ-`uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. פתחו אותו ב-VLC עם **Media ← Open File**.

למצלמה 2 בזרם כפול, צרו עותק עם `m=video 5601`. כדי להוסיף את ערוץ השמע, הוסיפו:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

כשה-**פורמט** של השמע מוגדר ל-[AAC](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/#aac), הוסיפו במקום זה:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

כדי לקצר את ההשהיה, הורידו את **Network caching** ב-VLC (**Tools ← Preferences ← Show settings: All ← Input / Codecs**). בכל מקרה, צפו להשהיה גדולה יותר מ-GStreamer.

## משיכת הווידאו מהרחפן מעל RTSP

בזמן שהמצלמה פועלת עם **להפעיל תצוגה חיה?** מסומן, או עם הקלטת מצלמה מופעלת, שרת המדיה של הרחפן מפרסם כל מצלמה מעל RTSP (TCP בלבד) בפורט 8554:

```text
rtsp://<drone-ip>:8554/camera     # מצלמה 1
rtsp://<drone-ip>:8554/camera2    # מצלמה 2 (זרם כפול)
```

כש-**שמע** מופעל, הקול נמצא באותו זרם, ב[פורמט שבחרתם](https://docs.uavmatrix.com/he/uavcast-pro/camera/audio/#aac).

פתחו את הזרם ב-VLC (**Media ← Open Network Stream**), במערכת ניהול וידאו, או עם GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

השתמשו בזה ברשת המקומית או דרך ה-VPN. אל תפנו את פורט 8554 לאינטרנט: לזרם אין סיסמה.

## באיזו שיטה כדאי להשתמש?

| מה אתם רוצים | מה להשתמש |
| --- | --- |
| לטוס עם וידאו | [QGroundControl](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/qgroundcontrol/) או [Mission Planner](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/mission-planner/) |
| בדיקה מהירה, חלון למצלמה שנייה, או שמע | GStreamer ב-[Windows](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-windows/), ב-[Linux](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-linux/) או ב-[macOS](https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, כי הוא כבר מותקן | קובץ ה-SDP שלמעלה |
| מחשב או מערכת שצריכים למשוך את הווידאו בעצמם | RTSP |

Source: https://docs.uavmatrix.com/he/uavcast-pro/ground-stations/vlc-and-rtsp/
