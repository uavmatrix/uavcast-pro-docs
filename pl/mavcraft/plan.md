# Widok Plan

> Twórz misję w widoku Plan MavCraft GCS, zapisuj ją w pojeździe, uruchamiaj lub wznawiaj, sprawdzaj jej statystyki, dodawaj wzory pomiarowe i ogrodzenia oraz zapisuj jej mapę w pamięci podręcznej do lotu offline.

Widok Plan służy do tworzenia misji: punktów trasy, startu, lądowania i powrotu, które wykonuje pojazd. Otwórz go przyciskiem **Plan** w lewym pasku.

> **Oprogramowanie w wersji alfa**
>
> MavCraft GCS jest w wersji alfa. Sprawdź każdą misję na mapie i na liście, zanim ją zapiszesz, i najpierw przetestuj ją w symulatorze.

## Przegląd

![Widok Plan: mapa na górze z sześcioma punktami misji narysowanymi na zdjęciu satelitarnym Mestii w Gruzji, lista misji w panelu pod nią, z przyciskiem Zapisz i kartami Misja, Ogrodzenie i Punkty zbiórki na pasku narzędzi](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Mapa wypełnia górę ekranu. **Lista misji** biegnie u dołu: jeden wiersz na element, z poleceniem, jego parametrami, pozycją, wysokością i układem, a także odległością, nachyleniem, kierunkiem i szacowanym czasem od poprzedniego elementu. Pierwszy wiersz, **Start**, jest zawsze obecny.

Możesz planować bez pojazdu. Dodawaj, przesuwaj i zapisuj punkty trasy, gdy nic nie jest połączone. **Odczytaj** i **Zapisz** wymagają pojazdu widocznego dla MavCraft, więc są wyszarzone, dopóki żaden się nie połączy. Zmieniony plan pokazuje znacznik **Niezapisany**.

## Tworzenie misji

- **Dodaj punkt trasy:** kliknij mapę. Punkt trafia na koniec misji, na domyślnej wysokości i w domyślnym układzie ustawionym na pasku narzędzi.
- **Dodaj inne elementy:** użyj **+Start**, **+Punkt trasy**, **+Ląduj** lub **+RTL** na pasku narzędzi albo przycisku **+** w wierszu, aby dodać element za nim.
- **Edytuj wiersz:** zmień jego polecenie z listy albo wpisz wartości w wierszu.
- **Zmień kolejność:** przeciągnij wiersz za uchwyt w nowe miejsce na liście. Możesz też zaznaczyć wiersz i użyć strzałek **Przesuń w górę** i **Przesuń w dół**.
- **Usuń:** zaznacz wiersz i naciśnij klawisz **Delete** albo użyj przycisku usuwania w wierszu.

Start zawsze zostaje na pierwszym miejscu. Punkt trasy na 0° 0° nie ma pozycji: MavCraft oznacza go w ten sposób, ponieważ ArduPilot poleciałby do niego jako do „miejsca, w którym pojazd jest teraz”. Kliknij znacznik tego wiersza, a następnie przeciągnij go w wybrane miejsce.

## Zapisywanie misji w pojeździe

![Zbliżenie wierszy listy misji, ze znacznikiem Zapisano w pojeździe 1, przyciskami Odczytaj i Zapisz nad nimi oraz kolumnami Polecenie, P1 do P4, Szer., Dł. i Wys.](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Naciśnij **Zapisz** na pasku narzędzi, aby wysłać misję do połączonego pojazdu. **Odczytaj** działa odwrotnie: wczytuje misję pojazdu na mapę.

![Pasek narzędzi widoku Plan z kartami Misja, Ogrodzenie i Punkty zbiórki, zielony znacznik Zapisano w pojeździe 1, 6 elementów, 19:16, oraz przyciski Odczytaj i Zapisz](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Znacznik obok przycisków mówi, co ma pojazd:

- **Zapisywanie w pojeździe, z paskiem postępu:** elementy są wysyłane. Znacznik liczy je w miarę wysyłania.
- **Zapisano w pojeździe, z liczbą elementów i czasem:** pojazd ma ten plan.
- **Nie ma jeszcze w pojeździe:** plan na ekranie zmienił się od zapisania lub odczytania. Naciśnij **Zapisz**, aby go wysłać.
- **Ma inny plan:** plan pojazdu został zastąpiony z innej stacji naziemnej albo skryptu. Odczytaj go albo zapisz ten.
- **Nie zapisano, z powodem:** pojazd odrzucił element. Powód mówi, co jest nie tak, na przykład „nieprawidłowy element” albo „jego układ wysokości nie jest obsługiwany”. Kliknij komunikat, aby zaznaczyć element, którego dotyczy, zmień go i zapisz ponownie.

## Uruchamianie misji

Uruchom zapisaną misję z sekcji **Akcje** w panelu **Pojazd** w widoku Lot. Uruchom misję prosi o potwierdzenie przed startem. **Uzbrój i uruchom misję** najpierw uzbraja pojazd, jeśli nie jest uzbrojony.

- **Wznów misję:** jeśli pojazd zatrzymał się w połowie, na przykład po RTL lub lądowaniu, karta **Wznów misję** w widoku Lot pozwala kontynuować od wybranego punktu trasy. Zmieniaj punkt strzałkami, a potem kontynuuj. Jeśli żaden punkt trasy nie został jeszcze osiągnięty, karta mówi, że misja zacznie się od początku.
- **Przerwij lądowanie:** gdy pojazd jest uzbrojony, w trybie AUTO i leci element lądowania, pojawia się **Przerwij lądowanie**. Powoduje, że pojazd wznosi się na wysokość przerwania lądowania i ląduje ponownie. Dotyczy tylko ArduPlane i QuadPlane.
- **Zmień prędkość:** widok Lot może zmienić prędkość przelotową w locie. ArduPlane przyjmuje ją w trybach AUTO, GUIDED lub AVOID_ADSB. Copter przyjmuje ją w trybach AUTO, GUIDED, RTL, FOLLOW lub AVOID_ADSB. Skok w górę o 5 m/s lub więcej wymaga potwierdzenia.
- **Krążenie tutaj:** kliknij prawym przyciskiem punkt na mapie i wybierz **Krążenie tutaj…**, aby ustawić jego promień, kierunek, prędkość i wysokość. Potrzebny jest latający pojazd, który potrafi krążyć.

## Statystyki misji

Licznik elementów na końcu paska narzędzi otwiera panel statystyk misji (jego podpowiedź brzmi „Pokaż statystyki misji”). Oblicza, czego wymaga misja, zanim na niej polecisz.

![Grupa Czas lotu w panelu statystyk misji: razem 12:23, przelot 11:18, wznoszenie 0:12, zniżanie 0:53, utrzymania i opóźnienia 0:00 oraz powrót do startu 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Czas lotu:** łączny czas oraz ile z niego to przelot, wznoszenie, zniżanie, utrzymania i opóźnienia oraz powrót do startu.
- **Trasa:** dystans, ile z niego jest przelatywane w drodze powrotnej, najdalszy punkt od startu oraz wysokość nad startem i nad ziemią.
- **Bateria:** zużyty ładunek i ile zostanie przy lądowaniu. Wymaga to pojemności baterii ustawionej w **Konfiguracja › Bateria**. Średni prąd pochodzi z lotów tego pojazdu trwających minutę lub dłużej, albo możesz wpisać własną wartość.
- **Inne:** liczba elementów ze zdjęciami, sposób zakończenia misji oraz prędkości wznoszenia i zniżania.

Wysokości nad ziemią wymagają wysokości terenu, ustawionej w **Ustawieniach mapy**. Bez niej MavCraft liczy wysokości terenu jako wysokości nad startem.

## Pomiary, ogrodzenie i punkty zbiórki

- **+Pomiar:** dodaje wzór pomiarowy. **Siatka** leci pasami tam i z powrotem nad obszarem. **Korytarz** leci pasami wzdłuż drogi, rzeki lub linii energetycznej. **Konstrukcja** leci okręgami wokół budynku lub wieży, warstwa po warstwie. Typ pojazdu, który nie może wykonywać misji pomiarowych, pokazuje te opcje jako niedostępne.
- **Ogrodzenie:** karta **Ogrodzenie** rysuje strefy i okręgi typu keep-in oraz keep-out. Strefy keep-in to miejsca, w których pojazd musi pozostać. Strefy keep-out to miejsca, do których nie może wlatywać. Ustaw, co pojazd robi przy ogrodzeniu, w panelu **Bezpieczeństwo**. Zobacz [Panele ustawień](https://docs.uavmatrix.com/pl/mavcraft/settings/).
- **Punkty zbiórki:** karta **Punkty zbiórki** dodaje punkty zbiórki. Kliknij mapę, aby umieścić każdy z nich.

![Karta Ogrodzenie na pasku narzędzi Plan, z przyciskami Odczytaj i Zapisz, czterema przyciskami: Obszar keep-in, Okrąg keep-in, Obszar keep-out i Okrąg keep-out oraz komunikatem, że strefy nie są jeszcze ustawione](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Karty Ogrodzenie i Punkty zbiórki mają własne przyciski **Odczytaj**, **Zapisz**, **Wczytaj** i **Zapisz do pliku**.

## Zapisywanie tej misji do użytku offline

**Zapisz tę misję w pamięci podręcznej** (ikona chmury na pasku narzędzi) pobiera kafelki mapy i teren wokół misji, dzięki czemu możesz ją wykonać bez internetu. Kropka na przycisku pokazuje, czy obszar jest w pamięci podręcznej (zielona), czy tylko częściowo (bursztynowa). Pozycja kontroli przed lotem offline, w **Plan › Zapisz tę misję w pamięci podręcznej**, wypisuje, czego brakuje.

Source: https://docs.uavmatrix.com/pl/mavcraft/plan/
