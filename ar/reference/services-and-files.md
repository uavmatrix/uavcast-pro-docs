# الخدمات والملفات وخيارات برنامج التثبيت

> خدمات systemd التي يثبّتها UAVcast-Pro، ومواقع قاعدة البيانات والسجلات والتسجيلات، وخيارات برنامج التثبيت لاختيار الإصدارات، وأوامر SSH المفيدة.

للعمل على الجهاز عبر SSH: ما الخدمات التي يتكوّن منها UAVcast-Pro، وأين توجد ملفاته، وكيف تثبّت إصدارًا معينًا.

## الخدمات

يعمل UAVcast-Pro كمجموعة من خدمات systemd. تعيد كل خدمة تشغيل نفسها إذا فشلت.

| الخدمة | وظيفتها |
| --- | --- |
| `uavcast-web` | واجهة الويب (Node.js). تستمع على المنفذ 80 ما لم تغيّر **منفذ الخادم**. |
| `uavcast-factory` | واجهة برمجة في الخلفية: الترخيص والمودم وVPN والشبكة والسجلات وتخزين التسجيلات والاتصال بـ Fleet Manager. |
| `mavlink-manager` | وصلة وحدة التحكم في الطيران وموجّه القياس عن بُعد إلى محطات التحكم الأرضية. يبدأ دون انتظار الإنترنت. |
| `uavcast-camera` | التقاط الكاميرا، وترميز H.264، وبث الفيديو عبر UDP. يبدأ دون انتظار الإنترنت. |
| `mediamtx` | خادم الوسائط للمعاينة في المتصفح وRTSP والتسجيلات. |
| `uavcast-ntrip` | عميل NTRIP لتصحيحات RTK. |
| `uavcast-dns` | محدّث DNS الديناميكي. |
| `redis-server` | ناقل الرسائل الداخلي الذي تعتمد عليه الخدمات الأخرى. |
| `zerotier-one`، `tailscaled` | عملاء VPN، يثبّتهما برنامج تثبيت UAVcast-Pro. |

أوامر مفيدة:

```bash
sudo systemctl status uavcast-web            # هل تعمل؟
sudo systemctl restart uavcast-camera        # أعد تشغيل خدمة واحدة
journalctl -u mavlink-manager -f             # تابع سجل الخدمة مباشرةً
journalctl -u uavcast-web --since yesterday  # اقرأ السجل الأخير
```

## الملفات والمجلدات

كل شيء موجود ضمن `/opt/uavcast-pro`.

| المسار | المحتوى |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | قاعدة بيانات الإعدادات (SQLite). انسخها احتياطيًا من **التطبيق ← قاعدة البيانات ← نسخ قاعدة البيانات احتياطيًا**. |
| `/opt/uavcast-pro/logs/` | سجلات الخدمات، تُدوَّر تلقائيًا. نزّلها من **التطبيق ← التسجيل**. |
| `/opt/uavcast-pro/recordings/` | تسجيلات الكاميرا وسجلات القياس عن بُعد على التخزين الداخلي (ما لم تُشِر **موقع التخزين** إلى محرك USB أو مجلد آخر). |
| `/opt/uavcast-pro/missions/` | المهام المحفوظة. |
| `/opt/uavcast-pro/installer.log` | سجل آخر تثبيت. |
| `/etc/systemd/system/uavcast-web.service` | خدمة واجهة الويب، بما في ذلك `SERVER_PORT`. |

## خيارات برنامج التثبيت

برنامج التثبيت أمر واحد. شغّله مرة أخرى في أي وقت لإصلاح التثبيت أو تحديثه.

```bash
# ثبّت أو حدّث إلى أحدث إصدار
curl -fsSL https://install.uavmatrix.com | sudo bash

# اعرض الإصدارات المتاحة لمعمارية هذا الجهاز
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# ثبّت إصدارًا محددًا
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| الخيار | المعنى |
| --- | --- |
| `-l` | عرض الإصدارات المتاحة لهذه المعمارية (arm64 أو amd64). |
| `-b <version>` | تثبيت ذلك الإصدار بدلًا من أحدث إصدار. |

يكتشف برنامج التثبيت المعمارية ونظام التشغيل، ويثبّت حزم النظام وZeroTier وTailscale وحزم الكاميرا، ويضبط منفذ UART في Raspberry Pi، ويعدّ الخدمات ويشغّل واجهة الويب. سجله هو `/opt/uavcast-pro/installer.log`.

يمكنك أيضًا التحديث من واجهة الويب: **التطبيق ← تحديث التطبيق**، واختر إصدارًا في **اختر الإصدار للتحديث**، ثم **التحديث الآن**.

## نقاط التكامل

لا يوفّر UAVcast-Pro واجهة REST عامة. للتكامل معه، استخدم:

- **MAVLink عبر UDP** إلى كل وجهة محطة تحكم أرضية (المنفذ 14550 افتراضيًا)، لأي برنامج يدعم MAVLink.
- **الفيديو** عبر RTP/UDP (المنفذ 5600) أو RTSP من الدرون (المنفذ 8554). راجع [VLC وRTSP](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **الحاقنات** لإرسال قيم أجهزة الاستشعار الخاصة بك إلى تدفق MAVLink عبر HTTP أو UDP أو التسلسلي. راجع [الحاقنات](https://docs.uavmatrix.com/ar/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/ar/reference/services-and-files/
