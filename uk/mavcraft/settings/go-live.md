# Трансляція наживо

> Де знайти ключ трансляції YouTube, куди вставити його в MavCraft GCS і як почати трансляцію з HUD поверх відео. Також Twitch, Facebook, будь-який сервер RTMP і SRT.

**Почати трансляцію** надсилає відео дрона з накладеним HUD просто з MavCraft на YouTube, Twitch, Facebook, ваш власний сервер або приймач трансляції. OBS чи іншу програму не потрібно.

Відкрийте вкладку **Відео** на правому краї та розділ **Почати трансляцію**.

## Трансляція на YouTube

Для YouTube потрібна одна річ: ваш **ключ трансляції**. Він показує YouTube, якому каналу належить відео.

### 1. Скопіюйте ключ трансляції

*Ілюстрація YouTube Studio: 1 кнопка Create у верхньому правому куті з пунктом Go live у меню, 2 пункт Stream у меню зліва, 3 поле Stream key з кнопкою Copy поруч.*

*Ілюстрація Де в YouTube Studio знаходиться ключ трансляції.*

1. У MavCraft натисніть **Відкрити YouTube Studio** в розділі трансляції і увійдіть у свій канал.
2. Натисніть **Створити** у верхньому правому куті, а потім **Почати трансляцію**.
3. Натисніть **Потік** у меню ліворуч. Уперше натисніть **Створити потік** і дайте йому назву.
4. Поруч із **Ключ трансляції** натисніть **Копіювати**.

Адреса потоку на цій сторінці не потрібна. MavCraft уже знає адресу YouTube і надсилає відео в зашифрованому вигляді.

