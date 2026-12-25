# استكشاف أخطاء Fleet Manager وإصلاحها

> أصلح مشكلات Fleet Manager الشائعة: أخطاء الاقتران، والدرونات العالقة في «جارٍ الاقتران» أو غير المتصلة، و«تلزم إعادة الاقتران»، وغياب البث، وفشل الأوامر.

ابدأ مما تراه. يربط كل صف بالحل، إما في الأسفل أو في صفحات [استكشاف الأخطاء](https://docs.uavmatrix.com/ar/troubleshooting/) المشتركة.

| ما تراه | السبب المحتمل | اذهب إلى |
| --- | --- | --- |
| **رمز اقتران غير صالح**، أو **انتهت صلاحية رمز الاقتران هذا**، أو **سبق استخدام رمز الاقتران هذا** | خطأ في الكتابة، أو رمز أقدم من 5 دقائق، أو رمز استُخدم من قبل | [رمز الاقتران غير صالح أو منتهي الصلاحية](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/) |
| **الترخيص لا يملكه أي عضو في هذه المؤسسة** | ترخيص اشتُري ببريد ليس عضوًا في المؤسسة | [تراخيص اشتُريت ببريد آخر](https://docs.uavmatrix.com/ar/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **هذه الدرون مقترنة بمؤسسة بالفعل** | الدرون ما زال ينتمي إلى مؤسسة أخرى | [نقل الدرون](https://docs.uavmatrix.com/ar/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| يعرض UAVcast-Pro **لم يُعثر على ترخيص صالح** أو **ترخيص غير صالح أو غير نشط** | الترخيص غير مفعّل على الدرون، أو منتهٍ، أو مُسترَد | [الترخيص لا يتفعّل](https://docs.uavmatrix.com/ar/troubleshooting/license-activation-failed/) |
| لا يوجد زر **إقران جهاز** | أنت مُشاهد | [الأدوار والصلاحيات](https://docs.uavmatrix.com/ar/fleet-manager/team/roles-and-permissions/) |
| الدرون عالق في **جارٍ الاقتران** | الدرون لم يتصل بالوسيط بعد | [عالق في جارٍ الاقتران](https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/#stuck-on-pairing) |
| الدرون **غير متصل** | لا يوجد إنترنت، أو المنفذ 8883 محجوب، أو UAVcast-Pro لا يعمل | [الدرون غير متصل في Fleet Manager](https://docs.uavmatrix.com/ar/troubleshooting/drone-offline-fleet-manager/) |
| **تلزم إعادة الاقتران** | شهادة اتصال قديمة | [إعادة اقتران الدرون](https://docs.uavmatrix.com/ar/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **لا MAVLINK** على الخريطة | UAVcast-Pro لا يتلقى بيانات من وحدة التحكم في الطيران | [عدم استقبال نبضة MAVLink](https://docs.uavmatrix.com/ar/troubleshooting/no-mavlink-heartbeat/) |
| فشل الربط: **تعذّر إرسال التهيئة إلى الدرون - قد تكون غير متصلة** | الدرون غير متصل، أو لم يؤكد خلال 15 ثانية | [الربط لا يُحفظ](https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/#binding-wont-save) |
| الربط موجود، لكن لا يوجد قياس أو فيديو في المحطة الأرضية | جدار حماية، أو منفذ خاطئ، أو البث مغلق | [لا يوجد بث في المحطة الأرضية](https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| المحطة الأرضية انضمت إلى VPN لكنها لا تصل إلى الدرون | نوع الجهاز، أو الدرون ليس على VPN، أو UDP محجوب | [متصل بـ VPN لكن لا يمكن الوصول إلى الدرون](https://docs.uavmatrix.com/ar/troubleshooting/vpn-cant-reach-drone/) |
| الأوامر لا تعمل، أو تظهر **يلزم ترقية UAVcast** | الدرون غير متصل، أو دور المُشاهد، أو UAVcast-Pro قديم | [الأوامر تفشل](https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/#commands-fail) |
| **انتهت مهلة الطلب. قد يتعذر الوصول إلى UAVcast** عند فتح UAVcast-Pro عن بُعد | رابط بطيء عبر الوكيل | [الوكيل بطيء أو غير مكتمل](https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| لم تصل رسالة الدعوة | فلتر البريد العشوائي، أو عنوان خاطئ | [لم تصل الدعوة](https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/#invitation-not-received) |

## عالق في جارٍ الاقتران

**جارٍ الاقتران** يعني أن Fleet Manager قبل الرمز، وهو ينتظر أول نبضة قلب من الدرون عبر MQTT.

1. انظر إلى صفحة **إدارة الأسطول** في UAVcast-Pro. إذا ما زالت تعرض **في انتظار تأكيد المدير للاقتران...**، فالدرون لم يسحب شهادته بعد. تحقق من أن لديه إنترنتًا.

2. تحقق من اتصال TCP 8883 الصادر من الدرون:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. إذا أدخلت رمزًا **أقدم** من الدرون نفسه (مثلًا بعد اختيار **الاتصال بـ Fleet Manager** مرتين)، فإن UAVcast-Pro لا ينتظره. اختر **قطع الاتصال بـ Fleet** إذا ظهر، واحصل على رمز جديد، ثم أقرن مرة أخرى في المؤسسة نفسها. يحتفظ الدرون بسجله.

لدى الدرون 15 دقيقة بعد انتهاء صلاحية الرمز ليسحب شهادته. بعد ذلك، أقرن من جديد.

## الربط لا يُحفظ

لا يحفظ Fleet Manager الربط إلا بعد أن يؤكده الدرون. تحقق من أن الدرون يعرض **متصل**، ثم أعد المحاولة. إذا كان الدرون متصلًا لكن الروابط ما زالت تفشل، فربما لا يكون الدرون على VPN: تحقق من **الشبكة ← الأجهزة المتصلة** بحثًا عنه بنوع **UAV**، أو استخدم **إرسال إلى الدرون**.

## لا يوجد بث في المحطة الأرضية

1. في **الشبكة ← ارتباطات البث**، تحقق من تفعيل **الفيديو** و**القياس عن بُعد**، ولاحظ **المنافذ**.
2. تحقق من أن برنامج المحطة الأرضية يستمع إلى هذه المنافذ بالتحديد. فقط أول درون على الحاسوب يستخدم 5600 / 14550، وكل درون إضافي له منافذه الخاصة.
3. اسمح بـ UDP الوارد على هذه المنافذ في جدار حماية الحاسوب. على Windows، اسمح لـ QGroundControl أو Mission Planner على الشبكات **Private** و**Public**.
4. شغّل `tailscale status` على الحاسوب، وتحقق من أن الدرون مدرج.

تفاصيل أكثر: [لا توجد قياسات في المحطة الأرضية](https://docs.uavmatrix.com/ar/troubleshooting/no-telemetry-in-gcs/) و[لا يوجد فيديو في المحطة الأرضية](https://docs.uavmatrix.com/ar/troubleshooting/no-video-in-gcs/).

## الأوامر تفشل

- يجب أن يكون الدرون **متصلًا**.
- يستطيع المالك والمسؤولون فقط إرسال الأوامر. لا يرى المُشاهدون أزرار الأوامر، ويرفض الخادم أي أمر منهم.
- يحتاج التسليح وإلغاء التسليح ومعايرة ما قبل الإقلاع إلى UAVcast-Pro 6.3.0_rc13 أو أحدث. [حدّث UAVcast-Pro](https://docs.uavmatrix.com/ar/get-started/updating/).
- قد ترفض وحدة التحكم في الطيران أمرًا، مثل التسليح مع فشل فحوص ما قبل التسليح. اقرأ رسالتها في النافذة المنبثقة على الخريطة، أو في تبويب **السجلات**.

## الوكيل بطيء أو غير مكتمل

**فتح عبر الوكيل** يمرر كل طلب صفحة عبر رابط الدرون، بمهلة 30 ثانية لكل طلب، ولا ينقل ميزات الاتصال المباشر (WebSocket). على اتصال خلوي ضعيف، انتظر حتى تكتمل تحميل الصفحة، أو انضم إلى VPN واستخدم **فتح عبر VPN**. راجع [فتح UAVcast-Pro عن بُعد](https://docs.uavmatrix.com/ar/fleet-manager/fleet/remote-uavcast/).

## لم تصل الدعوة

اطلب من الشخص أن يتحقق من مجلد الرسائل غير المرغوب فيها. في **الفريق**، تحقق من البريد تحت **الدعوات المعلّقة**. إذا كان العنوان خاطئًا، فاختر **سحب** ثم ادعُه مرة أخرى. تنتهي صلاحية الدعوات بعد 7 أيام.

## ما زلت عالقًا

افتح تذكرة من زر الدعم مع لقطة شاشة، أو راسل [support@uavmatrix.com](mailto:support@uavmatrix.com). اذكر اسم الدرون ومعرّف جهازه (في صفحته). أرسل حزمة سجلات UAVcast-Pro (ملف ZIP) إلى [support@uavmatrix.com](mailto:support@uavmatrix.com) مع رقم تذكرتك، لأن التذاكر تقبل صورة فقط. راجع [الدعم](https://docs.uavmatrix.com/ar/fleet-manager/support/) و[جمع السجلات](https://docs.uavmatrix.com/ar/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/ar/fleet-manager/troubleshooting/
