# Ссылка трансляции и приватность

> Как работает ссылка трансляции MavCraft GCS: сквозное шифрование на вашем компьютере, ретранслятор UAVmatrix на view.uavmatrix.com, который не может читать ваши данные, просмотр без управления, срок действия ссылки и точный перечень того, что хранится, а что нет (GDPR).

Панель **Поделиться** создаёт приватную веб-ссылку на вашу карту и выбранные аппараты. Тот, кому вы отправите ссылку, может смотреть трансляцию онлайн в браузере на телефоне или компьютере, ничего не устанавливая. Зрители ничем не могут управлять.

На этой странице объясняется, как работает ссылка, кто управляет сервером, через который она проходит, и что именно хранится, а что нет.

## Создать ссылку

Откройте вкладку **Поделиться** на правом краю экрана «Полёт» и выберите:

- **Заголовок:** показывается вверху страницы.
- **Аппараты:** все аппараты, включая подключённые позже, или только выбранные.
- **Что передавать:** положение и трек, высота и скорость, состояние, миссия и геозона, видео и положение дома. Дом по умолчанию выключен. Всё, что вы не включили, никогда не отправляется.
- **Качество видео:** Авто, Низкое, Среднее или Высокое.
- **Ссылка действует:** 1, 4, 8 или 24 часа. Можно добавить час во время трансляции, но не больше 24 часов всего.
- **Одновременно смотрят:** по умолчанию 25, не больше 100.
- **Продолжать трансляцию после перезапуска MavCraft:** ссылка хранится в связке ключей вашего компьютера и возвращается, когда MavCraft снова запускается. Без этого ссылка заканчивается примерно через 10 минут после закрытия MavCraft, а с этим параметром примерно через час.

Нажмите **Начать трансляцию**, затем скопируйте ссылку или покажите её QR-код. **Остановить трансляцию** сразу прекращает действие ссылки для всех.

## Как это работает

