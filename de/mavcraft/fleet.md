# Flotte

> Nutzen Sie das Flottenfeld in der Ansicht Fliegen von MavCraft GCS, um mehrere Drohnen auszuwählen, zu steuern und fliegen zu lassen, eine Formation anzuführen und einen Plan an eine Flotte zu senden.

MavCraft GCS ist in der Alpha-Phase. Rechnen Sie mit Fehlern und testen Sie jeden neuen Ablauf sorgfältig, bevor Sie sich darauf verlassen.

Das Feld **Flotte** listet jedes Fluggerät auf, das Sie mit MavCraft GCS gekoppelt haben. Wählen Sie darin eines oder mehrere Fluggeräte aus und senden Sie ihnen dann Befehle, lassen Sie sie in Formation fliegen oder geben Sie ihnen denselben Plan.

## Das Flottenfeld

![Das Flottenfeld in der Ansicht Fliegen mit vier Fluggeräten: Copter 1 ist aktiv und scharf auf 42 m mit 76 Prozent Akku; Copter 2 ist ebenfalls scharf und ausgewählt; Copter 3 ist nicht scharf im Loiter mit einer Akkuwarnung; Copter 4 ist scharf mit einer veralteten Verbindung. Die Befehlsleiste liegt unten im Feld](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Jede Zeile zeigt ein Fluggerät:

- Sein Name, mit **Aktiv** und einer Krone beim aktiven Fluggerät.
- Sein Flugmodus, die Höhe über Home und die Entfernung zu Home oder eine Warnung wie *Akku bei 31 %*.
- **Scharf** oder **Nicht scharf**, sein Akkustand und ein Punkt für die Verbindung: grün, wenn die Daten aktuell sind, gelb, wenn sie veraltet sind, rot, wenn die Verbindung verloren ist.

Die Kopfzeile des Feldes zeigt, wie viele Fluggeräte von allen ausgewählt sind.

## Ein Fluggerät auswählen und aktiv machen

- Klicken Sie auf eine Zeile, um dieses Fluggerät auszuwählen. Mit Umschalt-Klick oder Strg-Klick fügen Sie ein Fluggerät der Auswahl hinzu.
- Doppelklicken Sie auf eine Zeile oder drücken Sie Enter darauf, um dieses Fluggerät **aktiv** zu machen. HUD, Setup und Parameter folgen dem aktiven Fluggerät, es sei denn, Sie halten das HUD mit **HUD auf diesem Fluggerät halten** an einem Fluggerät fest.
- **Alle auswählen** wählt jedes Fluggerät aus. **Leeren** leert die Auswahl.
- Mit zwei oder mehr ausgewählten Fluggeräten benennt **Als Gruppe speichern** die Auswahl. Gespeicherte Gruppen erscheinen als Chips über den Zeilen: Klicken Sie auf einen Chip, um seine Mitglieder auszuwählen, und verwenden Sie seine Löschschaltfläche, um die Gruppe zu entfernen.
- Klicken Sie mit der rechten Maustaste auf eine Zeile, um ihr Menü zu öffnen.

![Das Rechtsklick-Menü für Copter 2 im Flottenfeld: Auf der Karte anzeigen, Aktiv machen, HUD auf diesem Fluggerät halten, Folge mir, Formation anführen, Setup, Parameter, Video, Name und Farbe, Fahrzeugsymbol, Fahrzeugbeschriftungen, Gruppen, Modus, Rückkehr zum Startpunkt, Landen, Stoppen und halten, Trennen und Entkoppeln](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Das Menü hat für ein einzelnes Fluggerät diese Aktionen:

- **Auf der Karte anzeigen** zentriert die Karte auf das Fluggerät und folgt ihm.
- **Aktiv machen**, **HUD auf diesem Fluggerät halten**, **Setup**, **Parameter** und **Video**.
- **Folge mir …** und **Formation anführen**.
- **Name und Farbe**, **Fahrzeugsymbol**, **Fahrzeugbeschriftungen** und **Gruppen**.
- **Modus**, **Rückkehr zum Startpunkt**, **Landen** und **Stoppen und halten**, die nur dieses Fluggerät betreffen.
- **Trennen** beendet die Verbindung zum Fluggerät, lässt es aber gekoppelt. **Entkoppeln** entfernt es aus der Flotte.

## Die Auswahl steuern

Die Befehlsleiste unten im Feld sendet Befehle an die ausgewählten Fluggeräte. Ohne Auswahl geht sie an die ganze Flotte, und das Etikett sagt es (*Befehl, alle 4 Fluggeräte*).

![Die Befehlsleiste der Flotte für zwei ausgewählte Fluggeräte: Schaltflächen Scharfschalten, Start, Mission, Modus, RTL, Landen und Entwaffnen in einer Reihe; darunter eine Schaltfläche Formation und eine rote Leiste Halten zum Stoppen aller](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Die Schaltflächen sind **Scharfschalten**, **Start**, **Mission**, **Modus**, **RTL**, **Landen** und **Entwaffnen**. **Modus** listet die Flugmodi, die alle Ziele gemeinsam haben, und danach die, die nur einige davon haben.

Jeder Befehl öffnet eine Vorschau, bevor etwas gesendet wird. Die Vorschau zeigt, was mit jedem Fluggerät passiert, zum Beispiel *Landet hier aus 40 m*, und sie listet jedes übersprungene Fluggerät mit dem Grund auf, etwa *Bereits entwaffnet*. Sie können die Höhen staffeln, sodass jedes Fluggerät eine Stufe höher steigt als das vorige, und einen Startabstand in Sekunden festlegen, sodass die Fluggeräte nacheinander starten. Schieben Sie zum Senden.

**Halten zum Stoppen aller** stoppt jedes scharfe Fluggerät dort, wo es ist. Drücken und halten Sie sie eine Sekunde lang.

## Formationsflug

Eine Formation hat einen Anführer und Flügelmänner. Der Anführer fliegt wie gewohnt, und die Flügelmänner halten ihre Plätze um ihn herum.

![Der Dialog Formation fliegen mit Copter 1 als Anführer, der Form Vee ausgewählt, Abstand 15 m und Höhenstufen 5 m. Copter 2 ist als Flügelmann auf Stufe 1 angehakt, 5 m höher; Copter 3 ist angehakt, fliegt aber nicht; Copter 4 ist nicht angehakt. Ein Schieber unten liest Zum Starten schieben, mit 1 Flügelmann](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

So starten Sie eine Formation:

1. Wählen Sie die Fluggeräte aus, zwei oder mehr, und klicken Sie in der Befehlsleiste auf **Formation**. Oder klicken Sie mit der rechten Maustaste auf ein Fluggerät und wählen Sie **Formation anführen**.
2. Wählen Sie den **Anführer**. Das aktive Fluggerät wird zuerst gewählt.
3. Wählen Sie eine Form: Vee, Linie nebeneinander, Kolonne, Echelon rechts, Echelon links, Raute, Box oder Kreis.
4. Stellen Sie den **Abstand** ein, von 5 bis 200 m zwischen benachbarten Plätzen, und die **Höhenstufen**, von 0 bis 20 m, damit kein Flügelmann in derselben Höhe fliegt.
5. Haken Sie die Flügelmänner an. Ein Flügelmann muss scharf sein, fliegen und eine Position haben, um beizutreten. Ein Fluggerät, das nicht bereit ist, sagt den Grund, etwa *Fliegt nicht*.
6. Schieben Sie zum Starten.

Ab dann schalten die Flügelmänner auf Guided und folgen der Position und dem Kurs des Anführers. Hierher fliegen, Mission, Halten, Höhe und Geschwindigkeit, die an die Gruppe gesendet werden, gehen an den Anführer, und die Flügelmänner folgen ihm. Rückkehr, Landen und Moduswechsel gehen an jedes Fluggerät. Ein Flügelmann verlässt die Formation, wenn sein Modus wechselt oder Sie ihm einen eigenen Befehl senden. Flugzeuge fliegen einen Punkt vor ihrem Platz und werden schneller oder langsamer, um ihn zu halten.

**Stopp** in der Formationsleiste im Flottenfeld beendet die Formation, und die Flügelmänner bleiben an ihrer Stelle, bis Sie ihnen einen Befehl senden. Wenn der Anführer verloren geht oder nicht mehr scharf ist, hält jeder Flügelmann.

## An eine Flotte einen Plan senden

In der Ansicht Planen sendet die Schaltfläche **Zur Flotte** in der Werkzeugleiste einen Plan an mehrere Fluggeräte, jedes auf seiner eigenen Route. Dafür braucht es zwei oder mehr Fluggeräte in der Flotte.

![Die Werkzeugleiste der Ansicht Planen mit den Reitern Mission, Geofence und Sammelpunkte, den Schaltflächen Lesen und Schreiben, der Schaltfläche Zur Flotte mit einem Gruppensymbol und einer teilweise sichtbaren Schaltfläche Fliegen](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Jedes Fluggerät bekommt seine eigene Kopie des Plans. Sie legen fest, wie die Routen verteilt werden:

- **Nebeneinander** gibt jedem Fluggerät den ganzen Plan, seitlich versetzt zum nächsten, mit einem Abstand zwischen den Routen.
- **Bahnen aufteilen** verteilt die Wegpunkte, sodass jedes Fluggerät seinen eigenen Abschnitt der Erfassungsbahnen fliegt.

Außerdem legen Sie die Höhenstufe zwischen den Fluggeräten, den Startabstand in Sekunden und den Mindestabstand fest, den die Routen einhalten müssen. Bevor etwas gesendet wird, prüft MavCraft die Routen über die Zeit gegeneinander und warnt, wenn zwei Fluggeräte dem Mindestabstand zu nahe kommen.

## Eine Drohne hinzufügen

![Die Kopfzeile des Flottenfelds: der Titel Flotte, eine Anzahl 2 von 4 ausgewählt, die Schaltflächen Leeren und Alle auswählen, eine Schaltfläche + Hinzufügen, und die Symbole zum Minimieren und zum Öffnen in einem eigenen Fenster](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klicken Sie in der Kopfzeile des Flottenfelds auf **+ Hinzufügen**, um ein weiteres Fluggerät neben den bereits verbundenen zu verbinden. Geben Sie seine Connect ID, den UDP-Port, die TCP-Adresse oder den USB-Port ein. Dasselbe Formular öffnet **Fahrzeug hinzufügen** in der Seitenleiste Verbindungen.

Fluggeräte, die MavCraft über eine Verbindung hört, die aber nicht in der Flotte sind, erscheinen unter **Neues Fahrzeug gesehen**. Nur Fluggeräte, die Sie hinzufügen, bekommen Befehle. Ein Fluggerät, das sich eine System-ID mit einem anderen teilt, fordert Sie auf, ihm eine neue ID zu geben.

## Minimieren und in ein eigenes Fenster

Die Kopfzeile des Flottenfelds hat außerdem zwei Schaltflächen:

- **Minimieren** verschiebt die Flotte in die Navigation.
- **Flotte in einem eigenen Fenster öffnen** zeigt das Feld in einem separaten Fenster. Auswahl und Folgeeinstellungen bleiben zwischen dem Hauptfenster und dem Flottenfenster gleich.

Die Steuerelemente im Flug, die auf die ausgewählten Fluggeräte wirken, finden Sie unter [Flugsteuerung](https://docs.uavmatrix.com/de/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/de/mavcraft/fleet/
