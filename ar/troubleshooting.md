# استكشاف الأخطاء وإصلاحها

> أصلح غياب الفيديو ونبضة MAVLink ومشكلات المودم وVPN وأخطاء الترخيص وإقران Fleet Manager. ابدأ مما تراه واتبع الفحوص.

ابدأ من العَرَض الذي تراه. تسرد كل صفحة أدناه الأسباب المحتملة بالترتيب الذي تحدث به في الميدان، مع فحوص مرقّمة تستخدم الأسماء الدقيقة الظاهرة في واجهتي UAVcast-Pro وFleet Manager.

> **افحص لوحة التحكم أولًا**
>
> افتح **لوحة التحكم** في UAVcast-Pro. تلخّص بطاقة الحالة الدرون في سطر واحد (**جميع الأنظمة تعمل بشكل طبيعي**، أو عدد المشكلات والتحذيرات)، ولها صف لكل من **وحدة التحكم في الطيران** و**محطة التحكم الأرضية** و**الخلوي** و**VPN** و**تصحيحات RTK** و**الفيديو** و**مزوّد الطاقة**. غالبًا ما يكون أول صف أحمر هو المكان الذي تبدأ منه.

![لوحة التحكم في UAVcast-Pro مع بطاقة الحالة التي تُظهر مشكلتين: GPS بلا تثبيت وVPN غير متصل](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*لوحة التحكم ← بطاقة الحالة. تتحول الصفوف التي فيها مشكلة إلى اللون الأحمر وتُحتسب في شارة المشكلات، وهنا GPS (بلا تثبيت) وVPN (غير متصل).*

## حدِّد العَرَض

| ما تراه | السبب المحتمل | انتقل إلى |
| --- | --- | --- |
| يعمل القياس عن بُعد، لكن منطقة الفيديو في QGroundControl أو Mission Planner سوداء | **تفعيل الفيديو** مُعطَّل لمحطة التحكم تلك، أو عنوان IP خاطئ، أو جدار حماية | [لا يوجد فيديو في محطة التحكم الأرضية](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/) |
| الفيديو يتجمد أو يتلطخ باللون الرمادي أو يتأخر ثوانٍ | معدل البت أعلى مما يحمله الربط، أو الإطارات المفتاحية متباعدة أكثر من اللازم | [الفيديو المتقطع أو المتأخر](https://docs.uavmatrix.com/ar/troubleshooting/choppy-or-delayed-video/) |
| تعرض صفحة وحدة التحكم في الطيران **لا نبضة** أو **في انتظار الجهاز** أو **جارٍ اكتشاف معدل الباود** | الكابل أو التوصيلات أو المنفذ أو معدل الباود | [لا توجد نبضة MAVLink](https://docs.uavmatrix.com/ar/troubleshooting/no-mavlink-heartbeat/) |
| تعرض UAVcast-Pro وحدة التحكم في الطيران على أنها **متصل**، ومحطة التحكم تنتظر اتصالًا | القياس عن بُعد لا يُرسل إلى محطة التحكم، أو محطة التحكم لا تستمع | [لا يوجد قياس عن بُعد في محطة التحكم الأرضية](https://docs.uavmatrix.com/ar/troubleshooting/no-telemetry-in-gcs/) |
| **لا توجد كاميرات متاحة** في **اختر الكاميرا** | حزمة كاميرا CSI مفقودة، أو كابل الشريط، أو كاميرا USB غير مكتشفة | [الكاميرا غير مكتشفة](https://docs.uavmatrix.com/ar/troubleshooting/camera-not-detected/) |
| **مفتاح الترخيص غير صالح** أو **بلغ الحد الأقصى للتفعيلات** أو **فشل تفعيل الترخيص** | مفتاح خاطئ، أو لا توجد خانة جهاز فارغة، أو لا يوجد إنترنت | [تعذّر تفعيل الترخيص](https://docs.uavmatrix.com/ar/troubleshooting/license-activation-failed/) |
| يُظهر المودم إشارة ومشغّل شبكة المحمول، لكن لا شيء يُحمَّل | APN أو أولوية الشبكة أو بيانات شريحة SIM | [المودم متصل، لكن لا يوجد إنترنت](https://docs.uavmatrix.com/ar/troubleshooting/modem-no-internet/) |
| لا يستطيع المتصفح الوصول إلى `http://<device-ip>/` بعد التثبيت | عنوان خاطئ، أو الخدمة لا تعمل، أو تغيّر المنفذ | [واجهة الويب لا تفتح](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/) |
| يتوقف المثبّت بخطأ | نظام 32 بت، أو لا يوجد إنترنت، أو مساحة تخزين قليلة | [فشل التثبيت](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/) |
| ZeroTier أو Tailscale يقول إنه متصل، لكنك لا تستطيع عمل ping للدرون أو فتح واجهته | العضو غير مُصرَّح له، أو الشبكة خاطئة، أو محطة التحكم ليست على VPN | [VPN متصل، لكن لا يمكن الوصول إلى الدرون](https://docs.uavmatrix.com/ar/troubleshooting/vpn-cant-reach-drone/) |
| حالة NTRIP ليست **جارٍ بث التصحيحات**، أو الحل لا يصل أبدًا إلى **RTK ثابت** | إعدادات خادم البث، أو GGA، أو مستقبِل لا يدعم RTK | [لا تصل تصحيحات RTK](https://docs.uavmatrix.com/ar/troubleshooting/rtk-corrections-not-arriving/) |
| **الجهد منخفض جدًا - استخدم مزوّد طاقة أقوى** أو **تم تخفيض السرعة (حرارة أو طاقة)** | مزوّد طاقة أو كابل ضعيف، أو ارتفاع الحرارة | [انخفاض الجهد وتخفيض السرعة](https://docs.uavmatrix.com/ar/troubleshooting/undervoltage-and-throttling/) |
| الدرون **غير متصل** في Fleet Manager | ليس لدى الدرون إنترنت، أو منفذ MQTT محجوب، أو **تلزم إعادة الاقتران** | [الدرون غير متصل في Fleet Manager](https://docs.uavmatrix.com/ar/troubleshooting/drone-offline-fleet-manager/) |
| **رمز اقتران غير صالح** أو **انتهت صلاحية رمز الاقتران هذا** أو **الترخيص لا يملكه أي عضو في هذه المؤسسة** | الرمز مكتوب بشكل خاطئ أو قديم، أو الترخيص يملكه شخص خارج المؤسسة | [رمز الاقتران غير صالح أو منتهي الصلاحية](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/) |

## ما زلت عالقًا؟

1. [اجمع ملفات السجل](https://docs.uavmatrix.com/ar/troubleshooting/collect-logs/). يتضمن التنزيل لقطة `diagnostics.txt` لإعداداتك وعتادك، فلا يحتاج الدعم إلى أن يسألك عنها.
2. أرسلها إلى **[support@uavmatrix.com](mailto:support@uavmatrix.com)** مع إصدار UAVcast-Pro لديك، والعتاد الذي تستخدمه، وما جرّبته. يمكنك أيضًا السؤال في [خادم UAVmatrix على Discord](https://discord.gg/xwqMTXh).

الإجابات القصيرة عن الأسئلة الشائعة موجودة في [الأسئلة الشائعة](https://docs.uavmatrix.com/ar/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/ar/troubleshooting/
