# Kartenoverlays

> Luftraum, Flughäfen, Regenradar, Wind und Luftverkehr auf der Karte von MavCraft GCS anzeigen, Ihren kostenlosen openAIP-Schlüssel holen und Beschriftungen, Richtungslinien und Planungsstandards festlegen.

Diese Abschnitte des Reiters **Karte** legen fest, was über der Karte gezeichnet wird. Zur Karte selbst siehe [Karte](https://docs.uavmatrix.com/de/mavcraft/settings/map/).

## Luftraum und Flughäfen

![Der Bereich Luftraum und Flughäfen: Luftraum an, die Typen Verboten, Eingeschränkt, Gefahr, Kontrolliert und Sonstige, Ausblenden ab 1500 m, Füllung, Missionsprüfung und ein Feld für den openAIP-Schlüssel](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-airspace.webp)

Der Luftraum braucht einen kostenlosen Schlüssel von openAIP:

1. Erstellen Sie ein Konto auf [openaip.net](https://www.openaip.net/) und melden Sie sich an.
2. Öffnen Sie Ihr Profil und gehen Sie zu **API clients**.
3. Legen Sie einen Client an und kopieren Sie seinen **API key**.
4. Fügen Sie ihn bei **openAIP-Schlüssel** ein und klicken Sie auf **Speichern**.

Wählen Sie dann die Typen, die Sie sehen möchten, und blenden Sie Luftraum, der weit über Ihnen beginnt, mit **Ausblenden ab** aus. **Missionsprüfung** warnt in Planen, wenn die Route den Luftraum kreuzt oder in die Nähe eines Flughafens kommt.

- **Beim Verschieben der Karte abrufen** lädt den Luftraum für die Länder im Blick und behält ihn für den Flug ohne Internet.
- **OpenAir-Dateien** importiert eine Datei Ihrer Behörde oder Ihres Vereins. Sie braucht keinen Schlüssel.
- **Flughäfen**, **Hubschrauberlandeplätze** und **Ring um Flughäfen** brauchen keinen Schlüssel. Klicken Sie einmal auf **Aktualisieren**, um die Liste der Flughäfen herunterzuladen.

> **warnung**
>
> Dies dient nur der Planung. Prüfen Sie vor jedem Flug immer die offiziellen Karten und NOTAMs.

## Wetter

![Der erste Teil des Bereichs Wetter: Regenradar mit Quelle, Deckkraft und Animation, sowie Wind mit Höhe, Stil, Dichte, Wetterleiste und Vorhersage](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-weather-radar.webp)

- **Regenradar anzeigen:** der Regen der letzten zwei Stunden, in Bewegung. **Radarquelle** kann auch NEXRAD für die USA sein oder Ihre eigene Adresse.
- **Wind anzeigen:** Wind als bewegte Linien oder Pfeile. **Höhe: Auto** folgt Ihrem Fahrzeug.
- **Wetterleiste auf der Karte:** Regler für Zeit und Höhe, direkt auf der Karte.
- **Vorhersage:** Wind bis zu 12 Stunden im Voraus.

![Der zweite Teil des Bereichs Wetter: der Startplatz für das Briefing, Briefing öffnen, Wetter-Gadget hinzufügen und Meine Grenzwerte für Wind, Böen, Regen, Gewitter, Temperatur und den Kp-Index](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-weather-limits.webp)

**Briefing öffnen** zeigt das Wetter an Ihrem Startplatz stundenweise und sagt **Go**, **Caution** oder **No-go**, indem es mit **Meine Grenzwerte** verglichen wird. Legen Sie die Grenzwerte anhand des Handbuchs Ihrer Drohne fest.

Die Windkarten sind für nichtkommerzielle Nutzung kostenlos. Kommerzielle Nutzer tragen ihren eigenen [Open-Meteo](https://open-meteo.com/en/pricing)-Schlüssel unten im Bereich ein.

## Erweiterungsebenen

Erweiterungen können eigene Kartenebenen hinzufügen, etwa NOTAMs oder den Schiffsverkehr. Sie sind hier mit je einem Schalter aufgelistet, sobald Sie eine installiert haben. Siehe [Erweiterungen](https://docs.uavmatrix.com/de/mavcraft/plugins/).

## Telemetrieleiste

![Der Bereich Telemetrieleiste: Anzeige in der Ansicht Fliegen an, Textgröße Normal, und ein Kästchen für jeden Wert](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-tele-strip.webp)

Eine kleine Karte in der Ansicht Fliegen mit den wichtigsten Zahlen. Wählen Sie die Textgröße und setzen Sie Häkchen bei den Werten, die Sie möchten.

## Richtungslinien

![Der Bereich Richtungslinien: Schalter für die Linien Kurs, Nav, Wegpunkt, Bahn und Kurve mit ihren Farben, Linienlänge, Windpfeil, Details beim Darüberfahren, Fahrzeugsymbol und Symbolgröße](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-lines.webp)

Farbige Linien zeigen, wohin das Fahrzeug zeigt und wohin es fliegt. **Legende auf der Karte** schreibt die Namen der Linien auf die Karte.

Dieser Abschnitt enthält außerdem den **Windpfeil**, Hindernisse von **Näherungssensoren**, die Details, die Sie beim Darüberfahren mit der Maus über einem Fahrzeug sehen, und die Größe und das Aussehen des Fahrzeugsymbols.

| Linie | Farbe | Zeigt |
| --- | --- | --- |
| Kurs | Rot | Wohin die Nase zeigt |
| Nav | Grün | Den Kurs, den der Autopilot anstrebt |
| Wegpunkt | Orange | Die Richtung zum aktuellen Wegpunkt |
| Bahn | Schwarz | Wohin sich das Fahrzeug tatsächlich bewegt |
| Kurve | Cyan | Die Kurve, die es gerade fliegt |

## Fahrzeugbeschriftungen

![Der Bereich Fahrzeugbeschriftungen: Anzeigen auf Flotte gestellt, mit Name, Modus, Höhe und Akku % ausgewählt](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-vehicle-label.webp)

Eine Beschriftung über jedem Fahrzeug. **Flotte** zeigt Beschriftungen, sobald mehr als ein Fahrzeug da ist. Klicken Sie auf die Werte, die Sie in der Beschriftung haben möchten. Werte aus Ihren eigenen Lua-Skripten erscheinen hier ebenfalls:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-Verkehr

![Der Bereich ADS-B-Verkehr: Verkehr anzeigen an, Demo-Verkehr anzeigen, Rufzeichen und Höhe, und Verkehrsquelle Nur Fahrzeug](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-adsb.webp)

Zeigt bemannte Luftfahrzeuge in Ihrer Nähe. **Verkehrsquelle** legt fest, woher sie kommen:

- **Nur Fahrzeug:** ein ADS-B-Empfänger an der Drohne.
- **Lokaler Empfänger (SBS):** dump1090, readsb oder PiAware in Ihrem Netzwerk. Tragen Sie seine Adresse und den Port ein, meist `30003`.
- **Internet:** kostenlos, aber einige Sekunden verspätet und mit Lücken. Verwenden Sie es niemals, um eine Kollision zu vermeiden.

**Demo-Verkehr anzeigen** zeigt erfundene Luftfahrzeuge, damit Sie sehen, wie es aussieht.

### Segelflugzeuge und Näherungswarnungen

![Segelflieger (OGN) mit ausgeschaltetem Anzeigen von Segelflugzeugen und Gleitschirmen, und die Abstände der Näherungswarnung: Warnung innerhalb 1000 m und 150 m vertikal, Hinweis innerhalb 3000 m und 300 m vertikal](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-ogn.webp)

- **Segelflugzeuge und Gleitschirme anzeigen:** fügt FLARM-, FANET- und OGN-Sender aus dem Open Glider Network hinzu, über das Internet.
- **Warnung innerhalb** und **Hinweis innerhalb:** wie nah ein Luftfahrzeug sein muss, seitlich und in der Höhe, bevor Sie gewarnt werden. Sie werden auch gewarnt, wenn sein Kurs es innerhalb von 30 Sekunden so nah bringt.

## Planung

![Der Bereich Planung: Standardhöhe 30 m, Starthöhe 10 m, Höhenbezug Relativ, Höhe prüfen aus, Wegpunkttyp Gerade, Halten, Annahmeradius und Reisegeschwindigkeit](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-planning.webp)

Die Startwerte für neue Wegpunkte in [Planen](https://docs.uavmatrix.com/de/mavcraft/plan/). Vorhandene Wegpunkte ändern sich nicht.

- **Höhenbezug:** wovon die Höhe gemessen wird: Home, Meeresspiegel oder der Boden darunter.
- **Höhe prüfen:** hält neue Wegpunkte in derselben Höhe über dem Boden, auch an Hängen.
- **Wegpunkttyp:** **Gerade** fliegt von Punkt zu Punkt. **Spline** fliegt eine glatte Kurve (ArduCopter und Rover).
- **Annahmeradius:** 0 verwendet die eigene Einstellung des Fahrzeugs.
- **Reisegeschwindigkeit (für Zeiten):** wird nur verwendet, um die Flugzeit zu berechnen.

## Cursor-Info

![Der Bereich Cursor-Info: Cursor-Info-Box an, Position Cursor und Koordinaten Dezimal](https://docs.uavmatrix.com/de/img/mavcraft/settings/map-cursor-info.webp)

Ein kleines Feld auf der Karte von Planen mit der Position und der Geländehöhe unter der Maus sowie der Entfernung vom letzten Wegpunkt und von Home. Es kann der Maus folgen oder in einer Ecke bleiben. **Koordinaten** können Dezimal, Grad-Minuten-Sekunden oder MGRS sein.

Source: https://docs.uavmatrix.com/de/mavcraft/settings/map-overlays/
