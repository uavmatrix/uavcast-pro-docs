# Посилання для спільного перегляду і конфіденційність

> Як працює посилання для спільного перегляду MavCraft GCS: наскрізне шифрування на вашому комп’ютері, ретранслятор UAVmatrix на view.uavmatrix.com, який не може читати ваші дані, перегляд лише для читання, строк дії посилання і точно, що зберігається, а що ні (GDPR).

Панель **Поділитися** створює приватне веб-посилання на вашу карту і вибрані апарати. Той, кому ви надішлете посилання, може дивитися наживо в браузері на телефоні чи комп’ютері, нічого не встановлюючи. Глядачі нічим не можуть керувати.

Ця сторінка пояснює, як працює посилання, хто керує сервером, через який воно проходить, і що саме зберігається, а що ні.

## Створення посилання

Відкрийте вкладку **Поділитися** на правому краї вкладки Політ і виберіть:

- **Назва:** показується вгорі сторінки.
- **Апарати:** усі апарати, включно з тими, що підключаться пізніше, або лише вибрані.
- **Що ділитися:** позиція і траєкторія, висота і швидкість, стан, місія і геозона, відео та позиція дому. Позиція дому типово вимкнена. Усе, що ви не ввімкнули, ніколи не надсилається.
- **Якість відео:** Авто, Низька, Середня або Висока.
- **Посилання завершується через:** 1, 4, 8 або 24 години. Під час спільного доступу можна додати годину, але разом не більше 24 годин.
- **Глядачів одночасно:** типово 25, найбільше 100.
- **Продовжувати спільний доступ після перезапуску MavCraft:** посилання зберігається у зв’язці ключів вашого комп’ютера і повертається, коли MavCraft запускається знову. Без цієї опції посилання завершується приблизно через 10 хвилин після закриття MavCraft. З нею приблизно через 1 годину.

Натисніть **Почати спільний доступ**, потім скопіюйте посилання або покажіть його QR-код. **Припинити спільний доступ** одразу завершує посилання для всіх.

## Як це працює

