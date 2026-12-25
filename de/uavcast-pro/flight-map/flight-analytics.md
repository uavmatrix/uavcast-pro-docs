# Flugauswertung

> Stellen Sie live MAVLink-Telemetrie oder eine aufgezeichnete .tlog-Datei in der Flugauswertung von UAVcast-Pro grafisch dar. Wählen Sie bis zu 10 Parameter, vergleichen Sie sie über die Zeit und werten Sie einen Flug auf der Drohne aus.

Die Flugauswertung zeigt MAVLink-Werte über die Zeit, entweder live vom Flugcontroller oder aus einer aufgezeichneten `.tlog`-Datei. Damit prüfen Sie Vibrationen, Akkuabfall, Höhenhaltung oder Signalwerte, ohne Logs auf einen PC zu kopieren. Öffnen Sie **Flugkarte → Flugauswertung**.

![Reiter Flugauswertung ohne geladene Logdatei, mit der Schaltfläche Logdatei öffnen, dem Schalter Live und dem Bereich Parameter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Flugauswertung, bevor eine Logdatei geladen ist. Logdatei öffnen lädt eine .tlog-Datei.*

## Live-Telemetrie darstellen

1. Wählen Sie **Live**. Die Parameterliste füllt sich, sobald Nachrichten eingehen. Bleibt sie bei *Warten auf MAVLink-Daten* stehen, verbinden Sie zuerst den Flugcontroller.
2. Suchen Sie unter **Parameter** und haken Sie die Werte an, die Sie darstellen wollen. Sie können bis zu **10** gleichzeitig darstellen.
3. Schalten Sie **Daten sammeln** ein, um jeden Punkt zu behalten (*Alle Datenpunkte werden gespeichert*). Ist es aus, behält das Diagramm nur ein gleitendes Fenster bei (*Letzte … Punkte*).

## Eine aufgezeichnete Logdatei auswerten

1. Wählen Sie **Logdatei öffnen**.
2. Wählen Sie unter **Logdatei auswählen** eine aufgezeichnete `.tlog`-Datei. Telemetrie-Logs stammen von den [Aufnahmen](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/) (standardmäßig eine pro scharfem Flug).
3. Haken Sie die Parameter an, die Sie darstellen wollen. Oben werden die **Dauer** und die Anzahl der **Parameter** in der Datei angezeigt.

**Alle löschen** entfernt alle dargestellten Parameter.

## Woher die Logs kommen

Die Telemetrie wird auf der Drohne gemäß **Telemetrie aufzeichnen** unter **Kamera → Aufnahmen → Einstellungen** protokolliert: **Wenn scharf** (Standard), **Immer bei Verbindung** oder **Aus**. Dieselben `.tlog`-Dateien lassen sich in Mission Planner, MAVExplorer und UAV Log Viewer öffnen.

Der Seitenreiter **Aufnahmen** der Flugkarte listet dieselben Telemetrie-Logs mit **Meldungen**, **Max. Höhe** und **Entfernung** auf. Dort können Sie ein Log **.tlog herunterladen**, **Löschen** oder **Abspielen**. Die Wiedergabe streamt die aufgezeichnete Telemetrie auf die Karte, als würde die Drohne fliegen.

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-map/flight-analytics/
