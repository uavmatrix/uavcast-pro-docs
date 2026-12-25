# GStreamer على Windows

> ثبّت GStreamer على Windows (MSVC 64-bit، Complete)، وأضفه إلى PATH، وشغّل فيديو H.264 وصوت Opus من UAVcast-Pro بالأمر gst-launch-1.0 في PowerShell أو cmd، مع جدار الحماية والحلول.

يشغّل GStreamer بث فيديو UAVcast-Pro في نافذته الخاصة، دون الحاجة إلى برنامج محطة تحكم أرضية. استخدمه لاختبار ما إذا كان الفيديو يصل إلى الحاسوب، أو لمشاهدة كاميرا ثانية بجانب Mission Planner أو QGroundControl، أو للاستماع إلى مسار الصوت. يستغرق الإعداد نحو خمس دقائق.

## قبل أن تبدأ

على الدرون، أضف وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP لهذا الحاسوب (الأمر `ipconfig` يعرضه؛ استخدم عنوان VPN عبر 4G)، مع تفعيل **تفعيل الفيديو**.

## الخطوة 1: تثبيت GStreamer

1. انتقل إلى [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) وحمّل برنامج التثبيت **runtime** لنظام Windows بنسخة **MSVC 64-bit** (وليس حزمة التطوير، وليس MinGW).
2. شغّله، واختر **Complete** عندما يسأل عن نوع التثبيت.
3. سجّل مجلد التثبيت. الإصدارات الأحدث تستخدم `C:\Program Files\gstreamer\1.0\msvc_x86_64`، والأقدم تستخدم `C:\gstreamer\1.0\msvc_x86_64`.

> **اختر Complete لا Typical**
>
> التثبيت **Typical** يترك مفكك ترميز H.264 (`avdec_h264`) خارج التثبيت، فيفشل الأمر أدناه برسالة *no element "avdec_h264"*. شغّل برنامج التثبيت مرة أخرى واختر **Complete**.

## الخطوة 2: إضافة GStreamer إلى PATH

لتشغيل `gst-launch-1.0` من أي مجلد، أضف مجلد `bin` إلى PATH الخاص بمستخدمك. في PowerShell (لا تحتاج صلاحيات المسؤول)، مع مجلد التثبيت الخاص بك:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

أغلق الطرفية وأعد فتحها، ثم تحقق:

```powershell
gst-launch-1.0 --version
```

أو استخدم إعدادات Windows: ابحث عن **Edit environment variables for your account**، واختر **Path** ← **Edit** ← **New**، والصق مجلد `bin`.

## الخطوة 3: تشغيل الفيديو

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

أبقِ علامات الاقتباس المفردة حول `caps=…`: بدونها يقسم PowerShell القيمة عند الفواصل.

**موجه الأوامر (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

تُفتح نافذة بمجرد وصول أول إطار مفتاحي. أغلقها، أو اضغط **Ctrl+C** في الطرفية، للإيقاف.

> **ما الذي ينبغي أن تراه**
>
> 1. تطبع الطرفية `Setting pipeline to PLAYING ...` وتنتظر الفيديو.
> 2. عند وصول أول الحزم، يطبع `-v` أسطرًا تحتوي على `caps = application/x-rtp`.
> 3. تُفتح نافذة فيديو تعرض صورة الكاميرا.
>
> إذا توقف الأمر بعد الخطوة 1، فهذا يعني أن الفيديو لا يصل إلى هذا الحاسوب: راجع جدول استكشاف الأخطاء أدناه.

للكاميرا 2 في [البث المزدوج](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/)، شغّل الأمر نفسه في طرفية ثانية مع `port=5601`.

### نسخة بزمن استجابة أقل

على اتصال جيد، قلّل تأخير مخزن التذبذب (jitter buffer):

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

على 4G، احتفظ بمخزن التذبذب الافتراضي (الأمر الأول)، فهو يخفي الحزم المتأخرة.

### اختصار بالنقر المزدوج

احفظ هذا باسم `uavcast-video.cmd` على سطح المكتب، ثم انقر عليه نقرًا مزدوجًا:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

إذا لم يكن GStreamer في PATH، فأضف `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` كسطر ثانٍ.

## سماع الصوت

فعّل **الصوت** و**إرسال الصوت إلى محطات التحكم الأرضية** في صفحة **الكاميرا** على الدرون. يصل الصوت إلى منفذ الفيديو + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

عندما تكون **الصيغة** للصوت على [AAC](https://docs.uavmatrix.com/ar/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## السماح عبر جدار الحماية

في المرة الأولى التي يستمع فيها `gst-launch-1.0`، يسألك Windows إن كنت تسمح له. فعّل **Private** و**Public** (غالبًا ما تُصنَّف مهايئات VPN على أنها Public). لفتح المنافذ لأي برنامج بدلًا من ذلك، شغّل PowerShell بصلاحيات المسؤول:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## استكشاف الأخطاء وإصلاحها

| الرسالة أو العرض | الحل |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer ليس في PATH. نفّذ الخطوة 2 وافتح طرفية جديدة، أو شغّل الأمر من مجلد `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | التثبيت كان Typical. أعد التثبيت باختيار **Complete**. |
| *no element "rtph264depay"* أو *"udpsrc"* | السبب نفسه: لم تُثبَّت مجموعات المكوّنات. أعد التثبيت باختيار **Complete**. |
| يعمل، لكن لا تُفتح نافذة | لا شيء يصل. تحقق من عنوان IP الوجهة في الدرون (عنوان VPN عبر 4G)، و**تفعيل الفيديو**، والكاميرا، وجدار الحماية. مع `-v` يظهر سطر يحتوي على `caps = application/x-rtp` بمجرد وصول الحزم. |
| *Could not get/set settings from/on resource* أو خطأ ربط | برنامج آخر (Mission Planner أو QGroundControl أو GStreamer ثانٍ) يستمع على هذا المنفذ. أغلقه. |
| تتلطخ الصورة بالرمادي أو تتجمد | فقدان حزم. خفّض معدل البت على الدرون، واضبط **معدل استعادة البث** على 15 إلى 30 إطارًا. |
| *erroneous pipeline: could not parse caps* في PowerShell | علامات الاقتباس حول `caps=…` مفقودة، أو استُخدمت علامات مزدوجة مع مسافات. استخدم أمر PowerShell كما هو معروض بالضبط. |

تعمل على Linux أو Mac؟ راجع [GStreamer على Linux](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-linux/) أو [GStreamer على macOS](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/
