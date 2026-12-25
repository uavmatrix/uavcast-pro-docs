# ما هو UAVcast-Pro؟

> يحوّل UAVcast-Pro حاسوب Raspberry Pi أو حاسوب Linux المرافق إلى اتصال 4G/LTE لقياس MAVLink عن بُعد وفيديو H.264. تعرّف على طريقة عمله مع Fleet Manager.

برنامج UAVcast-Pro يعمل على الحاسوب المرافق في الدرون، وغالبًا ما يكون Raspberry Pi. يقرأ MAVLink من أي وحدة تحكم طيران تعمل بـ MAVLink (ArduPilot أو PX4)، ويبث فيديو H.264 من كاميرا واحدة أو اثنتين، ويرسل الاثنين إلى محطة التحكم الأرضية عبر Wi-Fi أو Ethernet أو مودم 4G/LTE. تُجهّزه وتراقبه من واجهة ويب تعمل على الدرون نفسه.

يُعد UAVmatrix Fleet Manager لوحة المعلومات السحابية التي ترافق UAVcast-Pro. عند إقران درون يعمل بـ UAVcast-Pro مع Fleet Manager، يمكنك رؤية الأسطول كله على خريطة واحدة، وفتح طرفية عن بُعد، وتخطيط المهام، وتوجيه الفيديو والقياس عن بُعد إلى محطات التحكم الأرضية دون الحاجة إلى إعادة توجيه المنافذ. يُدرج Fleet Manager مع كل ترخيص UAVcast-Pro.

## كيف تتصل المكوّنات

```text
 Flight controller ──USB/UART──►  Companion computer running UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN or 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **على الدرون**: يتولى UAVcast-Pro المنفذ التسلسلي لوحدة التحكم في الطيران، ويعيد توجيه MAVLink إلى كل محطة تحكم أرضية تضيفها. يشفّر خادم الكاميرا الفيديو بصيغة H.264 ويرسله عبر RTP وUDP إلى المحطات الأرضية نفسها. لا يستقبل النظام أي اتصال قياس وارد إلا إذا أضفته بنفسك.
- **بين الدرون والأرض**: على شبكة محلية يكفي عنوان IP الخاص بالمحطة الأرضية. عبر 4G لا يملك الدرون عنوانًا عامًا، لذا تضع الطرفين على شبكة VPN. تقوم بذلك لك [شبكة VPN الخاصة بـ Fleet Manager](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/vpn/) المُدرجة مع كل ترخيص؛ ويستطيع UAVcast-Pro أيضًا الانضمام إلى شبكة Tailscale أو ZeroTier الخاصة بك.
- **في السحابة**: عند الإقران، يحافظ الدرون على اتصال MQTT صادر إلى Fleet Manager موثّق بشهادة. راجع [إقران درون مع Fleet Manager](https://docs.uavmatrix.com/ar/uavcast-pro/fleet-pairing/).

## ماذا يمكنك أن تفعل به

| المجال | ما يفعله | الصفحة |
| --- | --- | --- |
| القياس عن بُعد | يكتشف منفذ وحدة التحكم في الطيران ومعدل الباود تلقائيًا، ويوجّه MAVLink إلى أي عدد من محطات التحكم الأرضية، مع وجهات اختيارية للقراءة فقط | [وحدة التحكم في الطيران](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/)، [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) |
| الفيديو | كاميرات Raspberry Pi من نوع CSI وUSB، وكاميرتان مع التبديل عبر RC أو البث المزدوج، والصوت، وخطوط GStreamer مخصصة | [الكاميرا والفيديو](https://docs.uavmatrix.com/ar/uavcast-pro/camera/) |
| التسجيل | يسجّل فيديو كل رحلة وقياسها عن بُعد على الدرون، مع مشغّل لمراجعة الرحلة | [التسجيلات](https://docs.uavmatrix.com/ar/uavcast-pro/camera/recordings/) |
| خريطة الطيران | خريطة مباشرة، وHUD لقمرة القيادة، والتسليح وإلغاء التسليح، وRTL والانتظار في المكان، ومخطط المهام، ومفتش MAVLink، وتحليل السجلات | [خريطة الطيران](https://docs.uavmatrix.com/ar/uavcast-pro/flight-map/) |
| الاتصال | مودمات 4G/LTE مع نقطة الوصول (APN) تلقائيًا، وشبكة VPN الخاصة بـ Fleet Manager أو شبكة Tailscale أو ZeroTier الخاصة بك، وDNS الديناميكي، وأولوية Wi-Fi مقابل المودم | [الاتصال](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/) |
| RTK | عميل NTRIP يرسل تصحيحات RTCM3 إلى وحدة التحكم في الطيران | [NTRIP / RTK](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/ntrip-rtk/) |
| بيانات مخصصة | ربط أجهزة الاستشعار والسكريبتات بـ MAVLink ورسمها بيانيًا | [الحاقنات](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/injectors/)، [تدفقات البيانات](https://docs.uavmatrix.com/ar/uavcast-pro/data-streams/) |

## ما تحتاجه

- حاسوب مرافق يعمل بنظام Linux 64 بت (arm64 أو amd64). الخيار الشائع هو Raspberry Pi 3 أو 4 أو 5 أو Zero 2 W، وتعمل أيضًا الحواسيب المصغّرة x86، وكذلك NVIDIA Jetson وOrange Pi ولوحات arm64 الأخرى ابتداءً من UAVcast-Pro 6.5.3. راجع [متطلبات الأجهزة](https://docs.uavmatrix.com/ar/get-started/hardware-requirements/).
- وحدة تحكم طيران تعمل بـ MAVLink: ArduPilot أو PX4. تتبع أزرار أوضاع الطيران أسماء أوضاع ArduPilot.
- ترخيص UAVcast-Pro من [متجر UAVmatrix](https://uavmatrix.com/products/). راجع [الترخيص والتفعيل](https://docs.uavmatrix.com/ar/get-started/license-activation/).
- للرحلات التي تتجاوز نطاق Wi-Fi: مودم 4G/LTE وشريحة SIM للبيانات.

## الخطوات التالية

[البدء السريعمن Raspberry Pi جديد إلى القياس عن بُعد والفيديو في Mission Planner أو QGroundControl.](https://docs.uavmatrix.com/ar/get-started/quick-start/)[تثبيت UAVcast-Proأمر واحد على Raspberry Pi OS أو Debian أو Ubuntu (arm64 وamd64).](https://docs.uavmatrix.com/ar/get-started/installation/)[فعّل ترخيصكفعّله على جهاز، وراجع خانات الأجهزة، وانقل الترخيص إلى جهاز جديد.](https://docs.uavmatrix.com/ar/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ar/get-started/overview/
