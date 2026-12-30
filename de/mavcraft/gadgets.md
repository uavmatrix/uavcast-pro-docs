# Gadgets

> Fügen Sie Gadgets zur Ansicht Fliegen von MavCraft GCS hinzu, nutzen Sie Schnellwerte, ändern Sie das Aussehen eines Gadgets und bauen Sie ein Bedienfeld mit eigenen Aktionsschaltflächen.

Gadgets sind Instrumente, die Sie auf der Ansicht Fliegen platzieren: eine Rundanzeige, eine Zahl, ein Balken, ein Graph, eine Gruppe von Schnellwerten oder ein Bedienfeld mit eigenen Schaltflächen. Sie können jedes Gadget verschieben, in der Größe ändern, sperren und in einem eigenen Fenster öffnen.

## Ein Gadget hinzufügen

![Das Menü Gadget: fertige Felder wie Bedienfeld und Akku, Gespeicherte Felder und Cockpits, eine Liste Vorgeschlagen mit gängigen Werten und ihren Arten sowie das Formular Benutzerdefiniert mit den Arten Rundanzeige, Zahl, Balken und Graph](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klicken Sie oben rechts auf der Ansicht Fliegen auf **Gadget**.

2. Wählen Sie im Menü:

   - **Bedienfeld**, **Flugsteuerung**, **Nutzlaststeuerung**, **Näherungssensor** und **Akku** sind fertige Felder.
   - **Gespeicherte Felder** und **Cockpits** enthalten Felder und Cockpit-Anordnungen, die Sie schon einmal gespeichert haben.
   - **Vorgeschlagen** listet gängige Werte auf, etwa Fluggeschwindigkeit, Bodengeschwindigkeit, Höhe, Steigrate und Akkuspannung. Wählen Sie einen aus, um ihn hinzuzufügen.
   - **Benutzerdefiniert** fügt jeden beliebigen Wert hinzu. Suchen Sie danach, etwa `servo3` oder `ekf vel`, wählen Sie dann die Art: **Rundanzeige**, **Zahl**, **Balken** oder **Graph**, und wählen Sie **Gadget hinzufügen**.

Klicken Sie mit der rechten Maustaste auf ein Gadget, um sein Menü zu öffnen:

- **Bearbeiten…** ändert, was es zeigt, seinen Bereich und seine Warnstufen.
- **Stil** und **Aussehen…** ändern, wie es aussieht (siehe unten).
- **Duplizieren**, **Position sperren**, **In eigenem Fenster öffnen** und **Entfernen**.

Ziehen Sie ein Gadget, um es zu verschieben. Ein gesperrtes Gadget lässt sich erst bewegen, wenn Sie die Sperre aufheben.

## Schnellwerte

**Schnellwerte** ist eine kleine Liste von Werten, einer pro Zeile, die Sie selbst auswählen. Nutzen Sie sie, um die wenigen Zahlen im Blick zu behalten, die Ihnen am wichtigsten sind.

- Fügen Sie einen Wert mit **Wert hinzufügen…** hinzu, oder markieren Sie einen in der Seitenleiste **Status** mit einem Stern. Markieren Sie einen Wert in der Seitenleiste Status, erscheint er hier.
- Entfernen Sie einen Wert mit **Wert entfernen**, und das ganze Gadget mit **Gadget entfernen**.
- Ein leeres Gadget sagt *Füge einen Wert hinzu oder markiere einen im Status-Seitenmenü mit dem Stern*.

## Aussehen

Klicken Sie mit der rechten Maustaste auf ein Gadget und wählen Sie **Aussehen…**, um seine Optik zu ändern. Das Feld hat diese Einstellungen:

![Das Feld Aussehen für eine Rundanzeige mit den Einstellungen Hintergrund, Text, Farbe und Skala sowie den Schaltflächen Zurücksetzen und Auf alle Gadgets anwenden unten](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Hintergrund:** Deckkraft, Weichzeichnung, Rahmen und Schatten.
- **Text:** Name anzeigen, Textumriss, Helligkeit des Namens, Helligkeit des Werts und Größe des Werts.
- **Farbe:** die Akzentfarbe, aus den zehn Farben im Feld (Orange ist die Designfarbe).
- **Skala:** Skalenzahlen, Helligkeit und Größe der Achsenbeschriftung und die Spur.

Klicken Sie auf **Zurücksetzen**, um zur Standardoptik zurückzukehren. Klicken Sie auf **Auf alle Gadgets anwenden**, damit jedes Gadget und jedes neue diese Optik bekommt.

## Bedienfeld

![Das Gadget Bedienfeld mit seinen Standardschaltflächen: Rückkehr, Landen, Halten, Mission starten, Scharfschalten und Entwaffnen](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Ein Bedienfeld ist eine Gruppe von Schaltflächen, die Befehle an das Fluggerät senden. Nutzen Sie es für die Aktionen, die Sie oft wiederholen: Rückkehr, Landen, Halten, eine Mission starten, scharf schalten, den Modus wechseln oder einen Ausgang setzen.

### Schaltflächen hinzufügen und bearbeiten

Klicken Sie mit der rechten Maustaste auf das Feld und wählen Sie **Taste hinzufügen**. Klicken Sie mit der rechten Maustaste auf eine Schaltfläche, um sie zu bearbeiten, zu duplizieren, zu verschieben oder zu entfernen. Jede Schaltfläche hat:

- **Aktion:** Rückkehr, Landen, Halten, Mission starten, Starten, Scharfschalten, Entwaffnen, Flugmodus, Servo setzen, Relais, Hilfsfunktion, Foto aufnehmen oder Geschwindigkeit ändern.
- **Beschriftung, Symbol und Farbe** und einen Titel für das Feld.
- **Bestätigung:** wie die Schaltfläche vor dem Senden nachfragt. Wählen Sie **Sofort**, **Zweimal tippen** (tippen, dann innerhalb von 3 Sekunden erneut tippen), **Halten** (drücken und halten, bis sich die Schaltfläche füllt) oder **Schieben** (über die Schaltfläche schieben, um zu senden).

Manche Aktionen brauchen immer eine Bestätigung. Solange das Fluggerät scharf ist, kann eine Schaltfläche mehr verlangen.

Jede Schaltfläche zeigt, warum sie aus ist, wenn sie nicht genutzt werden kann, zum Beispiel *Kein Fahrzeug verbunden*, *Das Fahrzeug ist nicht scharf* oder *Dieses Fahrzeug hat keinen solchen Befehl*.

### Schaltflächen und Fahrzeugwechsel

Eine Schaltfläche ist für das Fahrzeug eingerichtet, für das sie gemacht wurde. Wählen Sie einen anderen Fahrzeugtyp, zeigt die Schaltfläche **Für ... eingerichtet, nicht für diesen ...** und wartet. Klicken Sie darauf, um sie neu zuzuordnen und die Einstellungen zu prüfen. Drücken Sie dann **Fertig**, um sie an diesem Fahrzeug zu nutzen.

Felder, die Sie erstellen, werden unter **Gespeicherte Felder** aufbewahrt, sodass Sie sie nach dem Schließen wieder hinzufügen können.

## Flugsteuerung

**Flugsteuerung** ist ein fertiges Feld mit den üblichen Flugschaltflächen: Pause, Höhe, Geschwindigkeit und Ihre eigenen Schaltflächen. Es ist ein guter Ausgangspunkt, bevor Sie Ihr eigenes Bedienfeld bauen.

Source: https://docs.uavmatrix.com/de/mavcraft/gadgets/
