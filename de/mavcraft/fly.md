# Ansicht Fliegen

> So nutzen Sie die Ansicht Fliegen von MavCraft GCS: das HUD und seine Optionen, den HUD-Layout-Editor, Rechtsklick-Menüs auf der Karte und an Fluggeräten sowie die Richtungslinien, Beschriftungen und den Luftraum auf der Karte.

Die Ansicht Fliegen ist der Ort, an dem Sie ein Fluggerät beobachten und steuern. Die Karte füllt den Bildschirm. Das HUD sitzt in einem Feld oben links, und der Meldungsstreifen läuft unten entlang. Die Kopfleiste zeigt den Namen des Fluggeräts, die Firmware, den Scharfstatus, den Flugmodus, den GPS-Empfang, den Akku und die Verbindung.

![Die Ansicht Fliegen mit einem verbundenen Copter: HUD oben links, Karte, Telemetrieleiste unten links und die Reiter der Seitenleisten am rechten Rand](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Linke Leiste:** wechseln Sie zwischen Fliegen, Planen, Setup, Params und Werkzeugen. Logs, App und Hilfe stehen unten.
- **Rechte Leiste:** öffnet die Seitenleisten der Einstellungen des Fluggeräts. Siehe [Seitenleisten der Einstellungen](https://docs.uavmatrix.com/de/mavcraft/settings/).
- **Telemetrieleiste:** Höhe, Bodengeschwindigkeit, Steigrate, Kurs, Entfernung zu Home, Wegpunkt, Gas und Stromstärke. Schalten Sie sie unter **Karte › Telemetrieleiste** aus, wenn Sie eine übersichtlichere Karte möchten.
- **Flugsteuerung** und **Gadget** (oben rechts) fügen Ihre eigenen Instrumente hinzu. Siehe [Gadgets](https://docs.uavmatrix.com/de/mavcraft/gadgets/).
- **Karte oder Video in der Hauptansicht:** Doppelklicken Sie auf das HUD oder das Videofeld, um es mit der Hauptansicht zu tauschen.

## HUD

Das HUD ist das Cockpit-Display: künstlicher Horizont, Neigungsleiter, Kursband, Geschwindigkeits- und Höhenbänder und die Statusanzeigen. Ziehen Sie es, um es zu verschieben, und ziehen Sie an einer Ecke, um die Größe zu ändern. Klicken Sie mit der rechten Maustaste darauf, um sein Menü zu öffnen.

Heften Sie das HUD mit **HUD auf diesem Fluggerät halten** (im Rechtsklick-Menü des Fluggeräts) an ein Fluggerät, damit die Auswahl eines anderen Fluggeräts es nicht verschiebt.

### HUD-Optionen

Klicken Sie mit der rechten Maustaste auf das HUD (oder das Video), um das Menü zu öffnen:

| Option | Was sie tut |
| --- | --- |
| **HUD-Überlagerung: Voll, Minimal, Aus** | Wie viel vom HUD über dem Video gezeigt wird. |
| **Hauptansicht: Karte oder Video** | Welche Ansicht den Bildschirm füllt. |
| **HUD-Layout bearbeiten…** | Jedes Element verschieben, in der Größe ändern, ausblenden oder gestalten. Siehe unten. |
| **Eigene Elemente** | Zusätzliche Telemetriewerte zum HUD hinzufügen. |
| **Himmels- und Bodenfarbe** | Die beiden Farben des Horizonts ändern oder zurücksetzen. |
| **Akkuzellenspannung** | Volt pro Zelle anzeigen: aus, automatisch aus der Spannung oder eine feste Zellenzahl. |
| **Synthetische Sicht** | Das Gelände hinter dem HUD zeigen, mit der Karte darübergelegt. |
| **Symbole anzeigen** | Die Verbindungsbalken und die Markierungen für Home und Wegpunkt ein- oder ausblenden. |
| **Geschwindigkeits- und Höhenbänder** | Geschwindigkeit über Grund oder Fluggeschwindigkeit, und Höhe über Home oder über dem Meeresspiegel. |
| **HUD-Elemente** | Jedes Element ein- oder ausblenden: Kurs, Geschwindigkeit, Höhe, Verbindung, Querabweichung, Roll und Nick, GPS, Akku, Akku 2, EKF, Vibration, PreArm-Status, Anstellwinkel, Wind, Uhr und Meldungen des Autopiloten. |
| **Karte und Video tauschen** | Die Ansichten tauschen (drücken Sie **V**). |
| **Vollbild** | Das Fenster mit dem HUD oder dem Video füllen. |

Das Menü hat außerdem **Video** (einen Stream auswählen, ihn aufnehmen oder in einem eigenen Fenster öffnen), **Stream-Statistik** und **Tippen, um Gimbal auszurichten**. Diese sind auf dem Reiter Video in den [Seitenleisten der Einstellungen](https://docs.uavmatrix.com/de/mavcraft/settings/#video) beschrieben.

### HUD-Layout-Editor

Wählen Sie **HUD-Layout bearbeiten…**, um das HUD zu ändern. Jeder Fluggerätetyp hat sein eigenes Layout: Multikopter, Helikopter, Flugzeug, VTOL-Flugzeug, Rover, Boot, U-Boot und Sonstige. Ihre erste Änderung gibt diesem Typ ein eigenes Layout. Ohne verbundenes Fluggerät zeigt der Editor Beispielwerte.

- **Verschieben** Sie ein Element, indem Sie es ziehen. **Ändern Sie die Größe** an einer Ecke. Halten Sie **Alt** gedrückt, um es ohne Einrasten am Raster zu platzieren.
- **Ausblenden** eines Elements mit **Entf** oder dem Augensymbol in der Liste **Elemente**.
- **Rückgängig** und **Wiederholen** mit **Ctrl+Z** und **Ctrl+Umschalt+Z**.
- Für jedes Element stellen Sie Farbe, Deckkraft, Hintergrund, Größe, Linienstärke, Umriss sowie Textgröße und -stärke ein. Die Neigungsleiter hat Abstand, Bereich, Rollbogen und Skalenstriche.
- **Kopieren nach…** gibt anderen Fluggerätetypen dieses Layout. **Exportieren** speichert das Layout als Datei, und **Importieren** lädt eine.
- **Auf Standard zurücksetzen** stellt jedes Element für diesen Fluggerätetyp wieder her.
- **Wert hinzufügen** setzt einen beliebigen Telemetriewert auf das HUD.

Drücken Sie **Fertig**, um den Editor zu verlassen.

![Der HUD-Layout-Editor für einen Multikopter, mit der Liste Elemente rechts](https://docs.uavmatrix.com/de/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Das Rechtsklick-Menü des HUD](https://docs.uavmatrix.com/de/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Rechtsklick auf die Karte

Klicken Sie irgendwo auf der Karte mit der rechten Maustaste. Oben im Menü stehen die Koordinaten sowie Höhe und Peilung vom Fluggerät. Einträge, die ein fliegendes Fluggerät brauchen, sind grau, bis eines verbunden ist.

| Option | Was sie tut |
| --- | --- |
| **Hierher fliegen** | Schickt das Fluggerät zu diesem Punkt und behält seine Höhe bei. Zuerst Vorschau. |
| **Hierher fliegen auf Höhe…** | Dasselbe, auf einer Höhe, die Sie wählen. |
| **Zu Koordinaten fliegen…** | Geben Sie eine Position ein, zu der Sie fliegen. |
| **Hier umkreisen…** | Diesen Punkt umkreisen: Radius, Richtung, Geschwindigkeit und Höhe. Ziehen Sie den Griff auf der Karte, um den Radius zu ändern. |
| **Starten…** | Starten und die Höhe wählen. Zuerst Vorschau. |
| **Kamera hierher richten** | Richtet das Fluggerät und den Gimbal auf diesen Punkt aus. **Kamera auf Koordinaten richten…** macht dasselbe für eine eingegebene Position. |
| **Jetzt Foto aufnehmen** und **Gimbal** | Löst die Kamera aus oder richtet den Blick gerade nach unten oder nach vorn. **Ausrichtung beenden** löscht das Ziel. |
| **Kamera-Abdeckung** | Zeichnet, was die Kamera sieht, und eine Abdeckung pro Foto, um die Überlappung zu prüfen. |
| **Home setzen** | Setzt Home hier oder den EKF-Ursprung für den Flug ohne GPS. |
| **Zu Missionselement springen** | Setzt die Mission bei einem ihrer Elemente fort. |
| **Interessante Punkte** | Einen Punkt hier hinzufügen, Punkte löschen oder sie als Datei speichern und laden. |
| **Entfernung ab hier messen** | Klicken Sie, um den Endpunkt zu setzen. Klicken Sie erneut oder drücken Sie **Esc**, um die Messung zu löschen. |
| **Koordinaten kopieren** | Kopiert die Position als Dezimalgrad oder als Grad, Minuten und Sekunden. |
| **Entfernung zum Geofence** | Zeichnet einen Ring im Geofence-Radius um Home. |
| **Hier simulieren** | Startet einen ArduPilot-Simulator, dessen Home an dieser Stelle liegt. |

![Das Rechtsklick-Menü der Karte ohne verbundenes Fluggerät](https://docs.uavmatrix.com/de/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Rechtsklick auf ein Fluggerät

Klicken Sie in der Flottenliste mit der rechten Maustaste auf ein Fluggerät, um sein Menü zu öffnen. Zu den Einträgen gehören **Auf der Karte anzeigen**, **Aktiv machen**, **HUD anheften**, **Setup**, **Parameter**, **Video**, **Name und Farbe**, die Symbolart und -größe, **Fahrzeugbeschriftungen** und die Gruppierung.

## Kartenebenen

Der Reiter **Karte** am rechten Rand steuert, was auf der Karte gezeichnet wird. Die vollständige Liste finden Sie unter [Seitenleisten der Einstellungen › Karte](https://docs.uavmatrix.com/de/mavcraft/settings/#map). Die am häufigsten genutzten Ebenen sind:

- **Richtungslinien:** jede Linie hat ihre eigene Farbe und erscheint nur, wenn sie nützlich ist.

  - **Kurs** (rot): wohin die Nase zeigt.
  - **Navigation** (grün, wenn scharf): der Kurs, den der Autopilot will.
  - **Wegpunkt** (orange, wenn scharf): die Peilung zum aktuellen Wegpunkt.
  - **Kurs über Grund** (schwarz, über 1 m/s): die Richtung, in die sich das Fluggerät tatsächlich bewegt.
  - **Kurve** (türkis): der Bogen, den das Fluggerät bei seiner aktuellen Geschwindigkeit und Querlage fliegt.

- **Legende:** ein kleiner Schlüssel, der jede Linienfarbe benennt. Blenden Sie ihn aus, ohne die Linien auszublenden.

- **Windpfeil:** die Windrichtung und Geschwindigkeit neben dem Fluggerät, aus seiner eigenen Windschätzung.

- **Andere Fluggeräte:** zeichnet Linien auch für andere Fluggeräte der Flotte: aus, ausgewählt oder alle.

- **Fahrzeugbeschriftungen:** zeigt über jedem Fluggerät eine Beschriftung mit seinem Namen, Modus, Höhe, Geschwindigkeit, Akku oder Verbindung. Wählen Sie **Aus**, **Flotte** oder **Immer**.

- **Luftraum und Flughäfen:** zeigt Flughäfen und ihre Ringe und prüft Missionen gegen sie. Luftraumdaten brauchen einen openAIP-Schlüssel, und die Flughafenliste wird beim ersten Gebrauch geladen.

- **Grundkarte:** wählen Sie den Anbieter, eine Straßen- oder Satellitenkarte und einen dunklen Stil, wo der Anbieter einen hat.

> **Kartenkacheln**
>
> Die Grundkarte lädt Kacheln vom Anbieter, den Sie wählen. Wenn Sie keine Internetverbindung haben, laden Sie vor dem Ausflug einen Offline-Bereich unter **Karte › Offline-Karten** herunter oder nutzen Sie einen eigenen Kachelserver.

Source: https://docs.uavmatrix.com/de/mavcraft/fly/
