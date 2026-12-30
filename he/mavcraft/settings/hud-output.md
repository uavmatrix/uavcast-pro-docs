# פלט HUD

> שימוש בפלט HUD ב-MavCraft GCS כדי לשתף את הווידאו עם ה-HUD דרך RTSP או RTP/UDP, או להקליט אותו. דוגמאות העתק-הדבק ל-OBS, ל-VLC, ל-ffplay ול-QGroundControl.

**״פלט HUD״** שולח את הווידאו עם ה-HUD לתוכנות אחרות במחשב הזה או ברשת שלכם, ויכול גם להקליט אותו. כדי לשדר ל-YouTube או לשירות אחר באינטרנט, השתמשו ב-[שידור חי](https://docs.uavmatrix.com/he/mavcraft/settings/go-live/) במקום.

פתחו את הלשונית **״וידאו״** בקצה הימני, ופתחו את הקטע **״פלט HUD״**.

## הפעלה

![הקטע פלט HUD: שלח וידאו + HUD, שרת RTSP מופעל, פורט 8554, מי יכול לצפות מחשב זה, הקישור rtsp://127.0.0.1:8554/hud עם כפתור העתקה, RTP/UDP כבוי, הקלטה כבויה, גודל, קצב פריימים, קצב סיביות, סגנון HUD וכפתור התחל פלט HUD](https://docs.uavmatrix.com/he/img/mavcraft/settings/video-hud-out.webp)

1. בחרו מה לשלוח ב-**״שלח״**: **״וידאו + HUD״**, **״HUD בלבד״** או **״וידאו בלבד״**.

2. הפעילו אחת או יותר מדרכי היציאה:

   - **״שרת RTSP״:** תוכנות אחרות פותחות קישור. זו הדרך הקלה ביותר.
   - **RTP/UDP:** MavCraft שולח את הווידאו לכתובת ולפורט אחד.
   - **״הקלטה״:** שומר קובץ בתיקיית הסרטונים שלכם.

3. לחצו על **״התחל פלט HUD״**.

4. העתיקו את הקישור בעזרת הכפתור לידו, והדביקו אותו בתוכנה האחרת.

> **מי יכול לצפות**
>
> **״מחשב זה״** שומר את הקישור פרטי לתוכנות במחשב הזה. **״מחשבים אחרים״** מציג גם קישורים עם כתובות הרשת של המחשב הזה. לשידור אין סיסמה, ולכן כל מי שיכול להגיע למחשב הזה יכול אז לצפות.

## פתיחה בתוכנה אחרת

**OBS Studio**

1. ב-**Sources**, לחצו על **״+״** ובחרו ב-**Media Source**.
2. נקו את **Local File**.
3. הדביקו את הקישור ב-**Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

בחרו ב-**Media › Open Network Stream** והדביקו את הקישור, או הפעילו את VLC מהטרמינל עם מטמון רשת קצר:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

הפעילו את **RTP/UDP** ב-MavCraft, והגדירו את **״שלח אל״** לכתובת ולפורט 5600 של המחשב השני, למשל `192.168.1.30:5600`. ב-QGroundControl, פתחו את **Application Settings › Video**, הגדירו את **Source** ל-**UDP h.264 Video Stream**, והשתמשו בפורט 5600.

במחשב אחר, החליפו את `127.0.0.1` בכתובת ש-MavCraft מציג אחרי שמתחילים את הפלט עם **״מחשבים אחרים״** מסומן.

## פרטי RTP/UDP

השידור הוא H.264 מעל RTP עם סוג מטען (payload type) 96. VLC לא יכול לפתוח אותו מהכתובת לבדה. לחצו על **״העתק SDP ל-VLC״** בזמן ש-MavCraft שולח, שמרו את הטקסט כ-`hud.sdp` ופתחו את הקובץ הזה ב-VLC.

דוגמה ל-GStreamer בצד המקבל:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## חשוב לדעת

- **״וידאו בלבד״** מעביר הלאה את השידור של המצלמה בלי לקודד אותו מחדש. הוא דורש שידור RTSP או RTP/UDP בתצוגה הראשית.
- פלט HUD ו[שידור חי](https://docs.uavmatrix.com/he/mavcraft/settings/go-live/) יכולים לרוץ בו-זמנית.
- תג **OUT** על הווידאו הראשי מראה שהפלט פעיל.
- הקלטות משתמשות בפורמט ובמגבלת הגודל שתחת [וידאו › אחסון וידאו מקומי](https://docs.uavmatrix.com/he/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/he/mavcraft/settings/hud-output/
