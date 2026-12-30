# الكاميرا غير مكتشفة

> هل تعرض UAVcast-Pro «لا توجد كاميرات متاحة»؟ افحص كابل الشريط CSI وrpicam-hello ودعم الكاميرا على Ubuntu وv4l2-ctl لكاميرات USB.

تعرض **الكاميرا ← إعدادات الكاميرا** عبارة **لا توجد كاميرات متاحة** في **اختر الكاميرا**، أو لا تظهر الكاميرا التي تريدها في القائمة، أو تقول **سجلات الإجراءات** *لم تُكتشف أي كاميرا*.

| ما تراه | السبب المرجح | ابدأ من |
| --- | --- | --- |
| كاميرا Raspberry Pi من نوع CSI (كابل شريط) مفقودة | الكابل أو الموصل أو حزمة الكاميرا | [الفحص 1](https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/#check-1) |
| كاميرا CSI على Ubuntu | Ubuntu لا يتضمن حزمة كاميرا Raspberry Pi افتراضيًا | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/#check-2) |
| كاميرا USB مفقودة | لا يراها Linux، أو ليست جهاز التقاط فيديو | [الفحص 3](https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/#check-3) |
| الكاميرا مدرجة لكن الفيديو لا يبدأ أبدًا | دقة غير مدعومة أو برنامج آخر يستخدمها | [الفحص 4](https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/#check-4) |

## فحص 1: كاميرا Raspberry Pi من نوع CSI

1. أطفئ Raspberry Pi. أعد توصيل كابل الشريط عند طرفيه، مع التأكد من اتجاه الوجه الموصِّل، ثم أغلق مزاليج الموصل. يحتاج Raspberry Pi 5 وPi Zero 2 W إلى الكابل الأضيق ذي 22 دبوسًا.

2. شغّل الجهاز ونفّذ هذا الأمر على Raspberry Pi:

   ```bash
   rpicam-hello --list-cameras
   ```

   على إصدارات Raspberry Pi OS الأقدم يكون الأمر `libcamera-hello --list-cameras`.

3. إذا لم تظهر الكاميرا هنا، فهذا يعني أن Linux لا يراها. جرّب كابلًا أو كاميرا أخرى قبل تغيير أي شيء في UAVcast-Pro.

4. إذا ظهرت، فأعد تشغيل الكاميرا من صفحة الكاميرا (**إعادة التشغيل**، أو **إيقاف** ثم **بدء**)، وافتح **اختر الكاميرا** مرة أخرى. تظهر كل كاميرا CSI كمدخل مستقل، مثل *CSI Camera 0 - imx708 (libcamera)*.

> **كاميرتان من نوع CSI**
>
> مع كاميرتين يحتاج برنامج تشغيل الكاميرا إلى ذاكرة أكبر. منذ الإصدار 6.2.2 يرفع المثبّت ذاكرة CMA في `config.txt` تلقائيًا للإعدادات متعددة الكاميرات. أعد التشغيل بعد التثبيت إذا أضفت الكاميرا الثانية لاحقًا.

## فحص 2: كاميرا CSI على Ubuntu أو Debian

تستخدم UAVcast-Pro الأمر `rpicam-vid` مع كاميرات CSI. يثبّت المثبّت الحزمة `rpicam-apps` (أو `rpicam-apps-core`) على Raspberry Pi OS وDebian. أما على Ubuntu فحزمة كاميرا Raspberry Pi غير متوفرة كحزمة جاهزة، ويظهر في السجل: *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

استخدم Raspberry Pi OS (64 بت) إذا كنت تحتاج كاميرا CSI، أو استخدم كاميرا USB على Ubuntu.

## فحص 3: كاميرا USB

1. وصّل الكاميرا مباشرة بالحاسوب المرافق، لا عبر موزّع USB غير مُغذّى بالطاقة.

2. شغّل:

   ```bash
   v4l2-ctl --list-devices
   ```

3. إذا كانت الكاميرا مفقودة، فهذا يعني أن Linux لا يراها. افحص `lsusb` وجرّب منفذًا وكابلًا آخر.

4. إذا ظهرت، فأعد تشغيلها بزر **إعادة التشغيل** في صفحة الكاميرا، وافتح **اختر الكاميرا** مرة أخرى.

تعمل معظم كاميرات الويب من نوع UVC، مثل Logitech C920 وC615. لا تظهر الكاميرات التي تُخرج تنسيقًا لا يقبله المُشفِّر، ولا الأجهزة التي ليست أجهزة التقاط فيديو (بعض بطاقات الالتقاط).

## فحص 4: الكاميرا مدرجة لكن الفيديو لا يبدأ

- إذا قال السجل *Camera … does not support …x… - streaming at …x… instead*، فاختر في **الدقة** دقة تدعمها الكاميرا.
- أغلق أي برنامج آخر يستخدم الكاميرا. لا يستطيع أكثر من برنامج فتحها في الوقت نفسه.
- إذا أظهرت **تفعيل الكاميرا؟** الرسالة *صلاحيات غير كافية*، فحدّث إلى الإصدار 6.5.2 أو أحدث، وهو الإصدار الذي أصلح هذه المشكلة.

## هل ما زالت الكاميرا غير مكتشفة؟

[نزّل السجلات](https://docs.uavmatrix.com/ar/troubleshooting/collect-logs/) مع اختيار **جميع السجلات**، وأضف ناتج `rpicam-hello --list-cameras` أو `v4l2-ctl --list-devices`، وأرسل كل شيء إلى **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

ذات صلة: [إعدادات الكاميرا](https://docs.uavmatrix.com/ar/uavcast-pro/camera/) · [العتاد المدعوم](https://docs.uavmatrix.com/ar/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/
