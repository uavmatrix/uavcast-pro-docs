# Changelog

> Was sich in jeder UAVcast-Pro-v6-Version geändert hat, von der Rust-Neufassung in v6.0.0 bis zu Aufnahme, Flugauswertung, Audio, RTK über NTRIP und Fleet Manager.

Alle Versionen von UAVcast-Pro v6, die neueste zuerst. Aktualisieren Sie über **Anwendung → Anwendung aktualisieren** oder starten Sie den Installer erneut.

## v6.6.7 (30. Dez. 2026)

**Neu**

- **Netzwerkkameras (IP)**: Eine IP-Kamera oder Gimbal-Kamera, die RTSP sendet, lässt sich jetzt am Ethernet-Anschluss der Drohne oder über einen Switch wie jede andere Kamera hinzufügen. Unter **Kamera → Kameraeinstellungen** bietet jeder der beiden Kameraplätze **Netzwerkkamera (RTSP)…** an. Der Dialog füllt die Adresse für SIYI, ViewPro, Hikvision, Dahua, Axis und andere Kameras aus, und **Verbindung testen** zeigt, was die Kamera sendet, oder was nicht stimmt und was Sie prüfen sollten. Eine Netzwerkkamera nutzt Ihre Liste der Bodenstationen, die Direktverbindung, die Live-Vorschau, die Aufnahme, den Doppelstream und die Umschaltung zwischen zwei Kameras mit einem Schalter am RC-Sender. Sie funktioniert neben einer USB- oder CSI-Kamera. H.264- und H.265-Video wird unverändert weitergeleitet, ohne Kodierung auf der Drohne. Die Bildeinstellungen, die dann nicht gelten, sind ausgeblendet, und **Auf der Drohne neu kodieren** blendet sie wieder ein. Die Drohne wartet beim Start auf die Kamera und verbindet sich selbstständig neu. Die Seite Kamera zeigt den Status jeder Netzwerkkamera und warum sie nicht sendet. Das Passwort der Kamera bleibt auf der Drohne und wird nie wieder angezeigt. Ton von einer Netzwerkkamera wird noch nicht weitergeleitet. Siehe [Netzwerkkameras (IP)](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/).

**Verbessert**

- **Flottenverwaltung**: Die Seite ist um eine einzige Aufgabe neu aufgebaut: die Drohne mit Fleet Manager zu verbinden. Der Code bleibt beim Neuladen der Seite erhalten, zeigt an, wenn er abgelaufen ist, und öffnet Fleet Manager mit dem eingetragenen Code. **Verbunden** bedeutet jetzt, dass Fleet Manager die Drohne wirklich hört, und nicht nur, dass die Drohne gekoppelt ist. Siehe [Kopplung Flottenverwaltung](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/).

**Behoben**

- Nach einem Internetausfall konnte die Drohne nicht mehr an Fleet Manager melden, bis sie neu gestartet wurde. Sie meldet sich jetzt von selbst wieder, sobald das Internet zurück ist.

## v6.6.6 (25. Dez. 2026)

**Neu**

- **36 Sprachen**: UAVcast-Pro gibt es jetzt in 36 statt 10 Sprachen. Neu sind Arabisch, Bulgarisch, Dänisch, Deutsch, Filipino, Finnisch, Französisch, Griechisch, Hebräisch, Hindi, Indonesisch, Japanisch, Koreanisch, Kroatisch, Litauisch, Malaiisch, Norwegisch, Rumänisch, Schwedisch, Serbisch, Slowakisch, Thailändisch, Tschechisch, Ukrainisch, Ungarisch und Vietnamesisch. Auch Texte, die in den anderen Sprachen noch englisch waren, etwa auf der Seite Flottenverwaltung, sind übersetzt. Datum und Zahlen richten sich nach der gewählten Sprache, und Arabisch und Hebräisch laufen von rechts nach links. Einige Meldungen, die die Drohne selbst sendet, zum Beispiel warum die Verbindung zum Flugcontroller fehlgeschlagen ist, sind weiterhin auf Englisch.
- **Neues Sprachmenü**: Anmeldeseite, Benutzermenü und die Seite Anwendung verwenden jetzt dasselbe Menü, mit einer Flagge neben jeder Sprache und einem Suchfeld. Die bereits gewählte Sprache bleibt erhalten.

**Verbessert**

- Lange Texte schieben auf den Seiten für Kamera, Flugcontroller, NTRIP, Flottenverwaltung, Bodenstationen und Flugkarte keine Schaltflächen und Felder mehr aus dem Bild. Auf dem Telefon sind die Werkzeuge der Flugkarte, die außerhalb des Bildschirms lagen, jetzt erreichbar.
- Die Seite Anwendung bietet ein Update nur an, wenn es neuer ist als die installierte Version. Einer Drohne mit einer Beta wird keine ältere stabile Version mehr als Update angeboten.

**Behoben**

- **Ein verlorenes Mikrofon schaltet nur seine eigene Kamera stumm**: Im Doppelstream nahm das Abziehen einer Kamera beiden den Ton und unterbrach auch das Bild der anderen, und der Ton blieb bis zum nächsten Neustart aus. Jetzt behält die andere Kamera Bild und Ton, und das verlorene Mikrofon kommt von selbst zurück, sobald es wieder angeschlossen ist. Die Seite Kamera zeigt den Audiofehler nur bei der Kamera, die ihr Mikrofon verloren hat.
- Wenn die Drohne den Update-Server nicht erreichte, meldete die Seite Anwendung, Sie hätten die neueste Version. Jetzt steht dort **Updates können nicht geprüft werden** mit der Schaltfläche **Erneut versuchen**.

