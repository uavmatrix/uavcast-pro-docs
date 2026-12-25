# Link udostępniania i prywatność

> Jak działa link udostępniania MavCraft GCS: szyfrowanie end-to-end na twoim komputerze, przekaźnik UAVmatrix pod adresem view.uavmatrix.com, który nie może odczytać twoich danych, widzowie z prawem tylko podglądu, wygasanie linku oraz dokładnie to, co jest i czego nie jest przechowywane (RODO).

Panel **Udostępnij** tworzy prywatny link do twojej mapy i wybranych pojazdów. Każdy, komu wyślesz link, może oglądać na żywo w przeglądarce, w telefonie lub na komputerze, bez instalowania czegokolwiek. Nikt oglądający nie może niczego sterować.

Ta strona wyjaśnia, jak działa link, kto prowadzi serwer, przez który przechodzi, oraz dokładnie, co jest i czego nie jest przechowywane.

## Tworzenie linku

Otwórz kartę **Udostępnij** przy prawej krawędzi widoku Lot i wybierz:

- **Tytuł:** pokazywany u góry strony.
- **Pojazdy:** wszystkie pojazdy, także te, które połączą się później, albo tylko wybrane przez ciebie.
- **Co udostępnić:** pozycja i trasa, wysokość i prędkość, stan, misja i ogrodzenie, wideo oraz pozycja startu. Start jest domyślnie wyłączony. Wszystko, co pominiesz, nigdy nie zostanie wysłane.
- **Jakość wideo:** Auto, Niska, Średnia lub Wysoka.
- **Link wygasa po:** 1, 4, 8 lub 24 godzinach. Możesz dodać godzinę podczas udostępniania, do 24 godzin łącznie.
- **Osoby oglądające jednocześnie:** domyślnie 25, najwyżej 100.
- **Zachowaj udostępnianie po ponownym uruchomieniu MavCraft:** link jest przechowywany w pęku kluczy twojego komputera i wraca po ponownym uruchomieniu MavCraft. Bez tej opcji link kończy się około 10 minut po zamknięciu MavCraft. Z nią około 1 godzinę.

Naciśnij **Rozpocznij udostępnianie**, a następnie skopiuj link albo pokaż jego kod QR. **Zatrzymaj udostępnianie** kończy link od razu dla wszystkich.

## Jak to działa

