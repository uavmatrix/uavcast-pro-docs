# Historia zmian

> Co zmieniło się w każdym wydaniu UAVcast-Pro v6, od przepisania w Rust w v6.0.0 po nagrywanie, przegląd lotu, audio, RTK przez NTRIP i Fleet Manager.

Wszystkie wydania UAVcast-Pro v6, od najnowszego. Zaktualizuj z **Aplikacja → Aktualizacja Aplikacji** lub uruchom instalator ponownie.

## v6.6.7 (30 gru 2026)

**Nowe**

- **Kamery sieciowe (IP)**: kamera IP albo gimbal, który wysyła RTSP, podłączony do portu Ethernet drona lub przez switch, może być teraz dodany jak każda inna kamera. W **Kamera → Ustawienia kamery** obydwa sloty kamer oferują **Kamera sieciowa (RTSP)…**. Okno dialogowe wypełnia adres dla kamer SIYI, ViewPro, Hikvision, Dahua, Axis i innych, a **Testuj połączenie** pokazuje, co wysyła kamera, albo co jest nie tak i co sprawdzić. Kamera sieciowa korzysta z listy stacji naziemnych, bezpośredniego połączenia, podglądu na żywo, nagrywania, podwójnego strumienia i przełączania RC (między dwiema kamerami przełącznikiem na pilocie), i działa obok kamery USB lub CSI. Wideo H.264 i H.265 jest przekazywane dalej bez zmian, bez kodowania na dronie. Ustawienia obrazu, które wtedy nie działają, są ukryte, a **Zakoduj ponownie w dronie** je przywraca. Dron czeka na kamerę przy starcie i łączy się ponownie sam, a strona Kamera pokazuje stan każdej kamery sieciowej i powód, dla którego nie wysyła. Hasło kamery zostaje w dronie i nigdy nie jest już pokazywane. Dźwięk z kamery sieciowej nie jest jeszcze przekazywany dalej. Zobacz [Kamery sieciowe (IP)](https://docs.uavmatrix.com/pl/uavcast-pro/camera/network-camera/).

**Ulepszone**

- **Zarządzanie flotą**: strona została przebudowana wokół jednego zadania, czyli podłączenia drona do Fleet Manager. Kod przetrwa przeładowanie strony, pokazuje, kiedy wygasł, i otwiera Fleet Manager z już wpisanym kodem. **Połączono** oznacza teraz, że Fleet Manager naprawdę odbiera sygnał od drona, a nie tylko że dron jest sparowany. Zobacz [Parowanie Fleet Management](https://docs.uavmatrix.com/pl/uavcast-pro/fleet-pairing/).

**Poprawki**

- Po przerwie w internecie dron mógł przestać wysyłać dane do Fleet Manager, dopóki nie został ponownie uruchomiony. Teraz sam znowu zaczyna je wysyłać, gdy internet wraca.

## v6.6.6 (25 gru 2026)

**Nowe**

- **36 języków**: UAVcast-Pro jest teraz dostępny w 36 językach zamiast 10. Nowe to: arabski, bułgarski, chorwacki, czeski, duński, filipiński, fiński, francuski, grecki, hebrajski, hindi, indonezyjski, japoński, koreański, litewski, malajski, niemiecki, norweski, rumuński, serbski, słowacki, szwedzki, tajski, ukraiński, węgierski i wietnamski. Przetłumaczono też teksty, które w pozostałych językach były jeszcze po angielsku, na przykład na stronie Zarządzanie flotą. Daty i liczby są zapisywane zgodnie z wybranym językiem, a arabski i hebrajski mają układ od prawej do lewej. Niektóre komunikaty wysyłane przez samego drona, na przykład dlaczego połączenie z kontrolerem lotu się nie udało, są nadal po angielsku.
- **Nowe menu języków**: strona logowania, menu użytkownika i strona Aplikacja mają teraz to samo menu, z flagą przy każdym języku i polem wyszukiwania. Wybrany wcześniej język zostaje zachowany.

**Ulepszone**

- Długie teksty nie wypychają już przycisków i pól poza widok na stronach kamery, kontrolera lotu, NTRIP, zarządzania flotą, stacji naziemnych i mapy lotu. Na telefonie można teraz dosięgnąć narzędzi mapy lotu, które były poza ekranem.
- Strona Aplikacja proponuje aktualizację tylko wtedy, gdy jest nowsza niż zainstalowana wersja. Dron z wersją beta nie dostaje już starszego wydania stabilnego jako aktualizacji.

**Poprawki**

- **Utracony mikrofon wycisza tylko swoją kamerę**: w podwójnym strumieniu odłączenie jednej kamery zabierało dźwięk obu i przerywało obraz drugiej, a dźwięk nie wracał aż do następnego restartu. Teraz druga kamera zachowuje obraz i dźwięk, a utracony mikrofon wraca sam po ponownym podłączeniu. Strona Kamera pokazuje błąd dźwięku tylko przy kamerze, która straciła mikrofon.
- Gdy dron nie mógł połączyć się z serwerem aktualizacji, strona Aplikacja informowała, że masz najnowszą wersję. Teraz pokazuje **Nie można sprawdzić aktualizacji** i przycisk **Spróbuj ponownie**.

## v6.6.5 (22 gru 2026)

**Nowe**

- **Dźwięk AAC**: sekcja Audio na stronie Kamera ma nowe ustawienie **Format**, **Opus** (domyślnie) lub **AAC**, dla kamery 1 i kamery 2. Wybierz AAC, gdy serwer streamingowy lub odtwarzacz nie obsługuje Opus. Serwer RTMP może wtedy przejąć obraz i dźwięk RTSP z drona bez ponownego kodowania. AAC jest też używany w nagraniach i w dźwięku wysyłanym do stacji naziemnych, a jego opóźnienie jest nieco większe niż w Opus. Podgląd na żywo ma dźwięk w obu formatach. Aby odtwarzać AAC, MavCraft musi być zaktualizowany. Zobacz [Wybór Opus lub AAC](https://docs.uavmatrix.com/pl/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 gru 2026)

**Nowe**

- **Dźwięk z kamery przez połączenie bezpośrednie**: gdy dźwięk kamery jest włączony i **Direct link** też, MavCraft dostaje teraz również dźwięk, nawet przy wyłączonym **Send audio to ground stations**. MavCraft odtwarza go, gdy włączysz dźwięk dla tego wideo. Dźwięk dostają tylko stacje naziemne zatwierdzone do wideo.
- **Dźwięk dla kamery 2**: w podwójnym strumieniu sekcja Audio ma teraz **Audio with camera 1** i **Audio with camera 2**. Kamera 2 może używać własnego mikrofonu, dowolnego innego urządzenia przechwytującego, dźwięku testowego albo **Same audio as camera 1**. Jej dźwięk słychać w podglądzie kamery 2 i trafia do każdej stacji naziemnej na port wideo kamery 2 + 2 (domyślnie 5603). Każdy podgląd pokazuje własny poziom dźwięku.
- **Odbicie i obrót dla obu kamer** w trybie przełączania (dwie kamery, wysyłana jedna naraz): strona Camera pokazuje ustawienia obu kamer, z etykietą **LIVE** przy tej, która jest wysyłana, więc kamerę 2 można odbić bez wcześniejszego przełączania na nią.
- **Każda strona w Twoim języku**: około 530 tekstów na język było wciąż po angielsku (kamera, pulpit, kontroler lotu, stacje naziemne, VPN, strona Application i logowanie). Teraz są przetłumaczone na wszystkie dziesięć języków, podobnie jak nazwy, opisy i okna potwierdzenia trybów lotu na mapie lotu. Po aktualizacji przeglądarka od razu wczytuje nowe tłumaczenia.

**Ulepszone**

- **Aktualizacje nie zamrażają już strony**: ekran aktualizacji zatrzymywał się na "Stopping UAVcast services..." (14%) do końca instalacji, a nieudana instalacja zostawiała wyłączoną stronę i połączenie z kontrolerem lotu. Teraz wszystko działa dalej podczas instalacji, a na końcu każda usługa uruchamia się raz ponownie w nowej wersji, więc telemetria i wideo zatrzymują się tylko na kilka sekund. Postęp nadrabia zaległości, jeśli strona coś przegapiła.
- **Brak podłączonej kamery**: usługa kamery czeka teraz na kamerę zamiast restartować się co 10 sekund, więc strona Camera i pulpit nie przeskakują już między **LIVE** a zatrzymaniem. Strona Camera pokazuje **Waiting for a camera**, pulpit **No camera found**, a transmisja rusza sama po podłączeniu kamery.
- **Pulpit**: koniec z fałszywym **Link stopped** i **1 problem** przez pierwsze sekundy po otwarciu z podłączonym kontrolerem lotu. Czas działania jest w Twoim języku, jako "1 h 44 min" zamiast "0 days 1 hours 44 minutes". Nazwa procesora nie powtarza już producenta ("Intel Intel(R) …").
- **Tryby lotu**: ArduPlane pokazuje teraz **Manual** i **Training**, ArduSub pokazuje **Manual**, a dekakoptery mają listę trybów.
- **Sieci**: gdy **Interfaces for streaming** jest puste, strona wyjaśnia dlaczego: NetworkManager nie zarządza żadnym interfejsem na tej płytce, więc wideo i telemetria używają domyślnej trasy systemu.
- **Action Logs** na stronie Flight Controller nie zapełniają się już komunikatami o pliku misji przy każdym otwarciu mapy lotu.
- Instalator nie zatrzymuje się już na pierwszym kroku w systemach bez polecenia `ping`.

**Poprawki**

- ArduPilot pokazywał "No ap_message for mavlink id (252)" przy każdym połączeniu, a komunikat trafiał do każdej stacji naziemnej. UAVcast-Pro nie prosi już o strumienie, których ArduPilot nie ma.
- **RTL** na pojeździe podwodnym był zawsze odrzucany; teraz przełącza na tryb Surface. **Loiter Unl** na łaziku był zawsze odrzucany; teraz przełącza na tryb Loiter.
- HDOP i VDOP były pokazywane 100 razy za duże (na przykład 121.00 zamiast 1.21), a karta na mapie podawała HDOP w metrach.
- Wysokość i prędkość wznoszenia na ziemi mogły pokazywać "-0.0".
- W samolotach pole prędkości w HUD nie leżało na linii środkowej, a "GS" było rysowane na skali.
- Sprawdzenie połączenia z kontrolerem lotu pokazywało nazwę portu dwa razy, na przykład "Hardware UART (ttyS0) (ttyS0)".
- Link do **obsługiwanych urządzeń** na stronie Modem nic nie robił, a pola PPP były ściśnięte.

## v6.6.3 (17 gru 2026)

**Ulepszone**

- **Podwójny strumień działa dalej, gdy jedna kamera odpadnie**: przy dwóch kamerach USB odłączenie jednej (albo luźne złącze w locie) zatrzymywało obie, a pierwsza wracała dopiero po ręcznym usunięciu drugiej. Teraz zatrzymuje się tylko utracona kamera. Druga dalej wysyła obraz do każdej stacji naziemnej i do swojego podglądu, a dźwięk się nie przerywa. Utracona kamera wraca sama po ponownym podłączeniu, także gdy pojawi się jako inne urządzenie `/dev/video`. Kamera, której brak przy starcie albo której nie da się otworzyć, nie blokuje już startu drugiej.
- **Aktualna lista kamer**: lista kamer na stronie Camera odświeża się po otwarciu menu kamery i co 15 sekund, więc kamera podłączona później pojawia się w **Add camera**.
- **Odbicie dla kamer USB**: **Horizontal Flip** i **Vertical Flip** są teraz na stronie Camera (i w ustawieniach podwójnego strumienia) także dla kamer USB, nie tylko dla kamer Raspberry Pi. Jeśli obraz jest lustrzany i tekst czyta się od tyłu, włącz **Horizontal Flip**.
- **Czytelniejszy obrót**: przyciski **Rotation** mówią teraz, jak zamontowana jest kamera, patrząc od tyłu: **Upright**, **Turned right**, **Upside down** lub **Turned left**, z małym rysunkiem. Obraz jest obracany z powrotem do pionu.

**Poprawki**

- Przy sprzętowym (GPU) przetwarzaniu obrazu obrót był pomijany, gdy włączone było też odbicie, więc 180° plus **Horizontal Flip** dawało tylko odbicie. Teraz działają oba, tak jak przy przetwarzaniu programowym.

## v6.6.2 (14 gru 2026)

**Poprawki**

- **Podgląd na Raspberry Pi**: podgląd na stronie Camera na Raspberry Pi i innych płytkach arm64 pokazywał "could not load reader.js" i nic nie odtwarzał. Znowu działa, a podgląd sam ponawia próbę, jeśli odtwarzacz nie załaduje się od razu, także w oknie, które zapamiętało stary błąd w pamięci podręcznej.
- **Płynny obraz z kamer USB przy Frame rate ustawionym na Auto**: Auto mogło wybrać tryb nieskompresowany, który kamera obsługuje tylko w 5 kl./s (częste przy 1080p przez USB 2.0), więc obraz się zacinał i zamarzał na kilka sekund po każdym utraconym pakiecie. Teraz Auto używa MJPEG w tym samym rozmiarze, z najlepszą liczbą klatek do 30 kl./s, i wysyła klatkę kluczową co sekundę, żeby obraz szybko wracał.
- **Diagnostyka na żywo** na stronie Camera pokazuje rzeczywisty bitrate i stan wysyłania dla każdej stacji naziemnej. Wcześniej stacje mogły pokazywać około 1 kbit/s i **Not sending**, mimo że obraz był wysyłany.

## v6.6.1 (13 gru 2026)

**Nowe**

- **Podpisane aktualizacje**: każda aktualizacja UAVcast-Pro jest teraz podpisana przez UAVmatrix, a dron sprawdza podpis, zanim cokolwiek usunie lub rozpakuje. Aktualizacja, która nie przejdzie sprawdzenia albo została przygotowana dla innego kanału, typu płytki lub wersji, jest odrzucana, a dron dalej działa na obecnej wersji. Polecenie instalacji również sprawdza podpis.

**Ulepszone**

- Gdy aktualizacja się nie powiedzie, strona Application mówi teraz dlaczego: pobieranie się nie udało, pakiet nie przeszedł sprawdzenia podpisu albo instalacja zatrzymała się w połowie.

## v6.6.0 (11 gru 2026)

**Nowe**

- **Direct link**: lataj z MavCraft przez 4G/5G z dowolnego miejsca, bez konfigurowania VPN. Włącz go w **Stacje Naziemne → Direct link**, wklej **Connect ID** drona do MavCraft, a następnie zatwierdź stację naziemną, wpisując sześciocyfrowy kod, który pokazuje. Połączenie jest szyfrowane end to end (z wymianą kluczy odporną na komputery kwantowe) i działa peer to peer; serwer UAVmatrix tylko łączy oba końce i przekazuje ruch, gdy bezpośrednia ścieżka jest zablokowana. Włączenie wymaga konta administratora, a na dronie bez takiego konta link pozostaje wyłączony.
- **Stacje Naziemne** przeprojektowane: **Cele IP** w jednej tabeli, z przełącznikiem włącz/wyłącz w każdym wierszu, oraz panel boczny do dodawania i edycji, z gotowymi ustawieniami dla Mission Planner, QGroundControl i MavCraft. **Którego potrzebuję?** otwiera animowany diagram wyjaśniający Cele IP i Direct link.
- **Panel Główny** przeprojektowany jako żywa ścieżka połączenia: kontroler lotu i kamera, to urządzenie, każda sieć (komórkowa, Ethernet, Wi-Fi, VPN), dalej stacje naziemne i RTK, ze statusem każdego elementu i opisem tego, co między nimi płynie. Poniżej znajduje się ruch sieciowy na interfejs, pamięć operacyjna i miejsce na dysku.
- **Interfejsy do streamingu** na stronie Sieci: wybierz kolejność Ethernet, Wi-Fi i sieci komórkowej, wyłącz interfejs i użyj **Automatyczne przełączanie**, aby pominąć interfejs bez internetu. Bez zapisanej kolejności Ethernet i modem są teraz przed Wi-Fi, więc strumień nie zostaje na domowym Wi-Fi, gdy podłączony jest modem.
- **VPN** ma własną stronę w **Sieci → VPN**, z konfiguracją w trzech krokach dla ZeroTier lub Tailscale oraz adresem VPN drona z przyciskiem kopiowania.
- Strona **Kamera** przeprojektowana: wszystkie ustawienia w jednej liście, a podgląd na żywo, stan strumienia i miejsce wysyłania wideo przypięte po prawej stronie.
- **Sprzętowe kodowanie wideo**: kamera koduje H.264 na procesorze graficznym lub koderze wideo płytki, jeśli go ma (VA-API Intel/AMD, NVIDIA, Jetson, Rockchip, kamery USB Raspberry Pi 4 i inne kodery V4L2), co zużywa znacznie mniej CPU. UAVcast-Pro sprawdza, czy koder nadąża za liczbą klatek, a w przeciwnym razie przechodzi na oprogramowanie. Wybierz go nowym ustawieniem **Koder**; strona Kamera pokazuje, który jest używany i dlaczego.
- **Diagnostyka na żywo** na stronie Kamera: CPU kamery, liczba klatek i bitrate względem ustawień, co wysyła kamera, zgubione klatki kamery, używany koder oraz stan wysyłania każdej stacji naziemnej.
- Odtwarzacz **Podgląd na żywo** z mniejszym opóźnieniem: pokazuje bieżące opóźnienie i sam nadrabia, gdy zaczyna zostawać w tyle.
- **Nazwa płytki**: nazwij każdego drona w **Aplikacja → Nazwa płytki**. Nazwa pojawia się na górnym pasku i w karcie przeglądarki oraz jest wysyłana do Fleet Manager i MavCraft.
- Strona **Aplikacja** przeprojektowana, z jasnymi komunikatami o licencji: każdy problem (nieznany klucz, wszystkie drony w użyciu, wygasła, brak internetu) mówi, co się stało, i podaje przycisk, który to naprawia. **Zmień klucz** zaczyna od pełnego bieżącego klucza (tylko administratorzy).
- Nowa **strona logowania**: Tab przechodzi od nazwy użytkownika prosto do hasła, **Alt+F8** pokazuje lub ukrywa hasło, a świeża instalacja prosi o utworzenie konta administratora.
- **Mapa Lotu**: każdy pojazd ma ikonę swojej ramy (quad, hexa, octo, heli, samolot, VTOL, łazik, łódź, łódź podwodna i inne), a pojazd, który traci łącze, jest wyszarzony na ostatniej pozycji i oznaczony jako **Brak połączenia**.

**Ulepszone**

- **Kamera uruchamia się sama** po restarcie lub aktualizacji. **Zatrzymaj** jest zapamiętywane, aż naciśniesz **Uruchom**, a zmiany ustawień kamery są stosowane bez ręcznego restartu.
- Jedna wolna stacja naziemna nie może już wstrzymywać wideo dla pozostałych ani podglądu na żywo.
- **Kamery USB**: tryby, które kamera oferuje tylko jako MJPEG, działają teraz, a można wybrać 5, 10 i 15 kl./s.
- **Kontrolery lotu na kablach USB-to-serial** (FTDI, CP210x, CH340, PL2303) działają pewniej: instalator nie pozwala menedżerowi modemów i sterownikom braille'a ich przejmować i ustawia niższe opóźnienie FTDI. Na komputerach x86 **Auto szeregowy** najpierw próbuje kabli USB-to-serial, a puste porty szeregowe nie są już proponowane.
- UAVcast-Pro działa teraz **w całości w Rust** na dronie (bez Node.js, Redis i Python), a pobieranie jest mniejsze o około 25 MB.
- Nowy wygląd instalatora w terminalu: lista kroków z postępem, podsumowanie z adresem webowym na końcu i wyraźna karta błędu, gdy coś się nie uda.
- Powrót do starszej wersji, z poziomu strony Aplikacja lub przez instalator, znów działa.
- Przyciski **Kopiuj** działają, gdy UAVcast-Pro jest otwarty przez zwykły `http://`. Jeśli przeglądarka nadal blokuje kopiowanie, tekst zostaje za Ciebie zaznaczony.
- Ustawienie **Język** nie jest już puste na świeżej instalacji, gdy język przeglądarki nie jest jednym z dziesięciu obsługiwanych.
- Plik diagnostyczny w pobieranych logach zawiera więcej informacji o systemie, USB, urządzeniach wideo i SSH, co ułatwia wsparcie.
- Przeprojektowane strony mają znacznik **Nowe** w pasku bocznym, dopóki ich nie otworzysz.
- Przewodnik po aplikacji został usunięty.

## v6.5.3 (4 gru 2026)

**Nowe**

- Przełącznik **Strumień RTSP** na stronie Kamera, z opcjonalną nazwą użytkownika i hasłem. Inne urządzenia mogą pobierać wideo przez RTSP (port 8554) tylko wtedy, gdy przełącznik jest włączony, a gdy ustawiono nazwę użytkownika, muszą się zalogować. Nie wpływa to na podgląd na żywo w przeglądarce. **Po aktualizacji RTSP jest wyłączony**: jeśli komputer nagrywający, odtwarzacz wideo lub stacja naziemna pobiera wideo przez RTSP, włącz **Strumień RTSP**.
- **Alarm failsafe we Fleet Manager**: gdy kontroler lotu uruchomi failsafe, dron to zgłasza, a Fleet Manager pokazuje **Failsafe active** wraz z przyczyną, na przykład *Radio Failsafe*. Alarm znika, gdy kontroler lotu wyłączy failsafe.
- **Prędkość powietrzna dla samolotów i VTOL**: widok kokpitu i odtwarzacz przeglądu lotu pokazują najpierw prędkość powietrzną, a pod nią prędkość względem ziemi. Bez fixu GPS 3D prędkość względem ziemi jest oznaczona jako niepewna.

**Ulepszone**

- Stacje naziemne **Read Only** nie mogą już niczego zmienić w pojeździe: zapisy parametrów, wysyłanie misji, polecenia i RC override z nich są blokowane. Wcześniej Read Only nie blokował zapisów parametrów.
- Instalator działa teraz na **dowolnej płytce arm64** (Jetson, Orange Pi, Banana Pi i inne), nie tylko na Raspberry Pi. Pakiety kamery Raspberry Pi i konfiguracja portu szeregowego są stosowane tylko na Pi.
- Własny **Port Serwera** na stronie Aplikacja jest zachowywany podczas aktualizacji (wcześniejsze wersje przywracały port 80). Akceptowane są tylko całkowite numery portów od 80 do 65535.
- **Odinstalowanie** znów działa. Prosi o potwierdzenie i zachowuje nagrania lotów, chyba że dodasz `--delete-recordings`.
- **RTK**: duże wiadomości korekcyjne (np. MSM7 z wieloma satelitami) są teraz przekazywane do GPS zamiast odrzucane.
- Gdy sesja wygaśnie, UAVcast-Pro informuje teraz, że **zostałeś wylogowany**, otwiera stronę logowania, a potem wraca do strony, na której byłeś. Wcześniej pokazywały się niezwiązane błędy, takie jak *Insufficient permissions*.
- Ręcznie ustawiony port wideo kamery 2 jest zachowywany, gdy Fleet Manager aktualizuje miejsca docelowe stacji naziemnych.
- Poprawiono linki do dokumentacji.

## v6.5.2 (21 lis 2026)

- Naprawiono: włączenie kamery mogło pokazać **"Insufficient permissions"**.
- Naprawiono: kamera zatrzymywała się, gdy **podgląd na żywo** był wyłączony przy włączonym nagrywaniu. Wideo do stacji naziemnej działa teraz dalej, a podgląd i nagrywanie wracają same, gdy serwer wideo znów jest dostępny.
- Naprawiono: usługa kamery mogła się zawiesić po automatycznym restarcie wideo, dopóki usługi nie zrestartowano.

## v6.5.1 (16 lis 2026)

**Nowe**

- **Nagrywanie z kamery**: nagrywaj kamerę 1 i kamerę 2 jednym kliknięciem z mapy lotu lub automatycznie, gdy dron jest uzbrojony. Nagrywanie używa już zakodowanego strumienia, więc nie zużywa dodatkowego CPU i nigdy nie przerywa transmisji wideo do stacji naziemnej.
- **Zarządzanie pamięcią**: nagrywaj na dysk wewnętrzny, dysk USB lub SSD, zachowuj rezerwę wolnego miejsca i automatycznie usuwaj najstarsze nagrania, zanim dysk się zapełni (lub zatrzymaj nagrywanie).
- **Strona Kamera → Nagrania**: każdy lot z wideo i telemetrią, miniatury, znacznik na żywo podczas nagrywania, pobieranie plików MP4 oraz usuwanie (tylko wideo albo wideo i telemetria).
- **Odtwarzacz przeglądu lotu**: wideo lotu razem z trasą na mapie, widokiem z kokpitu i danymi lotu na jednej osi czasu, ze znacznikami uzbrojenia i rozbrojenia oraz trybów lotu, prędkością 0,5×–4× i układami z dwiema kamerami.
- Ustawienie **Zapisuj telemetrię**: podczas uzbrojenia (domyślnie), zawsze podczas połączenia lub wyłączone.
- Przycisk **Uzbrój / Rozbrój** na mapie lotu, zawsze z potwierdzeniem. Wbudowane kontrole bezpieczeństwa kontrolera lotu nadal decydują.
- Lista **Komunikaty** na mapie lotu: wszystkie komunikaty kontrolera lotu, z osobno pokazanymi bieżącymi problemami przed uzbrojeniem. Komunikaty napływające seriami nie są już gubione.
- **Automatyczny APN**: zostaw APN puste, a UAVcast-Pro znajdzie właściwy dla twojej karty SIM i go zapamięta.

**Ulepszone**

- **Wyczyść misję** usuwa teraz misję z kontrolera lotu i czeka na jego potwierdzenie; wcześniej tylko ukrywała ją na mapie.
- Wysokość **AGL** pokazuje teraz wysokość nad punktem startu (wcześniej pokazywała wysokość nad poziomem morza).
- Widok z kokpitu przeprojektowany, bez nakładania się tekstu przy dowolnym rozmiarze panelu; panel boczny ma widoczny uchwyt do zmiany rozmiaru.
- Okno kamery przeprojektowane: zachowuje własny kształt kamery (bez czarnych pasów), a elementy sterowania pojawiają się po najechaniu kursorem.
- **Mniejsze opóźnienie wideo na Raspberry Pi 5**: około połowy mniej CPU, brak buforowania klatek i pełna liczba klatek na sekundę przy kamerach CSI.
- Podgląd na żywo wraca sam, gdy serwer wideo się zrestartuje.
- Użytkownicy z rolą **Read Only** mogą oglądać wszystko, ale nie mogą już sterować dronem ani nagraniami.
- Naprawiono automatyczne łączenie modemu w Ubuntu i innych systemach z netplan; podłączony modem łączy się teraz automatycznie domyślnie.
- Bardziej niezawodne połączenia modemowe, także z modemami, które łączyły się bez uzyskania adresu internetowego.
- Strona modemu pokazuje swoje informacje od razu po otwarciu.
- Zainstalowana wersja jest widoczna w panelu bocznym.

## v6.5.0 (9 lis 2026)

- Nowe **audio z kamery**: dźwięk z mikrofonu USB lub wbudowanego mikrofonu kamery USB, kodowany w Opus. Mikrofon kamery jest wybierany automatycznie, jeśli go ma.
- Audio jest przesyłane w **podglądzie na żywo** (odcisz odtwarzacz, aby je usłyszeć) i może być wysyłane do każdej stacji naziemnej jako osobny strumień RTP/Opus na **Port Wideo + 2** dla odbiorników GStreamer lub VLC.
- Nowy **wskaźnik audio** na stronie Kamery: miernik poziomu na żywo, aktywne urządzenie i zrozumiałe wyjaśnienie, jeśli audio nie mogło wystartować. Błędny mikrofon nigdy nie przerywa wideo.
- Wybór kamery, która nie obsługuje skonfigurowanej rozdzielczości, nie zatrzymuje już wideo: strumień przechodzi na największy obsługiwany rozmiar, a log podaje, którą rozdzielczość wybrać.
- Krytyczny błąd wideo uruchamia teraz potok ponownie automatycznie.
- **Szybsze odzyskiwanie NTRIP/RTK**: po krótkiej utracie internetu poprawki wracają w ciągu kilku sekund, zamiast nawet do około 18 minut. Ciche połączenie z casterem jest wykrywane w ciągu 15 s i nawiązywane ponownie.
- **Przełącznik telemetrii steruje teraz pełnym dostępem**: router telemetrii nie przyjmuje już połączeń TCP na porcie 5760, więc stacja naziemna z wyłączoną telemetrią nie dostaje danych. Jeśli łączyłeś się przez TCP 5760, dodaj swój komputer jako stację naziemną i połącz się przez UDP.
- Wyłączenie **Włącz Punkt Końcowy** przy stacji naziemnej zatrzymuje teraz także jej wideo i audio, a nie tylko telemetrię.
- Warstwy Light i Dark na mapie lotu nie pokazują już komunikatu „API key required”.
- Etykiety wysokości zmieniono na terminy lotnicze: **REL → AGL** i **MSL → AMSL**.
- Naprawiono działania usług (przełącznik podglądu na żywo, start i zatrzymanie kamery), które kończyły się błędem w instalacjach deweloperskich.

## v6.4.3 (2 paź 2026)

- **Połączenie z kontrolerem lotu przebudowane pod kątem niezawodności**: łącze łączy się samo ponownie po restarcie kontrolera lotu, zakłóceniu USB lub późnym włączeniu zasilania.
- Nowe **automatyczne wykrywanie portu i prędkości bodów** (domyślnie, także po aktualizacji): UAVcast-Pro znajduje kontroler lotu, zapamiętuje, co zadziałało, i podąża za nim, jeśli zmieni się nazwa urządzenia.
- Nowy przycisk **Auto-detect** i działające **Connection check** na stronie Kontroler Lotu, które krok po kroku pokazują, czy urządzenie zostało znalezione, czy dane docierają i czy telemetria dociera do każdej stacji naziemnej, wraz ze zrozumiałą wskazówką naprawy dla pierwszego wykrytego problemu.
- Telemetria i wideo **startują po włączeniu zasilania, bez czekania na internet**, i zaczynają strumieniować, gdy tylko połączenie jest gotowe, bez względu na to, jak długo modem się uruchamia.
- Przeprojektowana **karta statusu na Panelu Głównym** z ogólnym podsumowaniem stanu, typem fixa GPS, baterią, sygnałem sieci komórkowej, ruchem stacji naziemnej i ostrzeżeniem o zasilaniu (zbyt niskie napięcie).
- Pobierane logi zawierają teraz migawkę `diagnostics.txt` (ustawienia, porty szeregowe, zdarzenia zasilania i USB).
- Usunięto wybór typu kontrolera (tylko ArduPilot); ustawienia połączenia stosowane są od razu, bez restartu.

## v6.4.2 (26 lip 2026)

- Bardziej niezawodne instalacje na płytkach o niskim poborze mocy (Pi Zero 2 W), z realistycznym szacunkiem czasu.
- Pełne, trwałe logowanie we wszystkich usługach, dołączane do pobieralnego archiwum logów, oraz czytelniejsze logowanie połączenia z kontrolerem lotu.
- Naprawiono: brakujący lub nieprawidłowy adres IP miejsca docelowego mógł zerwać połączenie z kontrolerem lotu. Takie adresy są teraz odrzucane w interfejsie i pomijane przez router telemetrii.

## v6.4.1 (9 lip 2026)

- Nowe **podwójne strumieniowanie z kamer**: strumieniuj dwie kamery jednocześnie, każdą z własną rozdzielczością, FPS i bitrate.
- Nowy **wskaźnik obciążenia CPU** na stronie Kamery, który ostrzega, gdy programowe kodowanie H.264 zbliża się do limitu.
- **Mapa lotu** pokazuje okno wideo dla każdego aktywnego strumienia, które można ukryć jako karty na dole mapy.
- Instalator obsługuje zmienione nazwy pakietów kamer (`rpicam-apps` → `rpicam-apps-core`) i wtyczki GStreamer, naprawiając instalacje na nowszym Raspberry Pi OS i Debianie.
- Strumieniowanie CSI przełącza się na potok GStreamer x264, gdy rpicam-apps nie obsługuje H.264 (Raspberry Pi OS Lite / Debian trixie na Pi 5).
- Wiele kamer i podwójny strumień startują niezawodnie na każdym obsługiwanym systemie, z automatycznym odzyskiwaniem, gdy strumień się zawiesi.
- Nieobsługiwane rozdzielczości nie blokują już startu kamery (w tym **Match Camera 1 Resolution**): przechwytywanie przechodzi na rozwiązanie zapasowe, a wyjście jest skalowane.

## v6.4.0 (20 maj 2026)

- Nowa strona **Strumienie Danych**: własne tablice telemetrii z wykresami, wskaźnikami, sparkline i kafelkami liczbowymi powiązanymi z dowolną wartością MAVLink lub sygnałem `NAMED_VALUE_FLOAT`. Wiele tablic, układ z przeciąganiem i zmianą rozmiaru, historia zachowana po przeładowaniu strony.
- Nowe **Wstrzykiwacze telemetrii** (Kontroler Lotu → Wstrzykiwacze): dostarczaj dane z zewnętrznych czujników do strumienia MAVLink przez HTTP, UDP lub port szeregowy jako `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Nasłuchiwanie startuje przy uruchomieniu, bez otwartego interfejsu webowego.
- Nowa karta **NTRIP / RTK**: połącz się z casterem NTRIP, przeglądaj jego mountpointy i strumieniuj poprawki RTCM do kontrolera lotu, także z casterami TLS.
- Dziękujemy Bobby Russell za propozycję funkcji i opinie z lotów jego balonu wysokogórskiego, które zainspirowały Strumienie Danych i wstrzykiwacze.

## v6.3.2 (13 kwi 2026)

- Aktualizacje zależności pod kątem bezpieczeństwa i wydajności (Vite, Axios, biblioteki backendu i frontendu, crate'y Rust).

## v6.3.1 (20 mar 2026)

- Naprawiono instalator na Raspberry Pi Compute Module.
- Więcej opcji prędkości bodów dla szeregowej telemetrii.
- Lepsza obsługa błędów i informacje zwrotne.
- Aktualizacje zależności.

## v6.3.0 (19 lut 2026)

- Nowe **Fleet Management**: podłączaj urządzenia UAVcast-Pro do Fleet Manager, aby monitorować i zarządzać całą flotą z jednego miejsca.
- Spójny wygląd UAVcast-Pro, Fleet Manager i sklepu.
- Podgląd na żywo dla własnych potoków z strumieniami RTSP na stronie Kamery.

## v6.2.3 (12 sty 2026)

- Wiele kamer CSI pojawia się jako osobne urządzenia (na przykład „Raspberry Pi Camera 0 - imx219” i „Raspberry Pi Camera 1 - imx708”).
- Rozdzielczości kamer CSI i maksymalny FPS są wykrywane z podłączonego sensora.

## v6.2.2 (5 sty 2026)

- Kategorie w panelu bocznym.
- Naprawiono przywracanie aplikacji z kopii zapasowej bazy danych.
- Ulepszone ikony na mapie lotu.
- Link do historii zmian na karcie aktualizacji.
- Naprawiono zapisywanie nagrań w niewłaściwym folderze.
- Instalator dodaje `rpicam-apps` na Ubuntu i Debianie na Raspberry Pi dla kamer CSI oraz zwiększa pamięć CMA (128 MB → 512 MB) w `config.txt` dla konfiguracji z wieloma kamerami.
- Naprawiono ręczne przełączanie kamer po wyłączeniu przełączania kanałem RC.
- Naprawiono brak ładowania danych MAVLink na kartach Radio i Inspektor bez przeładowania strony.

## v6.2.1 (29 gru 2025)

- Język chiński (tradycyjny).
- Ulepszona walidacja licencji; niektórzy użytkownicy nie mogli wyrejestrować starych urządzeń.

## v6.2.0 (20 gru 2025)

- **Obsługa arm64 i amd64**: UAVcast-Pro nie jest już ograniczony do Raspberry Pi i działa na NVIDIA Jetson, komputerach x86/x64 oraz innych urządzeniach arm64/amd64.

## v6.1.0 (7 gru 2025)

- **Obsługa dwóch kamer** z natychmiastowym przełączaniem z interfejsu lub kanałem RC (kanały 1–18).

## v6.0.5

- Naprawiono brak zapisu portu telemetrii, gdy różnił się od 14550.
- Naprawiono konflikty nazw punktów końcowych przy kilku miejscach docelowych o tym samym IP i różnych portach.

## v6.0.4

- Obsługa wszystkich typów pojazdów ArduPilot, w tym VTOL.
- Stabilniejsza obsługa połączeń MAVLink.

## v6.0.3

- Nowa strona **Analityka Lotu** z danymi MAVLink na wykresach.
- Zapis MAVLink do pliku w celu analizy.
- Ściślejsze uprawnienia dla użytkowników z rolą Read Only.

## v6.0.2

- Identyfikator systemu MAVLink i wersja MAVLink są wykrywane z kontrolera lotu.

## v6.0.1

- Bardziej niezawodny instalator na urządzeniach o niskich zasobach, takich jak Raspberry Pi Zero 2 W.
- Ulepszona konfiguracja UART na Pi Zero 2 W.

## v6.0.0

- Duże wydanie: backend przepisano w Rust dla wydajności i mniejszego zużycia zasobów, a paczka jest około 70% mniejsza.
- Nowe strony **Mapa Lotu**, **Planer Misji**, **Inspektor MAVLink** i **Radio**.
- Nowe ustawienie **Priorytet Sieci** do wyboru między Wi-Fi a modemem.
- Nowe **User Management** z rolami.
- Nowa obsługa kamer i podgląd na żywo oparte na MediaMTX.
- v6 używa nowej bazy danych: ustawień z v4 i v5 nie da się zaimportować.

Source: https://docs.uavmatrix.com/pl/reference/changelog/
