# Fleet Manager

> تتبّع UAVmatrix Fleet Manager كل درون يعمل بـ UAVcast-Pro على خريطة حية، مع التحكم عن بُعد والمهام واتصالات المحطات الأرضية وأدوار الفريق.

يتيح لك تطبيق الويب UAVmatrix Fleet Manager، على العنوان [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/)، إدارة عدد كبير من الدرون من مكان واحد. يمكن إقران كل درون يعمل بـ UAVcast-Pro بمؤسستك. بعد ذلك تراه على خريطة حية، وتفتح طرفيته، وترسل إليه الأوامر، وترفع إليه المهام، وتوجّه فيديوه وقياسه عن بُعد إلى المحطات الأرضية التي يستخدمها طيّارك.

![لوحة معلومات Fleet Manager مع بطاقات الإحصاءات وقائمة حالة الدرون والنشاط الأخير](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*لوحة المعلومات: بطاقات الإحصاءات، و«حالة الدرون»، و«النشاط الأخير» من عدة أعضاء في الفريق.*

## ما يمكنك فعله

[أضف أول درون لكأقرِن درون UAVcast-Pro برمز من 8 أرقام في نحو دقيقتين.](https://docs.uavmatrix.com/ar/fleet-manager/pair-uav/)[تتبّع الأسطول مباشرةكل درون على خريطة واحدة، مع حلقات الحالة ومسار يمتد 5 دقائق ووضع المتابعة.](https://docs.uavmatrix.com/ar/fleet-manager/map/)[تحكّم في الدرون عن بُعدأوضاع الطيران، والتسليح وإلغاء التسليح، والمهام، ومعايرة ما قبل الإقلاع من المتصفح.](https://docs.uavmatrix.com/ar/fleet-manager/fleet/remote-control/)[ربط محطة أرضيةطِر من MavCraft عبر الرابط المباشر للدرون، أو من QGroundControl أو Mission Planner عبر VPN الخاص بك.](https://docs.uavmatrix.com/ar/fleet-manager/connect-gcs/)[ادعُ فريقكأدوار المالك والمسؤول والمُشاهد لكل مؤسسة.](https://docs.uavmatrix.com/ar/fleet-manager/team/)[خطّط المهامارسم نقاط المسار، واحفظ المهام للمؤسسة، وارفعها إلى أي درون.](https://docs.uavmatrix.com/ar/fleet-manager/missions/)

## كيف تعمل الأجزاء معًا

لا يتصل Fleet Manager بوحدة التحكم في الطيران مباشرة. يقوم بذلك UAVcast-Pro على الحاسوب المرافق للدرون، ويحافظ على اتصال واحد مشفّر مع Fleet Manager:

1. **الاقتران.** يطلب UAVcast-Pro من Fleet Manager رمز اقتران. تكتب الرمز في Fleet Manager، فيمنح Fleet Manager الدرون شهادة العميل الخاصة به.
2. **قناة التحكم.** يتصل الدرون بوسيط MQTT الخاص بـ Fleet Manager عبر TLS على المنفذ **8883**، ويُصادَق عليه بتلك الشهادة. تمر عبر هذا الاتصال القياسات عن بُعد ونبضات القلب والأوامر وجلسات الطرفية والوصول عن بُعد إلى واجهة الويب في UAVcast-Pro. ويعمل الاتصال عبر NAT وشبكات المحمول لأن الدرون يتصل دائمًا نحو الخارج.
3. **برامج التحكم الأرضي (اختيارية).** لتطير بالدرون أيضًا من برامج على حاسوبك، يتصل MavCraft عبر الرابط المباشر للدرون، ويتصل QGroundControl أو Mission Planner عبر VPN الخاص بالدرون. لا يحتاج Fleet Manager إلى أي من ذلك ليعرض الدرون ويتحكم فيه. راجع [ربط محطة أرضية](https://docs.uavmatrix.com/ar/fleet-manager/connect-gcs/).

## المفاهيم

| المصطلح | ماذا يعني في Fleet Manager |
| --- | --- |
| **المؤسسة** | شركتك أو فريقك. تنتمي إلى المؤسسة الواحدة الدرون والمهام والأعضاء. يمكن لكل مستخدم أن يملك مؤسسة واحدة، وأن يكون عضوًا في أي عدد من المؤسسات الأخرى. |
| **الدرون** | درون (أو مركبة أرضية أو قارب أو مركبة أخرى) يعمل بـ UAVcast-Pro، ومقترن بمؤسسة واحدة في كل مرة. يتعرف عليه Fleet Manager بمعرّف جهاز يشتقه UAVcast-Pro من الرقم التسلسلي لمعالج الحاسوب المرافق وقرص الإقلاع، فيحتفظ بهويته بعد إعادة التشغيل وتغيّر الشبكة. |
| **الاقتران** | ربط درون بمؤسسة برمز من 8 أرقام يعرضه UAVcast-Pro. الرمز صالح لمدة 5 دقائق. |
| **المحطة الأرضية (GCS)** | حاسوب محمول أو كمبيوتر يعمل عليه MavCraft أو QGroundControl أو Mission Planner أو برنامج مشابه، ويستقبل فيديو الدرون وقياسه عن بُعد. راجع [ربط محطة أرضية](https://docs.uavmatrix.com/ar/fleet-manager/connect-gcs/). |
| **Connect ID** | الرمز الذي يحدد الرابط المباشر للدرون. الصقه في MavCraft لتطير بالدرون دون VPN. |
| **الأدوار** | **المالك** أو **المسؤول** أو **مُشاهد**، يُحدَّد لكل مؤسسة. يستطيع المُشاهدون المتابعة، ويستطيع المسؤولون والمالك الاقتران والتحكم والإعداد. راجع [الأدوار والصلاحيات](https://docs.uavmatrix.com/ar/fleet-manager/team/roles-and-permissions/). |
| **التراخيص وخانات الأجهزة** | كل درون مقترن يحتاج إلى ترخيص UAVcast-Pro نشط يملكه أحد أعضاء المؤسسة. لا يستهلك أعضاء الفريق خانات أجهزة. راجع [التراخيص](https://docs.uavmatrix.com/ar/fleet-manager/licenses/). |
| **الحالة والتنبيهات** | متصل وغير متصل، وتحذيرات عدم وجود MAVLink وGPS على الخريطة وفي قائمة الأسطول، إضافة إلى إعلانات النظام. راجع [مؤشرات الحالة والإشعارات](https://docs.uavmatrix.com/ar/fleet-manager/alerts-and-status/). |

## ما تحتاجه

يأتي Fleet Manager ضمن ترخيص UAVcast-Pro الخاص بك، فلا يوجد اشتراك منفصل ولا مقاعد إضافية.

> يُرفَق Fleet Manager مع ترخيص UAVcast-Pro. يحتاج كل درون تقرنه إلى ترخيص.
>
> [شراء UAVcast-Pro](https://uavmatrix.com/ar/checkout) · [عرض الباقات والأسعار](https://uavmatrix.com/ar/products)

- حساب UAVmatrix (هو نفسه الذي تستخدمه على [uavmatrix.com](https://uavmatrix.com/) لشراء التراخيص).
- حاسوب مرافق واحد على الأقل مثبّت عليه UAVcast-Pro ومفعّل ترخيصه. راجع [التثبيت](https://docs.uavmatrix.com/ar/get-started/installation/) و[تفعيل الترخيص](https://docs.uavmatrix.com/ar/get-started/license-activation/).
- اتصال بالإنترنت على الدرون، مع السماح بـ HTTPS الصادر (443) والمنفذ TCP **8883**.

## ابدأ من هنا

1. [إعداد مؤسستك](https://docs.uavmatrix.com/ar/fleet-manager/set-up-organization/)
2. [أضف أول درون لك](https://docs.uavmatrix.com/ar/fleet-manager/pair-uav/)
3. [وصّل محطة أرضية](https://docs.uavmatrix.com/ar/fleet-manager/connect-gcs/)
4. [ادعُ فريقك](https://docs.uavmatrix.com/ar/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ar/fleet-manager/
