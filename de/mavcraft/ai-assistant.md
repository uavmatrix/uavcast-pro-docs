# KI-Assistent

> Der optionale KI-Assistent von MavCraft GCS: Bedienhilfe mit Links zur passenden Seite, Fehlersuche aus Flugprotokollen, Parametern und Flugmodi, Missionsentwürfe, Ihr eigener API-Schlüssel und warum er nie an den Flugcontroller sendet.

Der KI-Assistent beantwortet Fragen zu MavCraft GCS und Ihrem Fluggerät in einfacher Sprache. Fragen Sie etwa „Wie lasse ich einen Joystick-Knopf den Flugmodus wechseln?“, „Stellen Sie die Baudrate von serial0 auf 57600 ein“, „Warum lässt er sich nicht scharf schalten?“, „Warum ist er beim letzten Flug abgestürzt?“ oder „Erfassen Sie das Feld auf der Karte in 60 m Höhe“. Der Assistent schlägt die Antwort nach, prüft den Zustand des Fluggeräts und liest die Flugprotokolle, zeigt mit einer Schaltfläche auf die passende Seite und schlägt die Änderung vor oder entwirft die Mission.

Der Assistent ist **standardmäßig aus**. Sie schalten ihn ein, wählen den KI-Anbieter und geben Ihren eigenen API-Schlüssel ein. Solange er aus ist, wird nichts an einen Anbieter gesendet.

> **Er sendet nie Befehle an den Flugcontroller**
>
> Der Assistent kann nur lesen und Vorschläge machen. Eine vorgeschlagene Parameteränderung landet auf der Seite Params als ungespeicherte Änderung. Sie erreicht das Fluggerät erst, wenn **Sie** dort auf **Schreiben** drücken, genau wie eine Änderung, die Sie selbst eingegeben haben. Eine entworfene Mission landet in der Ansicht Planen als ungespeicherte Änderung und erreicht das Fluggerät erst, wenn **Sie** dort auf **Schreiben** drücken. Der Assistent kann nicht scharf schalten, Flugmodi wechseln, Parameter schreiben, Missionen hochladen oder einen anderen Befehl senden.

