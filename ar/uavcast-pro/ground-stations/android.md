# Android والأجهزة اللوحية

> استقبل القياس عن بُعد والفيديو المباشر لـ UAVcast-Pro على هاتف أو جهاز Android لوحي باستخدام QGroundControl، عبر واي فاي أو 4G من خلال VPN، مع خيار المتصفح لأجهزة iPad.

يستقبل QGroundControl لنظام Android القياس عن بُعد من UAVcast-Pro على UDP 14550، والفيديو على UDP 5600، تمامًا كالنسخة المكتبية. عبر 4G، ثبّت تطبيق Tailscale أو ZeroTier على الجهاز اللوحي حتى يصل إليه الدرون.

## إعداد QGroundControl على Android

1. ثبّت **QGroundControl** من [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. صِل الجهاز اللوحي بالشبكة التي يرسل إليها الدرون:

   - **الواي فاي نفسه**: اعثر على عنوان IP للجهاز اللوحي في **الإعدادات ← واي فاي ← (شبكتك) ← متقدم**، أو ما يشابه ذلك.
   - **عبر 4G**: ثبّت تطبيق [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) أو [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn)، وانضم إلى الشبكة نفسها التي يستخدمها الدرون (انظر [VPN](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/vpn/))، واحفظ عنوان VPN الخاص بالجهاز اللوحي.

3. في الدرون، أضف وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP الجهاز اللوحي، مع تفعيل **تفعيل القياس عن بُعد** و**تفعيل الفيديو**.

4. افتح QGroundControl. تظهر المركبة عندما يصل القياس عن بُعد.

5. للفيديو: من أيقونة **Q** ← **Application Settings** ← **Video** (في الإصدارات القديمة، قسم **Video** ضمن **General**)، اضبط **Source** على **UDP h.264 Video Stream**، وتأكد من أن عنوان UDP يستخدم المنفذ `5600`.

عند نجاح الإعداد، تعرض واجهة **Fly** الدرون على الخريطة مع وضع الطيران والبطارية في الشريط العلوي، وصورة الكاميرا في نافذة الفيديو الصغيرة في الزاوية. انقر النافذة لتبديل الفيديو مع الخريطة.

> **أبقِ تطبيق VPN متصلًا**
>
> قد يوقف Android تطبيقات VPN في الخلفية لتوفير البطارية. استثنِ ZeroTier أو Tailscale من تحسين البطارية، وأبقِ VPN مفعّلًا أثناء الطيران.

التفاصيل حول إعدادات الفيديو، ووضع زمن الاستجابة المنخفض، والمشكلات الشائعة موجودة في [صفحة QGroundControl](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad وiPhone والأجهزة الأخرى: استخدم المتصفح

تعمل واجهة UAVcast-Pro على الويب في أي متصفح حديث. على iPad أو هاتف، افتح `http://<drone-ip>` (عنوان VPN عبر 4G)، واستخدم [خريطة الطيران](https://docs.uavmatrix.com/ar/uavcast-pro/flight-map/): الخريطة المباشرة، وHUD لقمرة القيادة، وفيديو الكاميرا، والتسليح وإلغاؤه وRTL. الفيديو هنا هو المعاينة المباشرة (WebRTC)، لذلك يجب أن يصل المتصفح إلى المنفذ 8889 على الدرون.

## المشكلات الشائعة

| الأعراض | الحل |
| --- | --- |
| المركبة لا تظهر أبدًا عبر 4G | تطبيق VPN على الجهاز اللوحي مُغلق، أو أن الوجهة تستخدم عنوان الواي فاي. استخدم عنوان VPN للجهاز اللوحي. |
| يعمل حتى تنطفئ الشاشة | أوقف Android تطبيق VPN مؤقتًا. أوقف تحسين البطارية له. |
| القياس عن بُعد يعمل، لكن لا يوجد فيديو | تحقق من **تفعيل الفيديو**، والكاميرا، وإعدادات مصدر الفيديو في QGroundControl. |

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/android/
