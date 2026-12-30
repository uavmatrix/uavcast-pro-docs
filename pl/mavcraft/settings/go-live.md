# Transmituj na żywo

> Gdzie znaleźć klucz transmisji YouTube, gdzie wkleić go w MavCraft GCS i jak rozpocząć transmisję z HUD nad obrazem. Także Twitch, Facebook, dowolny serwer RTMP i SRT.

**Transmituj na żywo** wysyła obraz z drona, z nałożonym HUD, prosto z MavCraft na YouTube, Twitch, Facebook, na Twój własny serwer albo do odbiornika transmisji. Nie potrzebujesz OBS ani żadnego innego programu.

Otwórz kartę **Wideo** na prawej krawędzi i rozwiń sekcję **Transmituj na żywo**.

## Transmisja na YouTube

Z YouTube potrzebujesz jednej rzeczy: **klucza transmisji**. Mówi on YouTube, do którego kanału należy obraz.

### 1. Skopiuj klucz transmisji

*Ilustracja YouTube Studio: 1 przycisk Create w prawym górnym rogu z pozycją Go live w menu, 2 Stream w menu po lewej, 3 pole Stream key z przyciskiem Copy obok.*

*Ilustracja Miejsce klucza transmisji w YouTube Studio.*

1. W MavCraft, w sekcji Transmituj na żywo, kliknij **Otwórz YouTube Studio** i zaloguj się na swój kanał.
2. Kliknij **Create** w prawym górnym rogu, a potem **Go live**.
3. Kliknij **Stream** w menu po lewej. Za pierwszym razem kliknij **Create stream** i nadaj mu tytuł.
4. Obok **Stream key** kliknij **Copy**.

Adres URL transmisji z tej strony nie jest potrzebny. MavCraft zna już adres YouTube i wysyła obraz zaszyfrowany.

