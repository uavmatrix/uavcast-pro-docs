# Dashboard

> Das UAVcast-Pro-Dashboard lesen: Flugcontroller, GPS, Akku, Bodenstationsverbindung, Mobilfunk, VPN, RTK, Video sowie Stromversorgung, Temperatur und Drosselung des Raspberry Pi prüfen.

Das Dashboard ist die Vorflug-Checkliste für den Begleitcomputer. Eine Statuskarte zeigt, ob Flugcontroller, GPS, Akku, Bodenstationsverbindung, Modem, VPN, RTK, Video und Stromversorgung in Ordnung sind. Dazu gibt es eine Zusammenfassung wie *Alle Systeme normal* oder *2 Probleme*. Darunter finden Sie Systeminformationen, Netzwerkverkehr, Arbeitsspeicher und Speicher. Öffnen Sie **Dashboard** in der Seitenleiste.

![UAVcast-Pro-Dashboard mit der Statuskarte mit 2 Problemen, Systeminformationen mit Temperatur und dem Diagramm für den Netzwerkverkehr](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard an einem Testgerät: zwei Probleme (kein GPS-Fix, VPN nicht verbunden), Systeminformationen und Netzwerkverkehr.*

## Statuskarte

Die Karte hat drei Gruppen. Jede Zeile hat einen farbigen Punkt: Grün ist in Ordnung, Gelb ist eine Warnung, Rot ist ein Problem.

| Zeile | Beispielwerte | Was zu tun ist, wenn sie nicht grün ist |
| --- | --- | --- |
| **Flugcontroller** | *Scharf*, *Entwaffnet*, *Verbindung gestoppt*, *Verbindet…* | Siehe [Flugcontroller](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/). |
| **GPS** | *3D-Fix · 14 Satelliten*, *RTK fixed*, *Kein Fix*, *Kein GPS* | Warten Sie im Freien auf einen Fix oder prüfen Sie die GPS-Verkabelung. |
| **Akku** | Spannung und Prozent | Laden Sie den Akku oder prüfen Sie die Einrichtung der Akkuüberwachung im Flugcontroller. |
| **Bodenstation** | *Sendet an 2 · 16 Pakete/s*, *Sendet nicht*, *1 eingerichtet · wartet auf Flugcontroller*, *Keine eingerichtet* | Siehe [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/). |
| **Mobilfunk** | Betreiber und Signal, *Kein Modem erkannt* | Siehe [Mobilfunkmodem](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Verbunden*, *Nicht verbunden*, *Ausgeschaltet* | Siehe [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/). |
| **RTK-Korrekturen** | *Verbindet…*, *Fehler – Einstellungen prüfen*, *Ausgeschaltet* | Siehe [NTRIP / RTK](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Läuft*, *Gestoppt*, *Ausgeschaltet* | Siehe [Kamera](https://docs.uavmatrix.com/de/uavcast-pro/camera/). |
| **Dynamic DNS** | *Läuft*, *Ausgeschaltet* | Siehe [Dynamic DNS](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/dynamic-dns/). |
| **Stromversorgung** | *Stabil*, *Spannung zu niedrig – nutzen Sie ein stärkeres Netzteil*, *Gedrosselt (Hitze oder Strom)*, *Spannung ist seit dem Start gesunken* | Siehe [Strom](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/#power-and-temperature). |

*Dienst fehlgeschlagen – wird neu gestartet* in einer beliebigen Zeile bedeutet, dass der Dienst abgestürzt ist und automatisch neu startet. Bleibt die Meldung stehen, laden Sie die Logs unter **Anwendung → Protokollierung** herunter.

## Strom und Temperatur

Auf einem Raspberry Pi zeigen die **Systeminformationen** die **Leistung**, die **CPU-Drosselung** und die **Temperatur**:

- **Spannung zu niedrig – nutzen Sie ein stärkeres Netzteil**: Der Pi hat gerade eine Unterspannung. Das verursacht USB-Resets, sodass das Modem oder der Flugcontroller ausfallen kann. Beheben Sie die Stromversorgung, bevor Sie fliegen.
- **Spannung ist seit dem Start gesunken**: Das ist seit dem Hochfahren irgendwann passiert. Oft liegt die Ursache in den Sendespitzen des Modems.
- **Gedrosselt (Hitze oder Strom)**: Die CPU wird gedrosselt. Die Videokodierung leidet zuerst. Sorgen Sie für einen Kühlkörper oder Luftstrom oder beheben Sie die Stromversorgung.

Die Temperaturanzeige wird rot, wenn sich der Pi seinem Drosselungspunkt nähert.

## Weitere Karten

| Karte | Zeigt |
| --- | --- |
| **Systeminformationen** | **Betriebssystem**, **Hardware** (CPU und Kerne), **Laufzeit**, Leistung und **Temperatur**. |
| **Netzwerkverkehr** | Empfangene und gesendete Summen und Raten pro Schnittstelle. Wählen Sie **Letzte 50** bis **Letzte 1000** Messwerte. Praktisch, um zu prüfen, wie viel das Video über das Modem braucht. |
| **Arbeitsspeicherbelegung** | **Gesamt**, **Genutzt** und **Frei**. Die Daten werden alle 10 Sekunden erfasst. |
| **Speicher** | **Gesamt**, **Genutzt** und **Frei** pro Partition. |

Die Diagramme brauchen nach dem Start einige Minuten Daten, bevor sie etwas anzeigen.

## Geführter Rundgang

Beim ersten Öffnen der Weboberfläche bietet ein Rundgang an, Sie durch die wichtigsten Seiten zu führen. Sie können **Rundgang überspringen** wählen oder **Nie wieder anzeigen**. Starten Sie ihn erneut unter **Anwendung → Einstellungen → Tour starten**.

Stromprobleme im Detail: [Unterspannung und Drosselung](https://docs.uavmatrix.com/de/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/dashboard/
