# فشل التثبيت

> أصلح أخطاء مثبّت UAVcast-Pro مثل No installation candidate found أو failed dependencies: افحص نظام 64 بت والإنترنت والمساحة وسجل المثبّت.

شغّلت `curl -fsSL https://install.uavmatrix.com | sudo bash` فتوقف بخطأ، أو تعلّق، أو انتهى دون واجهة ويب تعمل.

| ما تراه | السبب المرجح | ابدأ من |
| --- | --- | --- |
| No installation candidate for … found! | نظام 32 بت أو بنية غير مدعومة | [الفحص 1](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | لا يوجد إنترنت، أو إعداد apt معطّل | [الفحص 2](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/#check-2) |
| يتعلق لفترة طويلة على Raspberry Pi Zero 2 W | ذاكرة منخفضة وتخزين بطيء | [الفحص 3](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/#check-3) |
| Service failed to start | تعذّر تشغيل أحد المكونات بعد التثبيت | [الفحص 4](https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/#check-4) |

## فحص 1: نظام تشغيل 64 بت

يحتاج UAVcast-Pro الإصدار 6 إلى نظام 64 بت: arm64 أو amd64 (حواسيب x86). على arm64، فإن اللوحات غير Raspberry Pi (مثل Jetson ولوحات ARM الأخرى) تحتاج إلى UAVcast-Pro 6.5.3 أو أحدث؛ والمثبّتات الأقدم تتوقف برسالة *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # يجب أن يطبع arm64 أو amd64
uname -m                    # aarch64 أو x86_64
```

إذا رأيت `armhf` أو `armv7l` أو `i686`، فأنت على نظام 32 بت. اكتب صورة **Raspberry Pi OS (64-bit)** على البطاقة باستخدام Raspberry Pi Imager، ثم أعد التثبيت. الأنظمة المدعومة هي Raspberry Pi OS وDebian وUbuntu؛ انظر [العتاد المدعوم](https://docs.uavmatrix.com/ar/reference/supported-hardware/).

## فحص 2: الإنترنت وapt

يُنزّل المثبّت UAVcast-Pro وحزم النظام، ويثبّت ZeroTier وTailscale.

1. تحقّق من اتصال الإنترنت: `curl -I https://install.uavmatrix.com`.
2. شغّل `sudo apt update` يدويًا، وأصلح أي أخطاء يعرضها، مثل مستودع تابع لطرف ثالث بمفتاح منتهي الصلاحية.
3. شغّل المثبّت مرة أخرى. لا ضرر في تشغيله أكثر من مرة.

## فحص 3: الأجهزة ذات الطاقة المحدودة

على Raspberry Pi Zero 2 W يستغرق التثبيت وقتًا أطول بكثير مما على Raspberry Pi 4 أو 5، ويعرض المثبّت تقديرًا للوقت. دعه يكتمل. استخدم بطاقة SD سريعة ومزوّد طاقة مستقرًا: إعادة تشغيل بسبب انخفاض الجهد أثناء التثبيت تترك تثبيتًا ناقصًا.

## فحص 4: اقرأ سجل المثبّت

يكتب المثبّت كل شيء في `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

انظر إلى أسطر الخطأ الأخيرة. إذا فشل المثبّت قبل أن يتمكن من إنشاء `/opt/uavcast-pro`، فالسجل موجود في `/tmp/uavcast-installer.log`.

## تثبيت إصدار محدد

لعرض الإصدارات المتاحة لبنيتك، أو لتثبيت أحدها:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # عرض الإصدارات
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # تثبيت 6.5.2
```

## ما زال التثبيت يفشل؟

أرسل `/opt/uavcast-pro/installer.log`، وناتج الأمرين `cat /etc/os-release` و`dpkg --print-architecture`، واسم طراز لوحتك إلى **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

ذات صلة: [تثبيت UAVcast-Pro](https://docs.uavmatrix.com/ar/get-started/installation/)

Source: https://docs.uavmatrix.com/ar/troubleshooting/installation-fails/
