# QGroundControl

> أدخل القياس عن بُعد وفيديو H.264 المباشر لـ UAVcast-Pro إلى QGroundControl على Windows أو macOS أو Linux: اتصال UDP 14550 تلقائيًا، ومصدر الفيديو UDP h.264 على المنفذ 5600، ووضع زمن الاستجابة المنخفض، والحلول.

يستمع QGroundControl إلى MAVLink على المنفذ UDP 14550 افتراضيًا، لذلك تظهر درون UAVcast-Pro فور وصول قياسها عن بُعد. أما الفيديو فاضبط مصدره على **UDP h.264 Video Stream** على المنفذ 5600 مرة واحدة. يحتوي QGroundControl على GStreamer مدمج، لذلك لا تحتاج إلى تثبيت أي شيء آخر. يعمل هذا بالطريقة نفسها على Windows وmacOS وLinux، وللأجهزة اللوحية راجع [Android](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/android/).

## قبل أن تبدأ

- على الدرون، وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP لهذا الحاسوب (عنوان VPN عبر 4G)، مع **تفعيل القياس عن بُعد**، و**تفعيل الفيديو** للفيديو.
- الكاميرا تبث من **الكاميرا» ← «إعدادات الكاميرا**.
- QGroundControl من [qgroundcontrol.com](https://qgroundcontrol.com/).

## القياس عن بُعد

شغّل QGroundControl. خلال ثوانٍ من وصول أول حزمة تظهر المركبة، ويعرض شريط الأدوات وضع طيرانها وبطاريتها.

![واجهة Fly في QGroundControl متصلة بمركبة ArduPilot: شريط الأدوات مع Not Ready وStabilize، ومهمة من خمس نقاط مسار على الخريطة مع No GPS Lock for Vehicle، ونافذة الفيديو في الزاوية السفلية اليسرى تعرض WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*القياس عن بُعد يعمل: يعرض شريط الأدوات حالة المركبة ووضع الطيران (Not Ready، Stabilize). هذا إعداد اختبار بلا GPS، ولذلك تظهر No GPS Lock for Vehicle. تعرض نافذة الفيديو (في الزاوية السفلية اليسرى) WAITING FOR VIDEO حتى تُضبط الفيديو أدناه.*

لا يظهر شيء؟ تحقق من تفعيل الاتصال التلقائي عبر UDP: أيقونة **Q** ← **Application Settings**، ثم **AutoConnect to the following devices** ← تحديد **UDP** (وهو الافتراضي). حسب إصدار QGroundControl، تكون قائمة الاتصال التلقائي في صفحة **Comm Links** أو في صفحة **General**. إذا ضبطت **منفذ القياس عن بُعد** على منفذ غير 14550 في الدرون، فأضف رابطًا بدلًا من ذلك: **Application Settings** ← **Comm Links** ← **Add**، واكتب **UDP** والمنفذ الذي اخترته، ثم **Connect**.

## الفيديو

1. انقر أيقونة **Q** (في الزاوية العلوية اليسرى) ← **Application Settings**.
2. افتح صفحة **Video**. في الإصدارات القديمة يكون الفيديو قسمًا باسم **Video** في صفحة **General**.
3. اضبط **Source** على **UDP h.264 Video Stream**.
4. تحقق من عنوان UDP. العنوان الافتراضي `0.0.0.0:5600` يستمع على المنفذ 5600، وهو يطابق **منفذ الفيديو** الافتراضي على الدرون. إذا غيّرت **منفذ الفيديو** على الدرون، فاستخدم هذا المنفذ هنا. الإصدارات الحالية تسمّي الحقل **UDP URL**، أما الإصدارات القديمة فتعرض رقم **UDP Port**.
5. عُد إلى واجهة **Fly**. يظهر الفيديو في النافذة الصغيرة في الزاوية. انقر عليها لتبديل الفيديو مع الخريطة.

*رسم توضيحي لإعدادات تطبيق QGroundControl: صفحة Video مع Source مضبوط على UDP h.264 Video Stream، والعنوان UDP 0.0.0.0:5600، ووضع Low Latency Mode.*

*رسم توضيحي QGroundControl، بشكل مبسّط. (1) أيقونة Q ← Application Settings، (2) Video، (3) Source على UDP h.264 Video Stream، (4) UDP URL مع المنفذ 5600.*

### Low Latency Mode

في إعدادات الفيديو نفسها، فعّل **Low Latency Mode**. يُسقط QGroundControl عندها الإطارات المتأخرة بدلًا من تخزينها مؤقتًا، فيقل التأخير بشكل ملحوظ على اتصال جيد. أما على اتصال 4G ضعيف فقد يجعل الصورة تتقطع، وعندها أوقفه.

## جدار الحماية

- **Windows**: اسمح لـ QGroundControl على شبكات **Private** و**Public** عندما يسألك Windows. مهايئات VPN (ZeroTier وTailscale) تُصنَّف غالبًا على أنها Public. لفتح المنافذ يدويًا، انظر [Mission Planner: جدار حماية Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall)، فالقواعد نفسها تنطبق.
- **macOS**: اسمح بالاتصالات الواردة لـ QGroundControl عندما يسألك macOS.
- **Linux**: إذا كان `ufw` نشطًا، فنفّذ `sudo ufw allow 14550/udp` و`sudo ufw allow 5600:5602/udp`.

## الكاميرا الثانية والصوت

يشغّل QGroundControl بثًا واحدًا للفيديو. مع تفعيل [البث المزدوج](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/)، تذهب الكاميرا 2 إلى المنفذ 5601: غيّر منفذ UDP إلى `5601` لمشاهدتها، أو افتح الكاميرا 2 في نافذة GStreamer ([Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/) أو [Linux](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-linux/) أو [macOS](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-macos/)) بجانب QGroundControl.

يتجاهل QGroundControl الصوت. شغّله عبر GStreamer على منفذ الفيديو + 2 (`5602`).

## المشكلات الشائعة

| الأعراض | السبب والحل |
| --- | --- |
| *Waiting For Vehicle Connection* | لا يصل أي قياس عن بُعد إلى هذا الحاسوب. تحقق من عنوان IP الوجهة (عنوان VPN عبر 4G)، و**تفعيل القياس عن بُعد**، وجدار الحماية. |
| القياس عن بُعد يعمل، لكن نافذة الفيديو تقول إنه لا يوجد فيديو | **تفعيل الفيديو** معطّل، أو الكاميرا لا تعمل، أو المصدر ليس **UDP h.264 Video Stream**، أو أن UDP 5600 محجوب. |
| يظهر الفيديو ثم يتجمد عبر 4G | فقدان حزم. خفّض معدل البت على الدرون، واضبط **معدل استعادة البث** على 15 إلى 30 إطارًا، وأوقف **Low Latency Mode**. |
| تظهر المركبة مرتين | وجهتان تشيران إلى هذا الحاسوب، أو أن رابطًا ثانيًا يكرر الاتصال التلقائي. احذف أحدهما. |
| يتوقف الفيديو عند بدء اختبار GStreamer | لا يستطيع إلا برنامج واحد الاستماع إلى منفذ UDP. أغلق أحدهما. |

المزيد من الفحوص: [لا يوجد فيديو في QGroundControl أو Mission Planner](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/qgroundcontrol/
