# Излъчване на живо

> Къде се намира ключът ви за поток в YouTube, къде да го поставите в MavCraft GCS и как да започнете излъчване на живо с HUD върху видеото. Също Twitch, Facebook, всеки RTMP сървър и SRT.

**Излъчването на живо** изпраща видеото на дрона, с HUD върху него, директно от MavCraft към YouTube, Twitch, Facebook, ваш собствен сървър или приемник за предаване. Не ви трябва OBS или друга програма.

Отворете раздела **Видео** от дясната страна и отворете секцията **Излъчване на живо**.

## Излъчване към YouTube

От YouTube ви трябва едно нещо: вашият **ключ за поток**. Той казва на YouTube към кой канал принадлежи видеото.

### 1. Копирайте ключа за поток

*Илюстрация на YouTube Studio: 1 бутонът Create горе вдясно с Go live в менюто, 2 Stream в менюто вляво, 3 полето Stream key с бутон Copy до него.*

*Илюстрация Къде се намира ключът за поток в YouTube Studio.*

1. В MavCraft щракнете върху **Отваряне на YouTube Studio** в секцията **Излъчване на живо** и влезте в канала си.
2. Щракнете върху **Създаване** горе вдясно, после върху **Излъчване на живо**.
3. Щракнете върху **Поток** в менюто отляво. За първи път щракнете върху **Създаване на поток** и му дайте заглавие.
4. До **Ключ за поток** щракнете върху **Копиране**.

Адресът на потока на тази страница не ви трябва. MavCraft вече знае адреса на YouTube и изпраща видеото шифровано.

