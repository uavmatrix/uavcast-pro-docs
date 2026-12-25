# Flugverlauf

> Spielen Sie den aufgezeichneten Flug einer Drohne auf der Flottenkarte ab, lesen Sie Dauer, maximale Höhe und Geschwindigkeit, speichern Sie benannte Flüge und legen Sie die Aufbewahrung fest.

Der Fleet Manager zeichnet die Telemetrie jeder Drohne jede Sekunde auf, solange sie verbunden ist: Position, Höhe, Geschwindigkeit, Kurs, Akkustand, Flugmodus, Scharfstatus und GPS. Der **Flugverlauf** spielt diese Aufzeichnung auf der Karte ab.

## Verlauf einer Drohne öffnen

Wählen Sie auf der **Flottenkarte** die Markierung der Drohne und dann **Verlauf** im Popup. Die Schublade ***Name* – Flugverlauf** öffnet sich unten auf der Karte.

![Schublade Flugverlauf unter der Karte mit Sitzungsauswahl, Wiedergabesteuerung, Statistiken und dem abgespielten Flugpfad](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Flugverlauf einer Inspektionsdrohne: Der gespeicherte Flug Turbine blade inspection ist ausgewählt, die Wiedergabe läuft mit 4x, dazu Dauer, Max. Höhe, Max. Geschw. und Ø Akku.*

## Sitzung auswählen

**Flugsitzung auswählen** listet:

1. **Gespeicherte Flüge** zuerst (mit einem Lesezeichen-Symbol), also die Flüge, die Ihr Team benannt hat.
2. Danach einen Eintrag pro **Tag** mit aufgezeichneter Telemetrie, für die letzten 30 Tage.

Ein Tag fasst alle Telemetrie dieses Datums zusammen. Mehrere Flüge an einem Tag erscheinen daher als eine Sitzung. Speichern Sie den Zeitraum, der Sie interessiert, als benannten Flug, um ihn schnell wiederzufinden.

## Flug abspielen

- Starten oder pausieren Sie die Wiedergabe, springen Sie um 5 % der Sitzung zurück oder vor, oder springen Sie zum Anfang oder zum Ende. Ziehen Sie an der Zeitleiste, um zu suchen.
- Geschwindigkeiten: **0.5x**, **1x** (Echtzeit), **2x**, **4x**, **8x**, **10x** und **20x**.
- Tastatur: **Space** für Wiedergabe und Pause, **←** / **→** springen, **Esc** schließt die Schublade.

Auf der Karte rahmen eine grüne Markierung **Start** und eine rote Markierung **Ende** den Flug ein. Der bereits abgespielte Teil ist türkis gezeichnet, der Rest grau gestrichelt, und ein Drohnen-Symbol mit seiner Höhe als Beschriftung wandert entlang des Pfades.

Die Statistik zeigt **Dauer**, **Max. Höhe**, **Max. Geschw.** und **Ø Akku**. Unter **Aktuelle Position** sehen Sie an der Wiedergabemarke **Höhe**, **Geschwindigkeit**, **Kurs** und **Modus**.

## Gespeicherte Flüge speichern, umbenennen und löschen

Eigentümer und Admins können benannte Flüge speichern, umbenennen und löschen. Betrachter können sie abspielen.

- **Diesen Flug speichern und benennen** speichert den aktuellen Zeitraum unter einem Namen (bis zu 100 Zeichen), zum Beispiel „Vermessung von Feld A“. Zwei gespeicherte Flüge dürfen sich nicht überschneiden: **Für diesen Zeitraum gibt es bereits eine gespeicherte Sitzung**.
- **Flug umbenennen** ändert den Namen.
- **Gespeicherten Flug löschen** entfernt nur den Namen. Der Dialog **Gespeicherten Flug löschen?** erklärt, dass die Telemetrie selbst nicht gelöscht wird.

## Wie lange der Verlauf aufbewahrt wird

Eigentümer und Admins legen die Aufbewahrung pro Organisation unter **Einstellungen → Verlauf** fest (**Telemetrieverlauf**):

- **Aufbewahrung:** 7, 14, 30, 60 oder 90 Tage, **6 Monate** oder **1 Jahr**. Standard und Maximum ist 1 Jahr.
- **Jetzt bereinigen** löscht sofort Daten, die älter sind als 7, 14, 30, 60 oder 90 Tage (Standard: 30), nach der Bestätigung **Alten Verlauf bereinigen**.
- **Drohnenverlauf löschen** (Papierkorb-Symbol pro Drohne) oder **Alle auswählen** → **Ausgewählte löschen (n)** leert den Verlauf für ausgewählte Drohnen.
- Die Karten zeigen **Belegter Speicher**, **Datensätze gesamt** und **Aufbewahrung**.

Der Fleet Manager entfernt Daten nach Ablauf der Aufbewahrungsfrist einmal am Tag. Ältere Daten werden nach 7 Tagen komprimiert, sodass ein Jahr Verlauf auch für eine große Flotte praktikabel bleibt.

![Reiter Verlauf in den Einstellungen mit Aufbewahrungsauswahl, Bereinigungsoptionen und Liste je Drohne](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Einstellungen → Verlauf einer Organisation mit 46 Drohnen: Belegter Speicher, Datensätze gesamt, Aufbewahrung 90 Tage und die Liste je Drohne mit Schaltflächen zum Löschen.*

> **Kein Protokollexport**
>
> Der Fleet Manager exportiert den Flugverlauf nicht als Datei, und er speichert kein Video und keine Protokolle des Flugcontrollers (`.tlog`, DataFlash). Bewahren Sie diese in Ihrer Bodenstationssoftware oder auf der SD-Karte des Flugcontrollers auf. Zu Videoaufnahmen auf der Drohne siehe [Aufnahmen und Flugauswertung](https://docs.uavmatrix.com/de/guides/recording-flight-review/).

Beim Entfernen einer Drohne wird ihr gesamter Verlauf gelöscht, einschließlich der gespeicherten Flüge. Siehe [Drohne erneut koppeln, entfernen oder übertragen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/de/fleet-manager/map/flight-history/