![MavCraft шифрует вид на вашем компьютере и отправляет зашифрованные данные на ретранслятор UAVmatrix view.uavmatrix.com. Ретранслятор передаёт их браузерам, которые открывают ссылку. Ключ передаётся только внутри ссылки, которую вы отправляете сами.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft создаёт секрет** на вашем компьютере: 22 случайных символа. Из него MavCraft выводит две вещи: **ID канала**, который говорит ретранслятору, к какой ссылке это относится, и ключ **AES-256-GCM**, который шифрует данные.
2. **MavCraft шифрует всё на вашем компьютере**: аппараты, миссию, геозоны и видео, прежде чем что-либо покинет компьютер.
3. **Зашифрованные данные уходят на ретранслятор UAVmatrix** по адресу `view.uavmatrix.com`, который передаёт их всем, кто смотрит эту ссылку. Ретранслятор знает только ID канала. Ключа у него нет, поэтому он не может прочитать позиции, названия, видео или что-либо ещё из того, чем вы делитесь.
4. **Вы отправляете ссылку сами**: в чате, по электронной почте или QR-кодом. Она выглядит как `https://view.uavmatrix.com/#…`. Ключ находится в части после `#`. Браузеры никогда не отправляют эту часть на сервер, поэтому ключ не попадает к ретранслятору, Cloudflare или кому-либо ещё по пути.
5. **Браузер расшифровывает данные** ключом из ссылки и показывает карту, аппараты и видео.

### Только просмотр

Браузер зрителя может отправить только одно: сигнал «я на связи». Через ссылку трансляции нельзя отправить команды, изменить настройки или связаться с аппаратом. Сам MavCraft слышит только, сколько людей смотрят и когда ссылка заканчивается.

### Окончание ссылки

Ссылка заканчивается, когда вы нажимаете **Остановить трансляцию**, когда истекает её срок (не более 24 часов) или когда MavCraft не работает 10 минут (1 час при **Продолжать трансляцию после перезапуска MavCraft**). После этого страница сообщает, что ссылка закончилась. Закончившуюся ссылку никто не может открыть или восстановить, поэтому создайте новую, если хотите снова поделиться.

### Кто управляет ретранслятором

Ретранслятор управляется **UAVmatrix**, которым владеет **Kodea Solutions Egeland ENK** (Норвегия, орг. номер 911 782 162). Он работает на сервере, арендованном у **Hetzner Online GmbH**, а перед ним стоит **Cloudflare** для защиты от атак. Cloudflare и Hetzner видят только зашифрованные данные трансляции, так же как и ретранслятор.

Ретранслятор входит в сервис UAVmatrix. Сам MavCraft бесплатен и имеет открытый исходный код, а код шифрования находится в публичном [репозитории MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Приватность и GDPR

Мы сделали ссылку трансляции так, что **мы не можем видеть, чем вы делитесь**. Мы не храним персональных данных ни об отправителе, ни о зрителях. Чтобы работать и защищать сервис от злоупотреблений, ретранслятор обрабатывает небольшой объём технических данных, которые перечислены здесь полностью.

### Что ретранслятор не видит

- Позиции аппаратов, треки, высоты, названия, миссии, геозоны, положение дома или видео. Они зашифрованы ключом, которого у нас нет.
- Ключ ссылки или полную ссылку.
- Заголовок трансляции.

### Что ретранслятор хранит, пока ссылка открыта

- **ID канала** каждой открытой ссылки, хэш секретного токена, которым MavCraft управляет ссылкой, время создания, время окончания и лимит зрителей. Это сохраняется на диск сервера (`shares.json`) только для того, чтобы открытые ссылки продолжали работать после перезапуска ретранслятора. Там нет ключа и ничего о вас. Запись удаляется, когда ссылка заканчивается.
- **ID закончившейся ссылки** на срок до 25 часов после окончания, чтобы никто не мог создать новую ссылку с тем же ID. Затем он удаляется.
- **Самый новый зашифрованный кадр** каждого вида (аппараты, миссия, треки), только в памяти, чтобы тот, кто открывает ссылку, сразу видел карту. Он по-прежнему зашифрован и исчезает, когда ссылка заканчивается.
- **IP-адреса, только в памяти,** чтобы ограничить, сколько ссылок один адрес может создать за час и сколько просмотров один адрес может держать открытыми. Их никогда не записывают на диск или в журналы, и они забываются, когда просмотр закрыт или проходит час.

### Анонимная статистика использования

Ретранслятор ведёт **счётчики по дням**, без данных, которые определяют человека, ссылку или IP-адрес. Они помогают понять, используется ли функция и хорошо ли она работает:

- Созданные ссылки, просмотренные ссылки, количество открытий ссылок, наибольшее число смотрящих одновременно и продолжительность ссылок.
- Как ссылки заканчивались (остановлены, истекли или MavCraft был закрыт).
- Версия MavCraft и операционная система отправителя (например `0.2.30`, `windows`).
- **Страна** отправителя и каждого зрителя двумя буквами (например `NO`). Она берётся из заголовка страны Cloudflare. Сам IP-адрес не сохраняется.
- **Тип устройства** зрителя (телефон, планшет или компьютер) и **браузер** (Chrome, Edge, Safari, Firefox или другой), определённые по User-Agent браузера. Сам User-Agent не сохраняется.
- Передавалось и смотрелось ли видео и сколько зашифрованных данных было передано.

Эти счётчики хранятся **400 дней**, затем удаляются. Поскольку это только суммы за день, их нельзя связать ни с вами, ни со ссылкой.

### Что не сохраняется

- **Журналов доступа нет.** Журналирование веб-сервера для `view.uavmatrix.com` отключено.
- **Нет cookies и скриптов отслеживания** на странице зрителя. Она запоминает только ваш выбор светлой или тёмной карты в браузере (локальное хранилище).
- **Нет учётной записи.** Чтобы поделиться трансляцией или смотреть её, не нужно входить.

### Другие сервисы

- **Cloudflare** обрабатывает соединение с `view.uavmatrix.com` и видит IP-адрес посетителя, как и любой сайт за Cloudflare. Он видит только зашифрованные данные трансляции. См. [политику конфиденциальности Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Плитки карты** на странице зрителя загружаются с [OpenFreeMap](https://openfreemap.org/) напрямую браузером зрителя. Как и любой картографический сервис, он видит IP-адрес зрителя и область карты, которую тот смотрит.

### Ваши права

Правовая основа для технических данных выше это наш законный интерес к работе надёжного и безопасного сервиса (статья 6(1)(f) GDPR). Поскольку мы не храним персональные данные отправителей и зрителей, обычно нет ничего, что мы могли бы найти, исправить или удалить о вас. Если у вас есть вопросы, напишите нам на [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) или прочитайте [политику конфиденциальности UAVmatrix](https://uavmatrix.com/privacy-policy).

### Держите ссылку в тайне

Любой, у кого есть ссылка, может смотреть трансляцию до её окончания, поэтому передавайте её только тем, кому доверяете. Если ссылка попала не тому человеку, нажмите **Остановить трансляцию** и создайте новую.

Source: https://docs.uavmatrix.com/ru/mavcraft/share/
