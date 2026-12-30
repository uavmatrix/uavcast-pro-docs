# Symulator

> Uruchom prawdziwego autopilota ArduPilot lub PX4 z symulowanym wielowirnikowcem, samolotem, VTOL, łazikiem lub łodzią podwodną na swoim komputerze z MavCraft GCS i testuj misje przed lotem.

Panel **Symulator** uruchamia prawdziwy kod ArduPilot lub PX4 na twoim komputerze, z symulowanym pojazdem. Używaj go do nauki oraz do testowania misji albo ustawienia bezpieczeństwa przed lotem.

Kliknij **Symulator** na górnym pasku, gdy żaden pojazd nie jest połączony, albo kliknij prawym przyciskiem mapę Lot i wybierz **Symuluj tutaj**.

## Uruchamianie symulowanego pojazdu

![Panel Symulator: pozycja startowa, ArduPilot lub PX4, typy pojazdów, model, firmware, kurs, prędkość symulacji, liczba pojazdów oraz przycisk Uruchom i połącz](https://docs.uavmatrix.com/pl/img/mavcraft/settings/sim-drawer.webp)

1. **Start:** przeciągnij pomarańczową pinezkę na mapie w miejsce, w którym ma wystartować pojazd.
2. Wybierz **ArduPilot** lub **PX4**, typ pojazdu oraz **Model**.
3. Wybierz wersję **Firmware**. **Stabilny** jest zwykle wybierany.
4. Kliknij **Uruchom i połącz**.

Symulator jest pobierany za pierwszym razem, kilka MB. Potem działa offline. Pojazd zachowuje się wtedy jak prawdziwy: możesz go uzbroić, zmienić tryb i wysłać misję.

- **Prędkość symulacji** przyspiesza czas, na przykład aby przetestować długą misję.
- **Pojazdy** uruchamia rój. Każdy pojazd dostaje własne ID, w odstępie 5 m.
- **Wyczyść parametry** uruchamia z domyślnymi ustawieniami zamiast z tych z poprzedniego razu.
- **Działa** pokazuje listę pojazdów, z przyciskami **Uruchom ponownie** i **Zatrzymaj**.

Aby przetestować plan, otwórz [Plan](https://docs.uavmatrix.com/pl/mavcraft/plan/) i wybierz **Leć w symulatorze**. Plan zostanie wysłany za ciebie.

> **Windows i PX4**
>
> W Windows PX4 działa w WSL. Jeśli go nie masz, uruchom raz to polecenie w PowerShell jako administrator i uruchom ponownie Windows:
>
> ```powershell
> wsl --install
> ```

## Zaawansowane

![Sekcja Zaawansowane: pole dodatkowego wiersza poleceń z przykładem --rate 400 oraz Użyj własnego builda SITL](https://docs.uavmatrix.com/pl/img/mavcraft/settings/sim-advanced.webp)

- **Dodatkowy wiersz poleceń:** opcje przekazywane do symulatora. Dla PX4 wpisuj parametry jako `NAME=VALUE`.
- **Użyj własnego builda SITL:** uruchamia program, który sam zbudowałeś. Jest to potrzebne na macOS albo dla zmienionego firmware.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# następnie wybierz build/sitl/bin/arducopter
```

Do szybkiego podglądu bez żadnej konfiguracji użyj zamiast tego [demo](https://docs.uavmatrix.com/pl/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/pl/mavcraft/simulator/