> **Уперше на цьому каналі?**
>
> YouTube може ввімкнути трансляції наживо **до 24 годин**, а канал має бути підтверджений. Зробіть це за день до того, як знадобиться. Див. [Початок роботи з трансляціями наживо](https://support.google.com/youtube/answer/2474026) у довідці YouTube.

### 2. Вставте його в MavCraft і почніть трансляцію

![Розділ Почати трансляцію з п’ятьма нумерованими позначками: Транслювати на встановлено YouTube, поле Ключ трансляції заповнене крапками, Надсилати встановлено Відео + HUD, бітрейт і помаранчева кнопка Почати трансляцію](https://docs.uavmatrix.com/uk/img/mavcraft/settings/golive-youtube.webp)

1. Встановіть **Транслювати на** на **YouTube**.
2. Вставте ключ у **Ключ трансляції** і натисніть **Enter**. Він зберігається в зв’язці ключів цього комп’ютера, тож це потрібно зробити лише раз.
3. Оберіть, що **Надсилати**. **Відео + HUD** є звичайним варіантом.
4. Для першої спроби залиште розмір і бітрейт як є. Див. [Якість зображення](https://docs.uavmatrix.com/uk/mavcraft/settings/go-live/#quality).
5. Натисніть **Почати трансляцію**.

### 3. Перевірте, що ви в ефірі

![Низ розділу Почати трансляцію під час трансляції: кнопка Зупинити трансляцію і рядок із червоною крапкою, Наживо, 1280×720, 30 fps, 4.1 Mbit/s, апаратний кодувальник GPU, звук увімкнено](https://docs.uavmatrix.com/uk/img/mavcraft/settings/golive-live.webp)

Рядок під кнопкою показує **Наживо**, коли YouTube прийняв відео. Це займає кілька секунд.

Червона позначка **НАЖИВО** з часом ефіру лишається у верхньому рядку на кожній сторінці, тож ви ніколи не забудете, що трансляція триває. Натисніть її, щоб повернутися до цих налаштувань.

![Позначка НАЖИВО з часом ефіру у верхньому рядку](data:image/webp;base64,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)

YouTube Studio показує картинку через кілька секунд. Якщо для вашого потоку вимкнено **автозапуск**, також натисніть **Почати трансляцію** в YouTube Studio.

Коли закінчите, натисніть **Зупинити трансляцію** в MavCraft.

> **Спершу протестуйте приватно**
>
> Перед тестом налаштуйте потік у YouTube Studio як **Приватний** або **Доступний за посиланням**. Глядачі бачать усе, що показує HUD.

> **Тримайте ключ трансляції в таємниці**
>
> Будь-хто, хто має ваш ключ, може транслювати на ваш канал. MavCraft ніколи не показує збережений ключ і ніколи не записує його в файли налаштувань чи журнали. Якщо ключ витік, наприклад на знімку екрана, натисніть поруч із ним **Reset** у YouTube Studio і вставте новий ключ у MavCraft.

## Twitch, Facebook та інші сервери RTMP

![Розділ Почати трансляцію: Транслювати на встановлено RTMP, адреса сервера, що починається з rtmps://live.example.com/app, і ключ трансляції у вигляді крапок](https://docs.uavmatrix.com/uk/img/mavcraft/settings/golive-rtmp.webp)

1. Встановіть **Транслювати на** на **RTMP**.
2. Введіть адресу **Сервера** з таблиці нижче.
3. Вставте **Ключ трансляції** і натисніть **Enter**.
4. Натисніть **Почати трансляцію**.

Якщо вам дали одну довгу адресу, де ключ стоїть в кінці, вставте її всю в **Сервер**. MavCraft перенесе ключ у його власне поле.

| Сервіс | Сервер | Де знайти ключ |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL**, що показана поруч із ключем | Live Producer › Streaming software |
| Vimeo, Wowza та інші | Адреса RTMP або RTMPS у налаштуваннях події | Та сама сторінка |
| Ваш власний сервер MediaMTX або nginx-rtmp | `rtmp://192.168.1.10/live` | Будь-яка назва на ваш вибір, наприклад `drone` |

Обирайте адресу, що починається з `rtmps://`, якщо сервіс її пропонує. Тоді відео шифрується дорогою.

## SRT, для командного центру або телемовника

SRT повторно надсилає втрачене відео, тож краще справляється з поганою мережею, ніж RTMP. Використовуйте його, коли цього вимагає приймач.

![Розділ Почати трансляцію з Транслювати на встановлено SRT, сервер 203.0.113.5:9000, ідентифікатор потоку і парольна фраза у вигляді крапок, затримка 200 ms](https://docs.uavmatrix.com/uk/img/mavcraft/settings/golive-srt.webp)

1. Встановіть **Транслювати на** на **SRT**.
2. У полі **Сервер** введіть хост і порт приймача, наприклад `203.0.113.5:9000`.
3. Заповніть **Ідентифікатор потоку** і **Парольну фразу**, якщо вам їх дали. Парольна фраза має від 10 до 79 символів і шифрує потік.
4. Встановіть **Затримку**. Беріть приблизно у чотири рази більше за RTT до приймача, а на поганій мережі ще більше. Гарний початок: 200 ms.
5. Натисніть **Почати трансляцію**.

Можна також вставити всю адресу SRT в **Сервер**. MavCraft заповнить інші поля з неї:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Щоб перевірити з [MediaMTX](https://mediamtx.org/) у вашій мережі, використовуйте сервер `192.168.1.10:8890` та ідентифікатор потоку `publish:drone`. Потім відкрийте `http://192.168.1.10:8888/drone` у браузері, щоб дивитися.

## Якість зображення

| Ваше інтернет-з’єднання | Розмір | Частота кадрів | Бітрейт |
| --- | --- | --- | --- |
| Слабкий 4G, вихідна швидкість близько 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| Звичайний 4G або 5G, вихідна швидкість від 6 Mbit/s | 720p | 30 | 4000 kbit/s (типове значення) |
| Швидкий, вихідна швидкість від 12 Mbit/s | 1080p | 30 | 8000 kbit/s |

Це добрі початкові значення. Ваша вихідна швидкість має бути приблизно в півтора раза більшою за бітрейт, бо з’єднання ніколи не буває сталим. YouTube має власний список [рекомендованих бітрейтів](https://support.google.com/youtube/answer/2853702).

- **Надсилати:** **Відео + HUD** малює прилади на відео. **Лише HUD** надсилає прилади без зображення з камери. **Лише відео** передає власний потік камери як є, тож майже не навантажує процесор.
- **HUD:** **Повний** або **Мінімальний** набір приладів у трансляції. Це не змінює вашого власного екрана.
- **Звук:** надсилає звук основного відео, навіть коли ваші власні динаміки вимкнені. Його можна перемкнути під час трансляції.

Інші налаштування заблоковані під час трансляції. Щоб їх змінити, зупиніть трансляцію.

## Якщо не працює

| Повідомлення | Що робити |
| --- | --- |
| **Очікування відео** | Основне відео ще не відтворюється. Запустіть його в [Відео › Джерело](https://docs.uavmatrix.com/uk/mavcraft/settings/video/#source). |
| **Сервер відхилив трансляцію. Перевірте ключ трансляції** | Скопіюйте ключ ще раз. Переконайтеся, що це ключ для цього каналу і що його не скинули. |
| **Сервер постійно закриває з’єднання** | Ключ неправильний або трансляції наживо ще не увімкнено для каналу. |
| **Не знайдено ім’я сервера** або **Немає зв’язку із сервером** | Перевірте адресу сервера і підключення цього комп’ютера до інтернету. Деякі корпоративні мережі блокують порт 1935 (RTMP). Спробуйте адресу `rtmps://`. |
| **Інтернет-з’єднання не справляється** | Знизьте **Бітрейт**, а потім **Розмір**. |
| **Цей комп’ютер не встигає формувати потік** | Зменште **Розмір** або **Частоту кадрів** чи скористайтеся **Лише відео**. |
| **Приймач не відповідає** (SRT) | Перевірте адресу, а також те, що приймач працює і слухає цей UDP-порт. |
| **Неправильна парольна фраза або її використовує лише один бік** (SRT) | Введіть однакову парольну фразу з обох боків або залиште її порожньою з обох. |
| **Перепідключення** | З’єднання втрачено. MavCraft сам продовжує спроби. |

Коли ви транслюєте [демо](https://docs.uavmatrix.com/uk/mavcraft/connections/#demo), на HUD стоїть позначка **DEMO**, щоб ніхто не прийняв її за справжній політ.

Щоб надіслати картинку програмі у вашій мережі, див. [Вивід HUD](https://docs.uavmatrix.com/uk/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/uk/mavcraft/settings/go-live/