![MavCraft szyfruje widok na twoim komputerze i wysyła zaszyfrowane dane do przekaźnika UAVmatrix pod adresem view.uavmatrix.com. Przekaźnik przekazuje je przeglądarkom, które otwierają link. Klucz przechodzi tylko wewnątrz linku, który sam wyślesz.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft tworzy sekret** na twoim komputerze: 22 losowe znaki. Z niego MavCraft wyprowadza dwie rzeczy: **identyfikator kanału**, który mówi przekaźnikowi, o który link chodzi, oraz **klucz AES-256-GCM**, który zabezpiecza dane.
2. **MavCraft szyfruje wszystko na twoim komputerze**: pojazdy, misję, ogrodzenia i wideo, zanim cokolwiek go opuści.
3. **Zaszyfrowane dane trafiają do przekaźnika UAVmatrix** pod adresem `view.uavmatrix.com`, który przekazuje je wszystkim oglądającym ten link. Przekaźnik ma tylko identyfikator kanału. Nigdy nie ma klucza, więc nie może odczytać pozycji, nazw, wideo ani niczego innego, co udostępniasz.
4. **Link wysyłasz sam**, czatem, e-mailem albo kodem QR. Wygląda tak: `https://view.uavmatrix.com/#…`. Klucz znajduje się w części po `#`. Przeglądarki nigdy nie wysyłają tej części do serwera, więc klucz nigdy nie trafia do przekaźnika, Cloudflare ani nikogo po drodze.
5. **Przeglądarka odblokowuje dane** kluczem z linku i pokazuje mapę, pojazdy i wideo.

### Tylko podgląd

Przeglądarka widza może odesłać tylko jedną rzecz: sygnał keep-alive. Przez link udostępniania nie da się wysłać poleceń, zmienić ustawień ani dotrzeć do pojazdu. Sam MavCraft wie tylko, ilu ludzi ogląda i kiedy link się kończy.

### Wygasanie linków

Link kończy się, gdy naciśniesz **Zatrzymaj udostępnianie**, gdy minie jego czas (najwyżej 24 godziny) albo gdy MavCraft był nieobecny przez 10 minut (1 godzinę przy **Zachowaj udostępnianie po ponownym uruchomieniu MavCraft**). Potem strona informuje, że link wygasł. Zakończonego linku nie można otworzyć ponownie ani przywrócić przez nikogo, więc jeśli chcesz znowu udostępnić, utwórz nowy link.

### Kto prowadzi przekaźnik

Przekaźnik prowadzi **UAVmatrix**, którym zarządza **Kodea Solutions Egeland ENK** (Norwegia, org. nr 911 782 162). Działa na serwerze wynajmowanym od **Hetzner Online GmbH**, a przed nim stoi **Cloudflare**, chroniący przed atakami. Cloudflare i Hetzner widzą tylko zaszyfrowane dane udostępniania, tak samo jak przekaźnik.

Przekaźnik jest częścią usługi UAVmatrix. Sam MavCraft jest bezpłatny i open source, a kod szyfrowania znajduje się w publicznym [repozytorium MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Prywatność i RODO

Zbudowaliśmy link udostępniania tak, abyśmy **nie mogli zobaczyć tego, co udostępniasz**. Nie przechowujemy żadnych danych osobowych o osobie udostępniającej ani o oglądających. Aby prowadzić usługę i chronić ją przed nadużyciami, przekaźnik przetwarza niewielką ilość danych technicznych, wymienionych tutaj w całości.

### Czego przekaźnik nie widzi

- Pozycje pojazdów, trasy, wysokości, nazwy, misje, ogrodzenia, pozycja startu lub wideo. Są zaszyfrowane kluczem, którego nigdy nie posiadamy.
- Klucz linku ani pełny link.
- Tytuł udostępnienia.

### Co przekaźnik przechowuje, gdy link jest otwarty

- **Identyfikator kanału** każdego otwartego linku, skrót tajnego tokenu, którego MavCraft używa do zarządzania nim, czas utworzenia, czas zakończenia i limit widzów. Jest zapisywany na dysku serwera (`shares.json`) tylko po to, aby otwarte linki działały dalej po ponownym uruchomieniu przekaźnika. Nie zawiera klucza ani niczego o tobie. Jest usuwany, gdy link się kończy.
- **Identyfikator zakończonego linku** przez najwyżej 25 godzin po zakończeniu, aby nikt nie mógł otworzyć nowego linku z tym samym identyfikatorem. Potem jest usuwany.
- **Najnowsza zaszyfrowana ramka** każdego rodzaju (pojazdy, misja, trasy), tylko w pamięci, aby ktoś, kto otwiera link, od razu widział mapę. Nadal jest zaszyfrowana i znika, gdy link się kończy.
- **Adresy IP, tylko w pamięci,** aby ograniczyć, ile linków jeden adres może utworzyć na godzinę i ile widoków może mieć otwartych. Nigdy nie są zapisywane na dysku ani w logach i są zapominane, gdy widok się zamknie lub po godzinie.

### Anonimowe statystyki użycia

Przekaźnik prowadzi **liczniki dzienne**, bez niczego, co identyfikuje osobę, link lub adres IP. Pomagają nam sprawdzić, czy ta funkcja jest używana i czy dobrze działa:

- Utworzone linki, obejrzane linki, liczba otwarć linku, największa liczba osób oglądających jednocześnie i jak długo trwały linki.
- Jak linki się kończyły (zatrzymane, wygasłe lub gdy MavCraft był nieobecny).
- Wersja MavCraft i system operacyjny nadawcy (na przykład `0.2.30`, `windows`).
- **Kraj** nadawcy i każdego widza, jako dwie litery (na przykład `NO`). Pochodzi z nagłówka kraju Cloudflare. Sam adres IP nie jest przechowywany.
- **Typ urządzenia** widza (telefon, tablet lub komputer) i **przeglądarka** (Chrome, Edge, Safari, Firefox lub inna), odczytane z User-Agent przeglądarki. Sam User-Agent nie jest przechowywany.
- Czy wideo zostało udostępnione i obejrzane oraz ile zaszyfrowanych danych przekazano dalej.

Te liczniki są przechowywane przez **400 dni**, a potem usuwane. Ponieważ są tylko sumami dziennymi, nie można ich powiązać z tobą ani z linkiem.

### Czego nie przechowujemy

- **Brak logów dostępu.** Rejestrowanie dostępu serwera WWW jest wyłączone dla `view.uavmatrix.com`.
- **Brak ciasteczek i skryptów śledzących** na stronie widza. Zapamiętuje tylko twój wybór jasnej lub ciemnej mapy w twojej przeglądarce (local storage).
- **Brak konta.** Nie logujesz się, aby udostępniać ani oglądać.

### Inne usługi zaangażowane

- **Cloudflare** obsługuje połączenie z `view.uavmatrix.com` i widzi adres IP odwiedzającego, jak w przypadku każdej strony za Cloudflare. Widzi tylko zaszyfrowane dane udostępniania. Zobacz [politykę prywatności Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Kafelki mapy** na stronie widza są wczytywane z [OpenFreeMap](https://openfreemap.org/), bezpośrednio przez przeglądarkę widza. Jak każda usługa map, widzi adres IP widza i to, który obszar mapy jest pokazywany.

### Twoje prawa

Podstawą prawną dla powyższych danych technicznych jest nasz prawnie uzasadniony interes w prowadzeniu działającej, bezpiecznej usługi (RODO, art. 6 ust. 1 lit. f). Ponieważ nie przechowujemy danych osobowych o nadawcach ani widzach, zwykle nie ma niczego, co moglibyśmy o tobie sprawdzić, poprawić lub usunąć. Jeśli masz pytania, napisz do nas na adres [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) albo przeczytaj [politykę prywatności UAVmatrix](https://uavmatrix.com/privacy-policy).

### Zachowaj link w tajemnicy

Każdy, kto ma link, może oglądać do jego zakończenia, więc udostępniaj go tylko osobom, którym ufasz. Jeśli link trafi do złej osoby, naciśnij **Zatrzymaj udostępnianie** i utwórz nowy.

Source: https://docs.uavmatrix.com/pl/mavcraft/share/
