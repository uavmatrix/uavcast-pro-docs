# البدء السريع

> وصّل وحدة تحكم طيران تعمل بـ MAVLink مع UAVcast-Pro، واحصل على القياس عن بُعد والفيديو المباشر في Mission Planner أو QGroundControl، أولًا على شبكتك المحلية ثم عبر 4G/LTE.

يأخذ هذا الدليل درونًا مثبتًا عليه UAVcast-Pro إلى قياس وفيديو مباشرين في Mission Planner أو QGroundControl. ستبدأ على شبكتك المحلية أولًا، حيث تكون احتمالات الخطأ أقل، ثم تنتقل إلى 4G/LTE. يستغرق الجزء المحلي نحو 10 دقائق.

## قبل أن تبدأ

- تثبيت UAVcast-Pro وإعادة تشغيل الجهاز. راجع [التثبيت](https://docs.uavmatrix.com/ar/get-started/installation/).
- مفتاح ترخيصك. راجع [الترخيص والتفعيل](https://docs.uavmatrix.com/ar/get-started/license-activation/).
- وحدة التحكم في الطيران موصولة بالحاسوب المرافق عبر USB أو منفذ TELEM، ومُشغّلة.
- كاميرا موصولة (اختياري).
- لابتوب عليه Mission Planner أو QGroundControl، على **الشبكة نفسها** التي يوجد عليها الدرون. دوّن عنوان IP الخاص باللابتوب (`ipconfig` على Windows، و`ip a` على Linux، و**إعدادات النظام ← الشبكة** على macOS).

## 1. فعّل الترخيص

> تحتاج إلى ترخيص UAVcast-Pro لتفعيل الدرون. اشترِه من متجر UAVmatrix.
>
> [شراء UAVcast-Pro](https://uavmatrix.com/ar/checkout) · [عرض الباقات والأسعار](https://uavmatrix.com/ar/products)

1. افتح `http://<drone-ip>` في المتصفح. ستصل إلى صفحة **التطبيق**.
2. ألصِق مفتاحك في حقل **أدخل مفتاح الترخيص** واختر **التحقق**.

يُفتح الشريط الجانبي. الآن اذهب إلى **المستخدمون**، واختر **إضافة مستخدم**، وأنشئ حساب مشرف، حتى لا تكون واجهة الويب مفتوحة لأي شخص على الشبكة.

## 2. وصّل وحدة التحكم في الطيران

1. اذهب إلى **وحدة التحكم في الطيران ← الاتصال**.
2. ضمن **نوع الوصلة**، اختر **USB** أو **UART / تسلسلي** حسب توصيلك.
3. اترك **المنفذ** و**معدل الباود** على **تلقائي**.
4. إذا أظهرت لوحة الحالة **توقف الاتصال**، اختر **اتصال**.
5. انتظر حتى تتغيّر الحالة إلى **متصل**. تمتلئ **معلومات MAVLink** بنوع المركبة ووضع الطيران وGPS والبطارية، ويعرض الشريط العلوي **وحدة التحكم متصلة**.

![صفحة اتصال وحدة التحكم في الطيران تعرض الاتصال عبر USB، وفحص الاتصال بأربع خطوات ناجحة، ومفتش MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*وحدة التحكم في الطيران ← الاتصال مع وصلة USB تعمل.*

هل ما زلت عالقًا عند **في انتظار الجهاز** أو **جارٍ اكتشاف معدل الباود** أو **لا نبضة**؟ اختر **اكتشاف تلقائي** واقرأ لوحة **فحص الاتصال**، فهي تُظهر أول خلل. المزيد في [وحدة التحكم في الطيران](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/).

## 3. أرسل القياس عن بُعد والفيديو إلى اللابتوب

1. اذهب إلى **محطات التحكم الأرضية**. توجد بطاقة وجهة فارغة بالفعل.
2. أدخل **الاسم**، مثلًا `Laptop`.
3. في حقل **عنوان IP أو مضيف الوجهة**، أدخل عنوان IPv4 الخاص باللابتوب، مثلًا `192.168.1.20`، واضغط Enter. تعني علامة الصح الخضراء أنه حُفظ.
4. اترك **منفذ القياس عن بُعد** على `14550` و**منفذ الفيديو** على `5600`.
5. شغّل خيار **تفعيل القياس عن بُعد**.
6. شغّل خيار **تفعيل الفيديو** إذا كانت لديك كاميرا.

تُحفظ الحقول عند مغادرتها. لا يوجد زر حفظ.

## 4. شغّل الكاميرا

تخطَّ هذه الخطوة إذا لم تكن لديك كاميرا.

1. اذهب إلى **الكاميرا ← إعدادات الكاميرا**.
2. اضبط **تفعيل الكاميرا؟** على **نعم**.
3. انقر خانة **CAM 1** واختر كاميرتك، مثلًا *Raspberry Pi Camera - imx708 (CSI)* أو كاميرا الويب USB لديك.
4. ضمن **إعدادات الكاميرا**، اختر **الدقة**. ابدأ بالدقة `1280x720` أو أقرب حجم تقدمه كاميرتك.
5. اترك **اختر عدد الإطارات في الثانية** على **تلقائي**، و**معدل البت** على `0` (تلقائي).
6. ضمن **إعدادات البث**، ضع علامة على **تفعيل المعاينة المباشرة؟** واختر **بدء**. تعرض **المعاينة المباشرة** الصورة.

## 5. افتح محطة التحكم الأرضية

**QGroundControl**

يستمع QGroundControl افتراضيًا على UDP 14550، لذا يظهر الدرون تلقائيًا خلال ثوانٍ قليلة.

للفيديو: انقر أيقونة **Q** ← **Application Settings** ← **Video** (وفي الإصدارات الأقدم، قسم **Video** ضمن **General**). اضبط **Source** على **UDP h.264 Video Stream** واترك منفذ UDP الافتراضي `5600`. يظهر الفيديو في Fly view.

**Mission Planner**

في الزاوية العلوية اليمنى اختر **UDP**، واختر **Connect**، واقبل المنفذ `14550`.

![عرض Flight Data في Mission Planner متصلًا عبر UDP: مربع الاتصال في أعلى اليمين يعرض UDP والوصلة UDP14550-1-QUADRO وزر DISCONNECT؛ وتعرض HUD الحالة DISARMED وUnhealthy AHRS وGPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner متصل عبر UDP 14550: يعرض مربع الاتصال في أعلى اليمين الوصلة وزر DISCONNECT. إعداد على طاولة الاختبار بلا GPS، ولذلك تظهر Unhealthy AHRS وGPS: No Fix على HUD.*

للفيديو: انقر بالزر الأيمن على HUD ← **Video** ← **Set GStreamer Source**، والصق:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

أدلة كاملة مع لقطات وحلول: [Mission Planner](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/mission-planner/)، [QGroundControl](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/qgroundcontrol/)، [Android](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/android/)، وGStreamer على [Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/) أو [Linux](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-linux/) أو [macOS](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-macos/).

> **جدار حماية Windows**
>
> يحجب Windows بيانات UDP الواردة ما لم يطلب التطبيق استثناءً. إذا لم يصل القياس عن بُعد أو الفيديو، فاسمح لـ Mission Planner أو QGroundControl عبر جدار الحماية للشبكات **الخاصة** و**العامة**، أو افتح UDP 14550 و5600.

أصبح لديك قياس وفيديو على شبكتك المحلية. يعرض صف **محطة التحكم الأرضية** في لوحة المعلومات *جارٍ الإرسال · … حزمة/ث*.

## 6. الطيران عبر 4G/LTE

عبر شبكة المحمول لا يملك الدرون عنوانًا يستطيع لابتوبك الوصول إليه، لذا ينضم الطرفان إلى شبكة VPN نفسها. شبكة VPN الخاصة بـ Fleet Manager مُدرجة مع ترخيصك.

1. وصّل المودم. في **المودم**، اضبط **نوع المودم** على **HiLink** أو **تقليدي (PPP)**. اترك حقل **اسم نقطة الوصول (APN)** فارغًا، فـ UAVcast-Pro يجد نقطة الوصول بنفسه. راجع [المودم الخلوي](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/cellular-modem/).
2. سجّل الدخول إلى [Fleet Manager](https://fleet-manager.uavmatrix.com/)، وافتح **الشبكة** واختر **تفعيل شبكة VPN** إذا لم تكن مفعّلة بعد.
3. أقرِن الدرون: في UAVcast-Pro، اذهب إلى **الإدارة ← إدارة الأسطول ← الاتصال بـ Fleet Manager**، ثم أدخل رمز الاقتران في Fleet Manager ضمن **الأسطول ← إقران جهاز**. أبقِ علامة **تفعيل VPN لهذه الدرون** مفعّلة.
4. ضع اللابتوب على شبكة VPN: ثبّت Tailscale، وشغّل **أمر توصيل GCS** من صفحة **الشبكة** في Fleet Manager، ثم حدّد اللابتوب كـ **محطة التحكم الأرضية (GCS)**.
5. في **الشبكة ← ارتباطات البث**، أضف ارتباطًا من الدرون إلى اللابتوب. يرسل Fleet Manager الوجهة إلى الدرون، ويعرض عمود **المنافذ** المنافذ التي يجب الاستماع إليها.
6. في **الشبكات**، اختر **أولوية المودم (الوضع الخارجي)** لتمرّ البيانات عبر المودم عندما ينقطع Wi-Fi.

الدليل الكامل: [الطيران خارج مدى الرؤية البصرية عبر 4G](https://docs.uavmatrix.com/ar/guides/bvlos-4g/). هل لديك شبكة Tailscale أو ZeroTier خاصة بك؟ انضم بالدرون واللابتوب إليها بدلًا من ذلك، واستخدم عنوان IP الخاص باللابتوب في تلك الشبكة وجهةً: راجع [VPN](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/vpn/).

> **اضبط الحماية عند الفشل لمحطة GCS قبل الطيران عبر LTE**
>
> ينقطع الاتصال الخلوي أحيانًا. تأكد من ضبط الحماية عند فشل اتصال محطة GCS في وحدة التحكم في الطيران (`FS_GCS_ENABLE` في ArduPilot، و`NAV_DLL_ACT` في PX4). يعرض الشريط العلوي **تم تفعيل الحماية عند الفشل لمحطة GCS** أو **تم إيقاف الحماية عند الفشل لمحطة GCS**.

## الخطوات التالية

- [كاميرتان والتبديل عبر RC والبث المزدوج](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/)
- [سجّل كل رحلة على الدرون](https://docs.uavmatrix.com/ar/uavcast-pro/camera/recordings/)
- [تصحيحات RTK عبر 4G باستخدام NTRIP](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/ntrip-rtk/)
- [أقرِن الدرون مع Fleet Manager](https://docs.uavmatrix.com/ar/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ar/get-started/quick-start/
