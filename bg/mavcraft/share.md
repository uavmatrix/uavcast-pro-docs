# Връзка за споделяне и поверителност

> Как работи връзката за споделяне в MavCraft GCS: шифроване от край до край на вашия компютър, релето на UAVmatrix на view.uavmatrix.com, което не може да чете данните ви, зрители само за преглед, срок на изтичане и точно какво се съхранява и какво не (GDPR).

Панелът **Споделяне** създава лична уеб връзка към вашата карта и избраните от вас апарати. Всеки, на когото изпратите връзката, може да гледа на живо в браузър, на телефон или на компютър, без да инсталира нищо. Никой от гледащите не може да управлява нищо.

Тази страница обяснява как работи връзката, кой управлява сървъра, през който минава, и точно какво се съхранява и какво не.

## Създаване на връзка

Отворете раздела **Споделяне** в дясната страна на изгледа „Полет“ и изберете:

- **Заглавие:** показва се най-горе на страницата.
- **Апарати:** всички апарати, включително тези, които се свържат по-късно, или само избраните от вас.
- **Какво да се споделя:** позиция и траектория, височина и скорост, състояние, мисия и геозона, видео и начална позиция. Началната позиция е изключена по подразбиране. Нищо, което оставите изключено, никога не се изпраща.
- **Качество на видеото:** Авто, Ниско, Средно или Високо.
- **Линкът изтича след:** 1, 4, 8 или 24 часа. Можете да добавите един час по време на споделянето, до общо 24 часа.
- **Гледащи едновременно:** 25 по подразбиране, но не повече от 100.
- **Продължаване на споделянето след рестартиране на MavCraft:** връзката се пази в ключодържателя на компютъра ви и се възстановява, когато MavCraft се стартира отново. Без тази опция връзката изтича около 10 минути след затварянето на MavCraft. С нея връзката трае около 1 час.

Натиснете **Започване на споделянето**, после копирайте връзката или покажете QR кода ѝ. **Спиране на споделянето** прекратява връзката веднага за всички.

## Как работи

