# Прямой эфир

> Где взять ключ трансляции YouTube, куда вставить его в MavCraft GCS и как начать трансляцию с HUD поверх видео. Также Twitch, Facebook, любой сервер RTMP и SRT.

**Прямой эфир** отправляет видео с дрона, с HUD поверх изображения, прямо из MavCraft на YouTube, Twitch, Facebook, ваш собственный сервер или приёмник трансляции. OBS или другая программа не нужны.

Откройте вкладку **Видео** на правом краю и перейдите в раздел **Прямой эфир**.

## Трансляция на YouTube

Для YouTube нужна только одна вещь: **ключ трансляции**. По нему YouTube понимает, к какому каналу относится видео.

### 1. Скопируйте ключ трансляции

*Иллюстрация YouTube Studio: 1 кнопка Create справа вверху и пункт Go live в её меню, 2 пункт Stream в меню слева, 3 поле Stream key с кнопкой Copy рядом.*

*Иллюстрация Где находится ключ трансляции в YouTube Studio.*

1. В MavCraft нажмите **Открыть YouTube Studio** в разделе «Прямой эфир» и войдите в свой канал.
2. Нажмите **Создать** в правом верхнем углу, затем **Прямой эфир**.
3. Нажмите **Трансляция** в меню слева. В первый раз нажмите **Создать трансляцию** и укажите название.
4. Рядом с **Ключом трансляции** нажмите **Копировать**.

Адрес трансляции на этой странице не нужен. MavCraft уже знает адрес YouTube и отправляет видео в зашифрованном виде.