## v6.6.5 (22. Dez. 2026)

**Neu**

- **AAC-Ton**: Der Bereich Audio auf der Seite Kamera hat eine neue Einstellung **Format**, **Opus** (Standard) oder **AAC**, für Kamera 1 und Kamera 2. Wählen Sie AAC, wenn ein Streaming-Server oder Player Opus nicht unterstützt. Ein RTMP-Server kann dann das RTSP-Bild und den Ton der Drohne übernehmen, ohne sie erneut zu kodieren. AAC wird auch in Aufnahmen und im Ton an Bodenstationen verwendet und fügt etwas mehr Verzögerung hinzu als Opus. Die Live-Vorschau hat mit beiden Formaten Ton. MavCraft muss aktuell sein, um AAC abzuspielen. Siehe [Opus oder AAC wählen](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. Dez. 2026)

**Neu**

- **Kameraton über die Direktverbindung**: Ist der Ton einer Kamera an und **Direktverbindung** aktiv, bekommt MavCraft den Ton jetzt ebenfalls, auch wenn **Audio an Bodenstationen senden** aus ist. MavCraft spielt ihn ab, wenn Sie den Ton für dieses Video einschalten. Nur Bodenstationen, die Sie für Video freigegeben haben, bekommen den Ton.
- **Ton für Kamera 2**: Im Doppelstream hat der Bereich Audio jetzt **Audio mit Kamera 1** und **Audio mit Kamera 2**. Kamera 2 kann ein eigenes Mikrofon, jedes andere Aufnahmegerät, den Testton oder **Gleicher Ton wie Kamera 1** nutzen. Ihr Ton wird in der Vorschau von Kamera 2 abgespielt und geht an jede Bodenstation auf dem Videoport + 2 von Kamera 2 (standardmäßig 5603). Jede Vorschau zeigt ihren eigenen Tonpegel.
- **Spiegelung und Drehung für beide Kameras** im Umschaltmodus (zwei Kameras, jeweils eine gesendet): Die Seite Kamera listet die Einstellungen beider Kameras auf, mit dem Kennzeichen **LIVE** bei der gesendeten Kamera. So lässt sich Kamera 2 spiegeln, ohne vorher zu ihr umzuschalten.
- **Jede Seite in Ihrer Sprache**: Rund 530 Texte pro Sprache waren noch auf Englisch (Seiten Kamera, Dashboard, Flugcontroller, Bodenstationen, VPN, Anwendung und Anmeldeseite). Sie sind jetzt in alle zehn Sprachen übersetzt, ebenso die Namen der Flugmodi, ihre Beschreibungen und die Bestätigungsdialoge auf der Flugkarte. Nach einem Update lädt der Browser die neuen Übersetzungen sofort.

**Verbessert**

- **Updates frieren die Seite nicht mehr ein**: Der Update-Bildschirm blieb bei „Stopping UAVcast services...“ (14 %) stehen, bis die Installation fertig war, und eine fehlgeschlagene Installation ließ die Weboberfläche und die Verbindung zum Flugcontroller ausfallen. Jetzt läuft alles während der Installation weiter, und jeder Dienst startet am Ende einmal mit der neuen Version neu. Telemetrie und Video pausieren so nur für wenige Sekunden. Der Fortschritt holt auf, wenn die Seite etwas davon verpasst hat.
- **Keine Kamera angeschlossen**: Die Kamera wartet jetzt auf eine Kamera, statt alle 10 Sekunden neu zu starten. Dadurch wechseln die Seite Kamera und das Dashboard nicht mehr zwischen **LIVE** und gestoppt. Die Seite Kamera zeigt **Warten auf eine Kamera**, das Dashboard zeigt **Keine Kamera gefunden**, und das Streaming startet von selbst, sobald eine Kamera angeschlossen wird.
- **Dashboard**: Keine falschen **Verbindung gestoppt** und **1 Problem** mehr in den ersten Sekunden nach dem Öffnen, wenn der Flugcontroller verbunden ist. Die Betriebszeit wird in Ihrer Sprache angezeigt und lautet „1 h 44 min“ statt „0 days 1 hours 44 minutes“. Der CPU-Name wiederholt den Hersteller nicht mehr („Intel Intel(R) …“).
- **Flugmodi**: ArduPlane listet jetzt **Manuell** und **Training**, ArduSub listet **Manuell**, und Dekacopter bekommen eine Modusliste.
- **Netzwerke**: Ist **Schnittstellen für Streaming** leer, erklärt die Seite, warum: NetworkManager steuert auf diesem Board keine Schnittstelle, daher nutzen Video und Telemetrie die Standardroute des Systems.
- Die **Aktionsprotokolle** auf der Seite Flugcontroller werden nicht mehr bei jedem Öffnen der Flugkarte mit Meldungen zu Missionsdateien gefüllt.
- Der Installer bricht auf Systemen ohne den Befehl `ping` nicht mehr beim ersten Schritt ab.

**Behoben**

