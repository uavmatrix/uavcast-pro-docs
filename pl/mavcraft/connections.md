# Połączenia

> Połącz MavCraft GCS przez USB, UDP lub TCP albo z dronem UAVcast przez 4G lub 5G za pomocą jego Connect ID. Dodawaj pojazdy, zapisuj floty i wypróbuj demo.

Otwórz panel **Połączenia**, klikając znacznik połączenia na górnym pasku. Pokazuje on, z czym jesteś połączony. Tutaj łączysz się, dodajesz pojazdy i uruchamiasz demo.

![Panel Połączenia, połączony z łączem UDP](https://docs.uavmatrix.com/pl/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dwa sposoby połączenia

Sekcja **Połącz** ma dwie karty:

- **Lokalnie:** pojazd w pobliżu, połączony przez USB, radiomodem telemetrii, Wi-Fi albo port sieciowy tego komputera.
- **UAVcast 4G/5G:** dron z UAVcast-Pro w dowolnym miejscu w internecie, połączony przez 4G lub 5G, bez przekierowania portów i bez VPN.

## Połączenie lokalne

![Panel Połącz na karcie Lokalnie: przycisk Znajdź pojazd, pole wyboru Połącz przy starcie oraz opcje Połączenie ręczne: Szeregowe, UDP i TCP, z portem nasłuchu i przyciskiem Połącz](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Otwórz **Połączenia** i zostań na karcie **Lokalnie**.

2. Kliknij **Znajdź pojazd**. MavCraft szuka pojazdu na UDP 14550, na TCP 5760 oraz na autopilotach USB i radiomodemach telemetrii. Włącz **Połącz przy starcie**, jeśli chcesz, aby tak się działo za każdym razem, gdy otwierasz aplikację.

3. Możesz też wybrać łącze w sekcji **Ostatnie** albo otworzyć **Połączenie ręczne** i wybrać typ:

   - **Szeregowe:** wybierz port i prędkość transmisji (od 9600 do 921600).
   - **UDP:** port nasłuchu (zwykle 14550).
   - **TCP:** host i port. Symulator nasłuchuje na TCP 5760.

## Połączenie z dronem UAVcast (4G/5G)

Najpierw na dronie:

![Strona Stacje naziemne w UAVcast-Pro: przełącznik Połączenie bezpośrednie jest włączony, a pole Connect ID ma przycisk Kopiuj](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. W UAVcast-Pro otwórz **Stacje naziemne**.
2. Włącz **Połączenie bezpośrednie** i skopiuj **Connect ID** drona. Ma 64 znaki i używa cyfr od 0 do 9 oraz liter od a do f.

Następnie w MavCraft:

![Panel Przełącz łącze z wybraną kartą UAVcast 4G/5G: pole Connect ID, pole Nazwa, nieaktywny przycisk Dodaj pojazd oraz łącze Pokaż Connect ID tego komputera](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Otwórz **Połączenia** i wybierz kartę **UAVcast 4G/5G**.
2. Wklej Connect ID. Jeśli chcesz, nadaj dronowi nazwę i wybierz **Połącz**.
3. MavCraft pokazuje **Czeka na zgodę** oraz kod zatwierdzenia. W UAVcast-Pro, w sekcji **Stacje naziemne › Połączenie bezpośrednie**, wpisz ten kod w prośbie i zezwól na nią.

![Okno zgody w UAVcast-Pro: prośba MavCraft o połączenie, sześć pól na 6-cyfrowy kod oraz przyciski Odrzuć, Zezwól tylko na podgląd i Zezwól](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Po zezwoleniu telemetria i wideo uruchamiają się same. Znacznik pokazuje, czy trasa jest **Bezpośrednio** czy **Przekaźnik**. Przekaźnik jest używany tylko wtedy, gdy trasa bezpośrednia jest zablokowana, a łącze i tak pozostaje zaszyfrowane.

Jeśli potrzebujesz kodu, możesz też skopiować Connect ID tego komputera przyciskiem **Pokaż Connect ID tego komputera**. Zezwalaj tylko na prośbę, która pokazuje kod, którego się spodziewasz, bo nazwy można podrobić.

> **notatka**
>
> Włączenie Połączenia bezpośredniego na dronie wymaga konta administratora w UAVcast-Pro. Bez takiego konta łącze pozostaje wyłączone.

## Dodawanie pojazdu

Kliknij **Dodaj pojazd**, aby latać kilkoma pojazdami naraz. Pojazdy, które są już połączone, pozostają połączone. Nowy pojazd dołącza do floty sam, przez własne łącze: Connect ID na karcie UAVcast albo port UDP, adres TCP lub port USB na karcie Lokalnie.

Każdy pojazd potrzebuje własnego łącza. Jeśli dwa pojazdy mają ten sam ID systemu, MavCraft proponuje nadanie jednemu z nich nowego ID, co uruchamia ponownie autopilota tego drona. Dron musi najpierw zostać rozbrojony.

## Karta stanu

![Karta stanu podczas połączenia: etykieta Połączono z przyciskiem Rozłącz, przycisk zapisu i Dodaj pojazd oraz jeden wiersz łącza UDP z menu ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Karta stanu na górze pokazuje, ile łączy jest otwartych oraz ile pojazdów jest w porządku, czeka lub zostało utraconych. Każde łącze to jeden wiersz:

- **Filtruj pojazdy** znajduje pojazd po nazwie lub łączu.
- Menu **⋯** w wierszu zawiera działania dla tego łącza, na przykład kopiowanie Connect ID albo zamknięcie łącza.
- **Kliknij dwukrotnie** nazwę, aby ją zmienić.
- **Rozłącz wszystko** zamyka wszystkie łącza.

## Zapisane floty

![Sekcja Zapisane floty z flotą o nazwie Zespół pomiarowy, trzema łączami oraz przyciskami: zapisz do pliku, usuń i otwórz, oraz Otwórz plik floty](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-fleets.webp)

**Zapisane floty** przechowują zestaw łączy pod jedną nazwą, dzięki czemu możesz otworzyć kilka pojazdów razem. Połącz swoje drony, a następnie naciśnij przycisk zapisu obok **Dodaj pojazd**. Kliknij **Otwórz**, aby połączyć się z nimi wszystkimi ponownie, albo zapisz flotę do pliku i otwórz ją na innym komputerze.

## Twoja pozycja

![Sekcja Twoja pozycja: źródło GPS przez port szeregowy/USB, port szeregowy, prędkość 9600, Brak ustalonej pozycji oraz Pozycja utracona po 3 sekundach](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-position.webp)

Mówi MavCraft, gdzie **ty** jesteś. Potrzebują tego funkcje Leć za mną i anteny śledzące. Wybierz **Źródło**:

- **GPS przez port szeregowy/USB:** odbiornik GPS podłączony do tego komputera.
- **NMEA przez TCP** lub **UDP:** aplikacja w telefonie, która udostępnia swój GPS przez Wi-Fi.
- **Lokalizacja tego komputera:** wygodne, ale często dokładne tylko do kilkudziesięciu metrów.

**Pozycja utracona po** to czas, przez jaki funkcja Leć za mną czeka na nową pozycję, zanim pojazd zatrzyma się i utrzyma pozycję.

## Demo

![Sekcja Demo w panelu Połączenia: przycisk Uruchom tryb demo oraz przycisk otwierający więcej symulatorów, z krótkim opisem](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** uruchamia cztery symulowane drony, które same wykonują misję, z wideo, ostrzeżeniami i symulowanym ruchem powietrznym. Nic tutaj nie dotyka prawdziwego sprzętu. Możesz w każdej chwili przejąć sterowanie: zmienić tryb, uzbroić pojazd albo wysłać misję. Połączenie z prawdziwym pojazdem kończy demo.

- **Uruchom tryb demo** uruchamia demo z czterema dronami.
- W sekcji **Więcej symulatorów** możesz uruchomić pojedynczy symulator ArduCopter lub PX4, rój od 2 do 20 wielowirnikowców albo lot balonu lub rakiety.
- Dla roju wybierz liczbę wielowirnikowców, ułożenie na ziemi (linia, siatka lub okrąg) oraz odstęp między nimi, od 3 do 50 m.

Demo oznacza się wszędzie, gdzie działa. Zatrzymasz je w tym samym miejscu.

## Zaawansowane

**Zaawansowane** zawiera ustawienia, których większość osób nigdy nie zmienia.

### Stacja naziemna

![Ustawienia stacji naziemnej: ID systemu MAVLink 255, Wysyłaj heartbeat włączone, Tylko podgląd na tym urządzeniu wyłączone](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-ground-station.webp)

- **ID systemu MAVLink:** ID, z którym wysyła ta aplikacja, od 1 do 255. 255 to zwykłe ID stacji naziemnej. Użyj innego, gdy dwie stacje naziemne sterują tym samym pojazdem.
- **Wysyłaj heartbeat:** informuje pojazd, że działa stacja naziemna. Wymaga go [zabezpieczenie awaryjne GCS](https://docs.uavmatrix.com/pl/mavcraft/settings/safety/#gcs-link).
- **Tylko podgląd na tym urządzeniu:** nie pozwala tej aplikacji wysyłać niczego, co zmienia pojazd. Przy zwykłym łączu UDP lub TCP egzekwuje to tylko MavCraft, a nie pojazd.

### Przekazywanie MAVLink

![Ustawienia przekazywania MAVLink: Włącz wyłączone i nazwa hosta localhost:14445](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-forwarding.webp)

Przekazuje wszystko, co wysyła pojazd, dalej do innego programu, na przykład QGroundControl albo własnego skryptu. Wpisz adres i port tego programu w polu **Nazwa hosta**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Ustawienia Cursor-on-Target: Wysyłaj pojazdy wyłączone, adres 239.2.3.1:6969, znak wywoławczy UAV i Pokaż jako przyjazne](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-cot.webp)

Pokazuje twoje pojazdy na mapie w ATAK, WinTAK i iTAK.

1. Włącz **Wysyłaj pojazdy**.
2. Zostaw adres `239.2.3.1:6969`, jeśli urządzenia TAK są w tej samej sieci. W przeciwnym razie wpisz adres jednego urządzenia TAK albo wejścia UDP serwera TAK.
3. Wybierz **Znak wywoławczy**. Do niego dodawane jest ID pojazdu, na przykład UAV-1.

### Częstotliwości telemetrii

![Ustawienia częstotliwości telemetrii: Częstotliwości Auto, około 3,7 kB/s z pojazdu](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-rates.webp)

Jak często pojazd wysyła swoje dane. **Auto** sprawdza się w większości łączy. Wybierz **Własne** dla wolnego radia i obniżaj częstotliwości, aż szacunek się zmieści. Radio o prędkości 57600 bodów przenosi około 5 kB/s. **Pojazd** zostawia częstotliwości takie, jakie pojazd ma ustawione.

### Podpisywanie wiadomości

![Ustawienia podpisywania wiadomości: pole hasła z przyciskami Utwórz klucz i Losowy klucz, klucz, Wyślij klucz do pojazdu, Usuń klucz z pojazdu, Podpisuj moje łącza oraz Akceptuj niepodpisane wiadomości](https://docs.uavmatrix.com/pl/img/mavcraft/settings/link-signing.webp)

Gdy podpisywanie jest włączone, pojazdem może sterować tylko stacja naziemna z tym samym kluczem.

1. Połącz się przez zaufane łącze, na przykład USB.
2. Wpisz hasło i kliknij **Utwórz klucz** albo kliknij **Losowy klucz**.
3. Kliknij **Wyślij klucz do pojazdu**.
4. Włącz **Podpisuj moje łącza** i połącz się ponownie.

To samo hasło daje ten sam klucz w Mission Planner. Zachowaj jego kopię. Jeśli zgubisz klucz, połącz się z pojazdem ArduPilot przez USB, który działa bez niego, i usuń klucz tam.

Source: https://docs.uavmatrix.com/pl/mavcraft/connections/
