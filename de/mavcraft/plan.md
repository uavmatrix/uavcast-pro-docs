# Ansicht Planen

> Erstellen Sie eine Mission in der Ansicht Planen von MavCraft GCS, schreiben Sie sie auf das Fluggerät, starten oder setzen Sie sie fort, prüfen Sie ihre Werte, fügen Sie Flächenmuster und Geofences hinzu und speichern Sie die Karte für den Flug ohne Internet.

Die Ansicht Planen ist der Ort, an dem Sie eine Mission bauen: die Wegpunkte, das Starten, Landen und Zurückkehren, die ein Fluggerät fliegt. Öffnen Sie sie über die Schaltfläche **Planen** in der linken Leiste.

> **Alpha-Software**
>
> MavCraft GCS ist in der Alpha-Phase. Prüfen Sie jede Mission auf der Karte und in der Liste, bevor Sie sie schreiben, und testen Sie sie zuerst im Simulator.

## Überblick

![Die Ansicht Planen: die Karte oben mit einer Mission aus sechs Elementen über einem Satellitenbild von Mestia, Georgien, und die Missionsliste in einem Feld darunter, mit der Schaltfläche Schreiben und den Reitern Mission, Geofence und Sammelpunkte in der Werkzeugleiste](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Die Karte füllt den oberen Bereich. Die **Missionsliste** läuft unten entlang: eine Zeile pro Element, mit dem Befehl, seinen Parametern, der Position, der Höhe und dem Höhenbezug sowie der Entfernung, der Steigung, der Peilung und der geschätzten Zeit ab dem Element davor. Die erste Zeile, **Home**, ist immer da.

Sie können ohne Fluggerät planen. Fügen Sie Wegpunkte hinzu, verschieben und speichern Sie sie, auch wenn nichts verbunden ist. **Lesen** und **Schreiben** brauchen ein Fluggerät, das MavCraft sehen kann, deshalb bleiben sie ausgegraut, bis eines verbunden ist. Ein geänderter Plan zeigt die Markierung **Nicht gespeichert**.

## Eine Mission erstellen

- **Einen Wegpunkt hinzufügen:** klicken Sie auf die Karte. Der Wegpunkt kommt ans Ende der Mission, mit der Standardhöhe und dem Standardrahmen aus der Werkzeugleiste.
- **Andere Elemente hinzufügen:** nutzen Sie **+Start**, **+Wegpunkt**, **+Landen** oder **+RTL** in der Werkzeugleiste oder die **+**-Schaltfläche an einer Zeile, um danach ein Element hinzuzufügen.
- **Eine Zeile bearbeiten:** ändern Sie ihren Befehl in der Liste oder tragen Sie ihre Werte direkt in der Zeile ein.
- **Umordnen:** Ziehen Sie eine Zeile am Griff an eine neue Stelle in der Liste. Sie können auch eine Zeile auswählen und die Pfeile **Nach oben** und **Nach unten** nutzen.
- **Löschen:** wählen Sie eine Zeile aus und drücken Sie **Entf**, oder nutzen Sie die Löschschaltfläche an der Zeile.

Home steht immer an erster Stelle. Ein Wegpunkt auf 0° 0° hat keine Position: MavCraft markiert ihn als solchen, weil ArduPilot ihn als „dort, wo das Fluggerät jetzt ist“ fliegen würde. Klicken Sie auf die Markierung dieser Zeile und ziehen Sie sie an die gewünschte Stelle.

## Die Mission auf das Fluggerät schreiben

![Nahaufnahme der Missionszeilen mit dem Chip Auf Fahrzeug 1 geschrieben, den Schaltflächen Lesen und Schreiben darüber und den Spalten Befehl, P1 bis P4, Breite, Länge und Höhe](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Drücken Sie in der Werkzeugleiste auf **Schreiben**, um die Mission an das verbundene Fluggerät zu senden. **Lesen** macht das Gegenteil: Es lädt die Mission des Fluggeräts auf die Karte.

![Die Werkzeugleiste der Ansicht Planen mit den Reitern Mission, Geofence und Sammelpunkte, einem grünen Chip mit der Aufschrift Auf Fahrzeug 1 geschrieben, 6 Elemente, 19:16, und den Schaltflächen Lesen und Schreiben](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Der Chip neben den Schaltflächen zeigt, was das Fluggerät hat:

- **Schreibt auf das Fahrzeug, mit einem Fortschrittsbalken:** die Elemente werden übertragen. Der Chip zählt sie beim Senden.
- **Auf Fahrzeug geschrieben, mit der Anzahl der Elemente und der Uhrzeit:** das Fluggerät hat diesen Plan.
- **Noch nicht auf dem Fahrzeug:** der Plan auf dem Bildschirm hat sich seit dem Schreiben oder Lesen geändert. Drücken Sie **Schreiben**, um ihn zu senden.
- **Hat einen anderen Plan:** der Plan des Fluggeräts wurde von einer anderen Bodenstation oder einem Skript ersetzt. Lesen Sie ihn oder schreiben Sie diesen.
- **Nicht geschrieben, mit einem Grund:** das Fluggerät hat ein Element abgelehnt. Der Grund nennt, was nicht stimmt, zum Beispiel „ungültiges Element“ oder „sein Höhenbezug wird nicht unterstützt“. Klicken Sie auf die Meldung, um das betroffene Element auszuwählen, ändern Sie es und schreiben Sie erneut.

## Eine Mission starten

Starten Sie die geschriebene Mission über den Abschnitt **Aktionen** der Seitenleiste **Fahrzeug** auf der Ansicht Fliegen. Mission starten fragt vor dem Start nach einer Bestätigung. **Scharfschalten und Mission starten** schaltet das Fluggerät zuerst scharf, wenn es nicht scharf ist.

- **Mission fortsetzen:** Wenn das Fluggerät auf halber Strecke angehalten hat, etwa nach RTL oder einer Landung, bietet die Karte **Mission fortsetzen** auf der Ansicht Fliegen an, ab einem Wegpunkt fortzufahren, den Sie wählen. Verschieben Sie den Wegpunkt mit den Pfeilen und setzen Sie dann fort. Wurde noch kein Wegpunkt erreicht, sagt die Karte, dass die Mission von vorn beginnt.
- **Landung abbrechen:** Solange das Fluggerät scharf ist, im Modus AUTO und ein Landeelement fliegt, erscheint **Landung abbrechen**. Das Fluggerät steigt auf die Abbruchhöhe der Landung und fliegt die Landung erneut. Das gilt nur für ArduPlane und QuadPlane.
- **Geschwindigkeit ändern:** In der Ansicht Fliegen können Sie die Reisegeschwindigkeit im Flug ändern. ArduPlane übernimmt sie in AUTO, GUIDED oder AVOID_ADSB. Copter übernimmt sie in AUTO, GUIDED, RTL, FOLLOW oder AVOID_ADSB. Eine Erhöhung um 5 m/s oder mehr verlangt eine Bestätigung.
- **Hier umkreisen:** Klicken Sie mit der rechten Maustaste auf einen Punkt auf der Karte und wählen Sie **Hier umkreisen…**, um Radius, Richtung, Geschwindigkeit und Höhe festzulegen. Dafür braucht es ein fliegendes Fluggerät, das kreisen kann.

## Missionsstatistik

Die Anzahl der Elemente am Ende der Werkzeugleiste öffnet das Feld Missionsstatistik (sein Hinweistext lautet „Missionsstatistik anzeigen“). Es berechnet, was die Mission verbraucht, bevor Sie fliegen.

![Die Gruppe Flugzeit im Feld Missionsstatistik: gesamt 12:23, Reiseflug 11:18, Steigflug 0:12, Sinkflug 0:53, Halten und Verzögerungen 0:00 und Rückkehr zu Home 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Flugzeit:** die Gesamtzeit und wie viel davon Reiseflug, Steigen, Sinken, Halten und Verzögerungen sind, sowie die Rückkehr zu Home.
- **Route:** die Strecke, wie viel davon zu Home zurückgelegt wird, der am weitesten entfernte Punkt von Home und die Höhe über Home und über dem Boden.
- **Akku:** die verbrauchte Ladung und was bei der Landung übrig ist. Dafür muss die Akkukapazität unter **Setup › Akku** eingestellt sein. Der mittlere Strom stammt aus den Flügen dieses Fluggeräts, die eine Minute oder länger dauerten, oder Sie tragen Ihren eigenen Wert ein.
- **Sonstiges:** die Anzahl der Fotoelemente, wie die Mission endet und die Steig- und Sinkraten.

Die Höhen über dem Boden brauchen Geländehöhen, die unter **Karteneinstellungen** festgelegt werden. Ohne sie zählt MavCraft Geländehöhen als Höhen über Home.

## Flächenerfassung, Geofence und Sammelpunkte

- **+Erfassung:** fügt ein Flächenmuster hinzu. **Raster** fliegt Bahnen hin und her über ein Gebiet. **Korridor** fliegt Bahnen entlang einer Straße, eines Flusses oder einer Stromleitung. **Bauwerk** fliegt Ringe um ein Gebäude oder einen Turm, Ebene für Ebene. Ein Fahrzeugtyp, der keine Erfassungsmissionen fliegen kann, zeigt diese Optionen als nicht verfügbar.
- **Geofence:** der Reiter **Geofence** zeichnet Bereiche und Kreise. Im Innenbereich muss das Fluggerät bleiben, in den Sperrbereichen darf es nicht hin. Legen Sie im Bereich **Sicherheit** fest, was das Fluggerät am Geofence tut. Siehe [Seitenleisten der Einstellungen](https://docs.uavmatrix.com/de/mavcraft/settings/).
- **Sammelpunkte:** der Reiter **Sammelpunkte** setzt Sammelpunkte. Klicken Sie auf die Karte, um jeden zu setzen.

![Der Reiter Geofence der Werkzeugleiste mit den Schaltflächen Lesen und Schreiben, den vier Schaltflächen Innenbereich, Innenkreis, Sperrbereich und Sperrkreis, und dem Hinweis, dass noch keine Zonen festgelegt sind](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Die Reiter Geofence und Sammelpunkte haben ihre eigenen Schaltflächen **Lesen**, **Schreiben**, **Laden** und **Speichern**.

## Diese Mission zwischenspeichern

**Diese Mission zwischenspeichern** (das Wolkensymbol in der Werkzeugleiste) lädt die Kartenkacheln und das Gelände rund um die Mission herunter, sodass Sie sie ohne Internet fliegen können. Ein Punkt auf der Schaltfläche zeigt, ob das Gebiet vollständig (grün) oder teilweise (gelb) zwischengespeichert ist. Der Vorflug-Eintrag für den Offline-Betrieb, unter **Planen › Diese Mission zwischenspeichern**, listet auf, was fehlt.

Source: https://docs.uavmatrix.com/de/mavcraft/plan/
