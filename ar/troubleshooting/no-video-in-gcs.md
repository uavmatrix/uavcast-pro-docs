# لا يوجد فيديو في QGroundControl أو Mission Planner

> القياس عن بُعد يعمل، لكن الفيديو يبقى أسود في QGroundControl أو Mission Planner؟ افحص الكاميرا وتفعيل الفيديو وعنوان الوجهة وUDP 5600 ومحطة التحكم.

يصل القياس عن بُعد ويظهر الدرون على الخريطة، لكن منطقة الفيديو تبقى سوداء، أو تقول نافذة الفيديو في QGroundControl **WAITING FOR VIDEO**. نفّذ الفحوص بالترتيب. تُحل معظم الحالات بالفحص 2 أو 3.

![عرض الطيران في QGroundControl متصلًا بمركبة ArduPilot: شريط الأدوات يعرض Not Ready وStabilize، ومهمة من خمس نقاط على الخريطة مع No GPS Lock for Vehicle، ونافذة الفيديو في الزاوية السفلية اليسرى تعرض WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*العرض في QGroundControl: القياس عن بُعد يصل (Not Ready وStabilize في شريط الأدوات، وNo GPS Lock لأن هذا الإعداد على الطاولة بلا GPS)، لكن نافذة الفيديو في الزاوية السفلية اليسرى تقول WAITING FOR VIDEO.*

| ما تراه | السبب المرجح | ابدأ من |
| --- | --- | --- |
| الفيديو أسود في محطة التحكم وفي المعاينة المباشرة في UAVcast-Pro | الكاميرا غير قيد التشغيل على الدرون | [الفحص 1](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/#check-1) |
| المعاينة المباشرة تعمل، ومحطة التحكم تبقى سوداء | تفعيل الفيديو مُعطَّل لمحطة التحكم هذه، أو أن عنوان IP خاطئ | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/#check-2) |
| يعمل عبر Wi-Fi في البيت، وأسود عبر 4G | الوجهة تستخدم عنوانًا محليًا بدلًا من عنوان VPN | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/#check-2) |
| كل شيء يبدو صحيحًا، ومع ذلك أسود على Windows | جدار الحماية يحجب UDP الوارد على المنفذ 5600 | [الفحص 3](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl يعرض الفيديو، وMission Planner لا يعرضه | لم يُضبط مصدر GStreamer في Mission Planner | [الفحص 4](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/#check-4) |

## فحص 1: تأكد من أن الكاميرا تبث على الدرون

إذا لم ينتج الدرون فيديو، فلن تفيد أي إعدادات في محطة التحكم.

1. افتح واجهة الويب لـ UAVcast-Pro واذهب إلى **الكاميرا ← إعدادات الكاميرا**.
2. تأكد من أن **تفعيل الكاميرا؟** على **نعم**، ومن اختيار كاميرا في **اختر الكاميرا**.
3. تأكد من أن الكاميرا تعمل: يجب أن يقول صف **الفيديو** في لوحة التحكم **قيد التشغيل**. إذا كانت متوقفة، فاضغط **بدء** في صفحة الكاميرا (يصبح الزر **إعادة التشغيل** أثناء عمل الكاميرا).
4. فعّل **تفعيل المعاينة المباشرة؟** وانظر إلى **المعاينة المباشرة**. إذا رأيت صورة، فالكاميرا تعمل، وتستطيع الانتقال إلى الفحص 2.
5. إذا قالت **اختر الكاميرا** إن **لا توجد كاميرات متاحة**، فانتقل إلى [الكاميرا غير مكتشفة](https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/).

![صفحة إعدادات الكاميرا في UAVcast-Pro مع تفعيل CAM 1، ولوحة المعاينة المباشرة تعرض لا يوجد فيديو متاح](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*الكاميرا ← إعدادات الكاميرا مع تفعيل CAM 1. تعرض المعاينة المباشرة «لا يوجد فيديو متاح» حتى تُحدَّد خانة تفعيل المعاينة المباشرة؟.*

> **المعاينة ليست بث محطة التحكم**
>
> تمر المعاينة في المتصفح عبر خادم الوسائط المدمج (WebRTC على المنفذ 8889). تحصل محطة التحكم على بث H.264 منفصل عبر UDP. المعاينة التي تعمل تثبت أن الكاميرا تعمل، لكنها لا تثبت أن بث UDP يصل إلى حاسوبك المحمول.

إذا قالت **سجلات الإجراءات** في صفحة الكاميرا أن كاميرا *لا تدعم* دقة معينة، فاختر قيمة أخرى في **الدقة**. تنتقل UAVcast-Pro إلى أكبر دقة مدعومة، وتسجّل الدقة التي استخدمتها.

## فحص 2: تحقّق من وجهة محطة التحكم

ترسل UAVcast-Pro الفيديو فقط إلى الوجهات التي يكون فيها تفعيل الفيديو مُفعّلًا. للقياس عن بُعد والفيديو مفتاحان منفصلان، وكلاهما **مُعطَّل في الوجهة الجديدة**.

1. اذهب إلى **محطات التحكم الأرضية** وابحث عن بطاقة الحاسوب الذي يعمل عليه برنامج محطة التحكم.
2. تأكد من أن **تفعيل نقطة النهاية** و**تفعيل الفيديو** كلاهما مُفعّل.
3. تحقق من **عنوان IP أو مضيف الوجهة**. يجب أن يكون عنوان IPv4 لحاسوب محطة التحكم كما يراه الدرون. أسماء المضيفين غير مقبولة.
4. تحقق من أن **منفذ الفيديو** هو `5600`، أو المنفذ الذي تستمع إليه محطة التحكم.
5. تُحفظ الحقول عند الخروج منها أو عند الضغط على Enter. تؤكد علامة خضراء الحفظ.

![منفذ الفيديو 5600 ومفتاح تفعيل الفيديو مُفعَّل](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*محطات التحكم الأرضية: وجهة فيها تفعيل الفيديو مُفعّل ومنفذ الفيديو 5600.*

> **تطير عبر 4G؟ استخدم عنوان VPN**
>
> عبر الوصلة الخلوية لا يستطيع الدرون الوصول إلى العنوان المحلي لحاسوبك (مثل `192.168.1.20`). استخدم العنوان الذي يحصل عليه حاسوبك على VPN (VPN الخاصة بـ Fleet Manager، أو Tailscale، أو ZeroTier). على Windows، نفّذ `ipconfig` وابحث عن محوّل Tailscale أو ZeroTier.

تستخدم Fleet Manager؟ تُنشأ الوجهات لك عند إضافة ربط البث، ويحصل كل درون إضافي على محطة التحكم نفسها على منافذ خاصة به. تحقق من منفذ الفيديو الظاهر في الربط، لا من 5600. انظر [ربط البث](https://docs.uavmatrix.com/ar/fleet-manager/network/stream-bindings/).

## فحص 3: اسمح بـ UDP 5600 في جدار الحماية

يصل الفيديو كحركة UDP واردة. على Windows يُحجب ذلك افتراضيًا، حتى حين يمر القياس عن بُعد، لأن محطة التحكم طلبت استثناءً له.

**Windows**

افتح **PowerShell as Administrator** ونفّذ:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

تُصنَّف محوّلات ZeroTier وTailscale غالبًا كشبكة *Public*. تنطبق قاعدة أنشأتها بهذه الطريقة على جميع الملفات الشخصية.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

يسمح جدار حماية macOS بـ UDP الوارد للتطبيقات التي توافق عليها. إذا نقرت *Deny* عند أول تشغيل لـ QGroundControl، فاسمح له مرة أخرى من **System Settings ← Network ← Firewall ← Options**.

## فحص 4: اضبط الفيديو في محطة التحكم

**QGroundControl**

1. انقر أيقونة **Q**، ثم **Application Settings**.
2. افتح إعدادات الفيديو (**Video**، أو **General ← Video** في الإصدارات الأقدم).
3. اضبط **Source** على **UDP h.264 Video Stream**، وتأكد من أن عنوان UDP يستخدم المنفذ `5600` (**UDP URL** `0.0.0.0:5600` في الإصدارات الحالية، و**UDP Port** `5600` في الإصدارات الأقدم).
4. ارجع إلى عرض الطيران. يجب أن تظهر الصورة في مربع الفيديو خلال بضع ثوانٍ.

**Mission Planner**

يعرض Mission Planner الفيديو في HUD. إذا بقي أسود، فاضبط المصدر يدويًا:

1. انقر بزر الفأرة الأيمن على HUD واختر **Video ← Set GStreamer Source**.
2. الصق خط المعالجة هذا واعتمده:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## فحص 5: اختبر البث دون محطة التحكم

هذا يُخرج برنامج محطة التحكم من المعادلة. إذا فُتحت نافذة فيها فيديو، فالدرون والشبكة وجدار الحماية سليمة، والمشكلة في إعدادات محطة التحكم.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: اختر التثبيت Complete**
>
> عند تثبيت GStreamer (حزمة MSVC 64 بت)، اختر **Complete**. التثبيت Typical يترك مُفكّك H.264، فيفشل الأمر برسالة `no element "avdec_h264"`.

أغلق الاختبار قبل أن تفتح محطة التحكم مرة أخرى، فلا يستطيع إلا برنامج واحد الاستماع على المنفذ 5600 في وقت واحد. دليل إعداد المستقبِل خطوة بخطوة: [Mission Planner](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/mission-planner/)، و[QGroundControl](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/qgroundcontrol/)، وGStreamer على [Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/) أو [Linux](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-linux/) أو [macOS](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-macos/).

> **الفيديو يعمل، لكنه متقطع عبر 4G؟**
>
> انظر [الفيديو المتقطع أو المتأخر](https://docs.uavmatrix.com/ar/troubleshooting/choppy-or-delayed-video/).

## هل ما زال الفيديو غير ظاهر؟

[نزّل السجلات](https://docs.uavmatrix.com/ar/troubleshooting/collect-logs/) مع اختيار **خادم الكاميرا** في قائمة السجلات، وأرسلها إلى **[support@uavmatrix.com](mailto:support@uavmatrix.com)** مع إصدار UAVcast-Pro وطراز الكاميرا ومحطة التحكم التي تستخدمها.

ذات صلة: [إعدادات الكاميرا](https://docs.uavmatrix.com/ar/uavcast-pro/camera/) · [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/
