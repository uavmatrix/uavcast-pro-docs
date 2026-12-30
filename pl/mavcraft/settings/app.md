# Aplikacja, Logi i Pomoc

> Zmień motyw, język i jednostki MavCraft GCS, zarządzaj wtyczkami i aktualizacjami, znajdź i odtwórz logi lotów oraz wyślij diagnostykę do wsparcia.

Te panele znajdują się w **lewym pasku**. Dotyczą samego MavCraft, a nie jednego pojazdu.

## Wygląd

![Sekcja Wygląd: motyw Ciemny lub Jasny, rozmiar interfejsu od 80 do 150, język i włączony Ekran startowy](https://docs.uavmatrix.com/pl/img/mavcraft/settings/app-appearance.webp)

- **Motyw:** ciemny albo jasny, do jasnego dziennego światła.
- **Rozmiar interfejsu:** powiększa lub pomniejsza wszystko. **Ctrl +**, **Ctrl −** i **Ctrl 0** robią to samo.
- **Język:** MavCraft obsługuje 36 języków. Zmiana następuje od razu.
- **Ekran startowy:** pokazywany w widoku Lot, gdy nie jest podłączony żaden dron, z Twoimi dronami i tym, nad czym pracowałeś ostatnio.

## Jednostki

![Sekcja Jednostki: systemy Metryczny, Imperialny i Lotniczy oraz wybór jednostek dla odległości, wysokości, prędkości, prędkości wznoszenia i temperatury](https://docs.uavmatrix.com/pl/img/mavcraft/settings/app-units.webp)

Wybierz **System** albo ustaw każdą jednostkę osobno. **Lotniczy** używa stóp dla wysokości, węzłów i stóp na minutę, a metrów dla odległości.

Jednostki zmieniają tylko to, co widzisz. Parametry na pojeździe zachowują własne jednostki.

## Wtyczki

![Sekcja Wtyczki: Wszystkie wtyczki wyłączone, ustawione na Wył., i przycisk Otwórz Wtyczki](https://docs.uavmatrix.com/pl/img/mavcraft/settings/app-plugins.webp)

**Wszystkie wtyczki wyłączone** zatrzymuje naraz wszystkie wtyczki. Użyj tego, aby sprawdzić, czy wtyczka powoduje problem. **Otwórz Wtyczki** pokazuje listę wtyczek, które możesz zainstalować. Zobacz [Wtyczki](https://docs.uavmatrix.com/pl/mavcraft/plugins/).

### Limity dla latających wtyczek

![Sekcja Limity dla latających wtyczek: najwyższa wysokość 120 m, najdalej od startu 500 m, najwyższa prędkość 15 m/s, najniższa bateria 25 %, największe pochylenie 60° i najdłuższe zadanie 30 minut](https://docs.uavmatrix.com/pl/img/mavcraft/settings/app-limits.webp)

Żadna wtyczka, która steruje dronem, nie może wyjść poza te limity, łącznie z agentami AI. Dodatkowo dla każdego drona i każdej wtyczki wybierasz, czy w ogóle może latać. Zobacz [Kontrola agentów](https://docs.uavmatrix.com/pl/mavcraft/plugins/agent-control/).

## Aktualizacje

- **Sprawdzaj aktualizacje** szuka nowej wersji przy starcie aplikacji i co kilka godzin. Nic nie jest pobierane ani instalowane, dopóki sam tego nie wybierzesz.
- **Kanał:** **Stabilny** jest dla wszystkich. **Beta** dostaje nowe funkcje wcześniej.
- **Sprawdź teraz** szuka od razu.

Aktualizacja nigdy nie jest instalowana, gdy pojazd jest uzbrojony.

## Otwieranie plików

MavCraft otwiera logi telemetrii (`.tlog`), logi lotów (`.bin`, `.ulg`) i misje (`.plan`, `.waypoints`) po kliknięciu ich dwukrotnie. Aby ustawić go jako domyślną aplikację:

**Windows**

Kliknij prawym przyciskiem log i wybierz **Otwórz za pomocą › Wybierz inną aplikację**. Wybierz MavCraft GCS i zaznacz **Zawsze**.

**macOS**

Zaznacz log w Finderze i naciśnij **⌘I**. W sekcji **Otwórz w** wybierz MavCraft GCS, a następnie kliknij **Zmień wszystkie**.

**Linux**

Kliknij prawym przyciskiem log i wybierz **Otwórz za pomocą**. Wybierz MavCraft GCS i ustaw go jako domyślny. Wymaga to pakietu `.deb` lub `.rpm`.

## Logi

Panel **Logi** zapisuje każdy lot i odtwarza go.

### Nagrywanie

![Sekcja Nagrywanie: log telemetrii Zawsze, folder, włączone Zapisuj log po każdym locie, Usuń stare logi Nigdy i wyłączone Zapisuj log CSV](https://docs.uavmatrix.com/pl/img/mavcraft/settings/logs-recording.webp)

- **Log telemetrii:** **Zawsze** zapisuje wszystko od chwili połączenia. **Tylko po uzbrojeniu** zachowuje tylko sesje, w których pojazd był uzbrojony.
- **Folder:** gdzie są zapisywane logi. Ikona folderu go otwiera.
- **Zapisuj log po każdym locie:** tworzy jeden plik na lot.
- **Usuń stare logi:** usuwa logi telemetrii starsze niż to. Logi pobrane z pojazdu są zachowane.
- **Zapisuj log CSV:** zapisuje też plik, który możesz otworzyć w arkuszu kalkulacyjnym.
- **Dodaj zakładkę:** oznacza ten moment w logu. Naciśnij **B** w locie.

### Dziennik operatora

![Sekcja Dziennik operatora, na razie pusta: polecenia, zmiany trybu, zapisy parametrów i zakładki pojawiają się tutaj](https://docs.uavmatrix.com/pl/img/mavcraft/settings/logs-operator.webp)

Lista tego, co zrobiłeś: polecenia, zmiany trybu, zmienione parametry i zakładki, z czasem i odpowiedzią pojazdu.

### Pliki logów

![Sekcja Pliki logów z przyciskiem Otwórz log, aby odtworzyć](https://docs.uavmatrix.com/pl/img/mavcraft/settings/logs-files.webp)

Twoje logi, od najnowszego. **Odtwórz** odtwarza lot ponownie na mapie i w HUD. **Eksportuj** zapisuje go jako CSV, KML dla Google Earth albo GPX.

## Pomoc

Panel **Pomoc** zawiera numer wersji, linki i skróty klawiszowe oraz pomaga, gdy coś jest nie tak.

### Diagnostyka

![Sekcja Diagnostyka: Pobierz diagnostykę…, Kopiuj diagnostykę, Otwórz stronę zgłoszeń, szczegółowy dziennik wyłączony oraz dziennik aplikacji z przyciskiem Pokaż](https://docs.uavmatrix.com/pl/img/mavcraft/settings/help-diagnostics.webp)

Jeśli coś nie działa:

1. Włącz **Szczegółowy dziennik**.
2. Spowoduj ponownie problem.
3. Kliknij **Pobierz diagnostykę…** i wyślij plik do wsparcia albo dołącz go do zgłoszenia na GitHubie.

Klucze, tokeny i hasła są usuwane z pliku. Nic nie jest wysyłane samo z siebie. Zaznacz **Dołącz najnowszy log lotu** tylko wtedy, gdy chcesz udostępnić, gdzie latałeś.

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/app/