- ArduPilot zeigte bei jeder Verbindung „No ap_message for mavlink id (252)“, und die Meldung wurde an jede Bodenstation weitergegeben. UAVcast-Pro fragt nicht mehr nach Streams, die ArduPilot nicht hat.
- **RTL** auf einem Sub wurde immer abgelehnt; jetzt wechselt es in den Surface-Modus. **Kreisen unbegr.** auf einem Rover wurde immer abgelehnt; jetzt wechselt es in den Loiter-Modus.
- HDOP und VDOP wurden 100-mal zu groß angezeigt (zum Beispiel 121,00 statt 1,21), und die Kartenkachel beschriftete HDOP in Metern.
- Höhe und Steigrate am Boden konnten „-0.0“ anzeigen.
- Bei Flugzeugen lag die Fluggeschwindigkeitsanzeige im HUD nicht auf der Mittellinie, und „GS“ wurde über die Skala gezeichnet.
- Die Verbindungsprüfung des Flugcontrollers zeigte den Portnamen zweimal, zum Beispiel „Hardware UART (ttyS0) (ttyS0)“.
- Der Verweis **Unterstützte Geräte** auf der Seite Modem tat nichts, und die PPP-Felder waren zu eng.

## v6.6.3 (17. Dez. 2026)

**Verbessert**

- **Doppelstream läuft weiter, wenn eine Kamera ausfällt**: Mit zwei USB-Kameras stoppte beim Abziehen einer Kamera (oder bei einem wackelnden Stecker im Flug) beide, und die erste Kamera kam erst zurück, nachdem die zweite von Hand entfernt wurde. Jetzt stoppt nur die verlorene Kamera. Die andere streamt weiter an jede Bodenstation und in ihre Vorschau, und der Ton pausiert nicht. Die verlorene Kamera kommt von selbst zurück, sobald sie wieder angeschlossen wird, auch wenn sie als anderes `/dev/video`-Gerät erscheint. Eine Kamera, die beim Start fehlt oder sich nicht öffnen lässt, hindert die andere nicht mehr am Start.
- **Kameraliste bleibt aktuell**: Die Kameraliste auf der Seite Kamera aktualisiert sich, wenn Sie ein Kameramenü öffnen, und alle 15 Sekunden. So erscheint eine später angesteckte Kamera unter **Kamera hinzufügen**.
- **Spiegeln für USB-Kameras**: **Horizontal spiegeln** und **Vertikal spiegeln** stehen jetzt auch für USB-Kameras auf der Seite Kamera bereit (und in den Einstellungen für Doppelstream), nicht nur für Raspberry-Pi-Kameras. Ist das Bild spiegelverkehrt und Text erscheint rückwärts, aktivieren Sie **Horizontal spiegeln**.
- **Klarere Drehung**: Die Schaltflächen **Drehung** zeigen jetzt, wie die Kamera montiert ist, von hinten gesehen: **Aufrecht**, **Nach rechts gedreht**, **Kopfüber** oder **Nach links gedreht**, mit einem kleinen Bild. Das Video wird wieder aufrecht gedreht.

**Behoben**

- Bei Videoverarbeitung per Hardware (GPU) ging die Drehung verloren, wenn zusätzlich gespiegelt wurde. 180° plus **Horizontal spiegeln** ergab daher nur die Spiegelung. Drehung und Spiegelung wirken jetzt beide, wie bei der Verarbeitung per Software.

## v6.6.2 (14. Dez. 2026)

**Behoben**

- **Live-Vorschau auf dem Raspberry Pi**: Die Vorschau auf der Seite Kamera zeigte auf dem Raspberry Pi und anderen arm64-Boards „could not load reader.js“ und spielte nichts ab. Sie funktioniert wieder. Die Vorschau versucht es jetzt selbstständig erneut, wenn der Player zunächst nicht lädt, auch in einem Fenster, das den alten Fehler zwischengespeichert hatte.
- **Flüssiges Video von USB-Kameras mit Bildrate auf Auto**: Auto konnte einen Rohmodus wählen, mit dem die Kamera nur 5 fps schafft (häufig bei 1080p über USB 2.0). Dann ruckelte das Video und hing nach jedem verlorenen Paket mehrere Sekunden. Auto nutzt jetzt stattdessen MJPEG in derselben Größe, mit der besten Rate bis 30 fps, und sendet jede Sekunde einen Keyframe, damit sich das Bild schnell erholt.
- Die **Live-Diagnose** auf der Seite Kamera zeigt die tatsächliche Bitrate und den Sendestatus für jede Bodenstation. Vorher konnten Stationen etwa 1 kbit/s und **Sendet nicht** anzeigen, obwohl Video hinausging.

## v6.6.1 (13. Dez. 2026)

**Neu**

- **Signierte Updates**: Jedes UAVcast-Pro-Update wird jetzt von UAVmatrix signiert, und die Drohne prüft die Signatur, bevor sie etwas entfernt oder entpackt. Ein Update, das die Prüfung nicht besteht oder für einen anderen Kanal, Boardtyp oder eine andere Version gedacht war, wird abgelehnt, und die Drohne läuft mit ihrer bisherigen Version weiter. Auch der Installationsbefehl prüft die Signatur.

**Verbessert**

- Schlägt ein Update fehl, nennt die Seite Anwendung jetzt den Grund: Der Download ist fehlgeschlagen, das Paket hat die Signaturprüfung nicht bestanden oder die Installation ist mitten drin abgebrochen.