![MavCraft шифрова изгледа на вашия компютър и изпраща заключените данни към релето на UAVmatrix на view.uavmatrix.com. Релето ги предава на браузърите, които отварят връзката. Ключът пътува само в самата връзка, която изпращате сами.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft създава тайна** на вашия компютър: 22 случайни знака. От нея MavCraft извлича две неща: **идентификатор на канала**, който казва на релето коя е тази връзка, и **ключ AES-256-GCM**, който заключва данните.
2. **MavCraft шифрова всичко на вашия компютър**: апаратите, мисията, геозоните и видеото, преди каквото и да е да излезе от него.
3. **Заключените данни отиват към релето на UAVmatrix** на `view.uavmatrix.com`, което ги предава на всички, които гледат тази връзка. Релето има само идентификатора на канала. Ключ никога не получава, затова не може да чете позиции, имена, видео или нищо друго, което споделяте.
4. **Връзката изпращате сами**, в чат, по имейл или чрез QR код. Тя изглежда така: `https://view.uavmatrix.com/#…`. Ключът е в частта след `#`. Браузърите никога не изпращат тази част към сървър, затова ключът никога не стига до релето, до Cloudflare или до някой друг между тях.
5. **Браузърът отключва данните** с ключа от връзката и показва картата, апаратите и видеото.

### Само преглед

Браузърът на зрителя може да изпрати обратно само едно нещо: сигнал за поддържане на връзката. Няма начин да се изпращат команди, да се сменят настройки или да се стигне до апарата през връзка за споделяне. Самият MavCraft знае само колко души гледат и кога изтича връзката.

### Изтичане на връзките

Връзката изтича, когато натиснете **Спиране на споделянето**, когато изтече времето ѝ (най-много 24 часа), или когато MavCraft е бил затворен 10 минути (1 час с **Продължаване на споделянето след рестартиране на MavCraft**). След това страницата казва, че връзката е изтекла. Изтекла връзка не може да се отвори отново и никой не може да я възстанови, затова създайте нова връзка, ако искате пак да споделите.

### Кой управлява релето

Релето се управлява от **UAVmatrix**, а UAVmatrix се управлява от **Kodea Solutions Egeland ENK** (Норвегия, org. nr. 911 782 162). То работи на сървър, нает от **Hetzner Online GmbH**, като пред него стои **Cloudflare** за защита срещу атаки. Cloudflare и Hetzner виждат само шифровани данни за споделяне, точно както и релето.

Релето е част от услугата на UAVmatrix. Самият MavCraft е безплатен и с отворен код, а кодът за шифроването е в публичното [хранилище на MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Поверителност и GDPR

Създадохме връзката за споделяне така, че ние **да не виждаме какво споделяте**. Не пазим лични данни за човека, който споделя, или за хората, които гледат. За да работи услугата и да е защитена срещу злоупотреба, релето обработва малко техническа информация, която е изброена тук изцяло.

### Какво релето не може да вижда

- Позиции на апарати, траектории, височини, имена, мисии, геозони, начална позиция или видео. Те са шифровани с ключ, който ние никога не получаваме.
- Ключът на връзката или цялата връзка.
- Заглавието на споделянето.

### Какво релето пази, докато връзката е отворена

- **Идентификаторът на канала** на всяка отворена връзка, хеш на тайния токен, с който MavCraft я управлява, кога е създадена, кога изтича и лимитът на зрителите. Записва се на диска на сървъра (`shares.json`) само за да продължават да работят отворените връзки, ако релето се рестартира. Не съдържа ключ и нищо за вас. Изтрива се, когато връзката изтече.
- **Идентификаторът на изтеклата връзка** до 25 часа след изтичането ѝ, за да не може някой да отвори нова връзка със същия идентификатор. След това се изтрива.
- **Най-новият шифрован кадър** от всеки вид (апарати, мисия, траектории), само в паметта, за да вижда картата веднага всеки, който отвори връзката. Той е пак шифрован и изчезва, когато връзката изтече.
- **IP адреси, само в паметта,** за да се ограничи колко връзки може да създаде един адрес на час и колко изгледа може да има отворени. Никога не се записват на диск или в журнали и се забравят, когато изгледът се затвори или след часа.

### Анонимни броячи на използването

Релето пази **броячи по дни**, без нищо, което да идентифицира човек, връзка или IP адрес. Те ни помагат да видим дали функцията се използва и работи добре:

- Създадени връзки, гледани връзки, колко пъти е отворена връзка, най-голям брой едновременно гледащи и колко време са траели връзките.
- Как са завършили връзките (спрени, изтекли или при затворен MavCraft).
- Версията на MavCraft и операционната система на изпращача (например `0.2.30`, `windows`).
- **Държавата** на изпращача и на всеки зрител, с два знака (например `NO`). Идва от заглавката за държава на Cloudflare. Самият IP адрес не се съхранява.
- **Видът устройство** на зрителя (телефон, таблет или компютър) и **браузърът** (Chrome, Edge, Safari, Firefox или друг), прочетени от User-Agent на браузъра. Самият User-Agent не се съхранява.
- Дали видеото е било споделено и гледано, и колко шифровани данни са били предадени.

Тези броячи се пазят **400 дни**, после се изтриват. Тъй като са само общи суми по дни, не може да бъдат проследени до вас или до връзка.

### Какво не се пази

- **Без журнали за достъп.** Записването на достъпа в уеб сървъра е изключено за `view.uavmatrix.com`.
- **Без бисквитки и без скриптове за проследяване** на страницата за зрители. Тя помни само вашия избор на светла или тъмна карта в собствения ви браузър (локално хранилище).
- **Без акаунт.** Не влизате, за да споделяте или да гледате.

### Други участващи услуги

- **Cloudflare** обслужва връзката към `view.uavmatrix.com` и вижда IP адреса на посетителя, както при всеки сайт зад Cloudflare. Вижда само шифровани данни за споделяне. Вижте [политиката за поверителност на Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Плочките на картата** на страницата за зрители се зареждат от [OpenFreeMap](https://openfreemap.org/) директно от браузъра на зрителя. Както всяка услуга за карти, тя вижда IP адреса на зрителя и коя част от картата се показва.

### Вашите права

Правното основание за горните технически данни е нашият законен интерес да поддържаме работеща и сигурна услуга (член 6, параграф 1, буква е) от GDPR). Тъй като не съхраняваме лични данни за изпращачите или зрителите, обикновено няма какво да търсим, поправяме или изтриваме за вас. Ако имате въпроси, пишете ни на [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) или прочетете [политиката за поверителност на UAVmatrix](https://uavmatrix.com/privacy-policy).

### Пазете връзката си поверителна

Всеки, който има връзката, може да гледа, докато тя изтече, затова я споделяйте само с хора, на които имате доверие. Ако връзката стигне до погрешен човек, натиснете **Спиране на споделянето** и създайте нова.

Source: https://docs.uavmatrix.com/bg/mavcraft/share/
