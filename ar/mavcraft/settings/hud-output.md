# خرج HUD

> استخدم خرج HUD في MavCraft GCS لمشاركة الفيديو مع HUD عبر RTSP أو RTP/UDP، أو لتسجيله. أمثلة للنسخ واللصق لـ OBS وVLC وffplay وQGroundControl.

**خرج HUD** يرسل الفيديو مع HUD إلى برامج أخرى على هذا الحاسوب أو على شبكتك، ويمكنه تسجيله. للبث إلى YouTube أو خدمة أخرى على الإنترنت، استخدم [بث مباشر](https://docs.uavmatrix.com/ar/mavcraft/settings/go-live/) بدلًا من ذلك.

افتح تبويب **الفيديو** على الحافة اليمنى، ثم افتح قسم **خرج HUD**.

## البدء

![قسم خرج HUD: إرسال الفيديو + HUD، وخادم RTSP مفعّل، والمنفذ 8554، ومن يمكنه المشاهدة: هذا الحاسوب، والرابط rtsp://127.0.0.1:8554/hud مع زر نسخ، وRTP/UDP متوقف، والتسجيل متوقف، والحجم ومعدل الإطارات ومعدل البت وأسلوب HUD، وزر بدء إرسال HUD](https://docs.uavmatrix.com/ar/img/mavcraft/settings/video-hud-out.webp)

1. اختر ما تريد **إرساله**: **الفيديو + HUD** أو **HUD فقط** أو **الفيديو فقط**.

2. فعّل طريقة خروج واحدة أو أكثر:

   - **خادم RTSP:** برامج أخرى تفتح رابطًا. هذه أسهل طريقة.
   - **RTP/UDP:** يرسل MavCraft الفيديو إلى عنوان ومنفذ واحد.
   - **تسجيل:** يحفظ ملفًا في مجلد الفيديوهات لديك.

3. انقر **بدء إرسال HUD**.

4. انسخ الرابط بالزر «نسخ» المجاور له، والصقه في البرنامج الآخر.

> **من يمكنه المشاهدة**
>
> **هذا الحاسوب** يُبقي الرابط خاصًا ببرامج هذا الحاسوب. **حواسيب أخرى** يعرض أيضًا روابط بعناوين الشبكة لهذا الحاسوب. ليس للبث كلمة مرور، لذا يستطيع أي شخص يصل إلى هذا الحاسوب أن يشاهده حينئذ.

## فتحه في برنامج آخر

**OBS Studio**

1. في **المصادر**، انقر **+** واختر **Media Source**.
2. ألغِ تحديد **ملف محلي**.
3. الصق الرابط في **الإدخال**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

اختر **Media › Open Network Stream** والصق الرابط، أو شغّل VLC من الطرفية مع تأخير قصير للشبكة:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

فعّل **RTP/UDP** في MavCraft، واضبط **أرسل إلى** على عنوان الحاسوب الآخر والمنفذ 5600، مثل `192.168.1.30:5600`. في QGroundControl، افتح **Application Settings › Video**، واضبط **Source** على **UDP h.264 Video Stream**، واستخدم المنفذ 5600.

على حاسوب آخر، استبدل `127.0.0.1` بالعنوان الذي يعرضه MavCraft بعد أن تبدأ الخرج مع تحديد **حواسيب أخرى**.

## تفاصيل RTP/UDP

البث بصيغة H.264 عبر RTP بنوع الحمولة 96. لا يستطيع VLC فتحه من العنوان وحده. انقر **نسخ SDP لـ VLC** أثناء إرسال MavCraft، واحفظ النص باسم `hud.sdp`، وافتح هذا الملف في VLC.

مثال GStreamer لجهة الاستقبال:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## معلومات مفيدة

- **الفيديو فقط** يمرر بث الكاميرا دون ترميزه من جديد. يحتاج إلى بث RTSP أو RTP/UDP في العرض الرئيسي.
- يمكن أن يعمل خرج HUD و[بث مباشر](https://docs.uavmatrix.com/ar/mavcraft/settings/go-live/) في الوقت نفسه.
- تظهر شارة **خرج** على الفيديو الرئيسي عندما يكون الخرج مفعّلًا.
- تستخدم التسجيلات الصيغة وحد الحجم الموجودين تحت [الفيديو › تخزين الفيديو المحلي](https://docs.uavmatrix.com/ar/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/ar/mavcraft/settings/hud-output/