## v6.6.0 (11. Dez. 2026)

**Neu**

- **Direktverbindung**: Fliegen Sie mit MavCraft über 4G/5G von überall aus, ohne ein VPN einrichten zu müssen. Schalten Sie sie unter **Bodenstationen → Direktverbindung** ein, fügen Sie die **Connect ID** der Drohne in MavCraft ein und bestätigen Sie die Bodenstation, indem Sie den sechsstelligen Code eintippen, den sie zeigt. Die Verbindung ist durchgehend verschlüsselt (mit einem Post-Quanten-Schlüsselaustausch) und läuft Peer-to-Peer. Der UAVmatrix-Server stellt nur beide Enden einander vor und leitet den Datenverkehr weiter, wenn ein direkter Weg blockiert ist. Zum Einschalten brauchen Sie ein Admin-Konto, und auf einer Drohne ohne Admin-Konto bleibt die Verbindung aus.
- **Bodenstationen** neu gestaltet: IP-Ziele in einer Tabelle mit einem Ein-/Aus-Schalter pro Zeile, und eine Seitenleiste zum Hinzufügen oder Bearbeiten mit Voreinstellungen für Mission Planner, QGroundControl und MavCraft. **Welche brauche ich?** öffnet ein animiertes Diagramm, das IP-Ziele und Direktverbindung erklärt.
- **Dashboard** neu gestaltet als Live-Verbindungspfad: Flugcontroller und Kamera, dieses Gerät, jedes Netzwerk (Mobilfunk, Ethernet, WLAN, VPN), dann Bodenstationen und RTK, mit dem Status jedes Glieds und dem, was zwischen ihnen fließt. Darunter stehen der Netzwerkverkehr pro Schnittstelle, Arbeitsspeicher und Speicher.
- **Schnittstellen für Streaming** auf der Seite Netzwerke: Wählen Sie die Reihenfolge von Ethernet, WLAN und Mobilfunk, schalten Sie eine Schnittstelle aus und nutzen Sie **Automatische Ersatzschaltung**, um eine Schnittstelle ohne Internet zu überspringen. Ohne gespeicherte Reihenfolge kommen Ethernet und Modem jetzt vor dem WLAN, sodass der Stream nicht mehr im Heim-WLAN hängen bleibt, wenn ein Modem angesteckt wird.
- **VPN** hat eine eigene Seite unter **Netzwerke → VPN** mit einer Einrichtung in drei Schritten für ZeroTier oder Tailscale und der VPN-Adresse der Drohne mit einer Kopierschaltfläche.
- Seite **Kamera** neu gestaltet: Alle Einstellungen stehen in einer Liste, rechts angeheftet die Live-Vorschau, der Streamstatus und das Ziel des Videos.
- **Hardware-Kodierung**: Die Kamera kodiert H.264 auf der GPU oder dem Videoencoder des Boards, sofern vorhanden (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB-Kameras am Raspberry Pi 4 und andere V4L2-Encoder). Das braucht deutlich weniger CPU. UAVcast-Pro prüft, ob der Encoder mit der Bildrate mithält, und schaltet sonst auf Software zurück. Wählen Sie ihn mit der neuen Einstellung **Encoder**; die Seite Kamera zeigt, welcher gerade genutzt wird und warum.
- **Live-Diagnose** auf der Seite Kamera: CPU-Last der Kamera, Bildrate und Bitrate im Vergleich zu den Einstellungen, was die Kamera sendet, verworfene Kamerabilder, der genutzte Encoder und der Sendestatus jeder Bodenstation.
- **Live-Vorschau**-Player mit geringerer Verzögerung: Er zeigt die aktuelle Verzögerung an und holt selbstständig auf, wenn er zurückfällt.
- **Platinenname**: Benennen Sie jede Drohne unter **Anwendung → Platinenname**. Der Name erscheint in der oberen Leiste und im Browser-Tab und wird an Fleet Manager und MavCraft gesendet.
- Seite **Anwendung** neu gestaltet, mit klaren Lizenzmeldungen: Jedes Problem (unbekannter Schlüssel, alle Drohnen belegt, abgelaufen, kein Internet) nennt, was passiert ist, und bietet die Schaltfläche, mit der es sich beheben lässt. **Schlüssel ändern** beginnt mit dem vollständigen aktuellen Schlüssel (nur Admins).
- Neue **Anmeldeseite**: Die Tab-Taste springt vom Benutzernamen direkt zum Passwort, **Alt+F8** zeigt oder verbirgt das Passwort, und eine frische Installation bittet Sie, das Admin-Konto anzulegen.
- **Flugkarte**: Jedes Fahrzeug hat ein Symbol für seinen Rahmentyp (Quad, Hexa, Okto, Heli, Flugzeug, VTOL, Rover, Boot, Sub und mehr). Ein Fahrzeug, das seine Verbindung verliert, wird an der letzten Position ausgegraut und mit **Keine Verbindung** markiert.

**Verbessert**

