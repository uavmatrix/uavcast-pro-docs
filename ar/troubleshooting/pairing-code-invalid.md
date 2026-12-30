# رمز الاقتران غير صالح أو منتهي الصلاحية

> أصلح «رمز اقتران غير صالح» و«انتهت صلاحية رمز الاقتران هذا» و«الترخيص لا يملكه أي عضو في هذه المؤسسة» عند إقران درون مع Fleet Manager.

أدخلت الرمز القادم من UAVcast-Pro في معالج **إقران جهاز** في Fleet Manager، فرُفض.

يعمل الاقتران في هذا الاتجاه: تعرض UAVcast-Pro الرمز، وأنت تكتبه في Fleet Manager. الرمز مكوّن من 8 أرقام، ويبقى صالحًا لمدة 5 دقائق.

![معالج إقران الدرون في Fleet Manager مع رسالة الخطأ «انتهت صلاحية رمز الاقتران هذا»](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*رفض Fleet Manager للرمز: يظهر الخطأ كرسالة منبثقة في خطوة رمز الاقتران، وهنا «انتهت صلاحية رمز الاقتران هذا».*

| الخطأ في Fleet Manager | السبب | الحل |
| --- | --- | --- |
| **يجب أن يتكون رمز الاقتران من 8 أرقام** / **يُرجى إدخال رمز صالح مكوّن من 8 أرقام** | أرقام أقل من المطلوب، أو أحرف | [الفحص 1](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-1) |
| **رمز اقتران غير صالح** | خطأ مطبعي، أو رمز لم يوجد أصلًا | [الفحص 1](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-1) |
| **انتهت صلاحية رمز الاقتران هذا** | مرّت أكثر من 5 دقائق | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-2) |
| **سبق استخدام رمز الاقتران هذا** | استُخدم الرمز مرة واحدة | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-2) |
| **الترخيص لا يملكه أي عضو في هذه المؤسسة** | ترخيص الدرون يعود إلى حساب خارج المؤسسة | [الفحص 3](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-3) |
| **مفتاح الترخيص غير صالح** / **انتهت صلاحية الترخيص** / **تم استرداد ثمن الترخيص** | ترخيص الدرون غير صالح في المتجر | [الفحص 4](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-4) |
| **هذه الدرون مقترنة بمؤسسة بالفعل** | الدرون مقترنة بمؤسسة أخرى | [الفحص 5](https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/#check-5) |
| **محاولات كثيرة جدًا. يُرجى الانتظار دقيقة ثم إعادة المحاولة.** | حد للمحاولات بعد تكرار الإدخال | انتظر دقيقة |

## الفحص 1: اكتب الرمز الحالي

1. في UAVcast-Pro، اذهب إلى **إدارة الأسطول** واضغط **الاتصال بـ Fleet Manager**.
2. انسخ الأرقام الثمانية الظاهرة تحت **رمز الاقتران**.
3. في Fleet Manager، اذهب إلى **الأسطول ← إقران جهاز**، واختر المؤسسة، وأدخل الرمز تحت **أدخل رمز الاقتران**.

## الفحص 2: احصل على رمز جديد

الرمز صالح لمدة 5 دقائق ويعمل مرة واحدة. عندما يصل **ينتهي خلال** إلى الصفر، اضغط **الاتصال بـ Fleet Manager** مرة أخرى في UAVcast-Pro للحصول على رمز جديد. إذا لم تستطع UAVcast-Pro الحصول على رمز أصلًا، فستعرض *تعذّر الاتصال بـ Fleet Manager. يُرجى التحقق من اتصال الإنترنت.*: أصلح إنترنت الدرون أولًا.

## الفحص 3: الترخيص يملكه شخص خارج المؤسسة

يقبل Fleet Manager الدرون فقط إذا اشترى عضو في المؤسسة التي تقترن بها ترخيص UAVcast-Pro الخاص به. تتم المطابقة عبر البريد الإلكتروني لحساب المتجر الذي يملك الترخيص.

أصلح الأمر بإحدى هذه الطرق:

- ادعُ الحساب الذي اشترى الترخيص إلى المؤسسة (**الفريق**)، ثم أعد الاقتران.
- اقترن بمؤسسة يكون مالك الترخيص عضوًا فيها.
- إذا اشتريت الترخيص ببريد إلكتروني آخر يخصك، فاطلب من **[support@uavmatrix.com](mailto:support@uavmatrix.com)** إضافة ذلك البريد كبريد ترخيص لمستخدمك في Fleet Manager.

انظر [التراخيص في Fleet Manager](https://docs.uavmatrix.com/ar/fleet-manager/licenses/).

## الفحص 4: الترخيص غير صالح

افتح **التطبيق ← إدارة التراخيص** في الدرون، وتحقق من **حالة الترخيص**. يجب تجديد الترخيص المنتهي أو المُسترَد عبر [uavmatrix.com](https://uavmatrix.com/). وإذا لم يكن لدى UAVcast-Pro نفسها ترخيص نشط، فلا تستطيع طلب رمز (*لم يُعثر على ترخيص صالح. يُرجى تفعيل ترخيصك أولًا.*): انظر [تعذّر تفعيل الترخيص](https://docs.uavmatrix.com/ar/troubleshooting/license-activation-failed/).

## الفحص 5: الدرون مقترنة بمكان آخر

ينتمي الدرون إلى مؤسسة واحدة. لنقله، أزله من المؤسسة القديمة أولًا. إعادة الاقتران مع المؤسسة نفسها مسموحة وتحتفظ بسجل الدرون. انظر [إزالة الدرون أو نقله](https://docs.uavmatrix.com/ar/fleet-manager/fleet/remove-or-transfer/).

## ما زال الرفض مستمرًا؟

أرسل نص الخطأ بالضبط، واسم مضيف الدرون، واسم المؤسسة، إلى **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

ذات صلة: [اقتران Fleet Manager في UAVcast-Pro](https://docs.uavmatrix.com/ar/uavcast-pro/fleet-pairing/) · [اقرن أول درون لك](https://docs.uavmatrix.com/ar/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/ar/troubleshooting/pairing-code-invalid/