> **Первый раз на этом канале?**
>
> YouTube может включить трансляции в прямом эфире **до 24 часов**, и канал нужно подтвердить. Сделайте это за день до того, как понадобится эфир. См. [Начало работы с трансляциями в прямом эфире](https://support.google.com/youtube/answer/2474026) в справке YouTube.

### 2. Вставьте ключ в MavCraft и начните трансляцию

![Раздел «Прямой эфир» с пятью номерами: «Передавать на» со значением YouTube, поле «Ключ трансляции» с точками, «Передавать» со значением «Видео + HUD», битрейт и оранжевая кнопка «Начать трансляцию»](https://docs.uavmatrix.com/ru/img/mavcraft/settings/golive-youtube.webp)

1. Установите **Передавать на**: **YouTube**.
2. Вставьте ключ в поле **Ключ трансляции** и нажмите **Enter**. Ключ сохраняется в связке ключей этого компьютера, поэтому делать это нужно только один раз.
3. Выберите, что **Передавать**. Обычно выбирают **Видео + HUD**.
4. Для первой попытки оставьте размер и битрейт как есть. См. [Качество изображения](https://docs.uavmatrix.com/ru/mavcraft/settings/go-live/#quality).
5. Нажмите **Начать трансляцию**.

### 3. Проверьте, что вы в эфире

![Нижняя часть раздела «Прямой эфир» во время трансляции: кнопка «Остановить трансляцию» и строка с красной точкой, «В эфире», 1280×720, 30 кадр/с, 4,1 Мбит/с, аппаратный кодировщик GPU, звук включён](https://docs.uavmatrix.com/ru/img/mavcraft/settings/golive-live.webp)

Строка под кнопкой показывает **В эфире**, когда YouTube принял видео. Обычно это занимает несколько секунд.

В верхней панели на каждой странице остаётся красная метка **В ЭФИРЕ** с временем эфира, поэтому вы не забудете, что трансляция идёт. Нажмите на неё, чтобы вернуться к этим настройкам.

![Метка В ЭФИРЕ с временем эфира в верхней панели](data:image/webp;base64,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)

YouTube Studio покажет картинку через несколько секунд. Если для вашей трансляции выключен **автозапуск**, нажмите также **Прямой эфир** в YouTube Studio.

Когда закончите, нажмите **Остановить трансляцию** в MavCraft.

> **Сначала проверьте в режиме «Только для меня»**
>
> Перед тестом в YouTube Studio установите для трансляции доступ **Личный** или **По ссылке**. Зрители видят всё, что показывает HUD.

> **Храните ключ трансляции в тайне**
>
> Любой, у кого есть ваш ключ, может вести трансляцию на ваш канал. MavCraft никогда не показывает сохранённый ключ, и он не записывается в файлы настроек или журналы. Если ключ попал в чужие руки, например на скриншоте, нажмите **Сбросить** рядом с ним в YouTube Studio и вставьте новый ключ в MavCraft.

## Twitch, Facebook и другие серверы RTMP

![Раздел «Прямой эфир» с «Передавать на» со значением RTMP, адресом сервера, который начинается с rtmps://live.example.com/app, и ключом трансляции в виде точек](https://docs.uavmatrix.com/ru/img/mavcraft/settings/golive-rtmp.webp)

1. Установите **Передавать на**: **RTMP**.
2. Введите адрес в поле **Сервер** из таблицы ниже.
3. Вставьте **Ключ трансляции** и нажмите **Enter**.
4. Нажмите **Начать трансляцию**.

Если вам дали один длинный адрес с ключом в конце, вставьте весь адрес в поле **Сервер**. MavCraft перенесёт ключ в отдельное поле.

| Сервис | Сервер | Где взять ключ |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL**, который показан рядом с ключом | Live Producer › Streaming software |
| Vimeo, Wowza и другие | Адрес RTMP или RTMPS в настройках события | Та же страница |
| Свой сервер MediaMTX или nginx-rtmp | `rtmp://192.168.1.10/live` | Любое имя, например `drone` |

Если сервис предлагает адрес, который начинается с `rtmps://`, выбирайте его. Тогда видео шифруется по пути.

## SRT, для командного центра или вещателя

SRT повторно запрашивает потерянные фрагменты видео, поэтому лучше справляется со слабой сетью, чем RTMP. Используйте его, если этого просит приёмник.

![Раздел «Прямой эфир» с «Передавать на» со значением SRT: сервер 203.0.113.5:9000, ID потока и ключевая фраза в виде точек и задержка 200 мс](https://docs.uavmatrix.com/ru/img/mavcraft/settings/golive-srt.webp)

1. Установите **Передавать на**: **SRT**.
2. В поле **Сервер** введите хост и порт приёмника, например `203.0.113.5:9000`.
3. Заполните **ID потока** и **Ключевую фразу**, если вам их дали. Ключевая фраза должна содержать от 10 до 79 символов и шифрует трансляцию.
4. Установите **Задержку**. Возьмите примерно в четыре раза больше времени прохождения сигнала до приёмника (RTT), а при слабой сети ещё больше. Хорошее начало: 200 мс.
5. Нажмите **Начать трансляцию**.

Вы также можете вставить в поле **Сервер** весь адрес SRT. MavCraft заполнит из него остальные поля:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Чтобы проверить работу с [MediaMTX](https://mediamtx.org/) в своей сети, укажите сервер `192.168.1.10:8890` и ID потока `publish:drone`. Затем откройте `http://192.168.1.10:8888/drone` в браузере, чтобы смотреть трансляцию.

## Качество изображения

| Ваше интернет-соединение | Размер | Частота кадров | Битрейт |
| --- | --- | --- | --- |
| Слабый 4G, около 3 Мбит/с на отдачу | 480p | 25 | 1500 кбит/с |
| Обычный 4G или 5G, 6 Мбит/с на отдачу и выше | 720p | 30 | 4000 кбит/с (по умолчанию) |
| Быстрое, 12 Мбит/с на отдачу и выше | 1080p | 30 | 8000 кбит/с |

Это хорошие стартовые значения. Скорость отдачи должна быть примерно в полтора раза больше битрейта, потому что соединение никогда не бывает стабильным. У YouTube есть свой список [рекомендуемых битрейтов](https://support.google.com/youtube/answer/2853702).

- **Передавать:** **Видео + HUD** выводит приборы поверх видео. **Только HUD** передаёт приборы без изображения с камеры. **Только видео** передаёт поток самой камеры без изменений, при этом почти не нагружает процессор.
- **HUD:** **Полный** или **Минимальный** набор приборов в трансляции. На ваш экран это не влияет.
- **Звук:** передаёт звук основного видео, даже если ваши динамики выключены. Переключать можно во время эфира.

Остальные настройки заблокированы, пока идёт эфир. Остановите трансляцию, чтобы их изменить.

## Если не работает

| Сообщение | Что делать |
| --- | --- |
| **Ожидание видео…** | Основное видео ещё не воспроизводится. Запустите его в разделе [Видео › Источник](https://docs.uavmatrix.com/ru/mavcraft/settings/video/#source). |
| **Сервер отклонил трансляцию. Проверьте ключ трансляции** | Скопируйте ключ ещё раз. Убедитесь, что это ключ именно этого канала и что его не сбрасывали. |
| **Сервер постоянно разрывает соединение** | Ключ неверный или для канала ещё не включены трансляции в прямом эфире. |
| **Имя сервера не найдено** или **Не удаётся связаться с сервером** | Проверьте адрес сервера и подключение к интернету на этом компьютере. Некоторые корпоративные сети блокируют порт 1935 (RTMP). Попробуйте адрес `rtmps://`. |
| **Интернет-соединение не справляется** | Уменьшите **Битрейт**, затем **Размер**. |
| **Этот компьютер не успевает кодировать трансляцию** | Уменьшите **Размер** или **Частоту кадров** либо выберите **Только видео**. |
| **Приёмник не отвечает** (SRT) | Проверьте адрес и то, что приёмник запущен и слушает этот порт UDP. |
| **Неверная ключевая фраза или она задана только с одной стороны** (SRT) | Введите одну и ту же ключевую фразу с обеих сторон или оставьте поле пустым с обеих сторон. |
| **Переподключение** | Соединение прервалось. MavCraft продолжает попытки самостоятельно. |

Когда вы ведёте трансляцию в [демо-режиме](https://docs.uavmatrix.com/ru/mavcraft/connections/#demo), на HUD стоит отметка **DEMO**, поэтому никто не примет её за реальный полёт.

Чтобы вывести картинку в программу в вашей сети, см. [Вывод HUD](https://docs.uavmatrix.com/ru/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/ru/mavcraft/settings/go-live/