- Die **Kamera startet von selbst** nach einem Neustart oder Update. **Stoppen** wird gespeichert, bis Sie **Starten** drücken, und Änderungen an den Kameraeinstellungen werden ohne manuellen Neustart übernommen.
- Eine langsame Bodenstation kann das Video für die anderen oder die Live-Vorschau nicht mehr aufhalten.
- **USB-Kameras**: Modi, die die Kamera nur als MJPEG anbietet, funktionieren jetzt, und 5, 10 und 15 fps lassen sich wählen.
- **Flugcontroller an USB-Seriell-Kabeln** (FTDI, CP210x, CH340, PL2303) arbeiten zuverlässiger: Der Installer verhindert, dass Modem-Manager und Braille-Treiber sie belegen, und setzt eine niedrigere FTDI-Latenz. Auf x86-Rechnern probiert **Serielle Automatik** USB-Seriell-Kabel zuerst, und leere serielle Ports werden nicht mehr angeboten.
- UAVcast-Pro läuft jetzt **vollständig in Rust** auf der Drohne (ohne Node.js, Redis oder Python), und der Download ist etwa 25 MB kleiner.
- Neues Installer-Erscheinungsbild im Terminal: eine Schrittliste mit Fortschritt, eine Zusammenfassung mit der Webadresse am Ende und eine klare Fehlerkarte, wenn etwas fehlschlägt.
- Die Rückkehr zu einer älteren Version, über die Seite Anwendung oder mit dem Installer, funktioniert wieder.
- Die Schaltflächen **Kopieren** funktionieren, wenn UAVcast-Pro über einfaches `http://` geöffnet wird. Blockiert der Browser das Kopieren trotzdem, wird der Text für Sie markiert.
- Die Einstellung **Sprache** ist bei einer frischen Installation nicht mehr leer, wenn die Browsersprache nicht zu den zehn unterstützten gehört.
- Die Diagnosedatei in den Log-Downloads enthält für den Support mehr Angaben zu System, USB, Videogeräten und SSH.
- Neu gestaltete Seiten tragen in der Seitenleiste ein Kennzeichen **Neu**, bis Sie sie öffnen.
- Die geführte Tour wurde entfernt.

## v6.5.3 (4. Dez. 2026)

**Neu**

- Schalter **RTSP-Stream** auf der Seite Kamera, mit optionalem Benutzernamen und Passwort. Andere Geräte können das Video per RTSP (Port 8554) nur abrufen, solange der Schalter eingeschaltet ist, und bei gesetztem Benutzernamen müssen sie sich anmelden. Die Live-Vorschau im Browser ist nicht betroffen. **RTSP ist nach dem Update aus**: Zieht ein Aufnahme-PC, ein Videoplayer oder eine Bodenstation das Video per RTSP, schalten Sie **RTSP-Stream** ein.
- **Failsafe-Alarm in Fleet Manager**: Löst der Flugcontroller einen Failsafe aus, meldet die Drohne das, und Fleet Manager zeigt **Failsafe aktiv** mit dem Grund, zum Beispiel *Funk-Failsafe*. Der Alarm endet, wenn der Flugcontroller den Failsafe zurücksetzt.
- **Fluggeschwindigkeit bei Flugzeugen und VTOLs**: Cockpitansicht und Player der Flugauswertung zeigen zuerst die Fluggeschwindigkeit, darunter die Bodengeschwindigkeit. Die Bodengeschwindigkeit wird als unzuverlässig markiert, solange kein 3D-GPS-Fix vorliegt.

**Verbessert**

- Bodenstationen mit **Nur Lesen** können das Fahrzeug nicht mehr verändern: Parameterschreibzugriffe, Missionsuploads, Befehle und RC-Übersteuerung von dort werden blockiert. Vorher blockierte Nur Lesen keine Parameterschreibzugriffe.
- Der Installer funktioniert jetzt auf **jedem arm64-Board** (Jetson, Orange Pi, Banana Pi und andere), nicht nur auf dem Raspberry Pi. Raspberry-Pi-Kamerapakete und die Einrichtung des seriellen Ports werden nur auf einem Pi angewendet.
- Ein eigener **Serverport** auf der Seite Anwendung bleibt beim Update erhalten (frühere Versionen setzten ihn auf 80 zurück). Akzeptiert werden nur ganze Portnummern von 80 bis 65535.
- **Deinstallation** funktioniert wieder. Sie fragt nach einer Bestätigung und behält Ihre Flugaufnahmen, außer Sie fügen `--delete-recordings` hinzu.
- **RTK**: Große Korrekturnachrichten (etwa MSM7 mit vielen Satelliten) werden jetzt an das GPS weitergeleitet, statt verworfen zu werden.
- Ist Ihre Anmeldung abgelaufen, zeigt UAVcast-Pro jetzt **Sie wurden abgemeldet** und öffnet die Anmeldeseite. Danach kehren Sie zur Seite zurück, auf der Sie waren. Früher erschienen dabei unzusammenhängende Fehler wie *Unzureichende Berechtigungen*.
- Ein von Hand gesetzter Videoport für Kamera 2 bleibt erhalten, wenn Fleet Manager die Ziele der Bodenstationen aktualisiert.
- Links zur Dokumentation korrigiert.

## v6.5.2 (21. Nov. 2026)

- Behoben: Das Aktivieren der Kamera konnte **„Unzureichende Berechtigungen“** anzeigen.
- Behoben: Die Kamera stoppte, wenn die **Live-Vorschau** ausgeschaltet wurde, während die Aufnahme lief. Das Video zur Bodenstation läuft jetzt weiter, und Vorschau und Aufnahme kommen von selbst zurück, sobald der Videoserver wieder verfügbar ist.
- Behoben: Der Kameradienst konnte nach einem automatischen Videoneustart hängen bleiben, bis der Dienst neu gestartet wurde.

