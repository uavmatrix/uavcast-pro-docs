# Wtyczki

> Czym jest wtyczka MavCraft GCS i jak z niej korzystać: instalacja z rejestru, etykiety Oficjalna, Społeczność, Sprawdzona i Niezweryfikowana, co wtyczka dodaje (motywy, układy HUD, warstwy mapy, listy kontrolne, skrypty Lua, polecenia, zastępowane widoki, sterowniki urządzeń), propozycje parametrów i misji, odznaki Steruje dronem i Dostęp do lotu, wtyczki z pełnym dostępem, pasek bezpieczeństwa, podpisy i sprawdzenia, bezpieczny start.

Wtyczki dodają gadżety, motywy, dane map, polecenia, sterowniki urządzeń i inne funkcje do MavCraft GCS bez zmieniania samej aplikacji. Instalujesz je na stronie **Wtyczki**. Wtyczki UAVmatrix, na przykład **Agent MCP** (zobacz [Kontrola agenta (MCP)](https://docs.uavmatrix.com/pl/mavcraft/plugins/agent-control/)), są wymienione w sekcji **Od UAVmatrix**.

## Rodzaje wtyczek

Strona wtyczki mówi, jakiego jest rodzaju.

| Rodzaj | Czym jest | Co działa |
| --- | --- | --- |
| **Tylko dane** (pakiet) | Motywy kolorów, układy HUD, warstwy map, listy kontrolne przed lotem i skrypty Lua dla drona. | Nic. MavCraft używa samych danych. |
| **Gadżety i strony** (wtyczka UI) | Mała strona WWW: gadżety, polecenia, strona działająca w tle albo strona zastępująca wbudowany widok. | Jej kod działa w piaskownicy. Komunikuje się z MavCraft tylko przez SDK. Zobacz [Piaskownica](https://docs.uavmatrix.com/pl/mavcraft/plugins/#the-sandbox). |
| **Sterownik urządzenia** | Odczytuje urządzenie, na przykład sonar albo czujnik gazu, na jednym porcie, który wybierzesz, i pokazuje jego wartości. | W piaskownicy wewnątrz MavCraft, z ograniczonym procesorem i pamięcią. Dostaje tylko ten jeden port. Tylko na komputerze. |
| **Program z pełnym dostępem** | Własny program na twoim komputerze, do rzeczy, których piaskownica nie obsłuży, na przykład oprogramowanie kamery albo radia producenta. | Osobny program z pełnymi uprawnieniami konta użytkownika. Zobacz [Pełny dostęp do tego komputera](https://docs.uavmatrix.com/pl/mavcraft/plugins/#full-access-to-this-computer). Tylko na komputerze. |

## Instalacja wtyczki

1. Otwórz **Wtyczki** z lewego paska. Użyj filtrów, aby pokazać tylko **Pakiety**, wtyczki **Sprawdzone**, **Aktualizacje** albo wtyczki, które **Działają z tym dronem**.

2. Wybierz wtyczkę. Panel wymienia, co wolno jej robić, zaczynając od najbardziej ryzykownych rzeczy.

3. Kliknij **Zainstaluj**. Okno poprosi o zgodę na każde uprawnienie, które wtyczka wymienia.

   - Wtyczki społecznościowe proszą o zaznaczenie pola ryzyka.
   - Wtyczka, która może sterować dronem, prosi o osobne zaznaczenie. Zobacz [Steruje dronem](https://docs.uavmatrix.com/pl/mavcraft/plugins/#flies-the-drone).
   - Wtyczka z pełnym dostępem prosi o zaznaczenie **Rozumiem, że ten program może robić wszystko, co moje konto użytkownika**, przy każdej instalacji i każdej aktualizacji.

4. Korzystaj z tego, co wtyczka dodaje, ze swojej strony. Zobacz [Co dodaje](https://docs.uavmatrix.com/pl/mavcraft/plugins/#what-it-adds).

Aby zarządzać zainstalowanymi wtyczkami, otwórz **Aplikacja › Wtyczki**. Tam możesz włączyć lub wyłączyć wtyczkę, cofnąć aktualizację, usunąć wtyczkę albo od razu wyłączyć wszystkie, przyciskiem **Wszystkie wtyczki wyłączone**.

Nic nie instaluje się ani nie aktualizuje samo. Aktualizacja, która dodaje uprawnienie, pyta cię ponownie. Aktualizacje czekają, aż wszystkie drony będą rozbrojone.

## Co dodaje

Strona wtyczki ma listę **Co dodaje**. Każda pozycja ma przycisk, który z niej korzysta, więc nie musisz niczego szukać w aplikacji. Przyciski działają, gdy wtyczka jest włączona.

| Pozycja | Przycisk | Co się dzieje |
| --- | --- | --- |
| Gadżet | **Dodaj do Lotu** albo **Pokaż** | Dodaje gadżet do widoku Lot albo pokazuje ten, który już tam jest. |
| Motyw kolorów | **Użyj** | Przełącza aplikację na ten motyw. Możesz go też wybrać w **Aplikacja › Wygląd › Motyw wtyczki**. |
| Układ HUD | **Użyj w HUD** | Zastępuje twój układ HUD dla tego typu pojazdu. **Resetuj** w edytorze układu HUD przywraca domyślny. |
| Warstwa mapy | **Pokaż** albo **Ukryj** | Pokazuje warstwę na każdej mapie. Warstwy wtyczek znajdziesz też w **Mapa › Warstwy wtyczki**. |
| Lista kontrolna przed lotem | **Dodaj do przedlotu** | Dodaje pozycje do twojej listy kontrolnej przed lotem. Stają się twoje, więc zostaną, nawet gdy usuniesz wtyczkę. |
| Skrypt Lua | **Zainstaluj na dronie** | Kopiuje skrypt do kontrolera lotu (tylko ArduPilot). Tylko przy rozbrojonych wszystkich dronach i po potwierdzeniu. |
| Polecenie | **Uruchom** | Uruchamia polecenie Ctrl+K. Zobacz [Polecenia](https://docs.uavmatrix.com/pl/mavcraft/plugins/#commands). |
| Zastępuje widok | **Użyj zamiast widoku Lot** (albo innego widoku) | Zobacz [Widoki pokazywane przez wtyczkę](https://docs.uavmatrix.com/pl/mavcraft/plugins/#views-shown-by-a-plugin). |
| Wartość | (brak) | Wartość ze sterownika urządzenia. Zobacz [Sterowniki urządzeń](https://docs.uavmatrix.com/pl/mavcraft/plugins/#device-drivers). |

### Motywy

Motyw wtyczki zmienia kolory, a może też zmienić czcionki, rozmiary i kształty w całej aplikacji. Działa tylko wtedy, gdy jego wtyczka jest włączona. W bezpiecznym starcie, gdy wtyczka jest wyłączona, oraz po **Wszystkie wtyczki wyłączone** aplikacja wraca do zwykłego wyglądu.

Gdy motyw wtyczki jest włączony, na dole okna widać [pasek bezpieczeństwa](https://docs.uavmatrix.com/pl/mavcraft/plugins/#the-safety-strip).

### Polecenia

Wtyczki mogą dodawać polecenia w trzech miejscach:

- **Ctrl+K**, paleta poleceń;
- **menu kontekstowe prawego przycisku każdej mapy**, z miejscem, w które kliknąłeś;
- **menu pojazdu**, z tym pojazdem.

Każde polecenie pokazuje się z nazwą wtyczki. Polecenie nie może zrobić nic, czego wtyczka sama nie może zrobić: każde jej wywołanie jest sprawdzane pod kątem uprawnień. Jeśli polecenie potrzebuje gadżetu wtyczki, a żaden nie jest pokazany, MavCraft każe najpierw pokazać gadżet.

Niektóre wtyczki uruchamiają stronę bez okna, gdy są włączone, więc ich polecenia działają bez gadżetu. Służy do tego uprawnienie **Działanie w tle**.

### Propozycje

Wtyczka może sugerować zmiany parametrów albo misję. Nigdy ich nie zapisuje. Dostajesz kartę z tym, co wtyczka sugeruje:

1. Naciśnij **Sprawdź**. Zmiany trafiają do **Parametry**, a misja do **Plan**, jako niezapisane edycje oznaczone nazwą wtyczki.
2. Sprawdź je. Zmień je albo odrzuć, jak chcesz.
3. Dopiero twoje **Zapisz** wysyła cokolwiek do drona.

Naciśnij **Odrzuć**, aby odrzucić sugestię.

### Widoki pokazywane przez wtyczkę

Wtyczka z uprawnieniem **Zastępowanie wbudowanych widoków** może pokazać własną stronę zamiast widoku Lot, Plan, Konfiguracja, Parametry albo Narzędzia. Nic się nie zmienia, dopóki nie naciśniesz **Użyj zamiast widoku Lot** (albo widoku, który wtyczka wskazuje) na jej stronie.

Widok pokazuje wtedy pasek u góry z napisem **Pokazuje** i nazwą wtyczki oraz przycisk **Użyj wbudowanego widoku**. Jedno kliknięcie wraca do wbudowanego widoku, a MavCraft pamięta twój wybór dla tego widoku. [Pasek bezpieczeństwa](https://docs.uavmatrix.com/pl/mavcraft/plugins/#the-safety-strip) zostaje na dole. Nic nie jest zastępowane w bezpiecznym starcie ani wtedy, gdy wtyczka jest wyłączona.

### Sterowniki urządzeń

Sterownik odczytuje urządzenie na porcie szeregowym tego komputera, na gnieździe UDP albo w połączeniu TCP. Na stronie wtyczki, w sekcji **Port urządzenia**:

1. Wybierz port (a dla portu szeregowego także prędkość) albo wpisz adres urządzenia.
2. Naciśnij **Uruchom**.

Strona pokazuje, czy sterownik działa, ile wartości na sekundę odczytuje, jakie są jego wartości i ostatni błąd. Wartości liczbowe pokazują się też w **Status** w sekcji **Wartości wtyczek**, w wyborze wartości gadżetów (Szybkie wartości, zegary, słupki) i w regułach ostrzeżeń, z nazwami w rodzaju „Odległość (Czujnik linii)”.

Sterownik nie może przejąć portu szeregowego, z którego korzysta łącze z dronem. Jeśli się nie uda, próbuje trzy razy, a potem zostaje zatrzymany, aż naciśniesz **Uruchom**. Sterowniki działają tylko na komputerach.

## Etykiety

Każda wtyczka ma jedną z tych etykiet.

| Etykieta | Znaczenie |
| --- | --- |
| **Oficjalna** | Stworzona przez UAVmatrix. |
| **Społeczność** | Stworzona przez kogoś innego i dodana do rejestru przez pull request. UAVmatrix nie przetestował jej w pełni. Jej instalator prosi o zaznaczenie pola ryzyka. Najpierw przetestuj ją w symulatorze. |
| **Sprawdzona** | Wtyczka społecznościowa, której obecną wersję przeczytał opiekun. To nie obietnica, że można nią bezpiecznie latać. |
| **Niezweryfikowana** | Wczytana z folderu na twoim komputerze, a nie z rejestru. Zobacz [Niezweryfikowane wtyczki](https://docs.uavmatrix.com/pl/mavcraft/plugins/#unverified-plugins). |

Dwie czerwone etykiety ostrzegają o tym, co wtyczka może robić:

- **Steruje dronem**: może wysyłać polecenia lotu. Zobacz [Steruje dronem](https://docs.uavmatrix.com/pl/mavcraft/plugins/#flies-the-drone).
- **Pełny dostęp do tego komputera**: uruchamia własny program. Zobacz [Pełny dostęp do tego komputera](https://docs.uavmatrix.com/pl/mavcraft/plugins/#full-access-to-this-computer).

## Uprawnienia

Okno instalacji wymienia wszystkie uprawnienia, zanim się zgodzisz. Aktualizacja, która dodaje uprawnienie, pyta ponownie.

| Uprawnienie | W oknie | Co pozwala wtyczce zrobić | Ryzyko |
| --- | --- | --- | --- |
| `telemetry.read` | Odczyt telemetrii | Odczyt położenia, wysokości, prędkości, baterii i trybu twoich dronów oraz wartości działających sterowników urządzeń. | Niskie |
| `gadget` | Dodawanie gadżetów | Dodawanie gadżetów do widoku Lot i zachowywanie ich ustawień razem z twoim układem. | Niskie |
| `notify` | Pokazywanie komunikatów | Pokazywanie krótkich wyskakujących komunikatów z jej nazwą, do 6 na minutę. | Niskie |
| `storage` | Zachowywanie własnych ustawień | Przechowywanie małego zbioru na tym komputerze, do 256 KB. | Niskie |
| `net` | Dostęp do internetu | Pobieranie adresów https, tylko z hostów, które wymienia. Pakiet używa tego do kafelków mapy. | Średnie |
| `service` | Działanie w tle | Uruchamianie strony bez okna, gdy wtyczka jest włączona. | Średnie |
| `params.propose` | Proponowanie zmian parametrów | Odczyt parametrów drona i sugerowanie nowych wartości. Nic nie jest zapisywane, dopóki nie naciśniesz Zapisz. | Średnie |
| `mission.propose` | Proponowanie misji | Odczyt planu i sugerowanie misji. Nic nie jest wysyłane, dopóki nie naciśniesz Zapisz. | Średnie |
| `ui.replace` | Zastępowanie wbudowanych widoków | Pokazywanie własnej strony zamiast wbudowanego widoku, tylko po tym, jak to włączysz. | Średnie |
| `local.server` | Nasłuch na tym komputerze | Nasłuch na 127.0.0.1, tylko dla programów na tym komputerze. Używa go Agent MCP. | Średnie |
| `device.port` | Użycie portu urządzenia | Odczyt i zapis jednego portu, który wybierzesz na jej stronie. Bez dronów, plików i internetu. Tylko sterowniki. | Wysokie |
| `vehicle.scripts` | Wgrywanie skryptów Lua na drona | Oferowanie skryptów Lua, które możesz zainstalować na kontrolerze lotu, tylko gdy naciśniesz Zainstaluj i wszystkie drony są rozbrojone. | Wysokie |
| `flight.command` | Sterowanie dronem | Wysyłanie poleceń lotu przez bramkę poleceń, tylko do dronów, na które pozwolisz. Pokazywane z czerwoną odznaką **Steruje dronem**. | Wysokie |
| `system.full` | Pełny dostęp do tego komputera | Uruchamianie własnego programu z uprawnieniami konta użytkownika. MavCraft nie może ograniczyć tego, co on robi. | Pełne (powyżej wysokiego) |

Nie ma uprawnienia do surowych komunikatów MAVLink, uzbrajania poza bramką poleceń, zapisywania parametrów bez twojej zgody, łączy ani plików. Port sterownika to port, który wybierasz, nigdy łącze z dronem.

## Steruje dronem

Wtyczka z uprawnieniem `flight.command` ma czerwoną odznakę **Steruje dronem** na swojej karcie w rejestrze, w oknie instalacji i na liście wtyczek. Jej okno instalacji wymaga dodatkowego zaznaczenia.

- **Tylko przez bramkę poleceń.** Wtyczka wysyła wpisane żądania, na przykład start, lot do punktu, krążenie, powrót albo lądowanie. MavCraft sprawdza każde z nich pod kątem typu drona, jego stanu i twoich limitów, a nadzorca wtyczki pilnuje zadania. Wtyczka nigdy nie wysyła poleceń bezpośrednio do drona.
- **Nic nie leci, dopóki na to nie pozwolisz.** Sama instalacja niczego nie przyznaje. Na stronie wtyczki, w sekcji **Dostęp do lotu**, wybierz dla każdego drona: **Nie (tylko widzi)**, **Pytaj przy każdym zadaniu** (każde zadanie czeka, aż je zatwierdzisz w górnym pasku) albo **Bez pytania**. Wybierz **Ta sesja** albo **Zawsze**.
- **Zatrzymaj w każdej chwili.** **Cofnij** (dla jednego drona albo **Cofnij wszystko**) natychmiast zatrzymuje zadania wtyczki; drony utrzymują pozycję. **Zatrzymaj** w górnym pasku albo na pasku bezpieczeństwa robi to samo. Wyłączenie wtyczki, jej usunięcie, aktualizacja i **Wszystkie wtyczki wyłączone** także zatrzymują jej zadania.
- **Ty zawsze przejmujesz stery.** Jeśli zmienisz tryb, poruszysz drążkami albo naciśniesz Return, zadanie natychmiast puszcza ten dron.
- **Tylko symulatory.** W tej wersji każdy prawdziwy dron jest odrzucany, na cokolwiek byś pozwolił. Niezweryfikowana wtyczka może sterować wyłącznie symulatorami.

Limity, których wtyczka musi przestrzegać, na przykład najwyższa wysokość i największa odległość, ustawiasz w **Aplikacja › Wtyczki › Limity dla latających wtyczek**. Obowiązują każdą latającą wtyczkę, także Agent MCP. Każde żądanie, odmowa i polecenie są zapisywane w `plugin-flight-audit.jsonl` w folderze logów.

Agent MCP opisuje [Kontrola agenta (MCP)](https://docs.uavmatrix.com/pl/mavcraft/plugins/agent-control/).

## Pełny dostęp do tego komputera

Wtyczka z pełnym dostępem uruchamia własny program na twoim komputerze, z uprawnieniami konta użytkownika. Może czytać, zmieniać i wysyłać twoje pliki, korzystać z sieci i urządzeń oraz robić wszystko, co ty. MavCraft nie może zamknąć jej w piaskownicy. Dlatego:

- nosi największą czerwoną etykietę, **Pełny dostęp do tego komputera**, na swojej karcie, stronie i w **Aplikacja › Wtyczki**;
- okno instalacji prosi o zaznaczenie **Rozumiem, że ten program może robić wszystko, co moje konto użytkownika**, przy każdej instalacji i każdej aktualizacji;
- w rejestrze musi być open source, jej program jest budowany ze źródeł przez rejestr, a każda wersja jest sprawdzana przez opiekuna. MavCraft odmawia instalacji wersji, która nie została sprawdzona;
- przed każdym uruchomieniem MavCraft sprawdza, czy program to ten, który podpisał rejestr. Jeśli został zmieniony, nie uruchomi się.

Jej polecenia lotu nadal przechodzą wyłącznie przez bramkę poleceń, do dronów, na które pozwolisz.

Na stronie wtyczki, w sekcji **Program**, widzisz, czy działa, ile razy uruchomiła się ponownie po awarii oraz jej dziennik. **Zatrzymaj** wstrzymuje ją, aż naciśniesz **Uruchom**. Jeśli ulegnie awarii trzy razy z rzędu, zostaje zatrzymana, aż naciśniesz **Uruchom**.

Nigdy nie działa w bezpiecznym starcie. **Wszystkie wtyczki wyłączone**, wyłączenie, usunięcie, aktualizacja lub cofnięcie wersji, blokada z rejestru i zamknięcie MavCraft zatrzymują ją oraz wszystko, co uruchomiła. Wtyczki z pełnym dostępem działają tylko na komputerach.

Instaluj ją tylko wtedy, gdy ufasz jej autorowi i potrzebujesz tego, co robi.

## Pasek bezpieczeństwa

Gdy motyw wtyczki jest włączony, widok jest pokazywany przez wtyczkę albo wtyczka steruje dronem, MavCraft trzyma cienki pasek na dole okna. Żadna wtyczka nie może go zasłonić ani zmienić jego wyglądu. Pokazuje:

- ile dronów jest uzbrojonych;
- najnowszy krytyczny alarm albo failsafe;
- która wtyczka steruje dronem, z przyciskiem **Zatrzymaj**;
- **Użyj wbudowanego widoku**, gdy wtyczka pokazuje widok;
- **Wszystkie wtyczki wyłączone**, co wymaga potwierdzenia na samym pasku.

## Podpisy i sprawdzenia

Wtyczki z rejestru są sprawdzane przed instalacją.

- **Podpisana lista.** Rejestr publikuje swoją listę wtyczek (`index.json`) z podpisem Ed25519. MavCraft zawiera klucze publiczne rejestru. Lista, której żaden z tych kluczy nie potwierdza, jest odrzucana, także jej zapisana kopia.
- **Sprawdzenie pakietu.** Pobrany pakiet musi mieć rozmiar i skrót SHA-256 podane na podpisanej liście. Jeśli nie ma, MavCraft go nie rozpakowuje.
- **Sprawdzenie plików.** Podpisana lista zawiera też SHA-256 każdego pliku w pakiecie. Po rozpakowaniu nic nie może brakować, być zmienione ani dochodzić. Wtyczki z pełnym dostępem nie można zainstalować bez tej listy.
- **Sprawdzenie manifestu.** Plik `plugin.toml` w pakiecie musi dokładnie zgadzać się z podpisanym wpisem, łącznie z uprawnieniami, hostami, do których może sięgać, i gadżetami.
- **Bezpieczne rozpakowanie.** Pliki są rozpakowywane do nowego folderu. Ścieżki prowadzące poza ten folder oraz dowiązania są odrzucane.
- **Lista blokad.** Rejestr może zablokować wtyczkę. MavCraft ją wtedy wyłącza: wtyczka, która może sterować dronem, zatrzymuje się od razu, a inne przy następnym rozbrojeniu. Zablokowanej wtyczki nie można ponownie włączyć.

Wtyczki wczytane z folderu nie są podpisane przez rejestr, więc zawsze dostają etykietę **Niezweryfikowana**.

## Niezweryfikowane wtyczki

Wtyczka wczytana z folderu na twoim komputerze działa tylko z symulatorem, trybem demo albo odtwarzaniem logu. Aby pozwolić jej działać z prawdziwymi dronami, włącz **Niezweryfikowane wtyczki na prawdziwych dronach** w **Aplikacja › Wtyczki**. Wyłącz go ponownie, gdy już nie jest potrzebny.

Dwie rzeczy nigdy nie zmieniają się przez ten przełącznik:

- Niezweryfikowana wtyczka może sterować wyłącznie symulatorami.
- Program niezweryfikowanej wtyczki z pełnym dostępem uruchamia się tylko wtedy, gdy włączysz **Uruchamiaj niezweryfikowane wtyczki z pełnym dostępem** w **Aplikacja › Wtyczki**, i nigdy wtedy, gdy podłączony jest prawdziwy dron. Ten przełącznik służy twórcom wtyczek.

## Piaskownica

Kod wtyczek nie działa w głównym oknie MavCraft.

- Strona wtyczki UI jest pokazywana w odizolowanej ramce. Nie ma ciasteczek, pamięci lokalnej, dostępu do wewnętrznych części aplikacji ani dostępu do okna MavCraft.
- Może wczytywać tylko własne pliki. Nie może sama otwierać połączeń sieciowych ani ramek.
- Każde wywołanie do MavCraft przechodzi przez pośrednika, który sprawdza je pod kątem uprawnień, na które się zgodziłeś. Wyłączona wtyczka nic nie dostaje.
- Dostęp do sieci idzie tylko przez MavCraft, tylko do hostów wymienionych przez wtyczkę, po https.
- Sterownik urządzenia działa w interpreterze wewnątrz MavCraft, z limitami procesora i pamięci. Dostaje tylko swój port.

## Bezpieczny start

Aby uruchomić MavCraft z wyłączonymi wszystkimi wtyczkami, uruchom go z opcją `--no-plugins`. Możesz też w trakcie pracy nacisnąć **Aplikacja › Wtyczki › Wszystkie wtyczki wyłączone**. Nic nie działa, dopóki nie włączysz wtyczek z powrotem: żadne gadżety, motywy, zastąpione widoki, sterowniki, programy ani zadania lotu. Strona Wtyczki pokazuje komunikat, gdy MavCraft został uruchomiony w trybie bezpiecznym.

## Dobre nawyki

- Instaluj tylko to, czego potrzebujesz, i przeczytaj uprawnienia, zanim się zgodzisz.
- Gdy masz wybór, wybieraj pakiet albo sprawdzoną wtyczkę.
- Przetestuj wtyczkę społecznościową lub niezweryfikowaną najpierw w symulatorze albo w trybie demo.
- Trzymaj wyłączone **Niezweryfikowane wtyczki na prawdziwych dronach** i **Uruchamiaj niezweryfikowane wtyczki z pełnym dostępem**, chyba że masz powód, by je włączyć.
- Zgłoś szkodliwą wtyczkę do [rejestru wtyczek](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Przykładowe wtyczki

[Rejestr wtyczek](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) ma przykład każdego rodzaju. Wczytaj jeden przez **Wtyczki › Wczytaj z folderu…**, aby zobaczyć, co robi.

| Przykład | Pokazuje |
| --- | --- |
| Rain watch | Gadżet z prognozą opadów i ostrzeżeniem. Zobacz [Rain watch](https://docs.uavmatrix.com/pl/mavcraft/plugins/rain-watch/). |
| Field pack | Motyw, układ HUD, warstwy mapy, listę kontrolną i skrypt Lua. |
| Quick commands | Polecenia w Ctrl+K oraz w menu mapy i pojazdu, z propozycjami parametrów i misji. |
| Simple cockpit | Duży kokpit z dużymi liczbami, którego możesz użyć zamiast widoku Lot. |
| Krążenie tutaj | Latająca wtyczka: krąży symulatorem wokół miejsca, w którym się znajduje. |
| Line sensor | Sterownik urządzenia dla szeregowego czujnika odległości. |
| Hello (pełny dostęp) | Program z pełnym dostępem, który pokazuje wyskakujący komunikat, gdy dron wzniesie się powyżej 10 m. |

## Strony w tej sekcji

- [Kontrola agenta (MCP)](https://docs.uavmatrix.com/pl/mavcraft/plugins/agent-control/): wtyczka Agent MCP, która pozwala agentom AI latać symulatorami.
- [Rain watch](https://docs.uavmatrix.com/pl/mavcraft/plugins/rain-watch/): oficjalna przykładowa wtyczka.
- [Budowanie wtyczki](https://docs.uavmatrix.com/pl/mavcraft/plugins/developers/): jak napisać wtyczkę każdego rodzaju, przetestować ją i dodać do rejestru.

Source: https://docs.uavmatrix.com/pl/mavcraft/plugins/
