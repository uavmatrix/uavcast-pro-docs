# واجهة الويب لا تفتح

> لا يمكن فتح UAVcast-Pro على http://device-ip بعد التثبيت؟ اعثر على العنوان الصحيح وافحص خدمة uavcast-web والمنفذ الخاص بالخادم والمنفذ 80.

انتهى المثبّت، لكن `http://<device-ip>/` ينتهي وقته، أو يرفض الاتصال، أو يعرض صفحة برنامج آخر.

| ما تراه | السبب المرجح | ابدأ من |
| --- | --- | --- |
| انتهاء المهلة، أو لا تُحمَّل الصفحة أبدًا | عنوان خاطئ، أو أن حاسوبك على شبكة أخرى | [الفحص 1](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/#check-1) |
| رُفض الاتصال | خدمة الويب لا تعمل | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/#check-2) |
| صفحة ويب أخرى، مثل nginx أو Apache | شيء آخر يستخدم المنفذ 80 | [الفحص 3](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/#check-3) |
| كان يعمل من قبل، وتوقف بعد تغيير في الإعدادات | تم تغيير منفذ الخادم | [الفحص 4](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/#check-4) |
| تُحمَّل الصفحة، لكن كل صفحة تقفز إلى التطبيق | لا يوجد ترخيص نشط بعد | [الفحص 5](https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/#check-5) |

## الفحص 1: استخدم العنوان الصحيح

تعمل واجهة الويب على **المنفذ 80** افتراضيًا، لذا العنوان هو `http://<device-ip>/` فقط.

1. اعثر على عنوان الجهاز. يطبعه المثبّت في نهاية التثبيت. وعلى الجهاز يمكنك أيضًا تنفيذ `hostname -I`.
2. على Raspberry Pi باسم المضيف الافتراضي، جرّب `http://raspberrypi.local/`.
3. استخدم `http://` وليس `https://`. واجهة الويب لا تقدّم HTTPS.
4. تأكد من أن حاسوبك على الشبكة نفسها التي عليها الجهاز، أو على VPN نفسها. عبر 4G يجب أن تستخدم عنوان VPN للدرون.

## الفحص 2: هل خدمة الويب تعمل؟

نفّذ على الجهاز:

```bash
sudo systemctl status uavcast-web
```

يجب أن تكون الحالة **active (running)**. إذا لم تكن كذلك، فشغّلها واقرأ سبب توقفها:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

تحتاج واجهة الويب إلى الخدمات الخلفية أيضًا. افحصها بالطريقة نفسها: `uavcast-factory` و`mavlink-manager` و`uavcast-camera` و`redis-server`. القائمة الكاملة في [الخدمات والملفات](https://docs.uavmatrix.com/ar/reference/services-and-files/).

## الفحص 3: المنفذ 80 مستخدم

إذا كان خادم ويب آخر مثبتًا على الجهاز، فقد يحجز المنفذ 80. اعرف من يستمع إليه:

```bash
sudo ss -ltnp | grep ':80 '
```

أوقف الخادم الآخر وعطّله (مثلًا `sudo systemctl disable --now nginx`)، ثم أعد تشغيل `uavcast-web`.

## الفحص 4: تغيّر منفذ الخادم

**التطبيق ← الإعدادات ← منفذ الخادم** ينقل واجهة الويب إلى منفذ آخر، ويصبح العنوان `http://<device-ip>:<port>/`. إذا لم تتذكر المنفذ، فاقرأه على الجهاز:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## الفحص 5: كل صفحة تذهب إلى التطبيق

هذا متوقع حتى يصبح ترخيص نشط على الجهاز. فعّله تحت **التطبيق ← إدارة التراخيص**. إذا فشل ذلك، فانظر [تعذّر تفعيل الترخيص](https://docs.uavmatrix.com/ar/troubleshooting/license-activation-failed/).

## الفحص 6: لم ينتهِ المثبّت

إذا لم تكن `uavcast-web` موجودة (`Unit uavcast-web.service could not be found`)، فقد توقف التثبيت مبكرًا. انظر [فشل التثبيت](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/).

## ما زال لا يعمل؟

أرسل ناتج `systemctl status uavcast-web` و`journalctl -u uavcast-web --since yesterday`، إضافة إلى `/opt/uavcast-pro/installer.log`، إلى **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

ذات صلة: [تثبيت UAVcast-Pro](https://docs.uavmatrix.com/ar/get-started/installation/) · [إعدادات التطبيق](https://docs.uavmatrix.com/ar/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ar/troubleshooting/web-interface-wont-open/