## v6.5.1 (16. Nov. 2026)

**Neu**

- **Kameraaufnahme**: Nehmen Sie Kamera 1 und Kamera 2 mit einem Klick auf der Flugkarte auf oder automatisch, während die Drohne scharf ist. Die Aufnahme nutzt den bereits kodierten Stream. Sie kostet also keine zusätzliche CPU und unterbricht nie das Live-Video zur Bodenstation.
- **Speicherverwaltung**: Aufnahme auf den internen Datenträger, einen USB-Stick oder eine SSD, eine Reserve an freiem Speicherplatz, und die ältesten Aufnahmen werden automatisch entfernt, bevor der Datenträger voll ist (oder die Aufnahme stoppt stattdessen).
- Seite **Kamera → Aufnahmen**: jeder Flug mit Video und Telemetrie, Vorschaubilder, ein Live-Kennzeichen während der Aufnahme, MP4-Downloads und Löschen (nur Video oder Video und Telemetrie).
- **Player der Flugauswertung**: Das Video eines Flugs zusammen mit dem Kartenverlauf, der Cockpitansicht und den Flugdaten auf einer Zeitleiste, mit Markierungen für Scharf- und Unscharfschaltung sowie Flugmodus, Geschwindigkeit von 0,5×–4× und Layouts für zwei Kameras.
- Einstellung **Telemetrie aufzeichnen**: Wenn scharf (Standard), Immer bei Verbindung oder Aus.
- Schaltfläche **Scharf / Unscharf** auf der Flugkarte, immer hinter einer Bestätigung. Die eigenen Sicherheitsprüfungen des Flugcontrollers entscheiden weiterhin.
- Liste **Meldungen** auf der Flugkarte: jede Meldung des Flugcontrollers. Die aktuellen Pre-Arm-Probleme werden getrennt angezeigt. Meldungen, die in Schüben ankommen, gehen nicht mehr verloren.
- **Automatischer APN**: Lassen Sie den APN leer, dann findet UAVcast-Pro den passenden für Ihre SIM und merkt ihn sich.

**Verbessert**

- **Mission löschen** entfernt jetzt die Mission vom Flugcontroller und wartet auf dessen Bestätigung. Früher wurde sie nur auf der Karte ausgeblendet.
- Die Höhe **AGL** zeigt jetzt die Höhe über dem Startpunkt (vorher die Höhe über dem Meeresspiegel).
- **Cockpitansicht** neu gestaltet, sodass sich bei keiner Feldgröße Texte überlagern. Die Seitenleiste hat einen sichtbaren Griff zum Vergrößern und Verkleinern.
- **Kamerafenster** neu gestaltet: Es behält die eigene Form der Kamera (ohne schwarze Balken). Die Bedienelemente erscheinen beim Überfahren mit der Maus.
- **Geringere Videolatenz auf dem Raspberry Pi 5**: etwa halbe CPU-Last, keine Bildpufferung und volle Bildrate bei CSI-Kameras.
- Die Live-Vorschau erholt sich selbstständig, wenn der Videoserver neu startet.
- **Benutzer mit Nur-Lesen-Rechten** können alles ansehen, aber die Drohne oder die Aufnahmen nicht mehr steuern.
- Die automatische Modemverbindung funktioniert auf Ubuntu und anderen netplan-Systemen wieder. Ein angestecktes Modem verbindet sich jetzt standardmäßig automatisch.
- Robustere Modemverbindungen, auch bei Modems, die sich ohne Internetadresse verbunden hatten.
- Die Seite Modem zeigt ihre Informationen, sobald sie sich öffnet.
- Die installierte Version wird in der Seitenleiste angezeigt.

## v6.5.0 (9. Nov. 2026)

- Neuer **Kameraton**: Ton von einem USB-Mikrofon oder vom eingebauten Mikrofon einer USB-Kamera, kodiert als Opus. Hat die Kamera ein eigenes Mikrofon, wird es automatisch gewählt.
- Der Ton wird in der **Live-Vorschau** übertragen (heben Sie die Stummschaltung des Players auf, um ihn zu hören) und kann an jede Bodenstation als eigener RTP/Opus-Stream auf **Videoport + 2** gesendet werden, für GStreamer- oder VLC-Empfänger.
- Neue **Tonanzeige** auf der Seite Kamera: ein Live-Pegelmesser, das aktive Gerät und eine verständliche Begründung, falls der Ton nicht starten konnte. Ein ausfallendes Mikrofon unterbricht nie das Video.
- Wird eine Kamera gewählt, die die eingestellte Auflösung nicht liefern kann, stoppt das Video nicht mehr. Der Stream weicht auf die größte unterstützte Größe aus, und das Protokoll nennt, welche Auflösung Sie wählen sollten.
- Ein schwerer Videofehler startet die Pipeline jetzt automatisch neu.
- **Schnellere Wiederherstellung von NTRIP/RTK**: Nach einem kurzen Internetabbruch setzen sich die Korrekturen innerhalb von Sekunden fort, statt bis zu etwa 18 Minuten. Eine stumme Casterverbindung wird innerhalb von 15 s erkannt und neu verbunden.
- **Der Schalter für Telemetrie steuert den Zugriff jetzt vollständig**: Der Telemetrie-Router nimmt auf Port 5760 keine TCP-Verbindungen mehr an, sodass eine Bodenstation mit deaktivierter Telemetrie keine Daten bekommt. Haben Sie über TCP 5760 verbunden, legen Sie Ihren PC als Bodenstation an und verbinden Sie sich über UDP.
- Wird **Endpunkt aktivieren** bei einer Bodenstation ausgeschaltet, stoppen jetzt auch Video und Ton, nicht nur die Telemetrie.
- Die Karten-Layer Hell und Dunkel der Flugkarte zeigen „API key required“ nicht mehr an.
- Höhenbezeichnungen auf Luftfahrtbegriffe umbenannt: **REL → AGL** und **MSL → AMSL**.
- Behoben: Dienstaktionen (Umschalten der Live-Vorschau, Kamera starten und stoppen) schlugen bei Entwicklungsinstallationen fehl.

