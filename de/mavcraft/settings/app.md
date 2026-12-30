# App, Protokolle und Hilfe

> Design, Sprache und Einheiten von MavCraft GCS ändern, Erweiterungen und Updates steuern, Flugprotokolle finden und abspielen und Diagnosedaten an den Support senden.

Diese Seitenleisten liegen in der **linken Leiste**. Sie betreffen MavCraft selbst, nicht ein einzelnes Fahrzeug.

## Darstellung

![Der Bereich Darstellung: Design Dunkel oder Hell, Oberflächengröße von 80 bis 150, Sprache und Startbildschirm eingeschaltet](https://docs.uavmatrix.com/de/img/mavcraft/settings/app-appearance.webp)

- **Design:** dunkel, oder hell für helles Tageslicht.
- **Oberflächengröße:** macht alles größer oder kleiner. **Ctrl +**, **Ctrl −** und **Ctrl 0** tun dasselbe.
- **Sprache:** MavCraft unterstützt 36 Sprachen. Die Änderung wirkt sofort.
- **Startbildschirm:** wird in der Ansicht Fliegen gezeigt, solange keine Drohne verbunden ist, mit Ihren Drohnen und dem, woran Sie zuletzt gearbeitet haben.

## Einheiten

![Der Bereich Einheiten: die Systeme Metrisch, Imperial und Luftfahrt sowie eine Auswahl für Entfernung, Höhe, Geschwindigkeit, Steigrate und Temperatur](https://docs.uavmatrix.com/de/img/mavcraft/settings/app-units.webp)

Wählen Sie ein **System** oder legen Sie jede Einheit selbst fest. **Luftfahrt** verwendet Fuß für die Höhe, Knoten und Fuß pro Minute und Meter für die Entfernung.

Einheiten ändern nur, was Sie sehen. Parameter auf dem Fahrzeug behalten ihre eigenen Einheiten.

## Erweiterungen

![Der Bereich Erweiterungen: Alle Erweiterungen aus, auf Aus gestellt, und eine Schaltfläche Erweiterungen öffnen](https://docs.uavmatrix.com/de/img/mavcraft/settings/app-plugins.webp)

**Alle Erweiterungen aus** stoppt alle Erweiterungen auf einmal. Nutzen Sie es, um herauszufinden, ob eine Erweiterung ein Problem verursacht. **Erweiterungen öffnen** zeigt die Liste der Erweiterungen, die Sie installieren können. Siehe [Erweiterungen](https://docs.uavmatrix.com/de/mavcraft/plugins/).

### Grenzen für fliegende Erweiterungen

![Der Bereich Grenzen für fliegende Erweiterungen: höchste Höhe 120 m, größte Entfernung von Home 500 m, höchste Geschwindigkeit 15 m/s, niedrigster Akkustand 25 %, größte Neigung 60° und längster Auftrag 30 Minuten](https://docs.uavmatrix.com/de/img/mavcraft/settings/app-limits.webp)

Keine Erweiterung, die eine Drohne fliegt, darf diese Grenzen überschreiten, auch KI-Agenten nicht. Außerdem wählen Sie pro Drohne und pro Erweiterung, ob sie überhaupt fliegen darf. Siehe [Agentensteuerung](https://docs.uavmatrix.com/de/mavcraft/plugins/agent-control/).

## Updates

- **Auf Updates prüfen** sucht beim Start der App und alle paar Stunden nach einer neuen Version. Nichts wird heruntergeladen oder installiert, bevor Sie es wählen.
- **Kanal:** **Stabil** ist für alle. **Beta** bekommt neue Funktionen früher.
- **Jetzt prüfen** sucht sofort.

Ein Update wird nie installiert, solange ein Fahrzeug scharf ist.

## Dateien öffnen

MavCraft öffnet Telemetrieprotokolle (`.tlog`), Flugprotokolle (`.bin`, `.ulg`) und Missionen (`.plan`, `.waypoints`) per Doppelklick. Um es zur Standard-App zu machen:

**Windows**

Klicken Sie mit der rechten Maustaste auf ein Protokoll und wählen Sie **Öffnen mit › Andere App auswählen**. Wählen Sie MavCraft GCS und setzen Sie das Häkchen bei **Immer**.

**macOS**

Wählen Sie ein Protokoll im Finder aus und drücken Sie **⌘I**. Wählen Sie unter **Öffnen mit** MavCraft GCS und klicken Sie dann auf **Alle ändern**.

**Linux**

Klicken Sie mit der rechten Maustaste auf ein Protokoll und wählen Sie **Öffnen mit**. Wählen Sie MavCraft GCS und legen Sie es als Standard fest. Dafür brauchen Sie das `.deb`- oder `.rpm`-Paket.

## Protokolle

Die Seitenleiste **Protokolle** zeichnet jeden Flug auf und spielt ihn wieder ab.

### Aufzeichnung

![Der Bereich Aufzeichnung: Telemetrieprotokoll Immer, der Ordner, Protokoll nach jedem Flug speichern an, Alte Logs löschen auf Nie und CSV-Protokoll speichern aus](https://docs.uavmatrix.com/de/img/mavcraft/settings/logs-recording.webp)

- **Telemetrieprotokoll:** **Immer** zeichnet alles ab dem Moment der Verbindung auf. **Nur wenn scharf** behält nur Sitzungen, in denen das Fahrzeug scharf war.
- **Ordner:** Hier werden die Protokolle gespeichert. Das Ordnersymbol öffnet ihn.
- **Protokoll nach jedem Flug speichern:** legt eine Datei pro Flug an.
- **Alte Logs löschen:** entfernt Telemetrieprotokolle, die älter sind als dies. Vom Fahrzeug heruntergeladene Logs bleiben erhalten.
- **CSV-Protokoll speichern:** schreibt zusätzlich eine Datei, die Sie in einer Tabellenkalkulation öffnen können.
- **Lesezeichen setzen:** markiert diesen Moment im Protokoll. Drücken Sie im Flug **B**.

### Betriebsprotokoll

![Der Bereich Betriebsprotokoll, noch leer: Befehle, Moduswechsel, Parameteränderungen und Lesezeichen erscheinen hier](https://docs.uavmatrix.com/de/img/mavcraft/settings/logs-operator.webp)

Eine Liste dessen, was Sie getan haben: Befehle, Moduswechsel, geänderte Parameter und Lesezeichen, mit Zeit und der Antwort des Fahrzeugs.

### Protokolldateien

![Der Bereich Protokolle mit der Schaltfläche Protokoll zum Abspielen öffnen](https://docs.uavmatrix.com/de/img/mavcraft/settings/logs-files.webp)

Ihre Protokolle, neueste zuerst. **Wiedergabe** spielt den Flug erneut auf der Karte und im HUD ab. **Exportieren** speichert ihn als CSV, als KML für Google Earth oder als GPX.

## Hilfe

Die Seitenleiste **Hilfe** enthält die Versionsnummer, Links und Tastenkürzel und hilft Ihnen, wenn etwas nicht stimmt.

### Diagnose

![Der Bereich Diagnose: Diagnose herunterladen, Diagnose kopieren, Seite mit Problemen öffnen, ausführliche Protokollierung aus und das App-Protokoll mit einer Schaltfläche Anzeigen](https://docs.uavmatrix.com/de/img/mavcraft/settings/help-diagnostics.webp)

Wenn etwas nicht funktioniert:

1. Schalten Sie **Ausführliche Protokollierung** ein.
2. Lösen Sie das Problem erneut aus.
3. Klicken Sie auf **Diagnose herunterladen** und senden Sie die Datei an den Support oder hängen Sie sie an ein Issue auf GitHub an.

Schlüssel, Token und Passwörter werden aus der Datei entfernt. Es wird nichts von selbst gesendet. Setzen Sie das Häkchen bei **Neuestes Flugprotokoll einschließen** nur, wenn Sie teilen möchten, wo Sie geflogen sind.

Source: https://docs.uavmatrix.com/de/mavcraft/settings/app/