![Die Seitenleiste des KI-Assistenten schlägt auf der Ansicht Fliegen einen neuen Wert für SERIAL0_BAUD vor](https://docs.uavmatrix.com/de/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Assistent einschalten

1. Öffnen Sie die Seitenleiste **Assistent**: den Reiter mit dem Stern unten am rechten Rand der Ansicht Fliegen. Solange kein Schlüssel gespeichert ist, öffnet sie sich auf dem Reiter **Einstellungen**. (**App** › **KI-Assistent** hat ebenfalls eine Schaltfläche, die Sie dorthin bringt.)

2. Wählen Sie einen **Anbieter**:

   - **Anthropic** für Claude-Modelle. Erstellen Sie unter [console.anthropic.com](https://console.anthropic.com/) einen Schlüssel.
   - **OpenAI** für GPT-Modelle. Erstellen Sie unter [platform.openai.com](https://platform.openai.com/api-keys) einen Schlüssel.
   - **Eigener Server** für jeden OpenAI-kompatiblen Server, etwa Ollama, LM Studio oder vLLM, auf Ihrem Computer oder in Ihrem Netzwerk.

3. Prüfen Sie das **Modell**. MavCraft trägt für jeden Anbieter einen Standardwert ein. **Verbindung testen** lädt die Modelle, die Ihr Schlüssel nutzen kann, damit Sie in der Liste ein anderes wählen können.

4. Fügen Sie Ihren **API-Schlüssel** ein und drücken Sie **Schlüssel speichern**. Wenn Sie einen Schlüssel speichern, wird **Assistent** eingeschaltet. Ein lokaler Server braucht oft keinen Schlüssel. Stellen Sie **Assistent** selbst auf **Ein**.

5. Geben Sie bei **Eigener Server** die **Server-URL** ein, zum Beispiel `http://localhost:11434/v1` für Ollama.

6. Drücken Sie **Verbindung testen**, um zu prüfen, ob Schlüssel und URL funktionieren.

Sobald Sie den Schlüssel gespeichert haben, wechselt die Seitenleiste auf den Reiter **Chat**, und Sie können Fragen stellen. Wechseln Sie jederzeit oben in der Seitenleiste zwischen **Chat** und **Einstellungen**. Drücken Sie **Ctrl+K** (**Cmd+K** unter macOS) und geben Sie „Assistent“ oder „API-Schlüssel“ ein, um die Seitenleiste von überall zu öffnen.

![Der Reiter Einstellungen der Seitenleiste Assistent, mit dem Sicherheitshinweis oben](https://docs.uavmatrix.com/de/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Ihr API-Schlüssel

Der Schlüssel gehört Ihnen, und der Anbieter rechnet ab, was Sie fragen. MavCraft speichert ihn im Schlüsselbund Ihres Systems: in der Windows-Anmeldeinformationsverwaltung, im macOS-Schlüsselbund oder im Linux Secret Service. Ist kein Schlüsselbund verfügbar, bleibt der Schlüssel nur bis zum Schließen von MavCraft erhalten, und die Einstellungen weisen darauf hin. Drücken Sie **Schlüssel entfernen** (das **×** daneben), um ihn zu löschen.

Der Schlüssel geht nur an den Anbieter, den Sie gewählt haben, und nur, wenn Sie eine Frage stellen.

## Eine Frage stellen

Tippen Sie in das Feld unten in der Seitenleiste und drücken Sie **Enter**. **Umschalt+Enter** fügt eine neue Zeile hinzu. Die Beispiele unter einem leeren Gespräch sind ein guter Anfang.

Während er arbeitet, schlägt der Assistent in MavCraft nach: jede Seite, jede Seitenleiste, jedes Gadget und jedes Werkzeug der Planung und wie es verwendet wird, die Flugmodi Ihres Fluggeräts, Parameternamen und deren Dokumentation, serielle Ports, aktuelle Meldungen des Fluggeräts und wo jede Einstellung zu finden ist. Unter jeder Antwort listet **Angesehen** auf, was er geprüft hat. Drücken Sie **Stopp**, um abzubrechen, und **Neues Gespräch**, um neu zu beginnen.

Der Assistent antwortet in der Sprache, in der Sie schreiben. Er kennt die Parameternamen von ArduPilot und PX4, auch die, die ArduPilot 4.7 umbenannt hat, und die Parameter, die MavCraft für ACFLY-Flugcontroller kennt.

### Wie mache ich …?

Fragen Sie, wo etwas ist oder wie man etwas macht, und die Antwort nennt den Weg und die Schritte, zum Beispiel **Setup › Funk › Joystick** mit der Anleitung, wie einem Knopf die Aktion **Modus** zugewiesen wird. Eine Schaltfläche unter der Antwort, etwa **Setup › Funk › Joystick öffnen**, bringt Sie dorthin.

### Flugmodi

Die Modi unterscheiden sich je nach Autopilot: ArduPilot hat **Loiter** und bei Flugzeugen **Cruise**, PX4 und ACFLY haben **Position**. Der Assistent liest die eigene Liste der Modi Ihres Fluggeräts. Wenn Sie einen Modus verlangen, den Ihr Fluggerät nicht hat, etwa Cruise bei einem Multikopter, sagt er das und nennt den passendsten seiner eigenen Modi.

## Vorgeschlagene Änderungen

Ist die Antwort eine Änderung, zeigt der Assistent sie als Karte mit der Markierung **Vorgeschlagene Änderung · nicht gesendet**:

- der Parameter, sein aktueller Wert und der vorgeschlagene Wert, mit der Bedeutung jedes Werts
- die Einheit und **Neustart erforderlich**, wenn das Fluggerät den neuen Wert erst nach einem Neustart verwendet
- warum er die Änderung vorschlägt
- Warnungen, wenn sie wichtig sind: das Fluggerät ist scharf, der Wert ist ein Kalibrierergebnis, der Port ist der USB-Port, oder die Änderung würde MAVLink auf dem Port abschalten, über den Sie verbunden sind

MavCraft prüft jeden Vorschlag, bevor es die Karte zeigt. Der Parameter muss auf Ihrem Fluggerät existieren und darf nicht schreibgeschützt sein. Der Wert muss im Bereich liegen und eine der erlaubten Optionen sein. ArduPilot kennt zum Beispiel keine Baudrate 57000, also schlägt der Assistent 57600 vor (gespeichert als `57`) und begründet das.

### Prüfen und schreiben

Drücken Sie auf der Karte **In Params prüfen**. MavCraft öffnet die Seite Params, gefiltert auf den Parameter, mit dem vorgeschlagenen Wert als ungespeicherte Änderung, markiert mit **vom Assistenten**.

![Die Seite Params mit dem vorgeschlagenen Wert als ungespeicherte Änderung, markiert mit vom Assistenten, und der Schaltfläche Schreiben](https://docs.uavmatrix.com/de/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Prüfen Sie den Wert und drücken Sie dann **Schreiben**, um ihn an das Fluggerät zu senden. Drücken Sie auf das **×** im Wert, um ihn zu verwerfen. Nichts wird geschrieben, bevor Sie **Schreiben** drücken. **Ausblenden** auf der Karte ignoriert den Vorschlag.

### MavCraft-Einstellungen

Manche Anfragen betreffen MavCraft selbst, nicht das Fluggerät: „Warnungen nach oben im Fenster verschieben“, „Höhe in Fuß anzeigen“, „Satellitenkarte“, „Schrift größer machen“. Der Assistent kennt die Einstellungen von MavCraft, ihre aktuellen Werte und jede Auswahl unter dem Namen, den die App anzeigt, und ändert sie für Sie auf diesem Computer:

- Alltägliche Einstellungen (Position und Textgröße der Hinweisfenster, Einheiten, Design, Sprache, Größe der Oberfläche, Karte, Video, Standardwerte für die Planung und so weiter) ändern sich sofort. Die Karte zeigt **Geändert** mit **Rückgängig**, um es zurückzusetzen, und **Anzeigen**, um die Seitenleiste bei dieser Einstellung zu öffnen.
- Einstellungen, die bestimmen, ob Sie eine Warnung sehen oder hören (gesprochene Warnungen, Warntöne, welche Hinweisfenster erscheinen, Warnstufen für Akku und Verbindung), warten auf Sie. Die Karte zeigt **Übernehmen**, und nichts ändert sich, bis Sie darauf drücken. **Rückgängig** funktioniert auch hier.

Einstellungen, die er nicht ändern kann, etwa Kartenschlüssel oder Verbindungsadressen, erhalten eine Schaltfläche, die die Seitenleiste öffnet, in der die Einstellung liegt, und sie dort markiert. Keine dieser Einstellungen erreicht das Fluggerät.

## Probleme erkennen

Fragen Sie den Assistenten, was schiefgelaufen ist, zum Beispiel:

- „Warum lässt er sich nicht scharf schalten?“
- „Warum ist er beim letzten Flug abgestürzt?“
- „Warum ist er in RTL gegangen?“
- „Ist die Vibration bei meinem letzten Flug zu hoch?“
- „Er zieht im Loiter große Kreise wie das Wasser im Abfluss, was soll ich prüfen?“

Er antwortet anhand von Belegen, nicht aus Vermutungen. Er nennt die Zeiten, Werte und Meldungen, die er gefunden hat, erklärt, was sie bedeuten, und schlägt den nächsten Schritt mit einer Schaltfläche zur passenden Seite vor. Reicht die Beweislage nicht, sagt er das und nennt, was Sie prüfen sollten.

### Worauf er achtet

- **Zustand des Fluggeräts:** dieselben Prüfungen zu Scharfschaltung und Sensoren wie die Preflight-Liste und die Kopfleiste, dazu die neuesten PreArm-Meldungen, für jedes verbundene Fluggerät.
- **Flugprotokolle:** die `.bin`- und `.ulg`-Dateien auf der Seite **Logs** und das Protokoll, das in **Protokollauswertung** geöffnet ist. Er liest zuerst eine Zusammenfassung des Flugs (Modi, Fehler, Failsafes, Ereignisse, Vibration, Akku, GPS, EKF, Motorausgänge, wie der Flug endete) und sieht sich dann den Moment genauer an, der zählt, etwa die Sekunden vor einem Absturz. Ein `.tlog`-Telemetrieprotokoll enthält nur, was über die Verbindung gesendet wurde, deshalb kann er weniger sagen.
- **Das App-Protokoll:** das aktuelle Protokoll von MavCraft selbst, für Probleme mit der Datenverbindung, dem Video und dem Verbindungsaufbau.
- **Geänderte Parameter:** die Parameter, die von ihren Standardwerten abweichen, wobei Kalibrierwerte getrennt bleiben.
- **Ein Leitfaden zur Fehlersuche** für häufige Probleme (Scharfschalten, Kompass, GPS, EKF, Vibration, Abstürze, Failsafes, Akku, Stromversorgung, Motoren, Abstimmung, Funk, Verbindung, Video, Missionen), mit den Parametern und Seiten, die sie beheben.

Um ihn das Protokoll eines Flugs lesen zu lassen, der noch auf dem Fluggerät liegt, laden Sie es zuerst herunter: Öffnen Sie **Logs**, dann **Auf dem Fluggerät**, und laden Sie den Flug herunter. Der Assistent liest Protokolle nur auf diesem Computer.

Positionsdaten aus Protokollen (Breiten- und Längengrad) werden nie an den Anbieter gesendet. Er bekommt Ereignisse, Fehler und Messwerte wie Höhe, Geschwindigkeit, Lage, Vibration und Akku.

## Eine Mission entwerfen

Bitten Sie um Wegpunkte oder eine Flächenerfassung, zum Beispiel:

- „Erfassen Sie das Feld auf der Karte in 60 m Höhe“
- „Fügen Sie 6 Wegpunkte in einem Kreis mit 40 m Radius um Home hinzu“
- „Fliegen Sie einen Korridor entlang dieser Straße, 50 m breit“

Der Assistent kann die Karte nicht sehen. Er setzt die Mission dorthin, wo die Karte der Ansicht Planen zentriert ist (oder um Home herum, oder an die Koordinaten, die Sie angeben), und baut Flächenerfassungen mit demselben Werkzeug wie die Ansicht Planen. Die Karte **Entworfene Mission · nicht gesendet** zeigt die Anzahl der Zeilen, die Strecke, die Flugzeit, die Höhe und die Fotos. Sie warnt vor Luftraum, den die Route durchquert, und vor nahen Flughäfen, aus derselben Prüfung wie die Werkzeugleiste der Planansicht.

Drücken Sie **In den Plan übernehmen**. Die Zeilen erscheinen in der Ansicht Planen als ungespeicherte Änderungen. Eine Flächenerfassung bleibt bearbeitbar: Ziehen Sie ihre Ecken auf das echte Feld und drücken Sie im Bedienfeld der Flächenerfassung auf **Aktualisieren**. Prüfen Sie die Mission und drücken Sie dann **Schreiben**, um sie an das Fluggerät zu senden.

## Was er lesen darf

Unter **Was er lesen darf** auf dem Reiter **Einstellungen** des Assistenten wählen Sie, was MavCraft mit dem Anbieter teilen darf:

| Punkt | Standard | Was geteilt wird |
| --- | --- | --- |
| Fluggerätetyp, Firmware und Parameter | Ein | Parameternamen, Werte und ihre Dokumentation, serielle Ports |
| MavCraft-GCS-Einstellungen | Ein | Karte, Video, Einheiten, Hinweisfenster, Warnungen und andere App-Einstellungen mit ihren aktuellen Werten und der Seitenleiste, in der jede liegt. Aus verhindert außerdem, dass er sie ändert |
| Meldungen des Fluggeräts, PreArm-Gründe und Zustand | Ein | Aktuelle Statusmeldungen und die Prüfungen zu Scharfschaltung und Sensoren, damit er einen PreArm-Fehler erklären kann |
| Flugprotokolle und das App-Protokoll | Ein | Ereignisse, Fehler und Messwerte aus Flugprotokollen auf diesem Computer (nie Positionen) und das aktuelle App-Protokoll von MavCraft |
| Die gerade bearbeitete Mission und der Kartenbereich | Ein | Wegpunkte, Home und die Mitte der Karte, damit er Missionen entwerfen kann |
| Live-Telemetrie und Position | Aus | Modus, Lage, Geschwindigkeiten, Höhe, Position, GPS, Akku und Qualität der Verbindung |

Der Assistent sieht nur, was angekreuzt ist. Er bekommt eine Kopie der Werte, wenn Sie fragen, keine Live-Verbindung zum Fluggerät. Ihre Fragen und die geteilten Werte gehen an den Anbieter, den Sie gewählt haben, unter den Datenschutzbedingungen dieses Anbieters. Mit **Eigener Server** verlässt nichts Ihr Netzwerk.

## Wie MavCraft verhindert, dass er Ihre Drohne fliegt

Die Regel, dass der Assistent nie etwas an den Flugcontroller sendet, ist in MavCraft eingebaut und wird nicht dem KI-Modell überlassen:

- Der Assistent hat zwei Arten von Werkzeugen: solche, die eine Kopie des Zustands von MavCraft **lesen**, und solche, die eine Änderung als Karte **vorschlagen**. Das Einzige, was er selbst ändern kann, sind die eigenen Einstellungen von MavCraft auf diesem Computer, einzeln aufgeführt, jede mit Rückgängig. Es gibt kein Werkzeug, das einen Parameter schreibt, eine Mission hochlädt oder einen Befehl sendet.
- Der Teil von MavCraft, der mit dem KI-Anbieter spricht, hat keinen Zugang zur Verbindung zum Fluggerät.
- Ein vorgeschlagener Parameter wird erst dann zu einer ungespeicherten Änderung auf der Seite Params, wenn Sie auf **In Params prüfen** drücken. Zum Schreiben brauchen Sie weiterhin Ihren Druck auf **Schreiben**, mit denselben Prüfungen wie bei jeder anderen Parameteränderung. Eine entworfene Mission funktioniert in der Ansicht Planen genauso.
- Automatische Tests prüfen bei jeder Version, dass kein Code des Assistenten die Teile von MavCraft erreichen kann, die an ein Fluggerät senden.

Trotzdem können Antworten der KI falsch sein. Lesen Sie jeden Vorschlag, bevor Sie ihn schreiben, besonders bei Failsafes, seriellen Ports und Kalibrierwerten, und testen Sie Änderungen am Boden.

## Fehlersuche

- **Kein Schlüssel gespeichert:** Fügen Sie Ihren Schlüssel auf dem Reiter **Einstellungen** des Assistenten ein und drücken Sie **Schlüssel speichern**.
- **Der Schlüssel wurde abgelehnt:** Prüfen Sie, ob Sie den ganzen Schlüssel kopiert haben und ob er zu dem Anbieter gehört, den Sie gewählt haben.
- **Modell nicht gefunden:** Drücken Sie **Verbindung testen** und wählen Sie ein Modell aus der Liste.
- **Zu viele Anfragen oder kein Guthaben:** Warten Sie einen Moment oder prüfen Sie die Abrechnungsseite Ihres Anbieters.
- **Er findet mein Protokoll nicht:** Laden Sie den Flug über **Logs** › **Auf dem Fluggerät** herunter oder öffnen Sie ihn in **Protokollauswertung**, und fragen Sie dann erneut.
- **Eigener Server antwortet nicht:** Prüfen Sie die Server-URL, einschließlich des `/v1` am Ende, und ob der Server läuft und von diesem Computer aus erreichbar ist.

Source: https://docs.uavmatrix.com/de/mavcraft/ai-assistant/
