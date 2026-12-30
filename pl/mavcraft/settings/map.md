# Mapa

> Wybierz dostawcę map w MavCraft GCS, włącz teren 3D i wizję syntetyczną, pobierz mapy do lotów offline i dodaj klucze Mapbox, Esri, MapTiler lub Google.

Karta **Mapa** na prawej krawędzi określa, którą mapę widzisz. Informacje o tym, co jest rysowane na wierzchu, znajdziesz w [Nakładkach na mapie](https://docs.uavmatrix.com/pl/mavcraft/settings/map-overlays/). Wszystkie ustawienia dotyczą każdej mapy: widoku Lot, Planu, 3D oraz map w osobnych oknach.

## Dostawca map

![Sekcja Mapa: dostawca OpenStreetMap, typ Ulice, ciemna mapa wyłączona, wysokość terenu Terrain Tiles i teren dla pojazdu włączony](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-base.webp)

- **Dostawca:** OpenStreetMap działa od razu. Inni wymagają klucza. Zobacz [Klucze API](https://docs.uavmatrix.com/pl/mavcraft/settings/map/#api-keys).
- **Typ:** ulice, satelita, hybryda albo teren, zależnie od dostawcy.
- **Ciemna mapa:** łatwiejsza dla oczu w nocy.
- **Wysokość terenu:** skąd pochodzą wysokości terenu. Są używane do wysokości pod kursorem, profilu terenu w Planie i w widoku 3D.
- **Teren dla pojazdu:** wysyła wysokości terenu do pojazdu, gdy o nie poprosi, więc podążanie za terenem działa bez plików terenu na jego karcie SD.

| Dostawca | Zasięg | Wymaga klucza | Pobieranie offline |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Cały świat | Nie | Nie |
| Kartverket | Norwegia | Nie | Tak |
| USGS National Map | Stany Zjednoczone | Nie | Tak |
| Esri, Mapbox, MapTiler | Cały świat | Tak | Nie, ale oglądane kafelki zostają w pamięci podręcznej |
| VWorld | Korea Południowa | Tak | Nie |
| Własny serwer kafelków | Dowolny, wybierasz sam | Zależy od serwera | Jeśli serwer na to pozwala |

## Widok 3D

![Sekcja Widok 3D: teren z AWS Terrain Tiles, przewyższenie, budynki Brak, OSM buildings lub Google Photorealistic 3D oraz pola na token Cesium ion i klucz Google Maps Platform](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-3d.webp)

Przełączaj między 2D a 3D przyciskiem na górnym pasku. Widok 3D jest darmowy. Twoja mapa jest nałożona na teren.

- **Teren:** AWS Terrain Tiles nie wymaga klucza i działa offline dla pobranych obszarów.
- **Przewyższenie:** podnosi wzgórza wyżej, dzięki czemu teren łatwiej czytać. Liczby pozostają prawdziwe.
- **Budynki i powierzchnia 3D:** proste budynki wymagają darmowego tokenu Cesium ion. Google Photorealistic 3D wymaga własnego klucza Google Maps Platform, a Google nalicza opłaty za jego użycie.
- **Mój miesięczny budżet sesji Google:** MavCraft ostrzega, gdy zużyjesz 80 % budżetu.

Klucze są przechowywane w pęku kluczy tego komputera.

Aby uzyskać token Cesium ion, załóż konto na [ion.cesium.com](https://ion.cesium.com/), otwórz **Access Tokens** i skopiuj domyślny token.

## Wizja syntetyczna

![Sekcja Wizja syntetyczna: Teren za HUD włączony, Pokaż widok terenu, kąt widzenia Dopasuj do HUD, pochylenie kamery Stałe, ścieżka misji i inne pojazdy włączone](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-synth.webp)

Pokazuje teren przed pojazdem, tak jak widziany z pojazdu.

- **Teren za HUD:** używany, gdy pod HUD nie ma wideo.
- **Pokaż widok terenu:** otwiera teren tak, jakby był kamerą.
- **Kąt widzenia** i **Pochylenie kamery:** ustaw je jak w swojej prawdziwej kamerze, aby oba obrazy się zgadzały.
- **Ścieżka misji** i **Inne pojazdy i ruch:** rysuje je na obrazie terenu.

Wizja syntetyczna jest pomocą, a nie czujnikiem. Nie pokazuje drzew, dźwigów ani linii energetycznych.

## Mapy offline

![Sekcja Mapy offline: pamięć przeglądania, Zacieniuj nieprzechowane obszary Offline oraz przyciski Dodaj obszar, Importuj i Eksportuj](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-offline.webp)

Pobierz obszar w domu, a potem leć bez internetu.

1. Wybierz dostawcę, który pozwala na pobieranie, na przykład Kartverket, USGS albo własny serwer kafelków.
2. Kliknij **Dodaj obszar** i narysuj obszar na mapie.
3. Ustaw **Poziomy zoomu**. Wyższa liczba daje więcej szczegółów i większe pobieranie. Kliknij **Pobierz**.

**Zacieniuj nieprzechowane obszary** rysuje wzór na częściach mapy, które bez internetu będą puste. **Importuj** otwiera plik MBTiles albo paczkę kafelków z innego komputera. **Eksportuj** zapisuje jeden z nich.

## Klucze API

![Sekcja Klucze API z pustymi polami dla Mapbox, Esri, MapTiler i VWorld](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-tokens.webp)

Wklej klucz dla dostawcy, którego chcesz użyć, a potem wybierz go w **Dostawca**. Klucze pozostają na tym komputerze.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Użyj publicznego tokenu, który zaczyna się od `pk.`
- **Esri:** klucz API z [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Styl Mapbox

![Sekcja Styl Mapbox z polami Konto i Styl](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-mapbox.webp)

Użyj mapy, którą zrobiłeś w Mapbox Studio. W Studio otwórz menu **Share** stylu i sprawdź adres URL stylu. Zawiera on obie wartości:

```text
mapbox://styles/<account>/<style>
```

Następnie wybierz Mapbox jako dostawcę i **Własny** jako typ.

## Własny serwer kafelków

![Sekcja Własny serwer kafelków z polem adresu, polem atrybucji i przyciskiem Użyj własnych kafelków](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-custom.webp)

Wpisz adres swojego serwera kafelków i kliknij **Użyj własnych kafelków**.

- `{z}`, `{x}` i `{y}` to poziom zoomu, kolumna i wiersz.
- `{-y}` jest dla serwerów, które liczą wiersze od dołu (TMS).
- `{s}` jest dla serwerów z subdomenami a, b i c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Pamięć podręczna kafelków

![Sekcja Pamięć podręczna kafelków: Maks. pamięć podręczna na dysku 1024 MB i Maks. pamięć podręczna w pamięci operacyjnej 128 MB](https://docs.uavmatrix.com/pl/img/mavcraft/settings/map-cache.webp)

Ile miejsca mogą zajmować kafelki map podczas przeglądania. Pobrane obszary offline się nie liczą i nigdy nie są usuwane przez ten limit.

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/map/
