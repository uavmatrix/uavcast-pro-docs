# بث مباشر

> أين تجد مفتاح بث YouTube، وأين تلصقه في MavCraft GCS، وكيف تبدأ البث المباشر مع HUD فوق الفيديو. وكذلك Twitch وFacebook وأي خادم RTMP وSRT.

**بث مباشر** يرسل فيديو الدرون، مع رسم HUD فوقه، مباشرة من MavCraft إلى YouTube أو Twitch أو Facebook أو خادمك الخاص أو جهاز استقبال للبث. لا تحتاج إلى OBS ولا إلى أي برنامج آخر.

افتح تبويب **الفيديو** على الحافة اليمنى، ثم افتح قسم **بث مباشر**.

## البث إلى YouTube

تحتاج إلى شيء واحد من YouTube: **مفتاح البث** الخاص بك. وهو يخبر YouTube بالقناة التي ينتمي إليها الفيديو.

### 1. نسخ مفتاح البث

*رسم توضيحي لـ YouTube Studio: 1 زر Create في الأعلى اليمين مع Go live في قائمته، 2 Stream في القائمة اليسرى، 3 حقل Stream key مع زر Copy بجانبه.*

*رسم توضيحي مكان مفتاح البث في YouTube Studio.*

1. في MavCraft، انقر **فتح YouTube Studio** في قسم بث مباشر، وسجّل الدخول إلى قناتك.
2. انقر **إنشاء** في أعلى اليمين، ثم **بث مباشر**.
3. انقر **البث** في القائمة على اليسار. في المرة الأولى، انقر **إنشاء بث** وأعطه عنوانًا.
4. بجانب **مفتاح البث**، انقر **نسخ**.

لست بحاجة إلى عنوان البث في تلك الصفحة. يعرف MavCraft عنوان YouTube بالفعل، ويرسل الفيديو مشفّرًا.

