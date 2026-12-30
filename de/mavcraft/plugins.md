# Erweiterungen

> Was eine MavCraft-GCS-Erweiterung ist und wie Sie sie nutzen: Installation aus dem Register, die Kennzeichen Offiziell, Community, Geprüft und Ungeprüft, was eine Erweiterung hinzufügt (Designs, HUD-Layouts, Kartenebenen, Checklisten, Lua-Skripte, Befehle, ersetzte Ansichten, Gerätetreiber), Vorschläge für Parameter und Missionen, das Kennzeichen Steuert die Drohne und Flugzugriff, Erweiterungen mit Vollzugriff, die Sicherheitsleiste, Signierung und sicherer Start.

Erweiterungen fügen MavCraft GCS Gadgets, Designs, Kartendaten, Befehle, Gerätetreiber und weitere Funktionen hinzu, ohne die App selbst zu verändern. Sie installieren sie auf der Seite **Erweiterungen**. Die eigenen Erweiterungen von UAVmatrix, etwa der **Agent MCP** (siehe [Agentensteuerung (MCP)](https://docs.uavmatrix.com/de/mavcraft/plugins/agent-control/)), sind unter **Von UAVmatrix** aufgelistet.

## Arten von Erweiterungen

Die Seite der Erweiterung sagt, welche Art sie ist.

| Art | Was sie ist | Was läuft |
| --- | --- | --- |
| **Nur Daten** (Paket) | Farbdesigns, HUD-Layouts, Kartenebenen, Preflight-Checklisten und Lua-Skripte für die Drohne. | Nichts. MavCraft nutzt die Daten selbst. |
| **Gadgets und Seiten** (UI-Erweiterung) | Eine kleine Webseite: Gadgets, Befehle, eine Seite, die im Hintergrund läuft, oder eine Seite, die an die Stelle einer eingebauten Ansicht tritt. | Ihr Code läuft in einer Sandbox. Er erreicht MavCraft nur über das SDK. Siehe [Die Sandbox](https://docs.uavmatrix.com/de/mavcraft/plugins/#the-sandbox). |
| **Gerätetreiber** | Liest ein Gerät, etwa einen Sonar- oder Gassensor, an einem Port Ihrer Wahl und zeigt seine Werte an. | In einer Sandbox innerhalb von MavCraft, mit begrenzter CPU und begrenztem Speicher. Er erhält nur diesen Port. Nur Desktop. |
| **Programm mit Vollzugriff** | Ein eigenes Programm auf Ihrem Computer, für Dinge, die eine Sandbox nicht kann, etwa die Software eines Herstellers für Kamera oder Funk. | Ein eigenständiges Programm mit den vollen Rechten Ihres Benutzerkontos. Siehe [Vollzugriff auf diesen Computer](https://docs.uavmatrix.com/de/mavcraft/plugins/#full-access-to-this-computer). Nur Desktop. |

## Eine Erweiterung installieren

1. Öffnen Sie **Erweiterungen** in der linken Leiste. Verwenden Sie die Chips, um nur **Pakete**, **Geprüfte** Erweiterungen, **Updates** oder Erweiterungen zu zeigen, die **Funktionieren mit dieser Drohne**.

2. Wählen Sie eine Erweiterung. Das Feld listet auf, was sie tun darf, das Riskanteste zuerst.

3. Klicken Sie auf **Installieren**. Der Dialog bittet Sie, allen Berechtigungen zuzustimmen, die die Erweiterung aufführt.

   - Community-Erweiterungen bitten Sie, ein Risikokästchen anzukreuzen.
   - Eine Erweiterung, die die Drohne steuern kann, verlangt ein eigenes Häkchen. Siehe [Steuert die Drohne](https://docs.uavmatrix.com/de/mavcraft/plugins/#flies-the-drone).
   - Eine Erweiterung mit Vollzugriff verlangt, dass Sie **Ich verstehe, dass dieses Programm alles tun kann, was mein Benutzerkonto kann** ankreuzen, bei jeder Installation und jedem Update.

4. Nutzen Sie, was sie hinzufügt, über die Seite der Erweiterung. Siehe [Was sie hinzufügt](https://docs.uavmatrix.com/de/mavcraft/plugins/#what-it-adds).

Um installierte Erweiterungen zu verwalten, öffnen Sie **App › Erweiterungen**. Dort können Sie eine Erweiterung ein- oder ausschalten, ein Update zurücknehmen, sie entfernen oder **Alle Erweiterungen aus** auf einmal setzen.

Nichts wird von selbst installiert oder aktualisiert. Ein Update, das eine Berechtigung hinzufügt, fragt Sie erneut. Updates warten, bis jede Drohne unscharf ist.

## Was sie hinzufügt

Die Seite einer Erweiterung hat eine Liste namens **Was es hinzufügt**. Jeder Eintrag hat eine Schaltfläche, mit der Sie ihn nutzen, sodass Sie nicht in der App suchen müssen. Die Schaltflächen funktionieren, solange die Erweiterung eingeschaltet ist.

| Eintrag | Schaltfläche | Was passiert |
| --- | --- | --- |
| Gadget | **Zu Fliegen hinzufügen** oder **Anzeigen** | Fügt das Gadget der Ansicht Fliegen hinzu oder zeigt das bereits dort vorhandene an. |
| Farbdesign | **Verwenden** | Stellt die App auf das Design um. Sie können es auch unter **App › Darstellung › Plugin-Design** auswählen. |
| HUD-Layout | **Im HUD verwenden** | Ersetzt Ihr HUD-Layout für diesen Fahrzeugtyp. **Zurücksetzen** im HUD-Layout-Editor stellt den Standard wieder her. |
| Kartenebene | **Anzeigen** oder **Ausblenden** | Zeigt die Ebene auf jeder Karte. Erweiterungsebenen finden Sie außerdem unter **Karte › Plugin-Ebenen**. |
| Preflight-Checkliste | **Zur Preflight hinzufügen** | Fügt die Punkte Ihrer Preflight-Checkliste hinzu. Sie gehören dann Ihnen und bleiben erhalten, wenn Sie die Erweiterung entfernen. |
| Lua-Skript | **Auf Drohne installieren** | Kopiert das Skript auf den Flugcontroller (nur ArduPilot). Nur wenn jede Drohne unscharf ist, und nach einer Bestätigung. |
| Befehl | **Ausführen** | Führt einen Ctrl+K-Befehl aus. Siehe [Befehle](https://docs.uavmatrix.com/de/mavcraft/plugins/#commands). |
| Ersetzt eine Ansicht | **Statt Fliegen verwenden** (oder eine andere Ansicht) | Siehe [Ansichten, die ein Plugin zeigt](https://docs.uavmatrix.com/de/mavcraft/plugins/#views-shown-by-a-plugin). |
| Wert | (keine) | Ein Wert eines Gerätetreibers. Siehe [Gerätetreiber](https://docs.uavmatrix.com/de/mavcraft/plugins/#device-drivers). |

### Designs

Ein Plugin-Design ändert die Farben und kann auch Schriften, Größen und Formen in der ganzen App ändern. Es gilt nur, solange seine Erweiterung eingeschaltet ist. Im sicheren Start, wenn die Erweiterung aus ist, und nach **Alle Erweiterungen aus** kehrt die App zu ihrem schlichten Aussehen zurück.

Solange ein Plugin-Design eingeschaltet ist, zeigt sich die [Sicherheitsleiste](https://docs.uavmatrix.com/de/mavcraft/plugins/#the-safety-strip) unten im Fenster.

### Befehle

Erweiterungen können Befehle an drei Stellen hinzufügen:

- **Ctrl+K**, die Befehlspalette;
- das **Rechtsklick-Menü jeder Karte** mit dem Ort, den Sie angeklickt haben;
- das **Menü eines Fahrzeugs** mit diesem Fahrzeug.

Jeder Befehl wird mit dem Namen der Erweiterung angezeigt. Ein Befehl kann nichts tun, was die Erweiterung nicht ohnehin darf: Jeder Aufruf wird gegen ihre Berechtigungen geprüft. Braucht ein Befehl das Gadget der Erweiterung und ist keins sichtbar, sagt MavCraft Ihnen, dass Sie das Gadget zuerst anzeigen sollen.

Einige Erweiterungen laufen, solange sie eingeschaltet sind, als Seite ohne Fenster, sodass ihre Befehle ohne Gadget funktionieren. Das ist die Berechtigung **Im Hintergrund laufen**.

### Vorschläge

Eine Erweiterung kann Parameteränderungen oder eine Mission vorschlagen. Sie schreibt sie nie selbst. Sie erhalten eine Karte, die zeigt, was die Erweiterung vorschlägt:

1. Drücken Sie **Prüfen**. Die Änderungen landen unter **Parameter** oder die Mission unter **Planen** als ungespeicherte Bearbeitungen, mit dem Namen der Erweiterung markiert.
2. Sehen Sie sie sich an. Ändern oder verwerfen Sie sie nach Belieben.
3. Nur Ihr **Schreiben** sendet etwas an die Drohne.

Drücken Sie **Verwerfen**, um den Vorschlag zu entfernen.

### Ansichten, die ein Plugin zeigt

Eine Erweiterung mit der Berechtigung **Eingebaute Ansichten ersetzen** kann ihre eigene Seite anstelle von Fliegen, Planen, Setup, Param. oder Werkzeuge zeigen. Nichts ändert sich, bis Sie auf der Seite der Erweiterung **Statt Fliegen verwenden** drücken (oder die Ansicht, die sie nennt).

Die Ansicht zeigt dann oben eine Leiste: **Angezeigt von** der Erweiterung und **Eingebaute Ansicht nutzen**. Ein Klick bringt Sie zurück, und MavCraft merkt sich Ihre Wahl für diese Ansicht. Die [Sicherheitsleiste](https://docs.uavmatrix.com/de/mavcraft/plugins/#the-safety-strip) bleibt unten. Im sicheren Start oder solange die Erweiterung aus ist, wird nichts ersetzt.

### Gerätetreiber

Ein Treiber liest ein Gerät an einem seriellen Port dieses Computers, einem UDP-Socket oder einer TCP-Verbindung. Auf der Seite der Erweiterung unter **Geräteanschluss**:

1. Wählen Sie den Port (und die Geschwindigkeit bei einem seriellen Port) oder geben Sie die Adresse des Geräts ein.
2. Drücken Sie **Starten**.

Die Seite zeigt, ob er läuft, wie viele Werte pro Sekunde er liest, seine Werte und seinen letzten Fehler. Zahlenwerte erscheinen außerdem unter **Status** bei **Plugin-Werte**, in der Werteauswahl von Gadgets (Schnellwerte, Anzeigen, Balken) und in Warnregeln, benannt wie „Entfernung (Linien-Sensor)“.

Ein Treiber kann keinen seriellen Port übernehmen, den eine Drohnenverbindung nutzt. Schlägt er fehl, versucht er es dreimal erneut und bleibt dann gestoppt, bis Sie auf **Starten** drücken. Treiber laufen nur auf Desktop-Computern.

## Kennzeichen

Jede Erweiterung trägt eines dieser Kennzeichen.

| Kennzeichen | Bedeutung |
| --- | --- |
| **Offiziell** | Von UAVmatrix entwickelt. |
| **Community** | Von jemand anderem gemacht und per Pull Request im Register aufgeführt. UAVmatrix hat sie nicht vollständig getestet. Ihr Installationsprogramm bittet Sie, ein Risikokästchen anzukreuzen. Testen Sie sie zuerst im Simulator. |
| **Geprüft** | Eine Community-Erweiterung, deren aktuelle Version ein Betreuer gelesen hat. Das heißt nicht, dass sie sicher zum Fliegen ist. |
| **Ungeprüft** | Von einem Ordner auf Ihrem Computer geladen, nicht aus dem Register. Siehe [Ungeprüfte Erweiterungen](https://docs.uavmatrix.com/de/mavcraft/plugins/#unverified-plugins). |

Zwei rote Kennzeichen warnen Sie davor, was eine Erweiterung kann:

- **Steuert die Drohne**: sie kann Flugbefehle senden. Siehe [Steuert die Drohne](https://docs.uavmatrix.com/de/mavcraft/plugins/#flies-the-drone).
- **Vollzugriff auf diesen Computer**: sie führt ein eigenes Programm aus. Siehe [Vollzugriff auf diesen Computer](https://docs.uavmatrix.com/de/mavcraft/plugins/#full-access-to-this-computer).

## Berechtigungen

Der Installationsdialog listet jede Berechtigung auf, bevor Sie zustimmen. Ein Update, das eine hinzufügt, fragt erneut.

| Berechtigung | Im Dialog | Was sie der Erweiterung erlaubt | Risiko |
| --- | --- | --- | --- |
| `telemetry.read` | Telemetrie lesen | Position, Höhe, Geschwindigkeit, Akku und Modus Ihrer Drohnen lesen sowie die Werte laufender Gerätetreiber. | Niedrig |
| `gadget` | Gadgets hinzufügen | Gadgets zur Ansicht Fliegen hinzufügen und ihre Einstellungen mit Ihrem Layout speichern. | Niedrig |
| `notify` | Meldungen anzeigen | Kurze Pop-ups mit ihrem Namen anzeigen, bis zu 6 pro Minute. | Niedrig |
| `storage` | Eigene Einstellungen speichern | Einen kleinen Speicher auf diesem Computer führen, bis zu 256 KB. | Niedrig |
| `net` | Internet erreichen | https-Adressen abrufen, nur auf den aufgelisteten Hosts. Ein Paket nutzt es für Kacheln der Karte. | Mittel |
| `service` | Im Hintergrund laufen | Eine Seite ohne Fenster laufen lassen, solange die Erweiterung eingeschaltet ist. | Mittel |
| `params.propose` | Parameteränderungen vorschlagen | Die Parameter der Drohne lesen und neue Werte vorschlagen. Nichts wird geschrieben, bis Sie auf Schreiben drücken. | Mittel |
| `mission.propose` | Missionen vorschlagen | Den Plan lesen und eine Mission vorschlagen. Nichts wird gesendet, bis Sie auf Schreiben drücken. | Mittel |
| `ui.replace` | Eingebaute Ansichten ersetzen | Ihre eigene Seite statt einer eingebauten Ansicht zeigen, aber erst, nachdem Sie das eingeschaltet haben. | Mittel |
| `local.server` | Auf diesem Computer hören | Auf 127.0.0.1 hören, nur für Programme auf diesem Computer. Der Agent MCP nutzt es. | Mittel |
| `device.port` | Geräteanschluss nutzen | Den einen Port lesen und beschreiben, den Sie auf der Seite wählen. Keine Drohnen, Dateien oder Internet. Nur Treiber. | Hoch |
| `vehicle.scripts` | Lua-Skripte auf die Drohne bringen | Lua-Skripte anbieten, die Sie auf dem Flugcontroller installieren können, nur wenn Sie auf Installieren drücken und jede Drohne unscharf ist. | Hoch |
| `flight.command` | Die Drohne steuern | Flugbefehle über die Befehlsschranke senden, nur an Drohnen, die Sie erlauben. Mit dem roten Kennzeichen **Steuert die Drohne**. | Hoch |
| `system.full` | Vollzugriff auf diesen Computer | Ihr eigenes Programm mit den Rechten Ihres Benutzerkontos ausführen. MavCraft kann nicht begrenzen, was es tut. | Voll (über Hoch) |

Es gibt keine Berechtigung für rohe MAVLink-Nachrichten, das Scharfschalten außerhalb der Befehlsschranke, das Schreiben von Parametern ohne Sie, Verbindungen oder Dateien. Der Port eines Treibers ist einer, den Sie wählen, niemals eine Drohnenverbindung.

## Steuert die Drohne

Eine Erweiterung mit der Berechtigung `flight.command` trägt das rote Kennzeichen **Steuert die Drohne** in ihrem Eintrag, in ihrem Installationsdialog und in der Liste der Erweiterungen. Ihr Installationsdialog verlangt ein zusätzliches Häkchen.

- **Nur über die Befehlsschranke.** Die Erweiterung sendet typisierte Anfragen, etwa starten, anfliegen, kreisen, zurückkehren oder landen. MavCraft prüft jede gegen den Typ der Drohne, ihren Zustand und Ihre Grenzwerte, und ihr Supervisor überwacht den Auftrag. Die Erweiterung sendet nie direkt Befehle an die Drohne.
- **Nichts fliegt, bevor Sie es erlauben.** Die Installation gewährt nichts. Wählen Sie auf der Seite der Erweiterung unter **Flugzugriff** für jede Drohne: **Nein (nur sehen)**, **Bei jedem Auftrag fragen** (jeder Auftrag wartet in der oberen Leiste auf Ihre Freigabe) oder **Ohne zu fragen**. Wählen Sie **Diese Sitzung** oder **Immer**.
- **Stoppen Sie es jederzeit.** **Entziehen** (pro Drohne oder **Alle entziehen**) stoppt die Aufträge der Erweiterung sofort; die Drohnen halten. **Stopp** in der oberen Leiste oder in der Sicherheitsleiste tut dasselbe. Ausschalten, Entfernen, Aktualisieren und **Alle Erweiterungen aus** stoppen ihre Aufträge ebenfalls.
- **Sie übernehmen immer.** Wenn Sie den Modus ändern, die Knüppel bewegen oder die Eingabetaste drücken, gibt der Auftrag diese Drohne sofort frei.
- **Nur Simulatoren.** In dieser Version wird jede echte Drohne abgelehnt, egal was Sie erlauben. Eine ungeprüfte Erweiterung darf nur Simulatoren steuern.

Die Grenzwerte, an die sich eine Erweiterung halten muss, etwa die größte Höhe und die weiteste Entfernung, sind die unter **App › Erweiterungen › Grenzen für fliegende Erweiterungen**. Sie gelten für jede fliegende Erweiterung, auch für den Agent MCP. Jede Anfrage, jede Ablehnung und jeder Befehl wird in `plugin-flight-audit.jsonl` im Protokollordner geschrieben.

Zum Agent MCP siehe [Agentensteuerung (MCP)](https://docs.uavmatrix.com/de/mavcraft/plugins/agent-control/).

## Vollzugriff auf diesen Computer

Eine Erweiterung mit Vollzugriff führt ihr eigenes Programm auf Ihrem Computer aus, mit den Rechten Ihres Benutzerkontos. Sie kann Ihre Dateien lesen, ändern und senden, das Netzwerk und Geräte nutzen und alles tun, was Sie selbst tun können. MavCraft kann sie nicht in einer Sandbox abschotten. Deshalb gilt:

- sie trägt das größte rote Kennzeichen, **Vollzugriff auf diesen Computer**, auf ihrer Karte, auf ihrer Seite und unter **App › Erweiterungen**;
- der Installationsdialog bittet Sie, **Ich verstehe, dass dieses Programm alles tun kann, was mein Benutzerkonto kann** anzukreuzen, bei jeder Installation und jedem Update;
- im Register muss sie **Open Source** sein, ihr Programm wird **vom Register aus dem Quellcode gebaut**, und **jede Version wird** von einem Betreuer **geprüft**. MavCraft installiert keine, die nicht geprüft ist;
- MavCraft prüft vor jedem Start, dass das Programm dasjenige ist, das das Register signiert hat. Wurde es verändert, startet es nicht.

Ihre Flugbefehle gehen trotzdem nur über die Befehlsschranke an Drohnen, die Sie erlauben.

Auf der Seite der Erweiterung sehen Sie unter **Programm**, ob es läuft, wie oft es nach einem Absturz neu gestartet ist, und sein Protokoll. **Stopp** hält es an, bis Sie auf **Starten** drücken. Stürzt es dreimal hintereinander ab, bleibt es gestoppt, bis Sie auf **Starten** drücken.

Es läuft nie im sicheren Start. **Alle Erweiterungen aus**, Ausschalten, Entfernen, Aktualisieren oder Zurücknehmen, eine Sperre aus dem Register und das Schließen von MavCraft stoppen es und alles, was es gestartet hat. Erweiterungen mit Vollzugriff laufen nur auf Desktop-Computern.

Installieren Sie eine nur, wenn Sie ihrem Autor vertrauen und brauchen, was sie tut.

## Die Sicherheitsleiste

Solange ein Plugin-Design eingeschaltet ist, eine Ansicht von einer Erweiterung angezeigt wird oder eine Erweiterung fliegt, zeigt MavCraft unten im Fenster eine schmale Leiste. Keine Erweiterung kann sie überdecken oder umgestalten. Sie zeigt:

- wie viele Drohnen scharf sind;
- den neuesten kritischen Alarm oder das neueste Failsafe;
- welche Erweiterung fliegt, mit **Stopp**;
- **Eingebaute Ansicht nutzen**, wenn eine Erweiterung eine Ansicht zeigt;
- **Alle Erweiterungen aus**, wobei Sie in der Leiste selbst bestätigen müssen.

## Signierung und Prüfungen

Erweiterungen aus dem Register werden vor der Installation geprüft.

- **Signierte Liste.** Das Register veröffentlicht seine Liste der Erweiterungen (`index.json`) mit einer Ed25519-Signatur. MavCraft enthält die öffentlichen Schlüssel des Registers. Eine Liste, die keiner dieser Schlüssel bestätigt, wird abgelehnt, auch eine zwischengespeicherte Kopie.
- **Paketprüfung.** Ein heruntergeladenes Paket muss Größe und SHA-256-Hash entsprechen, die die signierte Liste nennt. Tut es das nicht, entpackt MavCraft es nicht.
- **Dateiprüfung.** Die signierte Liste enthält außerdem den SHA-256-Wert jeder Datei im Paket. Nach dem Entpacken darf nichts fehlen, verändert oder zusätzlich sein. Eine Erweiterung mit Vollzugriff lässt sich ohne diese Liste nicht installieren.
- **Manifestprüfung.** Die `plugin.toml` des Pakets muss dem signierten Eintrag genau entsprechen, einschließlich seiner Berechtigungen, der Hosts, die sie erreichen darf, und seiner Gadgets.
- **Sicheres Entpacken.** Dateien werden in einen neuen Ordner entpackt. Pfade, die außerhalb dieses Ordners landen würden, und Verknüpfungen werden abgelehnt.
- **Sperrliste.** Das Register kann eine Erweiterung sperren. MavCraft schaltet sie dann aus: Eine Erweiterung, die fliegen kann, wird sofort gestoppt, andere beim nächsten Unscharfschalten. Eine gesperrte Erweiterung lässt sich nicht wieder einschalten.

Erweiterungen, die aus einem Ordner geladen werden, sind nicht vom Register signiert und daher immer **Ungeprüft**.

## Ungeprüfte Erweiterungen

Eine Erweiterung, die aus einem Ordner auf Ihrem Computer geladen wird, läuft nur mit einem Simulator, der Demo oder der Wiedergabe eines Protokolls. Damit sie mit echten Drohnen läuft, schalten Sie **Ungeprüfte Erweiterungen auf echten Drohnen** unter **App › Erweiterungen** ein. Schalten Sie es wieder aus, wenn Sie es nicht mehr brauchen.

Zwei Dinge ändern sich mit diesem Schalter nie:

- Eine ungeprüfte Erweiterung darf nur Simulatoren steuern.
- Das Programm einer ungeprüften Erweiterung mit Vollzugriff startet nur, wenn Sie **Ungeprüfte Erweiterungen mit Vollzugriff ausführen** unter **App › Erweiterungen** einschalten, und nie, während eine echte Drohne verbunden ist. Dieser Schalter ist für Erweiterungsentwickler gedacht.

## Die Sandbox

Der Code einer Erweiterung läuft nicht im Hauptfenster von MavCraft.

- Die Seite einer UI-Erweiterung wird in einem Sandbox-Rahmen angezeigt. Sie hat keine Cookies, keinen lokalen Speicher, keinen Zugriff auf das Innere der App und keinen Zugriff auf das MavCraft-Fenster.
- Sie kann nur ihre eigenen Dateien laden. Von sich aus kann sie keine Netzwerkverbindungen oder Rahmen öffnen.
- Jeder Aufruf an MavCraft läuft über einen Vermittler, der ihn gegen die Berechtigungen prüft, denen Sie zugestimmt haben. Eine ausgeschaltete Erweiterung bekommt nichts.
- Netzwerkzugriff läuft nur über MavCraft, nur zu den Hosts, die die Erweiterung auflistet, und nur über https.
- Ein Gerätetreiber läuft in einem Interpreter innerhalb von MavCraft, mit Grenzen für CPU und Speicher. Er erhält nur seinen Port.

## Sicherer Start

Um MavCraft mit allen ausgeschalteten Erweiterungen zu starten, starten Sie es mit der Option `--no-plugins`. Sie können auch während des Betriebs von MavCraft **App › Erweiterungen › Alle Erweiterungen aus** drücken. Nichts läuft, bis Sie die Erweiterungen wieder einschalten: keine Gadgets, Designs, ersetzten Ansichten, Treiber, Programme oder Flugaufträge. Die Seite Erweiterungen zeigt einen Hinweis, wenn MavCraft im sicheren Modus gestartet wurde.

## Gute Gewohnheiten

- Installieren Sie nur, was Sie brauchen, und lesen Sie die Berechtigungen, bevor Sie zustimmen.
- Bevorzugen Sie ein Paket oder eine geprüfte Erweiterung, wenn Sie die Wahl haben.
- Testen Sie eine Community- oder ungeprüfte Erweiterung zuerst im Simulator oder in der Demo.
- Lassen Sie **Ungeprüfte Erweiterungen auf echten Drohnen** und **Ungeprüfte Erweiterungen mit Vollzugriff ausführen** ausgeschaltet, solange Sie keinen Grund haben, sie einzuschalten.
- Melden Sie eine schädliche Erweiterung an das [Erweiterungsregister](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Beispiel-Erweiterungen

Das [Erweiterungsregister](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) hat ein Beispiel jeder Art. Laden Sie eines mit **Erweiterungen › Aus Ordner laden…**, um zu sehen, was es tut.

| Beispiel | Zeigt |
| --- | --- |
| Regenwache | Ein Gadget mit einer Regenvorhersage und einer Warnung. Siehe [Regenwache](https://docs.uavmatrix.com/de/mavcraft/plugins/rain-watch/). |
| Feldpaket | Ein Design, ein HUD-Layout, Kartenebenen, eine Checkliste und ein Lua-Skript. |
| Schnelle Befehle | Befehle in Ctrl+K und in den Karten- und Fahrzeugmenüs, mit Vorschlägen für Parameter und Missionen. |
| Einfaches Cockpit | Ein Cockpit mit großen Zahlen, das Sie anstelle der Ansicht Fliegen nutzen können. |
| Hier kreisen | Eine fliegende Erweiterung: lässt einen Simulator um die Stelle kreisen, an der er gerade ist. |
| Linien-Sensor | Ein Gerätetreiber für einen seriellen Abstandssensor. |
| Hallo (Vollzugriff) | Ein Programm mit Vollzugriff, das eine Meldung zeigt, wenn eine Drohne über 10 m steigt. |

## Seiten in diesem Abschnitt

- [Agentensteuerung (MCP)](https://docs.uavmatrix.com/de/mavcraft/plugins/agent-control/): die Erweiterung Agent MCP, mit der KI-Agenten Simulatoren fliegen lassen können.
- [Regenwache](https://docs.uavmatrix.com/de/mavcraft/plugins/rain-watch/): die offizielle Beispielerweiterung.
- [Eine Erweiterung entwickeln](https://docs.uavmatrix.com/de/mavcraft/plugins/developers/): wie Sie eine Erweiterung jeder Art schreiben, testen und im Register eintragen.

Source: https://docs.uavmatrix.com/de/mavcraft/plugins/
