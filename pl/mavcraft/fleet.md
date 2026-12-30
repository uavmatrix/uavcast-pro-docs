# Flota

> Używaj panelu Flota w widoku Lot MavCraft GCS, aby wybierać, sterować i prowadzić kilka dronów, prowadzić formację i wysłać jeden plan do floty.

MavCraft GCS jest w wersji alfa. Spodziewaj się błędów i dokładnie testuj każdy nowy sposób pracy, zanim na nim polegasz.

Panel **Flota** wyświetla wszystkie pojazdy, które sparowałeś z MavCraft GCS. Wybierz w nim jeden lub kilka pojazdów, a następnie wyślij im polecenia, poleć nimi w formacji albo przekaż im ten sam plan.

## Panel Flota

![Panel Flota w widoku Lot z czterema pojazdami: Copter 1 jest aktywny i uzbrojony na 42 m z baterią na 76 procent; Copter 2 jest także uzbrojony i zaznaczony; Copter 3 jest rozbrojony w trybie Krążenie z ostrzeżeniem o baterii; Copter 4 jest uzbrojony z nieaktualnym łączem. Pasek poleceń znajduje się na dole panelu](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Każdy wiersz pokazuje jeden pojazd:

- Jego nazwa, z oznaczeniem **Aktywny** i koroną przy aktywnym pojeździe.
- Jego tryb lotu, wysokość nad startem i odległość od startu albo ostrzeżenie, na przykład *Bateria na 31%*.
- **UZBROJONY** albo **Rozbrojony**, poziom baterii oraz kropka łącza: zielona, gdy dane są aktualne, bursztynowa, gdy są nieaktualne, czerwona, gdy łącze zostało utracone.

Nagłówek panelu pokazuje, ile pojazdów jest zaznaczonych z wszystkich.

## Zaznaczanie i ustawianie pojazdu jako aktywnego

- Kliknij wiersz, aby zaznaczyć ten pojazd. Kliknięcie z klawiszem Shift lub Ctrl dodaje pojazd do zaznaczenia.
- Kliknij dwukrotnie wiersz albo naciśnij na nim Enter, aby ustawić ten pojazd jako **aktywny**. HUD, **Konfiguracja** i **Parametry** podążają za aktywnym pojazdem, chyba że HUD zachowasz dla jednego pojazdu opcją **Zachowaj HUD na tym pojeździe**.
- **Zaznacz wszystkie** wybiera każdy pojazd. **Wyczyść** opróżnia zaznaczenie.
- Gdy zaznaczono dwa lub więcej pojazdów, **Zapisz jako grupę** nadaje nazwę zaznaczeniu. Zapisane grupy pojawiają się jako znaczniki nad wierszami: kliknij znacznik, aby zaznaczyć jego członków, a przyciskiem usuwania usuniesz grupę.
- Kliknij prawym przyciskiem wiersz, aby otworzyć jego menu.

![Menu kontekstowe dla Copter 2 w panelu Flota: Pokaż na mapie, Ustaw jako aktywny, Zachowaj HUD na tym pojeździe, Leć za mną, Prowadź formację, Konfiguracja, Parametry, Wideo, Nazwa i kolor, Ikona pojazdu, Etykiety pojazdów, Grupy, Tryb, Powrót do punktu startu, Ląduj, Zatrzymaj i utrzymaj, Rozłącz i Usuń parowanie](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menu ma te działania dla jednego pojazdu:

- **Pokaż na mapie** centruje mapę na nim i podąża za nim.
- **Ustaw jako aktywny**, **Zachowaj HUD na tym pojeździe**, **Konfiguracja**, **Parametry** i **Wideo**.
- **Leć za mną…** oraz **Prowadź formację**.
- **Nazwa i kolor**, **Ikona pojazdu**, **Etykiety pojazdów** i **Grupy**.
- **Tryb**, **Powrót do punktu startu**, **Ląduj** i **Zatrzymaj i utrzymaj**, które działają tylko na tym pojeździe.
- **Rozłącz** przestaje nasłuchiwać pojazdu, ale zachowuje parowanie. **Usuń parowanie** usuwa go z floty.

## Wydawanie poleceń zaznaczonym pojazdom

Pasek poleceń na dole panelu wysyła polecenia do zaznaczonych pojazdów. Gdy nic nie jest zaznaczone, wysyła do całej floty, a etykieta to pokazuje (*Polecenie, wszystkie 4 pojazdy*).

![Pasek poleceń floty dla dwóch zaznaczonych pojazdów: przyciski Uzbrój, Start, Misja, Tryb, RTL, Ląduj i Rozbrój w jednym rzędzie; pod nimi przycisk Formacja i czerwony pasek Przytrzymaj, aby zatrzymać wszystkie](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Przyciski to **Uzbrój**, **Start**, **Misja**, **Tryb**, **RTL**, **Ląduj** i **Rozbrój**. **Tryb** pokazuje najpierw tryby lotu wspólne dla wszystkich celów, a potem te, które mają tylko niektóre z nich.

Każde polecenie otwiera podgląd, zanim cokolwiek zostanie wysłane. Podgląd pokazuje, co się stanie z każdym pojazdem, na przykład *Ląduje tutaj z 40 m*, i wypisuje każdy pominięty pojazd oraz powód, na przykład *Już rozbrojony*. Możesz rozłożyć wysokości, aby każdy pojazd wznosił się o stopień wyżej niż poprzedni, oraz ustawić odstęp startu w sekundach, aby pojazdy startowały jeden po drugim. Przesuń, aby wysłać.

**Przytrzymaj, aby zatrzymać wszystkie** zatrzymuje każdy uzbrojony pojazd w miejscu, w którym się znajduje. Przytrzymaj przycisk przez jedną sekundę.

## Lot w formacji

Formacja ma jednego lidera i skrzydłowych. Lider leci jak zwykle, a skrzydłowi utrzymują swoje miejsca wokół niego.

![Okno Lot w formacji: Copter 1 jako lider, wybrany kształt Litera V, odstęp 15 m i warstwy wysokości 5 m. Copter 2 jest zaznaczony jako skrzydłowy na warstwie 1 i 5 m wyżej; Copter 3 jest zaznaczony, ale nie leci; Copter 4 nie jest zaznaczony. Suwak na dole brzmi Przesuń, aby rozpocząć z 1 skrzydłowym](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Aby rozpocząć formację:

1. Zaznacz pojazdy, dwa lub więcej, i wybierz **Formacja** na pasku poleceń. Albo kliknij prawym przyciskiem pojazd i wybierz **Prowadź formację**.
2. Wybierz **Lider**. Najpierw wybierany jest aktywny pojazd.
3. Wybierz kształt: Litera V, Linia w poprzek, Kolumna, Ukos w prawo, Ukos w lewo, Romb, Kwadrat lub Okrąg.
4. Ustaw **Odstęp**, od 5 do 200 m między sąsiednimi miejscami, oraz **Warstwy wysokości**, od 0 do 20 m, tak aby żadni dwaj skrzydłowi nie lecieli na tej samej wysokości.
5. Zaznacz skrzydłowych. Aby dołączyć, skrzydłowy musi być uzbrojony, lecieć i mieć pozycję. Pojazd, który nie jest gotowy, podaje powód, na przykład *Nie leci*.
6. Przesuń, aby rozpocząć.

Od tej chwili skrzydłowi przełączają się na Guided i podążają za pozycją oraz kursem lidera. Leć do, Misja, Utrzymanie, wysokość i prędkość wysyłane do grupy trafiają do lidera, a skrzydłowi za nim podążają. Powrót, Ląduj i zmiany trybu trafiają do każdego pojazdu. Skrzydłowy opuszcza formację, gdy zmieni się jego tryb albo wyślesz mu własne polecenie. Samoloty lecą w punkcie przed swoim miejscem i przyspieszają lub zwalniają, aby go utrzymać.

**Zatrzymaj** na pasku formacji w panelu Flota kończy formację, a skrzydłowi utrzymują swoje położenie, dopóki nie wyślesz im polecenia. Jeśli lider zostanie utracony albo się rozbroi, każdy skrzydłowy utrzymuje pozycję.

## Wysyłanie jednego planu do floty

W widoku Plan przycisk **Do floty** na pasku narzędzi wysyła jeden plan do kilku pojazdów, każdego na własną trasę. Potrzebne są dwa lub więcej pojazdów we flocie.

![Pasek narzędzi widoku Plan z kartami Misja, Ogrodzenie i Punkty zbiórki, przyciskami Odczytaj i Zapisz, przyciskiem Do floty z ikoną grupy i częściowo widocznym przyciskiem Lot](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Każdy pojazd dostaje własną kopię planu. Wybierasz, jak rozdzielić trasy:

- **Obok siebie** daje każdemu pojazdowi cały plan, przesunięty w bok względem sąsiedniego, z odstępem między trasami.
- **Podziel pasy** rozdziela punkty trasy, tak aby każdy pojazd leciał własnym odcinkiem pasów pomiarowych.

Możesz też ustawić różnicę wysokości między pojazdami, odstęp startu w sekundach oraz minimalną odległość rozdzielającą trasy. Zanim cokolwiek zostanie wysłane, MavCraft sprawdza trasy względem siebie w czasie i ostrzega, jeśli dwa pojazdy zbliżą się bliżej niż ta odległość.

## Dodawanie drona

![Nagłówek panelu Flota: tytuł Flota, licznik 2 z 4 zaznaczonych, łącza Wyczyść i Zaznacz wszystkie, przycisk + Dodaj oraz ikony minimalizacji i otwierania w oknie](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Kliknij **+ Dodaj** w nagłówku panelu Flota, aby połączyć jeszcze jeden pojazd obok już połączonych. Wpisz jego Connect ID, port UDP, adres TCP albo port USB. Ten sam formularz otwiera **Dodaj pojazd** w panelu Połączenia.

Pojazdy, które MavCraft słyszy na łączu, a których nie ma we flocie, pojawiają się w sekcji **Wykryto nowy pojazd**. Polecenia dostają tylko pojazdy, które dodałeś. Pojazd, który ma ten sam ID systemu co inny pojazd, prosi o nadanie mu nowego ID.

## Minimalizowanie i otwieranie w oknie

Nagłówek panelu Flota ma także dwa przyciski:

- **Minimalizuj** przenosi flotę do nawigacji.
- **Otwórz flotę w osobnym oknie** pokazuje panel w osobnym oknie. Ustawienia zaznaczenia i podążania pozostają zsynchronizowane między oknem głównym a oknem Flota.

Sterowanie w locie, które działa na zaznaczonych pojazdach, opisuje [Sterowanie lotem](https://docs.uavmatrix.com/pl/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/pl/mavcraft/fleet/
