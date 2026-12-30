# Verbindungen

> Verbinden Sie MavCraft GCS per USB, UDP oder TCP oder mit einer UAVcast-Drohne über 4G oder 5G mit ihrer Connect ID. Fluggeräte hinzufügen, Flotten speichern und die Demo ausprobieren.

Öffnen Sie die Seitenleiste **Verbindungen**, indem Sie auf den Verbindungs-Chip in der Kopfleiste klicken. Sie zeigt, womit Sie verbunden sind, und dort verbinden Sie sich, fügen Fluggeräte hinzu und starten die Demo.

![Die Seitenleiste Verbindungen, verbunden über eine UDP-Verbindung](https://docs.uavmatrix.com/de/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Zwei Wege zur Verbindung

Der Bereich **Verbinden** hat zwei Reiter:

- **Lokal:** ein Fluggerät in der Nähe, über USB, ein Telemetriefunkgerät, WLAN oder einen Netzwerkanschluss an diesem Computer.
- **UAVcast 4G/5G:** eine Drohne mit UAVcast-Pro irgendwo im Internet, über 4G oder 5G, ohne Portweiterleitung und ohne VPN.

## Lokale Verbindung herstellen

![Das Feld Verbinden auf dem Reiter Lokal: eine Schaltfläche Fahrzeug suchen, das Kästchen Beim Start verbinden und die Auswahl für Manuelle Verbindung, Seriell, UDP und TCP, mit einem Empfangsport und einer Schaltfläche Verbinden](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Öffnen Sie **Verbindungen** und bleiben Sie auf dem Reiter **Lokal**.

2. Klicken Sie auf **Fahrzeug suchen**. MavCraft sucht ein Fluggerät auf UDP 14550, auf TCP 5760 und an USB-Autopiloten oder Telemetriefunkgeräten. Schalten Sie **Beim Start verbinden** ein, wenn das bei jedem Start der App geschehen soll.

3. Oder wählen Sie eine Verbindung unter **Zuletzt verwendet** oder öffnen Sie **Manuelle Verbindung** und wählen Sie die Art:

   - **Seriell:** wählen Sie den Port und die Baudrate (von 9600 bis 921600).
   - **UDP:** der Empfangsport (14550 ist der übliche).
   - **TCP:** Host und Port. Der Simulator hört auf TCP 5760.

## Mit einer UAVcast-Drohne verbinden (4G/5G)

Zuerst auf der Drohne:

![Die Seite Bodenstationen in UAVcast-Pro: der Schalter Direktverbindung ist an, und das Feld Connect ID hat eine Schaltfläche Kopieren](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Öffnen Sie in UAVcast-Pro die Seite **Bodenstationen**.
2. Schalten Sie **Direktverbindung** ein und kopieren Sie die **Connect ID** der Drohne. Sie hat 64 Zeichen, nur die Ziffern 0 bis 9 und die Buchstaben a bis f.

Dann in MavCraft:

![Das Feld Verbindung wechseln mit dem Reiter UAVcast 4G/5G: ein Feld Connect ID, ein Feld Name, eine deaktivierte Schaltfläche Fahrzeug hinzufügen und der Link Connect ID dieses Computers anzeigen](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Öffnen Sie **Verbindungen** und wählen Sie den Reiter **UAVcast 4G/5G**.
2. Fügen Sie die Connect ID ein. Geben Sie der Drohne bei Bedarf einen Namen und wählen Sie **Verbinden**.
3. MavCraft zeigt **Warte auf Freigabe** und einen Freigabecode. Geben Sie in UAVcast-Pro unter **Bodenstationen › Direktverbindung** bei der Anfrage diesen Code ein und erlauben Sie die Verbindung.

![Die Freigabeanfrage in UAVcast-Pro: Eine MavCraft-Anfrage will sich verbinden, mit sechs Kästchen für den 6-stelligen Code und den Schaltflächen Ablehnen, Nur Anzeige erlauben und Erlauben](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Nachdem Sie erlaubt haben, starten Telemetrie und Video von selbst. Der Chip zeigt, ob der Weg **Direkt** oder **Relais** ist. Ein Relais wird nur benutzt, wenn ein direkter Weg blockiert ist, und die Verbindung bleibt in beiden Fällen verschlüsselt.

Wenn Sie einen Code brauchen, können Sie auch die eigene Connect ID dieses Computers mit **Connect ID dieses Computers anzeigen** kopieren. Erlauben Sie nur eine Anfrage, die den Code zeigt, den Sie erwarten, denn Namen lassen sich fälschen.

> **hinweis**
>
> Um die Direktverbindung auf der Drohne einzuschalten, brauchen Sie ein Admin-Konto in UAVcast-Pro. Ohne ein solches Konto bleibt die Direktverbindung auf der Drohne aus.

## Fluggerät hinzufügen

Klicken Sie auf **Fahrzeug hinzufügen**, um mehr als ein Fluggerät gleichzeitig zu fliegen. Die bereits verbundenen Fluggeräte bleiben verbunden. Das neue tritt der Flotte selbst bei, über seine eigene Verbindung: eine Connect ID auf dem Reiter UAVcast oder ein UDP-Port, eine TCP-Adresse oder ein USB-Port auf dem Reiter Lokal.

Jedes Fluggerät braucht seine eigene Verbindung. Teilen sich zwei Fluggeräte eine System-ID, bietet MavCraft an, einem von ihnen eine neue ID zu geben. Dabei startet der Autopilot dieser Drohne neu. Die Drohne muss vorher nicht scharf sein.

## Die Statuskarte

![Die Statuskarte bei bestehender Verbindung: ein Schriftzug Verbunden mit einer Schaltfläche Trennen, eine Schaltfläche zum Speichern und Fahrzeug hinzufügen, und eine UDP-Verbindungszeile mit ihrem ⋯-Menü](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Die Statuskarte oben zeigt, wie viele Verbindungen offen sind und wie viele Fluggeräte in Ordnung, wartend oder verloren sind. Jede Verbindung ist eine Zeile:

- **Fahrzeuge filtern** findet ein Fluggerät nach Name oder Verbindung.
- Das **⋯**-Menü einer Zeile enthält die Aktionen dieser Verbindung, etwa das Kopieren der Connect ID oder das Schließen der Verbindung.
- **Doppelklicken** Sie auf einen Namen, um ihn umzubenennen.
- **Alle trennen** schließt jede Verbindung.

## Gespeicherte Flotten

![Der Abschnitt Gespeicherte Flotten mit einer Flotte namens Survey team, drei Verbindungen und Schaltflächen, um sie in einer Datei zu speichern, sie zu löschen und zu öffnen, sowie Flottendatei öffnen](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-fleets.webp)

**Gespeicherte Flotten** speichert eine Gruppe von Verbindungen unter einem Namen, damit Sie mehrere Fluggeräte gemeinsam öffnen können. Verbinden Sie Ihre Drohnen und drücken Sie dann die Schaltfläche zum Speichern neben **Fahrzeug hinzufügen**. Klicken Sie auf **Öffnen**, um wieder mit allen zu verbinden, oder speichern Sie die Flotte in einer Datei und öffnen Sie sie auf einem anderen Computer.

## Ihre Position

![Der Abschnitt Ihre Position: Quelle GPS über seriell/USB, serieller Port, Baudrate 9600, Noch kein Fix und Position verloren nach 3 Sekunden](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-position.webp)

Teilt MavCraft mit, wo **Sie** sind. Der Folgemodus und Antennennachführungen brauchen das. Wählen Sie eine **Quelle**:

- **GPS über seriell/USB:** ein GPS-Empfänger, der an diesen Computer angeschlossen ist.
- **NMEA über TCP** oder **UDP:** eine Handy-App, die ihr GPS über WLAN teilt.
- **Standort dieses Computers:** einfach, aber oft nur auf einige Zehn Meter genau.

**Position verloren nach** gibt an, wie lange der Folgemodus auf eine neue Position wartet, bevor das Fluggerät anhält und an der Stelle bleibt.

## Demo

![Der Abschnitt Demo der Seitenleiste Verbindungen: eine Schaltfläche Demomodus starten und eine Schaltfläche, die weitere Simulatoren öffnet, mit einer kurzen Beschreibung](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** startet vier simulierte Drohnen, die von selbst eine Mission fliegen, mit Video, Warnungen und simuliertem Luftverkehr. Hier wird keine echte Hardware angesprochen. Sie können jederzeit übernehmen: Modus wechseln, scharf schalten oder eine Mission hochladen. Wenn Sie ein echtes Fluggerät verbinden, endet die Demo.

- **Demomodus starten** startet die Demo mit vier Drohnen.
- Unter **Weitere Simulatoren** können Sie einen einzelnen ArduCopter- oder PX4-Simulator starten, einen Schwarm mit 2 bis 20 Multikoptern oder einen Ballon- oder Raketenflug.
- Für einen Schwarm wählen Sie die Anzahl der Multikopter, die Anordnung am Boden (Linie, Raster oder Kreis) und den Abstand zwischen ihnen, von 3 bis 50 m.

Die Demo kennzeichnet sich überall, wo sie läuft. Beenden Sie sie an derselben Stelle.

## Erweitert

**Erweitert** enthält die Einstellungen, die die meisten nie ändern.

### Bodenstation

![Die Einstellungen der Bodenstation: MAVLink-System-ID 255, Heartbeat senden ein, Nur Anzeige auf diesem Gerät aus](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink-System-ID:** die ID, mit der diese App sendet, von 1 bis 255. 255 ist die übliche ID einer Bodenstation. Nehmen Sie eine andere, wenn zwei Bodenstationen dasselbe Fluggerät steuern.
- **Heartbeat senden:** lässt das Fluggerät wissen, dass eine Bodenstation da ist. Der [GCS-Failsafe](https://docs.uavmatrix.com/de/mavcraft/settings/safety/#gcs-link) braucht sie.
- **Nur Anzeige auf diesem Gerät:** verhindert, dass diese App etwas sendet, das das Fluggerät verändert. Über eine einfache UDP- oder TCP-Verbindung erzwingt nur MavCraft das, nicht das Fluggerät.

### MAVLink-Weiterleitung

![Die Einstellungen für MAVLink-Weiterleitung: Aktivieren aus und Hostname localhost:14445](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-forwarding.webp)

Leitet alles, was das Fluggerät sendet, an ein anderes Programm weiter, zum Beispiel QGroundControl oder Ihr eigenes Skript. Tragen Sie Adresse und Port des Programms bei **Hostname** ein.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Die Einstellungen für Cursor-on-Target: Fluggeräte senden aus, Adresse 239.2.3.1:6969, Rufzeichen UAV und Als Freund anzeigen](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-cot.webp)

Zeigt Ihre Fluggeräte auf der Karte in ATAK, WinTAK und iTAK.

1. Schalten Sie **Fluggeräte senden** ein.
2. Behalten Sie die Adresse `239.2.3.1:6969` bei, wenn die TAK-Geräte im selben Netzwerk sind. Andernfalls tragen Sie die Adresse eines TAK-Geräts oder eines UDP-Eingangs eines TAK-Servers ein.
3. Wählen Sie das **Rufzeichen**. Die ID des Fluggeräts wird angehängt, zum Beispiel UAV-1.

### Telemetrieraten

![Die Einstellungen für Telemetrieraten: Raten Auto, etwa 3,7 kB/s vom Fluggerät](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-rates.webp)

Wie oft das Fluggerät seine Daten sendet. **Auto** passt für die meisten Verbindungen. Wählen Sie **Benutzerdefiniert** für ein langsames Funkgerät und senken Sie die Raten, bis die Schätzung passt. Ein Funkgerät mit 57600 Baud überträgt etwa 5 kB/s. **Fahrzeug** lässt die Raten so, wie das Fluggerät sie hat.

### Nachrichtensignierung

![Die Einstellungen für Nachrichtensignierung: ein Feld für die Passphrase mit den Schaltflächen Schlüssel erzeugen und Zufälliger Schlüssel, der Schlüssel, Schlüssel an Fahrzeug senden, Schlüssel vom Fahrzeug entfernen, Meine Verbindungen signieren und Unsignierte Nachrichten annehmen](https://docs.uavmatrix.com/de/img/mavcraft/settings/link-signing.webp)

Ist die Signierung an, kann nur eine Bodenstation mit demselben Schlüssel das Fluggerät steuern.

1. Verbinden Sie sich über eine Verbindung, der Sie vertrauen, etwa USB.
2. Tippen Sie eine Passphrase ein und klicken Sie auf **Schlüssel erzeugen**, oder klicken Sie auf **Zufälliger Schlüssel**.
3. Klicken Sie auf **Schlüssel an Fahrzeug senden**.
4. Schalten Sie **Meine Verbindungen signieren** ein und verbinden Sie sich neu.

Dieselbe Passphrase ergibt in Mission Planner denselben Schlüssel. Bewahren Sie eine Kopie davon auf. Wenn Sie den Schlüssel verlieren, verbinden Sie sich mit einem ArduPilot-Fluggerät über USB, das ohne ihn funktioniert, und entfernen Sie den Schlüssel dort.

Source: https://docs.uavmatrix.com/de/mavcraft/connections/
