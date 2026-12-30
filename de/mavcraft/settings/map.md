# Karte

> Kartenanbieter in MavCraft GCS wählen, 3D-Gelände und Synthetic Vision einschalten, Karten für den Flug ohne Internet herunterladen und Schlüssel für Mapbox, Esri, MapTiler oder Google hinzufügen.

Der Reiter **Karte** am rechten Rand legt fest, welche Karte Sie sehen. Was darüber gezeichnet wird, steht unter [Kartenoverlays](https://docs.uavmatrix.com/de/mavcraft/settings/map-overlays/). Alle Einstellungen gelten für jede Karte: Fliegen, Planen, 3D und Karten in eigenen Fenstern.

## Kartenanbieter

![Der Bereich Karte: Anbieter OpenStreetMap, Typ Straße, dunkle Karte aus, Höhendaten Terrain Tiles und Gelände für Fahrzeug an](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-base.webp)

- **Anbieter:** OpenStreetMap funktioniert sofort. Einige andere brauchen einen Schlüssel. Siehe [API-Schlüssel](https://docs.uavmatrix.com/de/mavcraft/settings/map/#api-keys).
- **Typ:** Straße, Satellit, Hybrid oder Gelände, je nach Anbieter.
- **Dunkle Karte:** schont die Augen bei Nacht.
- **Höhendaten:** woher die Geländehöhen kommen. Sie werden für die Höhe unter dem Cursor, das Geländeprofil in Planen und die 3D-Ansicht verwendet.
- **Gelände für Fahrzeug:** sendet Geländehöhen an das Fahrzeug, wenn es sie anfordert, damit Geländefolgen funktioniert, ohne Geländedateien auf seiner SD-Karte.

| Anbieter | Abdeckung | Schlüssel nötig | Download für Offline-Nutzung |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Weltweit | Nein | Nein |
| Kartverket | Norwegen | Nein | Ja |
| USGS National Map | USA | Nein | Ja |
| Esri, Mapbox, MapTiler | Weltweit | Ja | Nein, aber angesehene Kacheln bleiben im Cache |
| VWorld | Südkorea | Ja | Nein |
| Eigener Kachelserver | Ihre Wahl | Hängt vom Server ab | Wenn Ihr Server es erlaubt |

## 3D-Ansicht

![Der Bereich 3D-Ansicht: Gelände von AWS Terrain Tiles, Überhöhung, Gebäude Keine, OSM-Gebäude oder Google Photorealistic 3D, und Felder für ein Cesium-ion-Token und einen Google-Maps-Platform-Schlüssel](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-3d.webp)

Wechseln Sie mit dem Button in der oberen Leiste zwischen 2D und 3D. Die 3D-Ansicht ist kostenlos. Ihre Karte wird über den Boden gelegt.

- **Gelände:** AWS Terrain Tiles braucht keinen Schlüssel und funktioniert offline für Bereiche, die Sie heruntergeladen haben.
- **Überhöhung:** zeichnet Hügel höher, damit der Boden leichter zu lesen ist. Die Zahlen bleiben richtig.
- **Gebäude und 3D-Oberfläche:** einfache Gebäude brauchen ein kostenloses Cesium-ion-Token. Google Photorealistic 3D braucht Ihren eigenen Schlüssel für die Google Maps Platform, und Google berechnet Ihnen die Nutzung.
- **Mein monatliches Google-Sitzungskontingent:** MavCraft warnt Sie, wenn Sie 80 % davon verbraucht haben.

Schlüssel werden im Schlüsselbund dieses Computers gespeichert.

Um ein Cesium-ion-Token zu erhalten, erstellen Sie ein Konto auf [ion.cesium.com](https://ion.cesium.com/), öffnen Sie **Access Tokens** und kopieren Sie das Standard-Token.

## Synthetic Vision

![Der Bereich Synthetic Vision: Gelände hinter dem HUD an, Geländeansicht anzeigen, Blickfeld wie HUD, Kameraneigung fest, Missionspfad und andere Fahrzeuge an](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-synth.webp)

Zeigt das Gelände vor dem Fahrzeug so, wie es vom Fahrzeug aus aussieht.

- **Gelände hinter dem HUD:** wird verwendet, wenn unter dem HUD kein Video läuft.
- **Geländeansicht anzeigen:** öffnet das Gelände, als wäre es eine Kamera.
- **Blickfeld** und **Kameraneigung:** stellen Sie sie wie Ihre echte Kamera ein, damit die beiden Bilder übereinstimmen.
- **Missionspfad** und **Andere Fahrzeuge und Verkehr:** zeichnen sie im Geländebild.

Synthetic Vision ist eine Hilfe, kein Sensor. Sie zeigt keine Bäume, Kräne oder Stromleitungen.

## Offline-Karten

![Der Bereich Offline-Karten: Cache zum Browsen, Nicht gespeicherte Bereiche schraffieren Offline, und die Buttons Gebiet hinzufügen, Importieren und Exportieren](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-offline.webp)

Laden Sie zu Hause einen Bereich herunter und fliegen Sie dann ohne Internet.

1. Wählen Sie einen Anbieter, der Downloads erlaubt, etwa Kartverket, USGS oder Ihren eigenen Kachelserver.
2. Klicken Sie auf **Gebiet hinzufügen** und zeichnen Sie den Bereich auf der Karte ein.
3. Legen Sie die **Zoomstufen** fest. Eine höhere Zahl ergibt mehr Details und einen größeren Download. Klicken Sie auf **Herunterladen**.

**Nicht gespeicherte Bereiche schraffieren** legt ein Muster über die Teile der Karte, die ohne Internet leer bleiben. **Importieren** öffnet eine MBTiles-Datei oder ein Kachelpaket von einem anderen Computer. **Exportieren** speichert eine.

## API-Schlüssel

![Der Bereich API-Schlüssel mit leeren Feldern für Mapbox, Esri, MapTiler und VWorld](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-tokens.webp)

Fügen Sie den Schlüssel des Anbieters ein, den Sie nutzen möchten, und wählen Sie ihn dann unter **Anbieter** aus. Die Schlüssel bleiben auf diesem Computer.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Nutzen Sie das öffentliche Token, das mit `pk.` beginnt.
- **Esri:** ein API-Schlüssel von [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API-Schlüssel**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox-Stil

![Der Bereich Mapbox-Stil mit den Feldern Konto und Stil](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-mapbox.webp)

Nutzen Sie eine Karte, die Sie in Mapbox Studio erstellt haben. Öffnen Sie in Studio das Menü **Teilen** des Stils und sehen Sie sich die Stil-URL an. Sie enthält beide Werte:

```text
mapbox://styles/<account>/<style>
```

Wählen Sie dann Mapbox als Anbieter und **Benutzerdefiniert** als Typ.

## Eigener Kachelserver

![Der Bereich Eigener Kachelserver mit einem Feld für die URL, einem Feld für die Quellenangabe und einem Button Eigene Kacheln verwenden](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-custom.webp)

Tragen Sie die Adresse Ihres eigenen Kachelservers ein und klicken Sie auf **Eigene Kacheln verwenden**.

- `{z}`, `{x}` und `{y}` sind die Zoomstufe, Spalte und Zeile.
- `{-y}` ist für Server, die die Zeilen von unten zählen (TMS).
- `{s}` ist für Server mit den Subdomains a, b und c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Kachel-Cache

![Der Bereich Kachel-Cache: Max. Festplatten-Cache 1024 MB und Max. Arbeitsspeicher-Cache 128 MB](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-cache.webp)

Wie viel Speicher Kartenkacheln beim Browsen belegen dürfen. Heruntergeladene Offline-Bereiche zählen nicht mit und werden durch diese Grenze nie entfernt.

Source: https://docs.uavmatrix.com/de/mavcraft/settings/map/
