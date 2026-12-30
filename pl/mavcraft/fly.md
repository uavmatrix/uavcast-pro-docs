# Widok Lot

> Używaj widoku Lot MavCraft GCS: HUD i jego opcje, edytor układu HUD, menu kontekstowe na mapie, menu pojazdów oraz linie kierunku, etykiety i przestrzeń powietrzną na mapie.

Widok Lot służy do obserwowania i sterowania pojazdem. Mapa wypełnia ekran. HUD znajduje się w panelu w lewym górnym rogu, a pasek komunikatów biegnie u dołu. Górny pasek pokazuje nazwę pojazdu, firmware, stan uzbrojenia, tryb lotu, ustalenie pozycji GPS, baterię i łącze.

![Widok Lot z podłączonym wielowirnikowcem: HUD w lewym górnym rogu, mapa, pasek telemetrii w lewym dolnym rogu i karty paneli po prawej](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Lewy pasek:** przełączaj między Lot, Plan, Konfiguracja, Parametry i Narzędzia. Logi, Aplikacja i Pomoc znajdują się na dole.
- **Prawy pasek:** otwiera panele ustawień pojazdu. Zobacz [Panele ustawień](https://docs.uavmatrix.com/pl/mavcraft/settings/).
- **Pasek telemetrii:** wysokość, prędkość względem ziemi, wznoszenie, kurs, odległość od startu, punkt trasy, przepustnica i prąd. Wyłącz go w **Mapa › Pasek telemetrii**, jeśli chcesz czytelniejszą mapę.
- **Sterowanie lotem** i **Gadżet** (prawy górny róg) dodają twoje własne przyrządy. Zobacz [Gadżety](https://docs.uavmatrix.com/pl/mavcraft/gadgets/).
- **Mapa lub wideo w widoku głównym:** kliknij dwukrotnie panel HUD lub wideo, aby zamienić go z widokiem głównym.

## HUD

HUD to wyświetlacz kokpitowy: sztuczny horyzont, drabinka pochylenia, taśma kursu, taśmy prędkości i wysokości oraz elementy stanu. Przeciągnij go, aby go przesunąć, a za róg, aby zmienić rozmiar. Kliknij go prawym przyciskiem, aby otworzyć menu.

Przypnij HUD do jednego pojazdu opcją **Zachowaj HUD na tym pojeździe** (w menu prawego kliknięcia pojazdu), aby wybór innego pojazdu go nie przesuwał.

### Opcje HUD

Kliknij prawym przyciskiem HUD (lub wideo), aby otworzyć jego menu:

| Opcja | Co robi |
| --- | --- |
| **Nakładka HUD: Pełny, Minimalny, Wył.** | Ile HUD jest rysowane nad wideo. |
| **Widok główny: Mapa lub Wideo** | Który widok wypełnia ekran. |
| **Edytuj układ HUD…** | Przesuwa, zmienia rozmiar, ukrywa lub stylizuje każdy element. Zobacz poniżej. |
| **Elementy użytkownika** | Dodaje dodatkowe wartości telemetrii do HUD. |
| **Kolor nieba i ziemi** | Zmienia dwa kolory horyzontu albo je resetuje. |
| **Napięcie ogniw baterii** | Pokazuje napięcie na ogniwo: wyłączone, automatycznie z napięcia albo ustaloną liczbę ogniw. |
| **Wizja syntetyczna** | Pokazuje teren za HUD, z nałożoną na niego mapą. |
| **Pokaż ikony** | Pokazuje lub ukrywa paski łącza oraz znaczniki startu i punktu trasy. |
| **Taśmy prędkości i wysokości** | Prędkość względem ziemi lub powietrzna oraz wysokość nad startem lub nad poziomem morza. |
| **Elementy HUD** | Pokazuje lub ukrywa każdy element: kurs, prędkość, wysokość, połączenie, błąd poprzeczny, przechył i pochylenie, GPS, baterię, baterię 2, EKF, wibracje, stan przed uzbrojeniem, kąt natarcia, wiatr, zegar i komunikaty autopilota. |
| **Zamień mapę i wideo** | Zamienia widoki (naciśnij **V**). |
| **Pełny ekran** | Wypełnia okno HUD-em lub wideo. |

Menu ma także **Wideo** (wybierz strumień, nagraj go albo otwórz w osobnym oknie), **Statystyki strumienia** i **Kliknij, aby wycelować gimbal**. Opisano je na karcie Wideo w [Panelach ustawień](https://docs.uavmatrix.com/pl/mavcraft/settings/#video).

### Edytor układu HUD

Wybierz **Edytuj układ HUD…**, aby zmienić HUD. Każdy typ pojazdu ma własny układ: wielowirnikowiec, helikopter, samolot, samolot VTOL, łazik, łódź, łódź podwodna i inne. Twoja pierwsza zmiana nadaje temu typowi własny układ. Gdy nie jest połączony żaden pojazd, edytor pokazuje przykładowe wartości.

- **Przesuń** element, przeciągając go. **Zmień rozmiar** z rogu. Przytrzymaj **Alt**, aby ustawić go bez przyciągania do siatki.
- **Ukryj** element klawiszem **Del** albo ikoną oka na liście **Elementy**.
- **Cofnij** i **Ponów** klawiszami **Ctrl+Z** i **Ctrl+Shift+Z**.
- Dla każdego elementu możesz ustawić kolor, krycie, tło, rozmiar, grubość linii, obrys oraz rozmiar i grubość tekstu. Drabinka pochylenia ma ustawienia odstępu, zakresu, łuku przechyłu i podziałek.
- **Kopiuj do…** nadaje ten układ innym typom pojazdów. **Eksportuj** zapisuje układ do pliku, a **Importuj** wczytuje go z pliku.
- **Przywróć domyślne** przywraca każdy element dla tego typu pojazdu.
- **Dodaj wartość** umieszcza dowolną wartość telemetrii na HUD.

Naciśnij **Gotowe**, aby wyjść z edytora.

![Edytor układu HUD dla wielowirnikowca, z listą Elementy po prawej](https://docs.uavmatrix.com/pl/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Menu HUD po kliknięciu prawym przyciskiem](https://docs.uavmatrix.com/pl/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Kliknięcie prawym przyciskiem mapy

Kliknij prawym przyciskiem w dowolnym miejscu na mapie. Na górze menu widać współrzędne oraz wysokość i kierunek od pojazdu. Pozycje wymagające latającego pojazdu są wyszarzone, dopóki żaden nie jest połączony.

| Opcja | Co robi |
| --- | --- |
| **Leć tutaj** | Wysyła pojazd do tego punktu, zachowując jego wysokość. Najpierw podgląd. |
| **Leć tutaj na wysokości…** | To samo, na wybranej wysokości. |
| **Leć do współrzędnych…** | Wpisz pozycję, do której chcesz lecieć. |
| **Krążenie tutaj…** | Krąż wokół tego punktu: promień, kierunek, prędkość i wysokość. Przeciągnij uchwyt na mapie, aby zmienić promień. |
| **Start…** | Wystartuj i wybierz wysokość. Najpierw podgląd. |
| **Skieruj kamerę tutaj** | Skieruj pojazd i gimbal na ten punkt. **Skieruj kamerę na współrzędne…** robi to samo dla wpisanej pozycji. |
| **Zrób zdjęcie teraz** i **Gimbal** | Uruchom kamerę albo patrz prosto w dół lub do przodu. **Przestań celować** czyści cel. |
| **Pole widzenia kamery** | Rysuje to, co widzi kamera, i jedno pole na zdjęcie, aby sprawdzić nakładanie się. |
| **Ustaw start** | Ustaw start tutaj albo ustaw początek EKF do lotu bez GPS. |
| **Przejdź do elementu misji** | Kontynuuj misję od jednego z jej elementów. |
| **Punkty zainteresowania** | Dodaj tutaj punkt, usuń punkty albo zapisz je i wczytaj jako plik. |
| **Zmierz odległość stąd** | Kliknij, aby ustawić punkt końcowy. Kliknij ponownie albo naciśnij **Esc**, aby wyczyścić. |
| **Kopiuj współrzędne** | Kopiuje pozycję w stopniach dziesiętnych albo w stopniach, minutach i sekundach. |
| **Odległość od ogrodzenia** | Rysuje pierścień o promieniu geofencingu wokół startu. |
| **Symuluj tutaj** | Uruchom symulator ArduPilot z punktem startu w tym miejscu. |

![Menu mapy po kliknięciu prawym przyciskiem, bez połączonego pojazdu](https://docs.uavmatrix.com/pl/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Kliknięcie prawym przyciskiem pojazdu

Kliknij prawym przyciskiem pojazd na liście floty, aby otworzyć jego menu. Pozycje to m.in. **Pokaż na mapie**, **Ustaw jako aktywny**, **Przypnij HUD**, **Konfiguracja**, **Parametry**, **Wideo**, **Nazwa i kolor**, styl i rozmiar ikony, **Etykiety pojazdów** oraz grupowanie.

## Nakładki mapy

Karta **Mapa** przy prawej krawędzi steruje tym, co jest rysowane na mapie. Pełną listę znajdziesz w [Panele ustawień › Mapa](https://docs.uavmatrix.com/pl/mavcraft/settings/#map). Najczęściej używane nakładki to:

- **Linie kierunku:** każda linia ma własny kolor i pojawia się tylko wtedy, gdy jest przydatna.

  - **Kurs** (czerwona): kierunek, w którym wskazuje dziób.
  - **Nawigacja** (zielona, gdy uzbrojony): kurs, którego chce autopilot.
  - **Punkt trasy** (pomarańczowa, gdy uzbrojony): kierunek do bieżącego punktu trasy.
  - **Kurs nad ziemią** (czarna, powyżej 1 m/s): kierunek, w którym pojazd faktycznie się porusza.
  - **Zakręt** (turkusowa): łuk, po którym pojazd leci przy swojej bieżącej prędkości i przechyleniu.

- **Legenda:** mała tabela, która nazywa kolor każdej linii. Ukryj ją, nie ukrywając linii.

- **Strzałka wiatru:** kierunek i prędkość wiatru obok pojazdu, z jego własnej estymacji wiatru.

- **Inne pojazdy:** rysuj linie także na innych pojazdach floty: wyłączone, zaznaczone lub wszystkie.

- **Etykiety pojazdów:** pokazuj etykietę nad każdym pojazdem z jego nazwą, trybem, wysokością, prędkością, baterią lub łączem. Wybierz **Wył.**, **Flota** lub **Zawsze**.

- **Przestrzeń powietrzna i lotniska:** pokazuj lotniska i ich pierścienie oraz sprawdzaj względem nich misje. Dane o przestrzeni powietrznej wymagają **Klucza openAIP**, a lista lotnisk pobiera się przy pierwszym użyciu.

- **Mapa bazowa:** wybierz dostawcę, typ mapy drogowej lub satelitarnej oraz ciemny styl, jeśli dostawca go oferuje.

> **Kafelki mapy**
>
> Mapa bazowa wczytuje kafelki od wybranego dostawcy. Jeśli nie masz połączenia z internetem, pobierz obszar offline w **Mapa › Mapy offline** przed wyjściem albo użyj własnego serwera kafelków.

Source: https://docs.uavmatrix.com/pl/mavcraft/fly/