> **أول مرة على هذه القناة؟**
>
> قد يستغرق YouTube **حتى 24 ساعة** لتفعيل البث المباشر، ويجب التحقق من القناة. افعل ذلك قبل يوم من حاجتك إليه. انظر [البدء مع البث المباشر](https://support.google.com/youtube/answer/2474026) في مركز مساعدة YouTube.

### 2. اللصق في MavCraft والبث

![قسم بث مباشر مع خمس علامات مرقمة: البث إلى مضبوط على YouTube، وحقل مفتاح البث مملوء بنقاط، والإرسال مضبوط على الفيديو + HUD، ومعدل البت، وزر بث مباشر البرتقالي](https://docs.uavmatrix.com/ar/img/mavcraft/settings/golive-youtube.webp)

1. اضبط **البث إلى** على **YouTube**.
2. الصق المفتاح في **مفتاح البث** واضغط **Enter**. يُحفظ في سلسلة المفاتيح لهذا الحاسوب، لذلك تفعل ذلك مرة واحدة فقط.
3. اختر ما تريد **إرساله**. **الفيديو + HUD** هو الخيار المعتاد.
4. أبقِ الحجم ومعدل البت كما هما في المحاولة الأولى. انظر [جودة الصورة](https://docs.uavmatrix.com/ar/mavcraft/settings/go-live/#quality).
5. انقر **بث مباشر**.

### 3. التحقق من أنك على الهواء

![الجزء السفلي من قسم بث مباشر أثناء البث: زر إيقاف البث، وسطر فيه نقطة حمراء ومباشر و1280×720 و30 fps و4.1 Mbit/s ومشفّر GPU، والصوت مفعّل](https://docs.uavmatrix.com/ar/img/mavcraft/settings/golive-live.webp)

يعرض السطر تحت الزر **مباشر** عندما يقبل YouTube الفيديو. يستغرق ذلك بضع ثوانٍ.

تبقى شارة حمراء **مباشر** مع وقت البث في الشريط العلوي في كل صفحة، حتى لا تنسى أنها تعمل. انقر عليها للعودة إلى هذه الإعدادات.

![شارة «مباشر» مع وقت البث في الشريط العلوي](data:image/webp;base64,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)

يعرض YouTube Studio الصورة بعد بضع ثوانٍ. إذا كان **البدء التلقائي** متوقفًا لبثك، فاضغط أيضًا **بث مباشر** في YouTube Studio.

انقر **إيقاف البث** في MavCraft عند الانتهاء.

> **جرّب في وضع خاص أولًا**
>
> اضبط البث على **خاص** أو **غير مدرج** في YouTube Studio قبل الاختبار. يرى المشاهدون كل ما يعرضه HUD.

> **أبقِ مفتاح البث سرّيًا**
>
> يستطيع أي شخص يملك مفتاحك أن يبث إلى قناتك. لا يعرض MavCraft مفتاحًا محفوظًا أبدًا، ولا يُكتب في ملفات الإعدادات أو السجلات. إذا تسرّب مفتاح، مثلًا في لقطة شاشة، فانقر **إعادة ضبط** بجانبه في YouTube Studio، والصق المفتاح الجديد في MavCraft.

## Twitch وFacebook وخوادم RTMP أخرى

![قسم بث مباشر مع البث إلى مضبوط على RTMP، وعنوان خادم يبدأ بـ rtmps://live.example.com/app، ومفتاح بث معروض بنقاط](https://docs.uavmatrix.com/ar/img/mavcraft/settings/golive-rtmp.webp)

1. اضبط **البث إلى** على **RTMP**.
2. اكتب عنوان **الخادم** من الجدول أدناه.
3. الصق **مفتاح البث** واضغط **Enter**.
4. انقر **بث مباشر**.

إذا أُعطيت عنوانًا طويلًا واحدًا ينتهي بالمفتاح، فالصقه كله في **الخادم**. ينقل MavCraft المفتاح إلى حقله الخاص.

| الخدمة | الخادم | أين تجد المفتاح |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | لوحة المبدع › الإعدادات › البث، **Primary Stream key** |
| Facebook | **Server URL** المعروض بجانب المفتاح | Live Producer › Streaming software |
| Vimeo وWowza وغيرها | عنوان RTMP أو RTMPS في إعدادات الحدث | الصفحة نفسها |
| خادم MediaMTX أو nginx-rtmp الخاص بك | `rtmp://192.168.1.10/live` | أي اسم تريده، مثلًا `drone` |

اختر عنوانًا يبدأ بـ `rtmps://` عندما تقدمه الخدمة. عندها يُشفَّر الفيديو أثناء نقله.

## SRT لمركز قيادة أو جهة بث

يعيد SRT إرسال الفيديو المفقود، لذلك يتعامل مع الشبكة الضعيفة أفضل من RTMP. استخدمه عندما يطلبه جهاز الاستقبال.

![قسم بث مباشر مع البث إلى مضبوط على SRT: الخادم 203.0.113.5:9000، ومعرّف البث وعبارة المرور معروضان بنقاط، وزمن الانتظار 200 ms](https://docs.uavmatrix.com/ar/img/mavcraft/settings/golive-srt.webp)

1. اضبط **البث إلى** على **SRT**.
2. في **الخادم**، اكتب مضيف جهاز الاستقبال ومنفذه، مثلًا `203.0.113.5:9000`.
3. املأ **Stream ID** و**عبارة المرور** إذا أُعطيتهما لك. عبارة المرور تتكون من 10 إلى 79 حرفًا، وتشفّر البث.
4. اضبط **زمن الانتظار**. استخدم نحو أربعة أضعاف زمن الذهاب والإياب إلى جهاز الاستقبال، وأكثر في الشبكة الضعيفة. القيمة 200 ms بداية جيدة.
5. انقر **بث مباشر**.

يمكنك أيضًا لصق عنوان SRT كامل في **الخادم**. يملأ MavCraft الحقول الأخرى منه:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

للاختبار باستخدام [MediaMTX](https://mediamtx.org/) على شبكتك الخاصة، استخدم الخادم `192.168.1.10:8890` ومعرّف البث `publish:drone`. ثم افتح `http://192.168.1.10:8888/drone` في المتصفح للمشاهدة.

## جودة الصورة

| اتصالك بالإنترنت | الحجم | معدل الإطارات | معدل البت |
| --- | --- | --- | --- |
| 4G ضعيف، نحو 3 Mbit/s صعودًا | 480p | 25 | 1500 kbit/s |
| 4G أو 5G عادي، 6 Mbit/s صعودًا أو أكثر | 720p | 30 | 4000 kbit/s (الافتراضي) |
| سريع، 12 Mbit/s صعودًا أو أكثر | 1080p | 30 | 8000 kbit/s |

هذه نقاط بداية جيدة. ينبغي أن تكون سرعة الرفع لديك نحو 1.5 ضعف معدل البت، لأن الاتصال لا يكون ثابتًا أبدًا. لدى YouTube قائمة خاصة به من [معدلات البت الموصى بها](https://support.google.com/youtube/answer/2853702).

- **الإرسال:** **الفيديو + HUD** يرسم الأجهزة على الفيديو. **HUD فقط** يرسل الأجهزة دون صورة الكاميرا. **الفيديو فقط** يمرر بث الكاميرا كما هو، وهذا لا يستهلك تقريبًا من المعالج.
- **HUD:** **كامل** أو **مبسّط** للأجهزة في البث. لا يغيّر هذا شاشتك أنت.
- **الصوت:** يرسل صوت الفيديو الرئيسي، حتى عندما تكون مكبرات الصوت لديك متوقفة. يمكنك تبديله أثناء البث.

الإعدادات الأخرى مقفلة أثناء البث. أوقف البث لتغييرها.

## إذا لم يعمل

| الرسالة | ما يجب فعله |
| --- | --- |
| **في انتظار الفيديو** | لم يبدأ الفيديو الرئيسي بعد. ابدأه من [الفيديو › المصدر](https://docs.uavmatrix.com/ar/mavcraft/settings/video/#source). |
| **رفض الخادم البث. تحقق من مفتاح البث** | انسخ المفتاح مرة أخرى. تأكد أنه مفتاح هذه القناة، وأنه لم تُجرَ عليه إعادة ضبط. |
| **يواصل الخادم إغلاق الاتصال** | المفتاح غير صحيح، أو أن البث المباشر لم يُفعَّل للقناة بعد. |
| **لم يُعثر على اسم الخادم** أو **تعذّر الوصول إلى الخادم** | تحقق من عنوان الخادم ومن اتصال هذا الحاسوب بالإنترنت. بعض شبكات الشركات تحظر المنفذ 1935 (RTMP). جرّب عنوان `rtmps://`. |
| **الاتصال بالإنترنت لا يواكب البث** | اخفض **معدل البت**، ثم **الحجم**. |
| **هذا الحاسوب لا يستطيع معالجة البث بالسرعة الكافية** | اخفض **الحجم** أو **معدل الإطارات**، أو استخدم **الفيديو فقط**. |
| **جهاز الاستقبال لا يرد** (SRT) | تحقق من العنوان، ومن أن جهاز الاستقبال يعمل ويستمع على منفذ UDP ذلك. |
| **عبارة المرور خاطئة، أو أن طرفًا واحدًا فقط يستخدم عبارة** (SRT) | اكتب عبارة المرور نفسها على الطرفين، أو اتركها فارغة على الطرفين. |
| **جارٍ إعادة الاتصال** | انقطع الاتصال. يواصل MavCraft المحاولة من تلقاء نفسه. |

عندما تبث [العرض التوضيحي](https://docs.uavmatrix.com/ar/mavcraft/connections/#demo)، يُختم HUD بكلمة **DEMO**، حتى لا يظن أحد أنها رحلة حقيقية.

لإرسال الصورة إلى برنامج على شبكتك الخاصة بدلًا من ذلك، انظر [خرج HUD](https://docs.uavmatrix.com/ar/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/ar/mavcraft/settings/go-live/