## v6.4.3 (2. Okt. 2026)

- **Verbindung zum Flugcontroller für mehr Zuverlässigkeit neu aufgebaut**: Die Verbindung baut sich nach einem Neustart des Flugcontrollers, einem USB-Aussetzer oder einem späten Einschalten von selbst wieder auf.
- Neue **automatische Port- und Baudraten-Erkennung** (Standard, auch nach einem Upgrade): UAVcast-Pro findet den Flugcontroller, merkt sich, was funktioniert hat, und folgt ihm, wenn sich der Gerätename ändert.
- Neue Schaltfläche **Automatisch erkennen** und eine Live-**Verbindungsprüfung** auf der Seite Flugcontroller. Sie zeigt Schritt für Schritt, ob das Gerät gefunden wird, Daten ankommen und die Telemetrie jede Bodenstation erreicht, mit einem verständlichen Hinweis zur Behebung für das erste gefundene Problem.
- Telemetrie und Video **starten beim Einschalten, ohne auf das Internet zu warten**, und beginnen mit dem Streamen, sobald die Verbindung steht, egal wie lange das Modem braucht.
- Neu gestaltete **Statuskarte des Dashboards** mit einer Gesamtübersicht des Zustands, GPS-Fix-Typ, Akku, Mobilfunksignal, Verkehr der Bodenstationen und einer Warnung zur Stromversorgung (Unterspannung).
- **Log-Downloads** enthalten jetzt eine Momentaufnahme `diagnostics.txt` (Einstellungen, serielle Ports, Strom- und USB-Ereignisse).
- Die Auswahl des Controller-Typs entfällt (nur ArduPilot). Verbindungseinstellungen werden sofort übernommen, ohne Neustart.

## v6.4.2 (26. Juli 2026)

- Zuverlässigere Installationen auf Boards mit wenig Leistung (Pi Zero 2 W), mit realistischer Zeitschätzung.
- Vollständige, dauerhafte Protokollierung aller Dienste, gebündelt im herunterladbaren Log-Archiv, und klarere Protokollierung der Verbindung zum Flugcontroller.
- Behoben: Eine fehlende oder ungültige Ziel-IP-Adresse konnte die Verbindung zum Flugcontroller stören. Solche Adressen werden jetzt in der Oberfläche abgelehnt und vom Telemetrie-Router übersprungen.

## v6.4.1 (9. Juli 2026)

- Neues **Doppelstream**: zwei Kameras gleichzeitig streamen, jede mit eigener Auflösung, FPS und Bitrate.
- Neue **Anzeige der CPU-Last** auf der Seite Kamera, die warnt, wenn die H.264-Kodierung per Software nahe am Limit ist.
- Die **Flugkarte** zeigt pro aktivem Stream ein Videofenster, das Sie als Reiter unten auf der Karte ausblenden können.
- Der Installer löst die umbenannten Kamerapakete (`rpicam-apps` → `rpicam-apps-core`) und die GStreamer-Plugins auf. Dadurch funktionieren Installationen auf neueren Versionen von Raspberry Pi OS und Debian wieder.
- CSI-Streaming weicht auf eine GStreamer-x264-Pipeline aus, wenn rpicam-apps keine H.264-Unterstützung hat (Raspberry Pi OS Lite / Debian trixie auf dem Pi 5).
- Mehrkamera und Doppelstream starten auf jedem unterstützten Betriebssystem zuverlässig, mit automatischer Wiederherstellung, wenn der Stream stockt.
- Nicht unterstützte Auflösungen hindern die Kamera nicht mehr am Start (auch **Auflösung von Kamera 1 übernehmen**): Die Aufnahme weicht aus, und die Ausgabe wird skaliert.

## v6.4.0 (20. Mai 2026)

