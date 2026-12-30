# Flugkarte

> Verfolgen Sie Ihre Drohne live auf der UAVcast-Pro-Flugkarte mit Cockpit-HUD, Videofenstern, Scharf- und Unscharfschalten, Flugmodi, RTL, Kreisen, GCS-Failsafe und Meldungen des Flugcontrollers.

Die Flugkarte ist eine browserbasierte Bodenstation, die in UAVcast-Pro eingebaut ist. Sie zeigt die Drohne auf einer Karte mit ihrer Spur, der aktiven Mission und der Home-Position, ein Cockpit-HUD, Live-Video und die Meldungen des Flugcontrollers. Sie können scharf und unscharf schalten, den Flugmodus ändern, eine Mission starten und RTL oder Kreisen auslösen, alles hinter Bestätigungsdialogen. Öffnen Sie **Flugkarte → Kartenansicht**.

Sie ist für die Überwachung und einfache Befehle von jedem Handy, Tablet oder Laptop gedacht. Für die volle Missionsplanung und die Arbeit mit Parametern nutzen Sie weiterhin Mission Planner oder QGroundControl parallel dazu.

![Flugkarte mit der Karte, dem Cockpit-HUD rechts und dem Reiter Status mit den Karten Verbindung, Akku, Flugcontroller, Telemetrie, GPS und Lage](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Flugkarte → Kartenansicht auf einem Prüfstand ohne GPS-Fix, deshalb zeigt die Karte keine Position der Drohne.*

## Aufbau

- **Karte** (links): die Drohne mit Kurs, Spur, Home-Marker und Mission. **Sats** zeigt die Anzahl der Satelliten; **Auto-Schwenk** hält die Drohne in der Mitte. Mit der Ebenen-Schaltfläche wechseln Sie die Ebenen (**Straßenkarte**, **Satellit** und andere). Hat die Drohne keinen Fix, sehen Sie **Kein GPS-Fix**: *Mindestens 4 Satelliten erforderlich*.
- **Obere Leiste**: die Schaltflächen **Aufnahme** (**Telemetrie**, **CAM 1**, **CAM 2**), der freie Speicherplatz für Aufnahmen, die Aktualisierungsrate der Telemetrie (**1 Hz** bis **10 Hz**), die aktuelle Datenrate und eine Schaltfläche, die die Karte in einem eigenen Fenster öffnet.
- **Cockpit** (rechts): ein Lage-HUD mit Geschwindigkeits- und Höhenband, dem aktuellen Flugmodus, dem Scharf-Zustand, der Akkuspannung und der letzten PreArm-Meldung.
- **Seitenreiter**: **Status**, **Messanzeige**, **Aktionen**, **Meldungen** und **Aufnahmen**. Ziehen Sie am Rand des Bereichs, um die Größe zu ändern; ein Doppelklick auf den Griff setzt sie zurück.
- **Videofenster**: eines pro aktivem Kamerastream. Sie können sie ziehen, maximieren, minimieren oder ausblenden; ausgeblendete Fenster docken als Reiter unten an der Karte an.

Die obere Leiste zeigt auf jeder Seite außerdem **FC verbunden**, **Scharf** bzw. **Unscharf**, den Fahrzeugtyp, den Flugmodus und **GCS-Failsafe aktiviert** oder **GCS-Failsafe deaktiviert**.

## Scharf- und unscharf schalten

1. Öffnen Sie den Reiter **Aktionen** oder nutzen Sie die Schaltfläche zum Scharfschalten unter dem Cockpit.
2. Wählen Sie **Scharfschalten**. Der Dialog warnt: *Die Propeller können anlaufen. Stellen Sie sicher, dass niemand in der Nähe der Drohne ist und der Bereich um sie herum frei ist.*
3. Bestätigen Sie mit **Scharfschalten**.

Die eigenen PreArm-Prüfungen des Flugcontrollers entscheiden weiterhin. Verweigert er es, sehen Sie *Die Drohne hat das Scharfschalten verweigert. Prüfen Sie die PreArm-Meldung auf dem Bildschirm.* Der Grund erscheint unter dem Cockpit und unter **Meldungen**.

**Unscharf schalten** stoppt die Motoren sofort. Der Flugcontroller verweigert das, solange die Drohne fliegt.

## Flugmodus ändern

Wählen Sie einen Modus über die Flugmodus-Auswahl. Die Liste richtet sich nach dem Fahrzeugtyp (Copter, Plane, Rover, Sub) und ist in **Sichere Modi** (Positionshaltung und Stabilisierung), **Navigation** (autonome Modi) und **Erweitert** (manuelle Modi und Notfallmodi) gegliedert. Modi mit einem höheren Risiko sind mit einem Warnsymbol markiert und verlangen eine Bestätigung, bevor der Befehl gesendet wird.

## Reiter Aktionen

| Gruppe | Schaltflächen | Was passiert |
| --- | --- | --- |
| **Mission** | **Lesen**, **Ausblenden**, **Starten**, **Löschen** | **Lesen** lädt die Mission vom Flugcontroller auf die Karte. **Starten** startet sie (mit Bestätigung). **Löschen** entfernt die Mission vom Flugcontroller und wartet auf seine Bestätigung. |
| **Modi** | **Kreisen unbegr.**, **RTL** | Schnelle Moduswechsel. |
| **Vor dem Flug** | **Kalibrierung vor dem Flug**, **Mission laden**, **Mission löschen** | Die Kalibrierung führt die Bodenkalibrierung des Flugcontrollers aus (Gyro, Baro). Nur am Boden. |
| **Notfallbefehle** | **Rückkehr zum Startpunkt**, **Unbegrenzt kreisen** | Mit Bestätigung. RTL kehrt zurück und landet oder kreist je nach den Einstellungen des Flugcontrollers. Unbegrenzt kreisen dreht sich an der aktuellen Position. |
| **Failsafe** | Schalter **GCS-Failsafe** | Schreibt `FS_GCS_ENABLE` (Copter) und `FS_GCS_ENABL` (Plane) auf den Flugcontroller. |

> **GCS-Failsafe bei Flügen über Mobilfunk einschalten**
>
> Der GCS-Failsafe löst aus, wenn der Flugcontroller keine MAVLink-Heartbeats von einer Bodenstation mehr empfängt. Über 4G/LTE kann die Verbindung jederzeit abbrechen. Legen Sie in Ihrer Bodenstation fest, was der Failsafe tut (Aktion `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`), bevor Sie sich darauf verlassen.

Benutzer mit nur Ansicht sehen den Reiter Aktionen, können ihn aber nicht nutzen (*Benutzer mit nur Ansicht können die Drohne nicht steuern*).

## Meldungen

**Meldungen** listet jede Textmeldung des Flugcontrollers. **Aktive Warnungen** zeigt die aktuellen Probleme (zum Beispiel PreArm-Fehler) getrennt vom **Meldungsprotokoll**. Schalten Sie **Nur Probleme** ein, um Routinemeldungen auszublenden, und **Protokoll leeren**, um neu zu beginnen. Der Reiter zeigt ein Abzeichen mit der Anzahl der aktiven Warnungen.

## Reiter Status und Messanzeige

- **Status**: Karten für **LINK** (Paketverlust, verbunden), **FLUGCONTROLLER** (scharf, Modus, Fahrzeug), Telemetrie-Datenrate, Position, **GPS** (Fix, Satelliten, **HÖHE (AGL)**, **HÖHE (AMSL)**) und **AKKU**.
- **Messanzeige**: runde Instrumente für dieselben Daten.

AGL ist die Höhe über dem Startpunkt; AMSL ist die Höhe über dem mittleren Meeresspiegel.

## Karteneinstellungen

| Einstellung | Wirkung |
| --- | --- |
| **Auto-Schwenk** | Hält die Drohne in der Mitte der Karte. |
| **Kurs des Fluggeräts anzeigen** | Zeichnet eine Kurslinie von der Drohne aus. |
| **Spurlänge** | Anzahl der Punkte, die in der Flugspur behalten werden. |
| **Spurfarbe** | Farbe der Spur. **Flugspur löschen** entfernt sie. |
| **Entfernung zu Home anzeigen** | Zeigt die Entfernung zum Home-Marker. |
| **Auf Standard zurücksetzen** | Stellt alle Karteneinstellungen wieder her. |

## Ausgelagerte Fenster

- **Flugkarten-Fenster**: Die Schaltfläche rechts in der oberen Leiste öffnet nur die Karte in einem neuen Fenster (`/flightmapwindow`), passend für einen zweiten Monitor.
- **HUD-Fenster**: Öffnen Sie im Cockpit das HUD in einem eigenen Fenster (`/hud`).

![Cockpit-HUD mit Lageanzeige, Geschwindigkeits- und Höhenband, Kurs und Flugmodus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Das Cockpit-HUD unter /hud. Der Horizont steht hier auf dem Kopf, weil der Flugcontroller dieses Prüfstands kopfüber montiert ist.*

## Aktualisierungsrate der Telemetrie

Die Auswahl der Rate in der oberen Leiste (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) legt fest, wie oft UAVcast-Pro die Telemetrie an den Browser sendet. Was Ihre Bodenstationen empfangen, ändert sich dadurch nicht. Nutzen Sie eine niedrige Rate bei einer langsamen Verbindung zur Weboberfläche.

## Siehe auch

- [Reiter Missionsplanung](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/mission-planner/)
- [Funk (RC-Kanäle)](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/radio/)
- [MAVLink-Inspektor](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/inspector/)
- [Flugauswertung](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/flight-analytics/)
- [Aufnahmen und Flugauswertung](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-map/