![MavCraft шифрує вигляд на вашому комп’ютері і надсилає закриті дані на ретранслятор UAVmatrix view.uavmatrix.com. Ретранслятор передає їх браузерам, які відкривають посилання. Ключ передається лише в посиланні, яке ви надсилаєте самі.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft створює секрет** на вашому комп’ютері: 22 випадкові символи. З нього MavCraft виводить дві речі: **ідентифікатор каналу**, який каже ретранслятору, яке це посилання, і **ключ AES-256-GCM**, який замикає дані.
2. **MavCraft шифрує все на вашому комп’ютері:** апарати, місію, геозони і відео, перш ніж що-небудь покине комп’ютер.
3. **Закриті дані надходять на ретранслятор UAVmatrix** за адресою `view.uavmatrix.com`, який передає їх усім, хто дивиться це посилання. Ретранслятор має лише ідентифікатор каналу. Ключа в нього немає, тому він не може читати позиції, назви, відео чи будь-що інше, чим ви ділитеся.
4. **Посилання ви надсилаєте самі** в чаті, електронною поштою або QR-кодом. Воно має вигляд `https://view.uavmatrix.com/#…`. Ключ міститься в частині після `#`. Браузери ніколи не надсилають цю частину на сервер, тож ключ не доходить до ретранслятора, Cloudflare чи когось іншого посередині.
5. **Браузер відкриває дані** ключем із посилання і показує карту, апарати та відео.

### Лише перегляд

Браузер глядача може надіслати лише одне: сигнал підтримки з’єднання. Через посилання для спільного перегляду не можна надсилати команди, змінювати налаштування або звертатися до апарата. Сам MavCraft лише чує, скільки людей дивиться, і коли посилання завершується.

### Завершення посилань

Посилання завершується, коли ви натискаєте **Припинити спільний доступ**, коли минає його строк (не більше 24 годин) або коли MavCraft відсутній 10 хвилин (1 година з **Продовжувати спільний доступ після перезапуску MavCraft**). Після цього сторінка повідомляє, що посилання завершилося. Завершене посилання не можна відкрити знову і ніхто не може його відновити, тож щоб поділитися знову, створіть нове.

### Хто керує ретранслятором

Ретранслятор керує **UAVmatrix**, яким управляє **Kodea Solutions Egeland ENK** (Норвегія, орг. номер 911 782 162). Він працює на сервері, орендованому у **Hetzner Online GmbH**, а перед ним стоїть **Cloudflare** для захисту від атак. Cloudflare і Hetzner бачать лише зашифровані дані спільного доступу, так само як і ретранслятор.

Ретранслятор є частиною сервісу UAVmatrix. Сам MavCraft безплатний і має відкритий код, а код шифрування є у публічному [репозиторії MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Конфіденційність і GDPR

Посилання для спільного перегляду ми побудували так, щоб ми **не могли бачити, чим ви ділитеся**. Ми не зберігаємо жодних персональних даних ні про того, хто ділиться, ні про глядачів. Щоб запустити сервіс і захистити його від зловживань, ретранслятор усе ж обробляє невелику кількість технічних даних, які тут перелічено повністю.

### Чого ретранслятор не бачить

- Позиції апаратів, траєкторії, висоти, назви, місії, геозони, позицію дому або відео. Вони зашифровані ключем, якого ми ніколи не маємо.
- Ключ посилання або посилання повністю.
- Назву спільного доступу.

### Що ретранслятор зберігає, поки посилання відкрите

- **Ідентифікатор каналу** кожного відкритого посилання, хеш секретного маркера, який MavCraft використовує для керування ним, момент створення, момент завершення і ліміт глядачів. Це зберігається на диску сервера (`shares.json`) лише для того, щоб відкриті посилання працювали після перезапуску ретранслятора. Там немає ключа і нічого про вас. Після завершення посилання запис видаляється.
- **Ідентифікатор завершеного посилання** до 25 годин після завершення, щоб ніхто не міг створити нове посилання з тим самим ідентифікатором. Потім його видаляють.
- **Найновіший зашифрований кадр** кожного виду (апарати, місія, траєкторії), лише в пам’яті, щоб той, хто відкриває посилання, одразу бачив карту. Він досі зашифрований і зникає, коли посилання завершується.
- **IP-адреси, лише в пам’яті,** щоб обмежувати, скільки посилань одна адреса може створити за годину і скільки переглядів вона може мати відкритими. Їх ніколи не записують на диск або в журнали, і вони забуваються, коли перегляд закривається або минає година.

### Анонімні лічильники використання

Ретранслятор веде **лічильники за день** без жодних даних, що ідентифікують людину, посилання чи IP-адресу. Вони допомагають нам бачити, чи користуються функцією і чи вона добре працює:

- Створені посилання, переглянуті посилання, кількість відкриттів посилання, найбільша кількість глядачів одночасно і тривалість посилань.
- Як завершилися посилання (зупинено, минув строк або MavCraft відсутній).
- Версія MavCraft і операційна система відправника (наприклад `0.2.30`, `windows`).
- **Країна** відправника і кожного глядача двома літерами (наприклад `NO`). Вона береться із заголовка країни Cloudflare. Сама IP-адреса не зберігається.
- **Тип пристрою** глядача (телефон, планшет або комп’ютер) і **браузер** (Chrome, Edge, Safari, Firefox або інший), що визначаються з User-Agent браузера. Сам User-Agent не зберігається.
- Чи було відео спільним і переглянутим і скільки зашифрованих даних передано.

Ці лічильники зберігаються **400 днів**, потім видаляються. Оскільки це лише загальні суми за день, їх неможливо простежити до вас чи до посилання.

### Чого не зберігаємо

- **Журналів доступу немає.** Журнал доступу веб-сервера вимкнено для `view.uavmatrix.com`.
- **Немає cookie і скриптів відстеження** на сторінці глядача. Вона лише запам’ятовує ваш вибір світлої або темної карти у вашому браузері (локальне сховище).
- **Облікового запису немає.** Щоб поділитися або дивитися, входити не потрібно.

### Інші залучені сервіси

- **Cloudflare** обробляє з’єднання з `view.uavmatrix.com` і бачить IP-адресу відвідувача, як і будь-який сайт за Cloudflare. Він бачить лише зашифровані дані спільного доступу. Див. [політику конфіденційності Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Плитки карти** на сторінці глядача завантажуються з [OpenFreeMap](https://openfreemap.org/) безпосередньо браузером глядача. Як і будь-який картографічний сервіс, він бачить IP-адресу глядача і ту ділянку карти, яку показано.

### Ваші права

Правова підстава для технічних даних вище: наш законний інтерес у підтриманні працюючого і безпечного сервісу (стаття 6(1)(f) GDPR). Оскільки ми не зберігаємо персональних даних про відправників чи глядачів, зазвичай немає нічого, що ми могли б знайти, виправити або видалити щодо вас. Якщо маєте питання, напишіть нам на [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) або прочитайте [політику конфіденційності UAVmatrix](https://uavmatrix.com/privacy-policy).

### Зберігайте посилання в таємниці

Кожен, хто має посилання, може дивитися до його завершення, тож ділітьтеся ним лише з людьми, яким довіряєте. Якщо посилання потрапило не тій людині, натисніть **Припинити спільний доступ** і створіть нове.

Source: https://docs.uavmatrix.com/uk/mavcraft/share/
