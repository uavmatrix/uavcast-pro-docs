# Flugsteuerung

> Nutzen Sie das Gadget Flugsteuerung in der Ansicht Fliegen von MavCraft GCS, um ein Fluggerät anzuhalten oder weiterfliegen zu lassen, Höhe oder Geschwindigkeit zu ändern, eine Landung abzubrechen und eine gestoppte Mission fortzusetzen.

MavCraft GCS ist in der Alpha-Phase. Rechnen Sie mit Fehlern und testen Sie Befehle im Flug sorgfältig, bevor Sie sich darauf verlassen.

Das Gadget **Flugsteuerung** ist eine kleine Reihe von Schaltflächen im Flug auf der Ansicht Fliegen. Es wirkt auf die Fluggeräte, die Sie im Feld [Flotte](https://docs.uavmatrix.com/de/mavcraft/fleet/) ausgewählt haben, oder auf das aktive Fluggerät, wenn keines ausgewählt ist.

## Das Gadget Flugsteuerung

![Die Reihe Flugsteuerung: eine orangefarbene Schaltfläche Pause, eine Höhenschaltfläche mit 42 m und einem Auf-und-ab-Pfeil, und eine Geschwindigkeitsschaltfläche mit 6,5 m/s und einem Messgerät. Die Reihe hat einen dunklen abgerundeten Hintergrund](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Die Reihe ist ein Gadget auf der Ansicht Fliegen. Sie sitzt oben rechts, direkt links von **+ Gadget**, und die Ansicht Fliegen beginnt einmal mit ihr. Ihre Schaltflächen zeigen Live-Werte: die Höhe und die Geschwindigkeit des Fluggeräts, das Sie steuern.

- Entfernen Sie es wie jedes Gadget. Um es wieder hinzuzufügen, wählen Sie **Gadget** und dann **Flugsteuerung**. Pro Ansicht Fliegen gibt es eine Reihe.
- Verschieben, gestalten oder sperren Sie es wie jedes andere Gadget. Die Reihe nimmt ihre Breite von ihren Schaltflächen und lässt sich nicht in der Größe ändern.
- Klicken Sie mit der rechten Maustaste auf die Reihe und wählen Sie **Flugsteuerung bearbeiten**, um Schaltflächen hinzuzufügen, zu entfernen oder zu ziehen. Sie können auch eigene Aktionsschaltflächen hinzufügen, die mit derselben Bestätigung wie ein Bedienfeld gedrückt werden.
- Jede Art von Fluggerät hat ihre eigene Liste: Copter, Flugzeuge, VTOL-Flugzeuge, Rover und Boote, U-Boote und andere Fahrzeuge. **Zurücksetzen für ...** stellt eine Liste auf die Standardwerte zurück.

Die Reihe zeigt die eingebauten Bedienelemente unten. Ein Bedienelement erscheint nur, wenn die ausgewählten Fluggeräte es nutzen können.

| Bedienelement | Wird angezeigt, wenn | Funktioniert, wenn |
| --- | --- | --- |
| Pause, danach Weiter | Das Fluggerät hat einen Modus Halten | Pause: es ist scharf und nicht pausiert. Weiter: es ist pausiert |
| Höhe | Das Fluggerät kann die Höhe ändern | Es ist scharf und fliegt |
| Geschwindigkeit | Das Fluggerät kann die Geschwindigkeit ändern | Es ist scharf |
| Radius | Das Fluggerät ist ein Flugzeug | Immer |
| Landung abbrechen | Das aktive Fluggerät fliegt eine Landung in einer Mission | Immer |

## Pause und Weiter

![Die Reihe Flugsteuerung, während ein Fluggerät pausiert ist: die Schaltfläche Pause ist zu einer orangefarbenen Schaltfläche Weiter mit einem Play-Symbol geworden, danach die Höhenschaltfläche mit 42 m und die Geschwindigkeitsschaltfläche mit 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pause** stoppt die ausgewählten Fluggeräte dort, wo sie sind. Bei einer Mission nimmt **Weiter** die Mission wieder auf. Solange ein Fluggerät pausiert ist, wird seine Schaltfläche Pause zu **Weiter**, und die Schaltfläche bleibt hervorgehoben.

Kann der Flugmodus des Fluggeräts an Ort und Stelle anhalten, bleibt Pause in diesem Modus. In anderen Modi schaltet Pause das Fluggerät in seinen Modus Halten. Weiter fragt nach einer Vorschau und einem Schieber, wie die anderen Befehle, die an das Fluggerät gehen.

Pause verlangt standardmäßig einen zweiten Klick. Das können Sie unter **Flugsteuerung bearbeiten** ändern.

## Höhe ändern

![Das Feld Höhe ändern: eine Anzeige Jetzt 42 m, eine Minus-Schaltfläche, ein Feld mit 42 und der Einheit m, eine Plus-Schaltfläche, die Zeile Über Home und eine orangefarbene Schaltfläche Auf 42 m fliegen](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klicken Sie auf die Höhenschaltfläche, um **Höhe ändern** zu öffnen. Das Feld zeigt die aktuelle Höhe als **Jetzt** und die Zielhöhe über Home in der Einheit, die Sie verwenden. Stellen Sie sie mit den Schaltflächen **−** und **+** ein oder tippen Sie sie ein, und drücken Sie dann die Schaltfläche mit der neuen Höhe, etwa **Auf 42 m fliegen**. Ist das Ziel die aktuelle Höhe, sagt das Feld es, und die Schaltfläche ist deaktiviert.

Sind mehrere Fluggeräte ausgewählt, beginnt das Feld mit dem höchsten. Der Befehl läuft über dieselbe Vorschau wie die anderen Flottenbefehle, sodass Sie jedes Fluggerät prüfen können, bevor Sie zum Senden schieben.

Die Höhe kann auch mit jedem Klick um einen festen Betrag schrittweise geändert werden, statt das Feld zu öffnen. Wählen Sie dafür **Schritte** unter **Flugsteuerung bearbeiten**.

## Geschwindigkeit ändern

![Das Feld Bodengeschwindigkeit: eine Anzeige Jetzt 6,5 m/s, eine Minus-Schaltfläche, ein Feld mit 7 und der Einheit m/s, eine Plus-Schaltfläche, und eine orangefarbene Schaltfläche mit Setzen 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klicken Sie auf die Geschwindigkeitsschaltfläche, um das Geschwindigkeitsfeld zu öffnen. Es heißt **Bodengeschwindigkeit** für die meisten Fluggeräte oder **Fluggeschwindigkeit** für Flugzeuge und zeigt den aktuellen Wert als **Jetzt**. Stellen Sie das Ziel mit **−** und **+** ein oder tippen Sie es ein, und drücken Sie dann **Setzen** mit der neuen Geschwindigkeit.

Eine Geschwindigkeitsänderung wird nur in Auto oder Guided übernommen. In jedem anderen Modus warnt die Vorschau, dass sie *Nicht übernommen in ...* ist. Wechseln Sie also vorher den Modus.

## Radius (Flugzeuge)

Die Schaltfläche **Radius** erscheint nur für Flugzeuge. Sie legt den Kreisradius fest, den Flugzeuge beim Kreisen fliegen, im Loiter, in Guided, bei der Rückkehr und beim Kreisen in einer Mission. Stellen Sie ihn auch vor dem Start ein.

## Um einen Punkt kreisen

**Hier umkreisen** steht nicht in der Reihe. Klicken Sie mit der rechten Maustaste auf einen Punkt auf der Karte und wählen Sie **Hier umkreisen…**. Eine Karte fragt nach Radius, Richtung, Geschwindigkeit und Höhe, und ein Kreis auf der Karte zeigt die Umkreisung. Sie können ihn ziehen, um die Größe zu ändern.

Nur Fluggeräte, die einen Punkt umkreisen können, bieten das an. Bei einem Copter steigt und sinkt der Gashebel im Kreisflug weiterhin. Halten Sie ihn deshalb in der Mitte, während das Fluggerät kreist. Die Vorschau zeigt, wenn ein Fluggerät zuerst in Guided zur Mitte fliegt und dann auf den Kreis hinaus.

## Landung abbrechen

**Landung abbrechen** erscheint nur, während das aktive Fluggerät den Landeteil einer Mission fliegt. Es bedeutet ein Durchstarten: Das Fluggerät steigt auf die Abbruchhöhe der Landung und fliegt die Landung erneut. Standardmäßig verlangt es einen zweiten Klick.

Die Schaltfläche erscheint nur bei Fluggeräten, die durchstarten können, etwa ArduPlane und QuadPlane.

## Mission fortsetzen

**Mission fortsetzen** ist eine Karte auf der Ansicht Fliegen. Sie erscheint, nachdem eine Mission angehalten hat, zum Beispiel nach Rückkehr, Landen oder Entwaffnen, und sie verfolgt, wo das Fluggerät angehalten hat:

- Solange das Fluggerät noch scharf ist, bietet die Karte **Mission bei WP fortsetzen** und eine Wegpunktnummer an.
- Sobald das Fluggerät nicht mehr scharf ist, wählen Sie mit einem Zähler einen Wegpunkt unter **Fortsetzen ab**. Die Karte kann dann **Mission ab WP hochladen** anbieten und *Fluggerät scharf schalten, dann die Mission starten* sagen.
- Wenn das Fluggerät nach dem letzten Wegpunkt gelandet ist, sagt die Karte *Nach dem letzten Wegpunkt gelandet* und fragt, ob die Mission vom Fluggerät entfernt werden soll. **Behalten** lässt sie dort.

Beim Fortsetzen werden bereits geflogene Wegpunkte übersprungen, und die Einstellungen für Start, Geschwindigkeit und Kamera des Plans bleiben erhalten.

Source: https://docs.uavmatrix.com/de/mavcraft/flight-controls/
