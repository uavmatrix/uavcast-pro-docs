# MAVLink und Video an mehrere Bodenstationen senden

> Telemetrie und Live-Video von einer Drohne an mehrere Bodenstationen mit QGroundControl oder Mission Planner senden, mit UAVcast-Pro und Beobachtern mit Nur-Lesen-Rechten.

Eine Drohne, mehrere Bildschirme: ein Pilot mit Mission Planner, ein Nutzlast-Bediener mit QGroundControl, ein Supervisor, der aus dem Büro zusieht. UAVcast-Pro sendet Telemetrie und Video an jedes Ziel, das Sie hinzufügen, und jedes hat seine eigenen Schalter.

## So funktioniert es

Jeder Eintrag unter **Bodenstationen** ist ein Ziel: eine IPv4-Adresse mit einem Telemetrie-Port und einem Videoport. UAVcast-Pro sendet:

- MAVLink-Telemetrie per UDP an den **Telemetrie-Port** (Standard 14550), wenn **Telemetrie aktivieren** eingeschaltet ist,
- H.264-Video per RTP/UDP an den **Videoport** (Standard 5600), wenn **Video aktivieren** eingeschaltet ist,
- gar nichts, wenn **Endpunkt aktivieren** ausgeschaltet ist.

Befehle von jedem Ziel erreichen den Flugcontroller, sofern dieses Ziel nicht **Nur Lesen** ist.

## 1. Für jede Station ein Ziel anlegen

1. Öffnen Sie **Bodenstationen** und drücken Sie für jede Station einmal **Ziel hinzufügen**.
2. Geben Sie jedem Ziel einen **Namen**, den Sie im Feld wiedererkennen, zum Beispiel *Pilot – Mission Planner* und *Nutzlast – QGC*.
3. Tragen Sie die IPv4-Adresse jedes Rechners unter **Ziel-IP oder Host** ein. Über 4G verwenden Sie VPN-Adressen.
4. Schalten Sie **Telemetrie aktivieren** und **Video aktivieren** dort ein, wo sie gebraucht werden. Eine Station, die nur Telemetrie braucht, spart Bandbreite, wenn Video aus ist.

![Seite Bodenstation mit zwei Zielkarten und der Schaltfläche Ziel hinzufügen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Bodenstation mit zwei Zielkarten. Ziel hinzufügen legt pro Station eine Karte an.*

## 2. Beobachter auf Nur Lesen setzen

Wer zusehen, aber nie fliegen soll, aktiviert bei dessen Ziel **Nur Lesen**. Die Station empfängt weiterhin Live-Telemetrie, kann aber nichts an der Drohne ändern: Befehle, Moduswechsel, Scharfschaltung, Parameterschreibzugriffe, Missionsschreibzugriffe und RC-Übersteuerungen von dort werden blockiert. Das gilt ab UAVcast-Pro 6.5.3; auf älteren Versionen blockiert Nur Lesen keine Parameterschreibzugriffe. Die Bodenstations-Software zeigt in diesem Modus eventuell Warnungen, weil einige ihrer Anfragen (etwa das Herunterladen von Parametern oder der Mission) unbeantwortet bleiben.

> **Zwei Piloten, eine Drohne**
>
> Ohne Nur Lesen kann jede Station die Drohne steuern. Legen Sie fest, wer fliegt, und setzen Sie alle anderen Stationen auf Nur Lesen.

## 3. Zwei Stationen auf einem Rechner

Zwei Programme auf einem Rechner können nicht auf demselben Port lauschen. Legen Sie zwei Ziele mit derselben IP und unterschiedlichen Ports an, zum Beispiel:

| Ziel | Telemetrie-Port | Videoport |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Richten Sie danach das zweite Programm so ein, dass es auf diesen Ports lauscht (in QGroundControl fügen Sie eine UDP-Kommunikationsverbindung auf 14551 hinzu und setzen den UDP-Port für das Video auf 5603).

Halten Sie die Videoports **3 auseinander** (5600, 5603, 5606 …). Jedes Ziel nutzt seinen Videoport, plus Videoport + 1 für die zweite Kamera im [Doppelstream](https://docs.uavmatrix.com/de/guides/dual-camera-rc-switching/) und Videoport + 2 für [Audio](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/). Näher beieinanderliegende Ports kollidieren, sobald Sie Doppelstream oder Audio einschalten.

## 4. Den Uplink im Blick behalten

Jedes Videoziel ist eine eigene Kopie des Streams. Drei Videoziele mit je 1500 kbps brauchen etwa 4,5 Mbit/s Uplink von der Drohne. Senden Sie über 4G Video nur an die Stationen, die es brauchen, oder senken Sie die Bitrate unter **Kamera → Kameraeinstellungen**. **Dashboard → Netzwerkverkehr** zeigt, was das Modem tatsächlich sendet.

## 5. Prüfen, ob jede Station Daten bekommt

Auf dem **Dashboard** zeigt die Zeile **Bodenstation** *Sendet an n · x Pakete/s*. Die **Verbindungsprüfung** unter **Flugcontroller → Verbindung** listet jeden Ausgang zur Bodenstation auf, sowie jedes Ziel, das wegen einer ungültigen Adresse übersprungen wird.

## Mit Fleet Manager

In Fleet Manager treten Bodenstationen dem VPN der Organisation bei, und Sie verbinden sie über **Stream-Bindungen** auf der Seite **Netzwerk** mit Drohnen. Jede weitere Drohne, die an dieselbe Bodenstation gebunden ist, bekommt einen eigenen Portblock. Siehe [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/de/guides/multiple-ground-stations/
