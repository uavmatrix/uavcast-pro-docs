# Pojazd, Wyjścia i Przed lotem

> Uzbrajanie, start, zmiana trybu lotu i sprawdzanie stanu pojazdu w MavCraft GCS. Ruch serwami i przekaźnikami, funkcje AUX RC oraz konfiguracja listy kontrolnej przed lotem.

Te trzy karty na prawej krawędzi dotyczą pojazdu przed Tobą.

## Akcje

![Sekcja Akcje w panelu Pojazd: Przesuń, aby uzbroić, Uzbrój i wystartuj 10 m, Uzbrój i uruchom misję, RTL, Ląduj, Wysokość startu 10 m oraz Prędkość względem ziemi z przyciskiem Ustaw](https://docs.uavmatrix.com/pl/img/mavcraft/settings/vehicle-actions.webp)

- **Przesuń, aby uzbroić:** przeciągnij uchwyt do samego końca. Przesuń ponownie, aby rozbroić.
- **Uzbrój i wystartuj:** uzbraja pojazd i wznosi go na **Wysokość startu**, którą ustawisz pod przyciskami.
- **Uzbrój i uruchom misję:** wykonuje misję, która jest na pojeździe.
- **RTL** wraca do startu. **Ląduj** ląduje w miejscu, w którym jest pojazd.
- **Prędkość względem ziemi:** zmienia prędkość w locie.

> **ważne**
>
> Silniki mogą ruszyć, gdy tylko pojazd zostanie uzbrojony. Trzymaj ludzi z dala od śmigieł i zdejmij śmigła, gdy testujesz na stole warsztatowym.

## Tryby lotu

![Sekcja Tryby lotu z jednym przyciskiem na tryb, na przykład Stabilize, Guided, Loiter i RTL](https://docs.uavmatrix.com/pl/img/mavcraft/settings/vehicle-modes.webp)

Kliknij tryb, aby się na niego przełączyć. Lista pokazuje tryby, które ma ten pojazd. Gdy pojazd jest uzbrojony, MavCraft pyta przed przełączeniem na tryb, który wymaga sterowania drążkami przez pilota.

## Stan

![Sekcja Stan: RC OK, wariancja EKF 0.10, wibracje, obciążenie CPU i jakość łącza, z dobrymi wartościami na zielono](https://docs.uavmatrix.com/pl/img/mavcraft/settings/vehicle-health.webp)

- **Wariancja EKF:** jak pewny jest autopilot swojej pozycji. Zielony oznacza dobrze. ArduPilot ostrzega przy 0.8.
- **Wibracje:** na trzech osiach, w m/s². Utrzymuj poniżej 30.
- **Obciążenie CPU** kontrolera lotu.
- **Łącze:** wiadomości na sekundę i liczba zgubionych.

## Konfiguracja i kalibracja

![Sekcja Konfiguracja i kalibracja z przyciskami dla każdej strony konfiguracji oraz przyciskiem Restartuj pojazd](https://docs.uavmatrix.com/pl/img/mavcraft/settings/vehicle-setup.webp)

Każdy przycisk otwiera stronę w **Konfiguracji**, na przykład ramy, kompasu, radia albo testu silników. **Restartuj pojazd** uruchamia ponownie kontroler lotu. Działa tylko wtedy, gdy pojazd jest rozbrojony.

## Wyjścia

Karta **Wyjścia** przesuwa serwa i przełącza przekaźniki ręcznie, na przykład dla chwytaka, światła lub wyzwalacza aparatu.

> **ostrzeżenie**
>
> Wyjścia sterujące silnikami lub powierzchniami sterowymi mogą poruszyć pojazdem. MavCraft ukrywa je, dopóki nie klikniesz **+4 wyjścia silnikowe**, i pyta przed wysłaniem czegokolwiek do nich albo gdy pojazd jest uzbrojony. Zdejmij śmigła przed testem.

### Wyjścia serwo

![Sekcja Wyjścia serwo: jeden wiersz na wyjście z przyciskami Niska, Środek, Wysoka i Przełącz. Wyjście 9 nazwane Chwytak, a wyjście 10 nazwane Światła](https://docs.uavmatrix.com/pl/img/mavcraft/settings/outputs-servos.webp)

- **Niska**, **Środek** i **Wysoka** wysyłają tę wartość PWM. **Przełącz** przechodzi do wartości niskiej albo wysokiej, w zależności od tego, która jest dalej.
- Kliknij ołówek, aby **nazwać wyjście** i ustawić jego wartości niską i wysoką. Zaczynają się od 1100 i 1900 µs i są zapisywane dla tego pojazdu.
- ArduPilot pozwala przesuwać tylko wyjścia nieprzypisane, RC passthrough, chwytak albo opryskiwacz. Inne są oznaczone jako **w użyciu**.

### Przekaźniki

![Sekcja Przekaźniki z jednym przekaźnikiem o nazwie Reflektor i przyciskami Wył., Wł. i Przełącz](https://docs.uavmatrix.com/pl/img/mavcraft/settings/outputs-relays.webp)

Jeden wiersz dla każdego przekaźnika skonfigurowanego w pojeździe. Kliknij ołówek, aby je nazwać.

Brak przekaźników na liście? Ustaw funkcję i pin przekaźnika w **Parametrach**, na przykład:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Funkcje AUX

![Sekcja Funkcje AUX z wierszami Camera Trigger, Gripper, Fence Enable i Relay2 On/Off, każdy z przyciskami Niska, Środek i Wysoka](https://docs.uavmatrix.com/pl/img/mavcraft/settings/outputs-aux.webp)

Uruchamia jedną z funkcji RC AUX ArduPilot bez przełącznika na nadajniku. Wybierz funkcję z listy, a następnie kliknij **Niska**, **Środek** albo **Wysoka**, tak jakbyś przesunął przełącznik. Kliknij **+**, aby dodać wiersz. Wiersze są zapisywane dla tego pojazdu.

### Wyjścia PX4

![Sekcja Aktuatory Offboard na pojeździe PX4: Actuator 1 na MAIN 5 i Actuator 2 na MAIN 6, z przyciskami Niska, Środek i Wysoka](https://docs.uavmatrix.com/pl/img/mavcraft/settings/px4-actuators.webp)

Na PX4 możesz przesuwać wyjścia ustawione na **Offboard Actuator Set 1** do **6**. Najpierw ustaw tę funkcję w **Konfiguracja › Aktuatory**. **Wyjścia na żywo** pokazuje wartość na każdym wyjściu w tej chwili.

## Przed lotem

Karta **Przed lotem** pokazuje Twoją listę kontrolną, z osobną listą dla wielowirników, samolotów, VTOL-i i łazików. MavCraft wybiera listę pasującą do podłączonego pojazdu. Licznik na górze pokazuje, ile pozycji zostało zaliczonych.

### Sprawdzenia autopilota

![Sekcja Sprawdzenia autopilota: Nie można uzbroić, z Kompas nie jest skalibrowany zaznaczonym na czerwono i linkiem Napraw](https://docs.uavmatrix.com/pl/img/mavcraft/settings/preflight-autopilot.webp)

To, co sam autopilot mówi o uzbrajaniu. Jeśli nie może uzbroić, każdy powód jest tu wymieniony, a **Napraw** otwiera stronę, na której możesz to rozwiązać.

### Sprawdzenia automatyczne

![Sekcja Automatyczne: Fix GPS, satelity, bateria, EKF i inne sprawdzenia z zieloną, żółtą lub czerwoną kropką, wartość teraz i limit](https://docs.uavmatrix.com/pl/img/mavcraft/settings/preflight-automatic.webp)

MavCraft odczytuje je z pojazdu. Zielony oznacza zaliczone, czerwony niezaliczone, a żółty brak informacji. Szara liczba po prawej to limit. Kliknij ołówek na górze panelu, aby zmienić limity albo dodać i usunąć sprawdzenia.

### Sprawdzenia ręczne

![Sekcja Ręczne: lista pól wyboru, na przykład Śmigła zamocowane i nieuszkodzone oraz Bateria przymocowana](https://docs.uavmatrix.com/pl/img/mavcraft/settings/preflight-manual.webp)

Rzeczy widoczne tylko dla Ciebie. Odhaczaj je, idąc dookoła pojazdu. Zaznaczenia są czyszczone po każdym locie. Ołówkiem dopisz własne pozycje.

### Opcje

![Sekcja Opcje z włączonym Ostrzegaj przy uzbrajaniu](https://docs.uavmatrix.com/pl/img/mavcraft/settings/preflight-options.webp)

**Ostrzegaj przy uzbrajaniu** pyta najpierw, jeśli przesuniesz, aby uzbroić, mając otwarte pozycje. Nigdy nie blokuje uzbrajania.

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/vehicle/
