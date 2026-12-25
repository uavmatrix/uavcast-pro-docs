# تثبيت UAVcast-Pro

> ثبّت UAVcast-Pro بأمر واحد على نظام Raspberry Pi OS أو Debian أو Ubuntu بمعالج 64 بت (arm64 أو amd64)، ثم افتح واجهة الويب وأنشئ مستخدمًا مشرفًا.

التثبيت بأمر واحد

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

شغّله على الحاسوب المرافق (نظام Raspberry Pi OS 64 بت أو Debian أو Ubuntu، مع اتصال بالإنترنت). تشرح الخطوات أدناه ما يفعله وكيف تُجهَّز الجهاز.

> تحتاج إلى ترخيص UAVcast-Pro لتفعيل الدرون. اشترِه من متجر UAVmatrix.
>
> [شراء UAVcast-Pro](https://uavmatrix.com/ar/checkout) · [عرض الباقات والأسعار](https://uavmatrix.com/ar/products)

يُثبَّت UAVcast-Pro بأمر واحد على أي نظام Linux مبني على Debian بمعالج 64 بت: Raspberry Pi OS أو Debian أو Ubuntu، على arm64 أو amd64. يُنزّل برنامج التثبيت أحدث إصدار، ويثبّت التبعيات والخدمات، ويطبع عنوان واجهة الويب عند الانتهاء. يستغرق ذلك نحو 10 دقائق، أو نحو 30 دقيقة على Raspberry Pi Zero 2 W أو 2 أو 3.

## قبل أن تبدأ

- نظام تشغيل 64 بت على الحاسوب المرافق. تحقق بالأمر `uname -m`: يجب أن يطبع `aarch64` أو `x86_64`.
- مساحة حرّة 500 MB على الأقل في القرص الجذري (`df -h /`).
- اتصال بالإنترنت على الجهاز أثناء التثبيت.
- وصول SSH، أو لوحة مفاتيح وشاشة على الجهاز، ومستخدم له صلاحيات `sudo`.

## الخطوة 1: كتابة نظام التشغيل على البطاقة

**Raspberry Pi**

1. افتح [Raspberry Pi Imager](https://www.raspberrypi.com/software/) واختر طراز Raspberry Pi لديك.
2. اختر **Raspberry Pi OS (64-bit)**. نسخة **Lite** تكفي، وتترك معالجًا أكبر للفيديو.
3. افتح إعدادات تخصيص نظام التشغيل. اضبط **اسم المضيف**، واسم المستخدم وكلمة المرور، وشبكة Wi-Fi والبلد، وفعّل SSH.
4. اكتب البطاقة، وضعها في Raspberry Pi، ثم شغّله.

يعمل أيضًا Ubuntu Server 64 بت على Raspberry Pi.

**لوحات arm64 أخرى**

اكتب صورة Ubuntu أو Debian 64 بت من الشركة المصنّعة (مثل Ubuntu الخاصة بـ JetPack على NVIDIA Jetson)، وأكمل إعداد أول تشغيل، وفعّل SSH.

تحتاج لوحات arm64 غير Raspberry Pi إلى UAVcast-Pro 6.5.3 أو أحدث؛ وتتوقف برامج التثبيت الأقدم مع *Device is not a Raspberry Pi*.

**كمبيوتر x86-64**

ثبّت Debian أو Ubuntu بنسخة 64 بت (Server أو Desktop). لا يتحقق برنامج التثبيت من رقم الإصدار، لذا استخدم إصدارًا حديثًا ومدعومًا، مثل Ubuntu 22.04 LTS أو أحدث.

ثم سجّل الدخول عبر SSH وحدّث النظام:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## الخطوة 2: تشغيل برنامج التثبيت

على الدرون:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

يقوم برنامج التثبيت بما يلي:

1. يكتشف المعمارية وينزّل الإصدار المناسب إلى `/opt/uavcast-pro`.
2. يثبّت حزم النظام التي يحتاجها: NetworkManager وModemManager وGStreamer وv4l-utils وRedis وPython وغيرها.
3. على Raspberry Pi، يحرّر منفذ UART على GPIO لوحدة التحكم في الطيران (يزيل الطرفية التسلسلية من `cmdline.txt`، وينقل البلوتوث بعيدًا عن UART)، ويرفع مساحة ذاكرة الكاميرا للإعدادات ذات الكاميرتين. يُنسخ الملفان `config.txt` و`cmdline.txt` الأصليان احتياطيًا أولًا.
4. يثبّت ZeroTier وTailscale وmavlink-router وMediaMTX.
5. يثبّت خدمات UAVcast-Pro ويشغّلها.
6. يتحقق من وجود الأدوات الأساسية ويطبع عنوان الويب.

عند الانتهاء ستظهر لك الرسالة التالية:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

أعد التشغيل حتى تسري تغييرات UART والكاميرا:

```bash
sudo reboot
```

> **دع اللوحات البطيئة تُكمل**
>
> على Raspberry Pi Zero 2 W قد يبقى شريط التقدم ثابتًا لدقائق أثناء عمل apt. لا تبدأ تثبيتًا ثانيًا: يرفض برنامج التثبيت العمل مرتين، ونسخة ثانية تزيد بطء الأولى فقط. السجل الكامل موجود في `/opt/uavcast-pro/installer.log`.

### تثبيت إصدار محدد

اعرض الإصدارات المتاحة لمعماريتك:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

ثبّت أحدها باستخدام `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

يمكنك أيضًا تغيير الإصدار لاحقًا من واجهة الويب. راجع [تحديث UAVcast-Pro](https://docs.uavmatrix.com/ar/get-started/updating/).

## الخطوة 3: افتح واجهة الويب

من حاسوب على الشبكة نفسها، افتح المتصفح واذهب إلى العنوان الذي طبعه برنامج التثبيت، مثلًا `http://192.168.1.50`. تعمل واجهة الويب على المنفذ **80**.

إذا لم تعرف العنوان:

- جرّب اسم المضيف الذي ضبطته في Raspberry Pi Imager، مثلًا `http://raspberrypi.local`. يحتاج هذا إلى mDNS، وهو يعمل في أغلب الشبكات المنزلية وعلى macOS وLinux وWindows 10 أو أحدث.
- ابحث عن الجهاز في قائمة الأجهزة المتصلة في الراوتر.
- على الجهاز، شغّل الأمر `hostname -I`.

أول صفحة تراها هي **التطبيق**، لأن UAVcast-Pro ليس لديه ترخيص بعد. يبقى الشريط الجانبي باهتًا (*الميزة تتطلب ترخيصًا*) حتى يُرخَّص الجهاز.

## الخطوة 4: فعّل ترخيصك

في **التطبيق ← إدارة التراخيص**، ألصِق مفتاحك في حقل **أدخل مفتاح الترخيص** واختر **التحقق**. يحتاج الجهاز إلى اتصال بالإنترنت لهذه الخطوة. تُشرح العملية الكاملة وخانات الأجهزة ونقل الترخيص في [الترخيص والتفعيل](https://docs.uavmatrix.com/ar/get-started/license-activation/).

## الخطوة 5: أنشئ مستخدمًا مشرفًا

التثبيت الجديد ليس فيه **أي مستخدم ولا تسجيل دخول**: كل من يصل إلى واجهة الويب يملك صلاحية مشرف كاملة. أنشئ حساب مشرف قبل أن يتصل الدرون بشبكة مشتركة أو بالإنترنت.

1. اذهب إلى **المستخدمون** في الشريط الجانبي (ضمن **الإدارة**).
2. اختر **إضافة مستخدم**.
3. أدخل **اسم المستخدم** (3 أحرف على الأقل) و**كلمة المرور** (6 أحرف على الأقل). المستخدم الأول يكون دائمًا **مشرفًا**.
4. اختر **إنشاء المستخدم**.

من الآن تطلب واجهة الويب تسجيل الدخول. تبقى الجلسات سارية 7 أيام. راجع [المستخدمون والوصول](https://docs.uavmatrix.com/ar/uavcast-pro/users/) للحسابات المخصصة للقراءة فقط.

## ما الذي يُثبَّت

| العنصر | الموقع |
| --- | --- |
| التطبيق والملفات التنفيذية وقاعدة البيانات (`uavcast.db`) والسجلات | `/opt/uavcast-pro` |
| سجل برنامج التثبيت | `/opt/uavcast-pro/installer.log` |
| خدمات systemd | `uavcast-web`، `uavcast-factory`، `mavlink-manager`، `uavcast-camera`، `uavcast-ntrip`، `uavcast-dns`، `mediamtx`، `internet-check` |
| إعدادات موجّه MAVLink | `/etc/mavlink-router/main.conf` (يُنشئه UAVcast-Pro، لا تعدّله) |

تحقق من أن خدمة الويب تعمل:

```bash
sudo systemctl status uavcast-web
```

## إزالة التثبيت

لملف برنامج التثبيت وضع إزالة. يوقف جميع خدمات UAVcast-Pro ويحذفها، مع قاعدة بيانات الإعدادات وملفات البرنامج في `/opt/uavcast-pro`، ويزيل ZeroTier وTailscale وRedis نهائيًا إذا كان UAVcast-Pro قد ثبّتها. تبقى الحزم العامة مثل NetworkManager وModemManager وGStreamer.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

ابتداءً من UAVcast-Pro 6.5.3، تُحفظ تسجيلات الرحلات في `/opt/uavcast-pro/recordings`. أضف `--delete-recordings` لحذفها أيضًا، أو `--purge-deps` لإزالة ZeroTier وTailscale وRedis التي ثُبّتت قبل UAVcast-Pro. في الإصدارات الأقدم، تحذف الإزالة مجلد `/opt/uavcast-pro` كاملًا، بما فيه التسجيلات، لذا انسخ التسجيلات التي تريد الاحتفاظ بها أولًا.

> **ألغِ تسجيل الترخيص أولًا**
>
> الإزالة لا تُفرغ خانة الترخيص. ألغِ تسجيل الجهاز في **التطبيق ← إدارة التراخيص** قبل مسح الجهاز، وإلا فلن تستطيع تفريغ الخانة من دون جهاز آخر. راجع [الترخيص والتفعيل](https://docs.uavmatrix.com/ar/get-started/license-activation/#unregister-a-device).

## الترقية من UAVcast-Pro 4.x أو 5.x

الإصدار 6 إعادة كتابة كاملة، ولا يستطيع استيراد الإعدادات من 4.x أو 5.x. دوّن إعدادات محطة التحكم الأرضية والكاميرا والمودم، واكتب نظام تشغيل 64 بت جديدًا، ثم ثبّت الإصدار 6.

إذا ظهرت لك الرسالة *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*، فأزل الإصدار القديم أولًا. هذا يحذف الإعدادات القديمة:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## إذا فشل التثبيت

| الرسالة أو العَرَض | الحل |
| --- | --- |
| *No installation candidate for … found!* | نظام التشغيل 32 بت، أو المعمارية غير مدعومة. تحقق بالأمر `uname -m` وأعد كتابة البطاقة بصورة 64 بت. |
| *Not enough free space. … need 500MB* | حرّر مساحة، أو استخدم بطاقة أكبر. |
| *Another process is currently using the system package manager* | يعمل تحديث تلقائي. انتظر بضع دقائق ثم شغّل برنامج التثبيت مرة أخرى. |
| *Another installer is already running* | انتظر حتى ينتهي التثبيت الأول. |
| *Installation completed with errors* مع ✗ حمراء | شغّل برنامج التثبيت مرة أخرى. إذا تكرر الخطأ، أرسل `/opt/uavcast-pro/installer.log` إلى [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| الصفحة لا تُحمَّل | تحقق بالأمر `sudo systemctl status uavcast-web`، وجرّب عنوان IP بدلًا من اسم المضيف، وتأكد من أن لا شيء آخر يستخدم المنفذ 80. |

حلول أخرى: [فشل التثبيت](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/) و[واجهة الويب لا تفتح](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/ar/get-started/installation/
