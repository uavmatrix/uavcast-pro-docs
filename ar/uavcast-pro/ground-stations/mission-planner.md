# Mission Planner

> اربط Mission Planner بدرون UAVcast-Pro: MAVLink عبر UDP 14550، وفيديو H.264 مباشر في HUD بمصدر GStreamer الدقيق، وجدار حماية Windows، وكاميرا ثانية، والأخطاء الشائعة.

يستقبل Mission Planner القياس عن بُعد من UAVcast-Pro عبر المنفذ UDP 14550، ويعرض الفيديو المباشر في HUD الخاص به عبر مصدر GStreamer على المنفذ 5600. يحتاج القياس عن بُعد إلى نقرة واحدة، أما الفيديو فيحتاج إلى خط معالجة (pipeline) يُلصق مرة واحدة، ويتذكره Mission Planner.

## قبل أن تبدأ

- على الدرون، وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP لهذا الحاسوب (عنوان VPN عبر 4G)، مع تفعيل **تفعيل القياس عن بُعد**، وتفعيل **تفعيل الفيديو** للفيديو.
- الكاميرا تبث من **الكاميرا» ← «إعدادات الكاميرا**.
- نسخة حديثة من Mission Planner على Windows. اعثر على عنوان IP لهذا الحاسوب بالأمر `ipconfig` في موجه الأوامر.

## الاتصال بالقياس عن بُعد

1. في الزاوية العلوية اليمنى من Mission Planner، اختر **UDP** من قائمة الاتصال المنسدلة. معدل الباود يُتجاهل.
2. اختر **Connect**.
3. عندما يطلب منفذ الاستماع، أبقِ `14550` (أو **منفذ القياس عن بُعد** الذي ضبطته على الدرون) واختر **OK**.
4. ينزّل Mission Planner المعاملات، وتظهر الدرون على الخريطة.

![نافذة Mission Planner في عرض Flight Data متصلة عبر UDP: صندوق الاتصال في الزاوية العلوية اليمنى يعرض UDP والرابط UDP14550-1-QUADRO وزر DISCONNECT، وHUD يعرض DISARMED وUnhealthy AHRS وGPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*متصل. يعرض الصندوق في الزاوية العلوية اليمنى UDP والرابط UDP14550-1-QUADRO، ويقرأ الزر الآن DISCONNECT. هذا إعداد اختبار بلا GPS، لذلك يعرض HUD الحالات DISARMED وUnhealthy AHRS وGPS: No Fix.*

## عرض الفيديو في HUD

1. انقر بالزر الأيمن على HUD (الأفق الاصطناعي) واختر **Video ← Set GStreamer Source**.

2. ألصق خط المعالجة هذا واختر **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. يحل الفيديو محل خلفية HUD خلال بضع ثوانٍ. تبقى بيانات الطيران فوقه.

*رسم توضيحي لـ Mission Planner: قائمة النقر بالزر الأيمن على الشاشة الأمامية مع تمييز Video وبندها الفرعي Set GStreamer Source.*

*رسم توضيحي Mission Planner، بشكل مبسّط. (1) انقر بالزر الأيمن على HUD، (2) Video، (3) Set GStreamer Source، ثم ألصق خط المعالجة.*

يستخدم Mission Planner نسخته الخاصة من GStreamer لعرض HUD، لذلك لا تحتاج إلى التثبيت المنفصل من [GStreamer على Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/) لهذا الغرض. إذا عرض Mission Planner تنزيل GStreamer، فاسمح له.

احتفظ بنهاية خط المعالجة كما هي تمامًا: يحتاج Mission Planner إلى `video/x-raw,format=BGRA ! appsink name=outsink` لرسم الصورة. غيّر المنفذ فقط.

### زمن استجابة أقل

`rtpjitterbuffer` يُنعّم الحزم التي تصل متأخرة، على حساب تأخير يقارب 200 ms. على اتصال جيد يمكنك تقليله:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

على اتصال 4G ضعيف، احتفظ بمخزن التذبذب الافتراضي، فالصورة تتقطع أقل.

## السماح لـ Mission Planner عبر جدار حماية Windows

يسألك Windows في المرة الأولى التي يستمع فيها Mission Planner على الشبكة. اسمح له على شبكات **Private** و**Public**. مهايئ ZeroTier أو Tailscale يُصنَّف غالبًا على أنه **Public**، لذلك فتفعيل Private وحده يحجب VPN.

إذا تجاهلت الرسالة، فافتح المنافذ في PowerShell بصلاحيات المسؤول:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## الكاميرا الثانية (البث المزدوج)

مع تفعيل [البث المزدوج](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/)، تذهب الكاميرا 2 إلى **منفذ الفيديو (الكاميرا 2)**، وافتراضيًا `5601`. يعرض HUD في Mission Planner مصدرًا واحدًا. إما أن تبدّل مصدر HUD إلى المنفذ 5601 عندما تحتاج إلى الكاميرا 2، أو تشاهد الكاميرا 2 في نافذة GStreamer منفصلة: راجع [GStreamer على Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/).

يتجاهل Mission Planner الصوت (منفذ الفيديو + 2). شغّله عبر GStreamer.

## المشكلات الشائعة

| الأعراض | السبب والحل |
| --- | --- |
| يتصل عبر واي فاي، ولا شيء عبر 4G | الوجهة تستخدم عنوان الشبكة المحلية. استخدم عنوان VPN لهذا الحاسوب. |
| *No heartbeat packets received* | الدرون لا يرسل إلى هذا الحاسوب: عنوان IP خاطئ، أو **تفعيل القياس عن بُعد** معطّل، أو أن جدار الحماية يحجب UDP 14550. |
| القياس عن بُعد يعمل، لكن HUD يبقى أسود | **تفعيل الفيديو** معطّل لهذه الوجهة، أو الكاميرا لا تعمل، أو أن UDP 5600 محجوب. اختبر عبر [GStreamer على Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/). |
| الفيديو يتجمد أو تتلطخ الصورة بالرمادي | فقدان حزم. خفّض معدل البت على الدرون، واضبط **معدل استعادة البث** على 15 إلى 30 إطارًا. |
| يتوقف الفيديو عند فتح برنامج آخر | لا يستطيع إلا برنامج واحد الاستماع إلى منفذ UDP. أغلق نافذة GStreamer أو QGroundControl التي تستخدم 5600 أيضًا. |

المزيد من الفحوص: [لا يوجد فيديو في QGroundControl أو Mission Planner](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/) و[لا يوجد قياس عن بُعد في محطة التحكم الأرضية](https://docs.uavmatrix.com/ar/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/mission-planner/