> **Pierwszy raz na tym kanale?**
>
> YouTube może potrzebować **do 24 godzin**, aby włączyć transmisje na żywo, a kanał musi być zweryfikowany. Zrób to dzień wcześniej, zanim będziesz tego potrzebować. Zobacz [Pierwsze kroki z transmisją na żywo](https://support.google.com/youtube/answer/2474026) w Pomocy YouTube.

### 2. Wklej klucz w MavCraft i rozpocznij transmisję

![Sekcja Transmituj na żywo z pięcioma ponumerowanymi znacznikami: Transmituj do ustawione na YouTube, pole Klucz transmisji wypełnione kropkami, Wyślij ustawione na Wideo + HUD, przepływność i pomarańczowy przycisk Transmituj na żywo](https://docs.uavmatrix.com/pl/img/mavcraft/settings/golive-youtube.webp)

1. Ustaw **Transmituj do** na **YouTube**.
2. Wklej klucz w polu **Klucz transmisji** i naciśnij **Enter**. Klucz zostaje zapisany w pęku kluczy tego komputera, więc wystarczy zrobić to raz.
3. Wybierz, co **Wyślij**. **Wideo + HUD** to typowy wybór.
4. Na pierwszy raz zostaw rozmiar i przepływność bez zmian. Zobacz [Jakość obrazu](https://docs.uavmatrix.com/pl/mavcraft/settings/go-live/#quality).
5. Kliknij **Transmituj na żywo**.

### 3. Sprawdź, czy transmisja działa

![Dół sekcji Transmituj na żywo podczas transmisji: przycisk Zatrzymaj transmisję i wiersz z czerwoną kropką, Na żywo, 1280×720, 30 kl./s, 4,1 Mbit/s, koder GPU, dźwięk włączony](https://docs.uavmatrix.com/pl/img/mavcraft/settings/golive-live.webp)

Wiersz pod przyciskiem pokazuje **Na żywo**, gdy YouTube przyjmie obraz. Trwa to kilka sekund.

Czerwony znacznik **NA ŻYWO** z czasem transmisji zostaje na górnym pasku na każdej stronie, więc nie zapomnisz, że transmisja trwa. Kliknij go, aby wrócić do tych ustawień.

![Znacznik NA ŻYWO z czasem transmisji na górnym pasku](data:image/webp;base64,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)

YouTube Studio pokaże obraz kilka sekund później. Jeśli dla Twojej transmisji jest wyłączony **automatyczny start**, naciśnij też **Go live** w YouTube Studio.

Gdy skończysz, kliknij w MavCraft **Zatrzymaj transmisję**.

> **Najpierw spróbuj prywatnie**
>
> Przed testem ustaw transmisję na **Private** lub **Unlisted** w YouTube Studio. Widzowie zobaczą wszystko, co pokazuje HUD.

> **Zachowaj klucz transmisji w tajemnicy**
>
> Każdy, kto ma Twój klucz, może nadawać na Twój kanał. MavCraft nigdy nie pokazuje zapisanego klucza i nigdy nie zapisuje go w plikach ustawień ani w logach. Jeśli klucz wyciekł, na przykład na zrzucie ekranu, kliknij obok niego **Reset** w YouTube Studio i wklej nowy w MavCraft.

## Twitch, Facebook i inne serwery RTMP

![Sekcja Transmituj na żywo z ustawieniem Transmituj do na RTMP, adresem serwera zaczynającym się od rtmps://live.example.com/app i kluczem transmisji pokazanym kropkami](https://docs.uavmatrix.com/pl/img/mavcraft/settings/golive-rtmp.webp)

1. Ustaw **Transmituj do** na **RTMP**.
2. Wpisz adres **Serwer** z tabeli poniżej.
3. Wklej **Klucz transmisji** i naciśnij **Enter**.
4. Kliknij **Transmituj na żywo**.

Jeśli dostałeś jeden długi adres z kluczem na końcu, wklej cały w polu **Serwer**. MavCraft przeniesie klucz do jego własnego pola.

| Usługa | Serwer | Gdzie znaleźć klucz |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL** pokazany obok klucza | Live Producer › Streaming software |
| Vimeo, Wowza i inne | Adres RTMP lub RTMPS w ustawieniach wydarzenia | Ta sama strona |
| Twój własny serwer MediaMTX lub nginx-rtmp | `rtmp://192.168.1.10/live` | Dowolna nazwa, na przykład `drone` |

Jeśli usługa ją oferuje, wybierz adres zaczynający się od `rtmps://`. Obraz będzie wtedy szyfrowany w drodze.

## SRT, dla centrum dowodzenia lub nadawcy

SRT ponownie wysyła utracone fragmenty obrazu, dlatego lepiej radzi sobie ze słabą siecią niż RTMP. Używaj go, gdy odbiorca o to poprosi.

![Sekcja Transmituj na żywo z ustawieniem Transmituj do na SRT: serwer 203.0.113.5:9000, identyfikator strumienia i hasło pokazane kropkami oraz opóźnienie 200 ms](https://docs.uavmatrix.com/pl/img/mavcraft/settings/golive-srt.webp)

1. Ustaw **Transmituj do** na **SRT**.
2. W polu **Serwer** wpisz host i port odbiorcy, na przykład `203.0.113.5:9000`.
3. Uzupełnij **Identyfikator strumienia** i **Hasło**, jeśli je dostałeś. Hasło ma od 10 do 79 znaków i szyfruje transmisję.
4. Ustaw **Opóźnienie**. Użyj wartości około czterokrotności czasu odpowiedzi w obie strony (RTT) do odbiorcy, a przy słabej sieci więcej. 200 ms to dobry początek.
5. Kliknij **Transmituj na żywo**.

Możesz też wkleić cały adres SRT w pole **Serwer**. MavCraft uzupełni z niego pozostałe pola:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Aby przetestować w swojej sieci z [MediaMTX](https://mediamtx.org/), użyj serwera `192.168.1.10:8890` i identyfikatora strumienia `publish:drone`. Następnie otwórz `http://192.168.1.10:8888/drone` w przeglądarce, aby oglądać.

## Jakość obrazu

| Twoje łącze internetowe | Rozmiar | Liczba klatek | Przepływność |
| --- | --- | --- | --- |
| Słabe 4G, około 3 Mbit/s wysyłania | 480p | 25 | 1500 kbit/s |
| Zwykłe 4G lub 5G, 6 Mbit/s wysyłania lub więcej | 720p | 30 | 4000 kbit/s (domyślna) |
| Szybkie, 12 Mbit/s wysyłania lub więcej | 1080p | 30 | 8000 kbit/s |

To dobre punkty wyjścia. Prędkość wysyłania powinna być około półtora raza większa niż przepływność, bo połączenie nigdy nie jest stabilne. YouTube ma własną listę [zalecanych przepływności](https://support.google.com/youtube/answer/2853702).

- **Wyślij:** **Wideo + HUD** rysuje wskaźniki na obrazie. **Tylko HUD** wysyła same wskaźniki, bez obrazu z kamery. **Tylko wideo** przekazuje strumień kamery bez zmian, co zużywa prawie żadnego procesora.
- **HUD:** **Pełny** albo **Minimalny** zestaw wskaźników w transmisji. Nie zmienia to Twojego ekranu.
- **Dźwięk:** wysyła dźwięk głównego obrazu, nawet gdy Twoje głośniki są wyłączone. Możesz go przełączać w trakcie transmisji.

Pozostałe ustawienia są zablokowane podczas transmisji. Aby je zmienić, zatrzymaj transmisję.

## Gdy coś nie działa

| Komunikat | Co zrobić |
| --- | --- |
| **Oczekiwanie na wideo…** | Główny obraz jeszcze się nie odtwarza. Uruchom go w sekcji [Wideo › Źródło](https://docs.uavmatrix.com/pl/mavcraft/settings/video/#source). |
| **Serwer odrzucił transmisję. Sprawdź klucz transmisji** | Skopiuj klucz ponownie. Upewnij się, że to klucz tego kanału i że nie został zresetowany. |
| **Serwer ciągle zamyka połączenie** | Klucz jest błędny albo transmisje na żywo nie są jeszcze włączone dla kanału. |
| **Nie znaleziono nazwy serwera** lub **Nie można połączyć się z serwerem** | Sprawdź adres serwera i połączenie internetowe tego komputera. Niektóre sieci firmowe blokują port 1935 (RTMP). Spróbuj adresu `rtmps://`. |
| **Połączenie internetowe nie nadąża** | Obniż **Przepływność**, a potem **Rozmiar**. |
| **Ten komputer nie nadąża z przygotowaniem transmisji** | Obniż **Rozmiar** albo **Liczbę klatek** lub użyj **Tylko wideo**. |
| **Odbiornik nie odpowiada** (SRT) | Sprawdź adres oraz to, czy odbiornik działa i nasłuchuje na tym porcie UDP. |
| **Złe hasło albo tylko jedna strona go używa** (SRT) | Wpisz to samo hasło po obu stronach albo zostaw pole puste po obu. |
| **Ponowne łączenie** | Połączenie zostało utracone. MavCraft sam próbuje dalej. |

Gdy transmitujesz [demo](https://docs.uavmatrix.com/pl/mavcraft/connections/#demo), na HUD pojawia się znak **DEMO**, żeby nikt nie wziął go za prawdziwy lot.

Aby zamiast tego wysłać obraz do programu w Twojej sieci, zobacz [Wyjście HUD](https://docs.uavmatrix.com/pl/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/go-live/
