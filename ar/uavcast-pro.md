# UAVcast-Pro

> مرجع واجهة ويب UAVcast-Pro: لوحة التحكم ووحدة التحكم في الطيران وخريطة الطيران ومحطات التحكم الأرضية والكاميرا والمودم وVPN واقتران Fleet Manager والمستخدمين والإعدادات.

يشرح هذا القسم كل صفحة من صفحات واجهة ويب UAVcast-Pro، بالترتيب نفسه في الشريط الجانبي للتطبيق. تخبرك كل صفحة بالغرض من الشاشة، وكيفية إعدادها، وتسرد كل إعداد مع قيمته الافتراضية. هل تستخدم UAVcast-Pro لأول مرة؟ ابدأ بـ[البدء السريع](https://docs.uavmatrix.com/ar/get-started/quick-start/).

## العمليات

[لوحة التحكمنظرة سريعة على صحة وحدة التحكم في الطيران وGPS والبطارية والاتصالات والفيديو والطاقة.](https://docs.uavmatrix.com/ar/uavcast-pro/dashboard/)[تدفقات البياناتلوحات حية مخصصة لأي قيمة MAVLink أو قيمة حساس.](https://docs.uavmatrix.com/ar/uavcast-pro/data-streams/)[وحدة التحكم في الطيراناتصال USB أو UART مع اكتشاف تلقائي للمنفذ ومعدل الباود، وNTRIP/RTK والحاقنات.](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/)[خريطة الطيرانالخريطة الحية وشاشة HUD وتسليح المحركات وإلغائه والأوضاع والمهام والراديو والمفتش وتحليل السجلات.](https://docs.uavmatrix.com/ar/uavcast-pro/flight-map/)[محطات التحكم الأرضية والفيديوالوجهات، مع خطوات إعداد Mission Planner وQGroundControl وGStreamer وAndroid وVLC خطوة بخطوة.](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/)

## الاتصال

[المودممودمات 4G/LTE من نوع HiLink والتقليدية، مع APN تلقائي.](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/cellular-modem/)[الشبكة الخاصة الافتراضية (VPN)شبكتك الخاصة في Tailscale أو ZeroTier، ليعمل القياس عن بُعد والفيديو عبر 4G.](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/vpn/)[DNS الديناميكيأبقِ اسم مضيف يشير إلى عنوان IP العام للدرون.](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/dynamic-dns/)[الشبكاتالواجهات وأولوية Wi-Fi مقابل المودم.](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/networks/)

## الوسائط

[إعدادات الكاميراكاميرات CSI وUSB، والدقة، ومعدل البت، وفيديو H.264 منخفض التأخير عبر UDP.](https://docs.uavmatrix.com/ar/uavcast-pro/camera/)[كاميرتانالتبديل عبر قناة RC أو البث المزدوج.](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/)[الصوتصوت الميكروفون في المعاينة ولمحطات التحكم الأرضية.](https://docs.uavmatrix.com/ar/uavcast-pro/camera/audio/)[التسجيلاتتسجيل الفيديو والقياس عن بُعد على الدرون مع مراجعة الرحلة.](https://docs.uavmatrix.com/ar/uavcast-pro/camera/recordings/)

## الإدارة

[إدارة الأسطولاقتران الدرون مع UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/ar/uavcast-pro/fleet-pairing/)[المستخدمونتسجيل دخول المشرف والمستخدمون بصلاحية القراءة فقط.](https://docs.uavmatrix.com/ar/uavcast-pro/users/)[التطبيقالمنفذ واللغة والسجلات للدعم الفني، والنسخ الاحتياطي لقاعدة البيانات واستعادتها.](https://docs.uavmatrix.com/ar/uavcast-pro/application-settings/)

## المنافذ في لمحة

| المنفذ | الاتجاه | الاستخدام |
| --- | --- | --- |
| TCP 80 | المتصفح ← الدرون | واجهة الويب (قابلة للتغيير) والحاقنات من نوع HTTP |
| UDP 14550 | الدرون ← محطة التحكم الأرضية | القياس عن بُعد بصيغة MAVLink (لكل وجهة، وقابل للتغيير) |
| UDP 5600 | الدرون ← محطة التحكم الأرضية | الفيديو، الكاميرا 1 (لكل وجهة، وقابل للتغيير) |
| UDP 5601 | الدرون ← محطة التحكم الأرضية | الفيديو، الكاميرا 2 مع البث المزدوج (منفذ الفيديو + 1 افتراضيًا) |
| UDP 5602 | الدرون ← محطة التحكم الأرضية | الصوت (منفذ الفيديو + 2) |
| TCP 8889، UDP 8189 | المتصفح ← الدرون | المعاينة المباشرة (إشارات WebRTC والوسائط) |
| TCP 8883 | الدرون ← Fleet Manager | اتصال Fleet Manager (MQTT عبر TLS) |
| TCP 2101 | الدرون ← خادم NTRIP | تصحيحات RTK (منفذ الخادم) |
| UDP 14600 | المستشعر ← الدرون | حاقن UDP (الافتراضي، وقابل للتغيير) |

Source: https://docs.uavmatrix.com/ar/uavcast-pro/
