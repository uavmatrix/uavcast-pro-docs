# ربط محطة أرضية

> بعد الاقتران يعرض Fleet Manager درونك من دون VPN ومن دون أي إعداد. طِر به من MavCraft عبر الرابط المباشر للدرون، أو من QGroundControl أو Mission Planner عبر VPN الخاص بالدرون.

بعد [اقتران](https://docs.uavmatrix.com/ar/fleet-manager/pair-uav/) الدرون، يعرضه Fleet Manager بالفعل على الخريطة الحية، ويبث قياسه عن بُعد، ويتيح لك التحكم به، من دون أي VPN ومن دون أي إعداد. يعمل هذا الاتصال عبر الاتصال المشفّر الخاص بالدرون نفسه، لذلك **لا يوجد شيء آخر تفعله هنا** بالنسبة إلى معظم الفرق: فـ Fleet Manager هو محطتك الأرضية، داخل المتصفح.

لا تحتاج إلى بقية هذه الصفحة إلا إذا أردت أيضًا الطيران بالدرون من برنامج تحكم أرضي منفصل على حاسوبك.

> **تم إيقاف VPN الخاص بـ Fleet Manager**
>
> لم يعد Fleet Manager يشغّل VPN خاصًا بمؤسستك. تصل الدرونات إلى Fleet Manager عبر اتصالها المشفّر الخاص، وتتصل المحطة الأرضية إما عبر الرابط المباشر للدرون أو عبر VPN الخاص بالدرون، كما هو موضح أدناه. أما شبكة Tailscale أو ZeroTier الخاصة بالدرون، المُعدّة في UAVcast-Pro، فما زالت تعمل كما هي.

## الطيران من MavCraft

[MavCraft](https://docs.uavmatrix.com/ar/mavcraft/) هو تطبيق UAVmatrix للتحكم الأرضي على Windows وmacOS وLinux. يتصل مباشرةً بالدرون عبر **الرابط المباشر** الخاص به، من دون VPN، ومن دون تحويل منافذ (port forwarding)، ومن دون فتح أي شيء في جهاز التوجيه.

1. **انسخ Connect ID الخاص بالدرون.** في Fleet Manager، افتح **Connect GCS** في الشريط الجانبي. كل درون من دروناتك يعرض **Connect ID**، وهو الرمز الذي يحدد الرابط المباشر الخاص به. انسخ Connect ID للدرون الذي تريد الطيران به.
2. **أضف الاتصال في MavCraft.** في MavCraft، أضف اتصالًا والصق Connect ID. (فتح بطاقة **Open in MavCraft** للدرون في Fleet Manager يملأ Connect ID نيابةً عنك.)
3. **وافِق على المحطة الأرضية في الدرون.** افتح UAVcast-Pro، واذهب إلى **Ground Control Stations**، وتحت **Direct link** اختر **Allow** للمحطة الأرضية المنتظرة. أكّد الرمز المكوّن من 6 أرقام الذي يعرضه MavCraft.

يستقبل MavCraft الآن فيديو الدرون وقياسه عن بُعد عبر الرابط المباشر. تتم الموافقة على كل محطة أرضية لكل درون على حدة، لذلك لا يصل أي مشغّل إلى درون لا يخصه.

## الطيران من QGroundControl أو Mission Planner

لا يصل QGroundControl وMission Planner إلى الدرون عبر الرابط المباشر، بل عبر شبكة خاصة. لم يعد Fleet Manager يوفر تلك الشبكة، لذلك استخدم **VPN الخاص بالدرون**:

1. **شغّل VPN في UAVcast-Pro.** على الدرون، افتح UAVcast-Pro وفعّل **Tailscale** أو **ZeroTier** في إعدادات VPN. راجع [الوصول إلى الدرون عبر 4G بـ VPN](https://docs.uavmatrix.com/ar/uavcast-pro/connectivity/vpn/).

2. **ضع المحطة الأرضية على الشبكة نفسها.** انضم الحاسوب المحمول الذي يشغّل QGroundControl أو Mission Planner إلى شبكة Tailscale (tailnet) أو ZeroTier نفسها، ليتشارك عنوانًا خاصًا مع الدرون.

3. **أرسل البث إليه.** في UAVcast-Pro، افتح **Ground Control Stations** وأضف عنوان VPN للحاسوب المحمول كوجهة، مع منافذ القياس عن بُعد والفيديو الخاصة به. راجع [إرسال القياس عن بُعد والفيديو إلى المحطة الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/).

4. **صِل برنامج التحكم الأرضي.**

   - **QGroundControl:** يتصل القياس عن بُعد على UDP 14550 تلقائيًا. للفيديو، افتح **Application Settings → Video**، واضبط **Source** على **UDP h.264 Video Stream**، واضبط منفذ UDP على المنفذ الذي حددته في UAVcast-Pro.
   - **Mission Planner:** اختر **UDP** في القائمة المنسدلة للاتصال، ثم اختر **Connect**، وأدخل منفذ القياس عن بُعد.

لعدة درونات على حاسوب محمول واحد، وتخطيط المنافذ، راجع [البث إلى عدة محطات أرضية](https://docs.uavmatrix.com/ar/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/ar/fleet-manager/connect-gcs/
