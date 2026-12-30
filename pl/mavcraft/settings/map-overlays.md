# Nakładki na mapie

> Pokaż przestrzeń powietrzną, lotniska, radar opadów, wiatr i ruch lotniczy na mapie MavCraft GCS, uzyskaj darmowy klucz openAIP i wybierz etykiety, linie kierunku oraz domyślne ustawienia planowania.

Te sekcje karty **Mapa** określają, co jest rysowane na wierzchu mapy. Samą mapę opisuje [Mapa](https://docs.uavmatrix.com/pl/mavcraft/settings/map/).

## Przestrzeń powietrzna i lotniska

![Sekcja Przestrzeń powietrzna i lotniska: Przestrzeń powietrzna włączona, typy Zakazana, Ograniczona, Niebezpieczna, Kontrolowana i Inne, ukryj powyżej 1500 m, wypełnienie, sprawdzenie misji oraz pole na klucz openAIP](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-airspace.webp)

Przestrzeń powietrzna wymaga darmowego klucza z openAIP:

1. Załóż konto na [openaip.net](https://www.openaip.net/) i zaloguj się.
2. Otwórz swój profil i przejdź do **API clients**.
3. Utwórz klient i skopiuj jego **API key**.
4. Wklej go w pole **Klucz openAIP** i kliknij **Zapisz**.

Następnie wybierz, jakie typy pokazać, i ukryj przestrzeń, która zaczyna się daleko nad Tobą, za pomocą **Ukryj powyżej**. **Sprawdzenie misji** ostrzega w Planie, gdy trasa przecina przestrzeń powietrzną albo zbliża się do lotniska.

- **Pobieraj przy przesuwaniu mapy** ładuje przestrzeń powietrzną dla krajów widocznych na mapie i zachowuje ją do lotów offline.
- **Pliki OpenAir** importuje plik od Twojego urzędu lub klubu. Nie wymaga klucza.
- **Lotniska**, **Lądowiska** i **Pierścień wokół lotnisk** nie wymagają klucza. Kliknij **Aktualizuj**, aby raz pobrać listę lotnisk.

> **ostrzeżenie**
>
> To jest tylko do planowania. Zawsze sprawdź oficjalne mapy i NOTAM-y przed lotem.

## Pogoda

![Pierwsza część sekcji Pogoda: radar opadów ze źródłem, przezroczystością i animacją oraz wiatr z wysokością, stylem, gęstością, paskiem pogody i prognozą](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-weather-radar.webp)

- **Pokaż radar opadów:** ostatnie dwie godziny opadów, w ruchu. **Źródło radaru** może być też NEXRAD dla USA albo Twój własny adres.
- **Pokaż wiatr:** wiatr jako poruszające się linie albo strzałki. **Wysokość: Auto** podąża za Twoim pojazdem.
- **Pasek pogody na mapie:** suwaki czasu i wysokości, bezpośrednio na mapie.
- **Prognoza:** wiatr do 12 godzin naprzód.

![Druga część sekcji Pogoda: miejsce na briefing startowiska, przycisk Otwórz odprawę, Dodaj gadżet pogody oraz Moje limity dla wiatru, porywów, deszczu, burzy, temperatury i indeksu Kp](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-weather-limits.webp)

**Otwórz odprawę** pokazuje pogodę w miejscu startu godzina po godzinie i mówi **Go**, **Uwaga** albo **No-go**, porównując ją z **Moje limity**. Ustaw limity według instrukcji swojego drona.

Mapy wiatru są darmowe do użytku niekomercyjnego. Użytkownicy komercyjni dodają własny klucz [Open-Meteo](https://open-meteo.com/en/pricing) na dole sekcji.

## Warstwy wtyczki

Wtyczki mogą dodawać własne warstwy mapy, na przykład NOTAM-y albo ruch statków. Po zainstalowaniu są tu wymienione, każda z własnym przełącznikiem. Zobacz [Wtyczki](https://docs.uavmatrix.com/pl/mavcraft/plugins/).

## Pasek telemetrii

![Sekcja Pasek telemetrii: Pokaż w widoku Lot włączone, rozmiar tekstu Normalny i pole wyboru dla każdej wartości](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-tele-strip.webp)

Mała karta w widoku Lot z najważniejszymi liczbami. Wybierz rozmiar tekstu i zaznacz wartości, które chcesz widzieć.

## Linie kierunku

![Sekcja Linie kierunku: przełączniki dla linii kursu, nawigacji, punktu trasy, kursu nad ziemią i zakrętu z ich kolorami, długością linii, strzałką wiatru, szczegółami po najechaniu, ikoną pojazdu i rozmiarem ikony](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-lines.webp)

Kolorowe linie pokazują, dokąd pojazd jest zwrócony i dokąd zmierza. **Legenda na mapie** wstawia nazwy linii na mapę.

Ta sekcja zawiera także **Strzałkę wiatru**, przeszkody z czujników **bliskości**, szczegóły widoczne po najechaniu na pojazd oraz rozmiar i wygląd ikony pojazdu.

| Linia | Kolor | Pokazuje |
| --- | --- | --- |
| Kurs | Czerwony | Dokąd wskazuje nos |
| Nawigacja | Zielony | Kurs, którego chce autopilot |
| Punkt trasy | Pomarańczowy | Kierunek do bieżącego punktu trasy |
| Kurs nad ziemią | Czarny | Dokąd pojazd naprawdę się porusza |
| Zakręt | Turkusowy | Krzywa, po której leci teraz |

## Etykiety pojazdów

![Sekcja Etykiety pojazdów: Pokaż ustawione na Flota, z wybranymi Nazwa, Tryb, Wysokość i Bateria %](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-vehicle-label.webp)

Etykieta nad każdym pojazdem. **Flota** pokazuje etykiety, gdy jest więcej niż jeden pojazd. Kliknij wartości, które chcesz mieć w etykiecie. Wartości z Twoich własnych skryptów Lua też się tutaj pojawiają:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Ruch ADS-B

![Sekcja Ruch ADS-B: Pokaż ruch włączone, Pokaż ruch demo, znak wywoławczy i wysokość oraz źródło ruchu Tylko pojazd](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-adsb.webp)

Pokazuje załogowe statki powietrzne w pobliżu. **Źródło ruchu** to miejsce, skąd pochodzą:

- **Tylko pojazd:** odbiornik ADS-B na dronie.
- **Odbiornik lokalny (SBS):** dump1090, readsb lub PiAware w Twojej sieci. Wpisz jego adres i port, zwykle `30003`.
- **Internet:** darmowy, ale z kilkusekundowym opóźnieniem i przerwami. Nigdy nie używaj go, aby unikać kolizji.

**Pokaż ruch demo** pokazuje zmyślone statki powietrzne, abyś zobaczył, jak to wygląda.

### Szybowce i ostrzeżenia o bliskości

![Szybowce (OGN) z wyłączonym Pokaż szybowce i paralotnie oraz odległościami ostrzeżeń o bliskości: ostrzeżenie w odległości 1000 m i 150 m w pionie, komunikat w odległości 3000 m i 300 m w pionie](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-ogn.webp)

- **Pokaż szybowce i paralotnie:** dodaje trackery FLARM, FANET i OGN z Open Glider Network, przez internet.
- **Ostrzeżenie w odległości** i **Komunikat w odległości:** jak blisko musi być statek powietrzny, w poziomie i w wysokości, zanim dostaniesz ostrzeżenie. Dostajesz też ostrzeżenie, gdy jego kurs w ciągu 30 sekund zbliży go na tyle blisko.

## Planowanie

![Sekcja Planowanie: domyślna wysokość 30 m, wysokość startu 10 m, układ wysokości Względny, sprawdź wysokość wyłączone, typ punktu trasy Prosty, promień akceptacji i prędkość przelotowa](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-planning.webp)

Wartości startowe dla nowych punktów trasy w [Planie](https://docs.uavmatrix.com/pl/mavcraft/plan/). Punkty trasy, które już masz, się nie zmieniają.

- **Układ wysokości:** od czego mierzona jest wysokość: od punktu startu, poziomu morza albo ziemi pod spodem.
- **Sprawdź wysokość:** utrzymuje nowe punkty trasy na tej samej wysokości nad ziemią, także na wzgórzach.
- **Typ punktu trasy:** **Prosty** leci od punktu do punktu. **Spline** leci gładką krzywą (ArduCopter i Rover).
- **Promień akceptacji:** 0 używa własnego ustawienia pojazdu.
- **Prędkość przelotowa (do czasów):** używana tylko do obliczania czasu lotu.

## Informacje o kursorze

![Sekcja Informacje o kursorze: okienko włączone, pozycja Kursor i współrzędne Dziesiętne](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-cursor-info.webp)

Małe okienko na mapie w Planie z pozycją i wysokością terenu pod myszą oraz odległością od ostatniego punktu trasy i od startu. Może podążać za myszą albo stać w rogu. **Współrzędne** mogą być dziesiętne, w stopniach, minutach i sekundach albo MGRS.

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/map-overlays/