- Neue Seite **Datenströme**: eigene Telemetrie-Dashboards mit Diagrammen, Anzeigen, Sparklines und Zahlenkacheln, die an einen beliebigen MAVLink-Wert oder ein `NAMED_VALUE_FLOAT`-Signal gebunden sind. Mehrere Boards, Layout per Ziehen und Größenändern, Verlauf bleibt beim Neuladen der Seite erhalten.
- Neue **Telemetrie-Injektoren** (Flugcontroller → Injektoren): Speisen Sie externe Sensordaten über HTTP, UDP oder seriell als `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT` in den MAVLink-Stream ein. Die Empfänger starten beim Hochfahren, ohne dass die Weboberfläche geöffnet sein muss.
- Neuer Reiter **NTRIP / RTK**: Verbinden Sie sich mit einem NTRIP-Caster, durchsuchen Sie seine Mountpoints und streamen Sie RTCM-Korrekturen an den Flugcontroller, auch über TLS-Caster.
- Danke an Bobby Russell für den Funktionswunsch und das Feedback aus Höhenballonflügen, die Datenströme und Injektoren angestoßen haben.

## v6.3.2 (13. Apr. 2026)

- Aktualisierte Abhängigkeiten für Sicherheit und Leistung (Vite, Axios, Backend- und Frontend-Bibliotheken, Rust-Crates).

## v6.3.1 (20. Mär. 2026)

- Installer auf dem Raspberry Pi Compute Module korrigiert.
- Mehr Baudratenoptionen für serielle Telemetrie.
- Bessere Fehlerbehandlung und Rückmeldungen.
- Aktualisierte Abhängigkeiten.

## v6.3.0 (19. Feb. 2026)

- Neue **Flottenverwaltung**: Verbinden Sie UAVcast-Pro-Geräte mit Fleet Manager, um die ganze Flotte von einer Stelle aus zu überwachen und zu verwalten.
- Einheitliches Erscheinungsbild für UAVcast-Pro, Fleet Manager und den Store.
- Live-Vorschau für eigene Pipelines mit RTSP-Streams auf der Seite Kamera.

## v6.2.3 (12. Jan. 2026)

- Mehrere CSI-Kameras erscheinen jeweils als eigenes Gerät (zum Beispiel „Raspberry Pi Camera 0 - imx219“ und „Raspberry Pi Camera 1 - imx708“).
- Auflösungen und maximale FPS von CSI-Kameras werden vom angeschlossenen Sensor erkannt.

## v6.2.2 (5. Jan. 2026)

- Kategorien in der Seitenleiste.
- Behoben: Wiederherstellung der Anwendung aus einer Datenbanksicherung.
- Verbesserte Symbole der Flugkarte.
- Verweis auf den Changelog in der Update-Karte.
- Behoben: Aufnahmen wurden im falschen Ordner gespeichert.
- Der Installer ergänzt `rpicam-apps` auf Ubuntu und Debian auf dem Raspberry Pi für CSI-Kameras und erhöht den CMA-Speicher (128 MB → 512 MB) in `config.txt` für Mehrkamera-Setups.
- Behoben: Manuelles Umschalten der Kamera nach dem Deaktivieren der RC-Kanal-Umschaltung.
- Behoben: MAVLink-Daten luden auf den Reitern Funk und Inspektor nicht ohne Neuladen der Seite.

## v6.2.1 (29. Dez. 2025)

- Chinesisch (traditionell) als Sprache.
- Verbesserte Lizenzprüfung. Einige Benutzer konnten alte Geräte nicht abmelden.

## v6.2.0 (20. Dez. 2025)

- **Unterstützung für arm64 und amd64**: UAVcast-Pro ist nicht mehr auf den Raspberry Pi beschränkt und läuft auf NVIDIA Jetson, x86/x64-Rechnern und anderen arm64/amd64-Geräten.

## v6.1.0 (7. Dez. 2025)

- **Unterstützung für zwei Kameras** mit sofortigem Umschalten über die Oberfläche oder einen RC-Kanal (Kanäle 1–18).

## v6.0.5

- Behoben: Der Telemetrie-Port wurde nicht gespeichert, wenn er von 14550 abwich.
- Behoben: Konflikte bei Endpunktnamen mit mehreren Zielen auf derselben IP und unterschiedlichen Ports.

## v6.0.4

- Unterstützung für alle ArduPilot-Fahrzeugtypen, einschließlich VTOL.
- Stabilere Behandlung der MAVLink-Verbindung.

## v6.0.3

- Neue Seite **Flugauswertung** mit MAVLink-Daten in Diagrammen.
- MAVLink-Aufnahme in eine Datei zur Analyse.
- Strengere Berechtigungen für Benutzer mit Nur-Lesen-Rechten.

## v6.0.2

- MAVLink-System-ID und MAVLink-Version werden vom Flugcontroller erkannt.

## v6.0.1

- Zuverlässigerer Installer auf Geräten mit wenig Ressourcen wie dem Raspberry Pi Zero 2 W.
- Verbesserte UART-Einrichtung auf dem Pi Zero 2 W.

## v6.0.0

- Große Neuerung: Das Backend wurde in Rust neu geschrieben, für mehr Leistung und geringeren Ressourcenverbrauch. Das Paket ist etwa 70 % kleiner.
- Neue Seiten **Flugkarte**, **Missionsplanung**, **MAVLink-Inspektor** und **Funk**.
- Neue Einstellung **Netzwerkpriorität**, um zwischen WLAN und Modem zu wählen.
- Neue **Benutzerverwaltung** mit Rollen.
- Neue Kameraverwaltung und Live-Vorschau auf Basis von MediaMTX.
- v6 nutzt eine neue Datenbank: Einstellungen aus v4 und v5 können nicht importiert werden.

Source: https://docs.uavmatrix.com/de/reference/changelog/
