# الأجهزة المدعومة

> اللوحات وأنظمة التشغيل ووحدات التحكم في الطيران والكاميرات ومودمات LTE ومستقبلات RTK التي تعمل مع UAVcast-Pro v6: Raspberry Pi وJetson ولوحات arm64 الأخرى وحواسيب x86.

يعمل UAVcast-Pro v6 على أي حاسوب Linux 64 بت يعمل بنظام Raspberry Pi OS أو Debian أو Ubuntu، على **arm64** أو **amd64** (لوحات arm64 غير Raspberry Pi ابتداءً من UAVcast-Pro 6.5.3). تسرد الجداول التالية ما يُكتشف ويُختبر. للحصول على نصائح الطاقة والتوصيل والشراء، راجع [متطلبات الأجهزة](https://docs.uavmatrix.com/ar/get-started/hardware-requirements/).

## الحواسيب المرافقة

| اللوحة | المعمارية | المنفذ التسلسلي لـ TELEM | ملاحظات |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | UART على GPIO (`uart0`) | أفضل أداء للفيديو. يحتاج إلى تبريد نشط للترميز المستمر. |
| Raspberry Pi 4 | arm64 | UART على GPIO | الخيار الموصى به للاستخدام العام. |
| Raspberry Pi 3 | arm64 | UART على GPIO | مناسب للقياس عن بُعد وكاميرا واحدة بإعدادات معتدلة. |
| Raspberry Pi Zero 2 W | arm64 | UART على GPIO | يعمل، لكن التثبيت بطيء والفيديو محدود. كاميرا واحدة ودقة منخفضة. |
| Raspberry Pi Compute Module | arm64 | يعتمد على لوحة الحامل | تم إصلاح دعم برنامج التثبيت في الإصدار 6.3.1. |
| NVIDIA Jetson (Nano وOrin Nano وXavier NX وAGX وTX2) | arm64 | `ttyTHS*` على ترويسة الـ 40 دبوسًا | كاميرات USB. لا يتعامل خادم الكاميرا مع كاميرات CSI في Jetson، وتحتاج إلى **خط معالجة مخصص** مكتوب يدويًا. |
| Orange Pi (Zero وZero 2 و3 و4 و5 وPlus) | arm64 | `ttyS*`، حسب الطراز | كاميرات USB. قد تحتاج UART إلى التفعيل في device tree. |
| Banana Pi ولوحات arm64 الأخرى | arm64 | حسب الطراز | كاميرات USB. |
| كمبيوتر x86 مصغّر، أو Intel NUC، أو لابتوب | amd64 | محوّل USB تسلسلي | كاميرات USB. |

> **لوحات arm64 غير Raspberry Pi**
>
> تحتاج لوحات Jetson وOrange Pi وBanana Pi ولوحات arm64 الأخرى التي ليست Raspberry Pi إلى UAVcast-Pro 6.5.3 أو أحدث. تتوقف برامج التثبيت الأقدم عندها مع *Device is not a Raspberry Pi*.

**لـ Raspberry Pi فقط:** تحتاج كاميرات CSI (rpicam/libcamera) إلى Raspberry Pi، وعلى Pi يفعّل برنامج التثبيت UART، ويزيل الطرفية التسلسلية، وعلى Pi 3/4/Zero 2 W يعطّل البلوتوث حتى يتوفر UART كاملًا.

## أنظمة التشغيل

| نظام التشغيل | الحالة |
| --- | --- |
| Raspberry Pi OS (64-bit) | موصى به على Raspberry Pi. مطلوب لكاميرات CSI. |
| Debian (64-bit) | مدعوم. |
| Ubuntu (64-bit)، بما فيه Ubuntu لـ Raspberry Pi | مدعوم. لا تعمل كاميرات CSI على Pi مع Ubuntu لأن حزمة الكاميرا الخاصة بـ Raspberry Pi غير مُجهّزة فيه؛ أما كاميرات USB فتعمل. |
| أي نظام 32 بت | **غير مدعوم.** يتوقف برنامج التثبيت مع *No installation candidate*. |

## وحدات التحكم في الطيران

يعمل UAVcast-Pro v6 مع أي وحدة تحكم طيران تستخدم MAVLink عبر USB أو منفذ TELEM: ArduPilot (Copter وPlane وRover وVTOL وأنواع المركبات الأخرى) وPX4، على لوحات عائلة Pixhawk وCube، وعلى لوحات Matek وHolybro وCUAV وغيرها. تتبع أسماء أوضاع الطيران وأزرار الأوضاع في خريطة الطيران وFleet Manager أوضاع ArduPilot؛ ومع PX4 غيّر الأوضاع من محطة التحكم الأرضية.

## الكاميرات

| النوع | أمثلة | ملاحظات |
| --- | --- | --- |
| CSI في Raspberry Pi | Camera Module 2 وCamera Module 3 وHQ Camera ومستشعرات libcamera الأخرى (imx219، imx708 …) | Raspberry Pi OS أو Debian. كاميرتا CSI على اللوحات التي تملك موصلين (Pi 5، ووحدة Compute). |
| USB (UVC) | Logitech C920 وC615 وأغلب كاميرات الويب UVC | أي نظام تشغيل. |
| كاميرات الشبكة | كاميرات IP وجيمبالات بـ RTSP (H.264، H.265، MJPEG) | تُضاف [ككاميرا شبكة](https://docs.uavmatrix.com/ar/uavcast-pro/camera/network-camera/). |
| مصادر أخرى | التقاط HDMI | عبر **خط معالجة مخصص**. |

حتى كاميرتين، تُبدَّل أو تُبثّان في الوقت نفسه. الصوت من ميكروفون USB أو من ميكروفون الكاميرا المدمج.

## مودمات LTE / 4G

| النوع | طريقة العمل | أمثلة |
| --- | --- | --- |
| **HiLink** | المودم عبارة عن راوتر صغير ويظهر كمحوّل شبكة (برامج التشغيل `cdc_ether` و`huawei_cdc_ncm` و`rndis_host`) | Huawei E3372h وE8372h |
| **تقليدي (PPP)** | يديره ModemManager؛ يتولى UAVcast-Pro الاتصال به، ويختار APN، ويعيد الاتصال | Huawei E3372s، ووحدات Quectel وSierra Wireless على حوامل USB |

يجب أن يدعم ModemManager المودمات التقليدية: راجع [قائمة الأجهزة المدعومة في ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). اختر طرازًا تتطابق نطاقات ترددات تشغيله مع مشغّل شبكتك.

## مستقبلات GPS لـ RTK

تحتاج تصحيحات NTRIP إلى مستقبل يدعم RTK (طور الموجة الحاملة) على وحدة التحكم في الطيران، مثل الوحدات المبنية على u-blox ZED-F9P، أو CubePilot Here3+، أو Septentrio Mosaic. ولا تستطيع وحدات الملاحة العادية مثل M8N أو M9N أو M10 استخدام تصحيحات RTK.

Source: https://docs.uavmatrix.com/ar/reference/supported-hardware/