> **За първи път с този канал?**
>
> YouTube може да отнеме **до 24 часа**, за да включи излъчването на живо, а каналът трябва да е потвърден. Направете това ден преди да ви трябва. Вижте [Начало на излъчване на живо](https://support.google.com/youtube/answer/2474026) в помощта на YouTube.

### 2. Поставете го в MavCraft и започнете излъчване

![Секцията Излъчване на живо с пет номерирани места: Излъчване към зададено на YouTube, полето Ключ за поток, попълнено с точки, Изпращане зададено на Видео + HUD, битрейтът и оранжевият бутон Излъчване на живо](https://docs.uavmatrix.com/bg/img/mavcraft/settings/golive-youtube.webp)

1. Задайте **Излъчване към** на **YouTube**.
2. Поставете ключа в **Ключ за поток** и натиснете **Enter**. Той се запазва в хранилището за ключове на този компютър, така че това правите само веднъж.
3. Изберете в **Изпращане** какво да се праща. **Видео + HUD** е най-обичайният избор.
4. За първия опит оставете размера и битрейта, както са. Вижте [Качество на картината](https://docs.uavmatrix.com/bg/mavcraft/settings/go-live/#quality).
5. Щракнете върху **Излъчване на живо**.

### 3. Проверете, че излъчвате

![Долната част на секцията Излъчване на живо по време на излъчване: бутон Спиране на излъчването и ред с червена точка, На живо, 1280×720, 30 fps, 4.1 Mbit/s, GPU кодер, звук включен](https://docs.uavmatrix.com/bg/img/mavcraft/settings/golive-live.webp)

Редът под бутона показва **На живо**, когато YouTube е приел видеото. Това отнема няколко секунди.

Червеният чип **НА ЖИВО** с времето в ефир остава в горната лента на всяка страница, така че никога не забравяте, че излъчването е включено. Щракнете върху него, за да се върнете към тези настройки.

![Чипът НА ЖИВО с времето в ефир в горната лента](data:image/webp;base64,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)

YouTube Studio показва картината след няколко секунди. Ако **автоматичен старт** е изключен за вашия поток, натиснете и **Излъчване на живо** в YouTube Studio.

Щракнете върху **Спиране на излъчването** в MavCraft, когато приключите.

> **Първо пробвайте в частен режим**
>
> Преди проба задайте потока на **Частно** или **Скрит** в YouTube Studio. Зрителите виждат всичко, което показва HUD.

> **Пазете ключа за поток в тайна**
>
> Всеки, който има ключа ви, може да излъчва във вашия канал. MavCraft никога не показва запазен ключ и той никога не се записва във файлове с настройки или в журнали. Ако ключ е изтекъл, например на екранна снимка, щракнете върху **Нулиране** до него в YouTube Studio и поставете новия в MavCraft.

## Twitch, Facebook и други RTMP сървъри

![Секцията Излъчване на живо с Излъчване към зададено на RTMP, адрес на сървър, който започва с rtmps://live.example.com/app, и ключ за поток, показан с точки](https://docs.uavmatrix.com/bg/img/mavcraft/settings/golive-rtmp.webp)

1. Задайте **Излъчване към** на **RTMP**.
2. Въведете адреса в **Сървър** от таблицата по-долу.
3. Поставете **Ключ за поток** и натиснете **Enter**.
4. Щракнете върху **Излъчване на живо**.

Ако сте получили един дълъг адрес с ключа в края, поставете целия в **Сървър**. MavCraft премества ключа в неговото собствено поле.

| Услуга | Сървър | Къде се намира ключът |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Адресът на сървъра**, показан до ключа | Live Producer › Streaming software |
| Vimeo, Wowza и други | RTMP или RTMPS адресът в настройките на събитието | Същата страница |
| Вашият собствен MediaMTX или nginx-rtmp сървър | `rtmp://192.168.1.10/live` | Произволно име, например `drone` |

Когато услугата предлага, изберете адрес, който започва с `rtmps://`. Тогава видеото се шифрова по пътя.

## SRT за команден център или оператор на излъчване

SRT изпраща повторно изгубените видеопакети, затова се справя по-добре със слаба мрежа от RTMP. Използвайте го, когато приемникът го поиска.

![Секцията Излъчване на живо с Излъчване към зададено на SRT: сървър 203.0.113.5:9000, идентификатор на потока и фраза за достъп, показани с точки, и закъснение 200 ms](https://docs.uavmatrix.com/bg/img/mavcraft/settings/golive-srt.webp)

1. Задайте **Излъчване към** на **SRT**.
2. В **Сървър** въведете хоста и порта на приемника, например `203.0.113.5:9000`.
3. Попълнете **Идентификатор на потока** и **Фраза за достъп**, ако сте ги получили. Фразата за достъп е от 10 до 79 знака и шифрова потока.
4. Задайте **Закъснение**. Използвайте около четири пъти времето за пътуване напред-назад (RTT) до приемника, а при слаба мрежа е добре да е повече. 200 ms е добро начало.
5. Щракнете върху **Излъчване на живо**.

Можете да поставите и цял SRT адрес в **Сървър**. MavCraft попълва другите полета от него:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

За проба с [MediaMTX](https://mediamtx.org/) във вашата мрежа използвайте сървър `192.168.1.10:8890` и идентификатор на потока `publish:drone`. После отворете `http://192.168.1.10:8888/drone` в браузър, за да гледате.

## Качество на картината

| Вашата интернет връзка | Размер | Честота на кадрите | Битрейт |
| --- | --- | --- | --- |
| Слаб 4G, около 3 Mbit/s за качване | 480p | 25 | 1500 kbit/s |
| Нормален 4G или 5G, 6 Mbit/s за качване или повече | 720p | 30 | 4000 kbit/s (по подразбиране) |
| Бърза, 12 Mbit/s за качване или повече | 1080p | 30 | 8000 kbit/s |

Това са добри начални стойности. Скоростта ви на качване трябва да е около една и половина пъти битрейта, защото връзката никога не е стабилна. YouTube има собствен списък с [препоръчителни битрейтове](https://support.google.com/youtube/answer/2853702).

- **Изпращане:** **Видео + HUD** рисува уредите върху видеото. **Само HUD** изпраща уредите без картината от камерата. **Само видео** предава собствения поток на камерата, както е, което почти не натоварва процесора.
- **HUD:** уреди **Пълен** или **Минимален** в потока. Това не променя вашия собствен екран.
- **Звук:** изпраща звука на основното видео, дори когато вашите колонки са изключени. Можете да го превключите, докато излъчвате.

Останалите настройки са заключени, докато излъчвате. Спрете потока, за да ги промените.

## Ако не работи

| Съобщение | Какво да направите |
| --- | --- |
| **Изчакване на видео** | Основното видео още не се възпроизвежда. Стартирайте го в [Видео › Източник](https://docs.uavmatrix.com/bg/mavcraft/settings/video/#source). |
| **Сървърът отказа потока. Проверете ключа за поток** | Копирайте ключа отново. Уверете се, че е ключът за този канал и че не е нулиран. |
| **Сървърът продължава да затваря връзката** | Ключът е грешен или излъчването на живо още не е включено за канала. |
| **Името на сървъра не е намерено** или **Сървърът не е достъпен** | Проверете адреса на сървъра и интернет връзката на този компютър. Някои фирмени мрежи блокират порт 1935 (RTMP). Опитайте адрес `rtmps://`. |
| **Интернет връзката не може да върви в крак** | Намалете **Битрейт**, после **Размер**. |
| **Този компютър не може да обработва потока достатъчно бързо** | Намалете **Размер** или **Честота на кадрите**, или използвайте **Само видео**. |
| **Приемникът не отговаря** (SRT) | Проверете адреса и дали приемникът работи и слуша на този UDP порт. |
| **Грешна фраза за достъп или само едната страна използва такава** (SRT) | Въведете една и съща фраза за достъп от двете страни или оставете полето празно и от двете. |
| **Повторно свързване** | Връзката е загубена. MavCraft продължава да опитва сам. |

Когато излъчвате [демото](https://docs.uavmatrix.com/bg/mavcraft/connections/#demo), HUD е с печат **DEMO**, за да не го вземе никой за истински полет.

За да изпратите картината към програма във вашата собствена мрежа, вижте [Изход на HUD](https://docs.uavmatrix.com/bg/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/bg/mavcraft/settings/go-live/
