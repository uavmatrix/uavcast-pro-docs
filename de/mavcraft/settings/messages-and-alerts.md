# Warnungen

> Festlegen, welche Meldungen in MavCraft GCS als Pop-up erscheinen, wie lange sie bleiben und was gesprochen wird. Warnstufen für Akku und Verbindung setzen und eigene Warnregeln erstellen.

Der Reiter **Warnungen** am rechten Rand legt fest, wie Sie von Problemen erfahren. Diese Einstellungen gelten für diesen Computer. Sie ändern nicht, was das Fahrzeug tut. Dafür siehe [Sicherheit](https://docs.uavmatrix.com/de/mavcraft/settings/safety/).

## Pop-up-Meldungen

![Der Bereich Pop-up-Meldungen: eine Positionsauswahl, Textgröße, die niedrigste Stufe für Pop-ups bei App-Meldungen und bei Autopilot-Texten, wie lange jede Stufe bleibt, und ein Button Testmeldung anzeigen](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-popups.webp)

- **Position** und **Textgröße:** wo Pop-ups erscheinen und wie groß sie sind.
- **App-Meldungen erscheinen als Pop-up bei:** die niedrigste Stufe, bei der Meldungen von MavCraft selbst als Pop-up erscheinen.
- **Autopilot-Texte erscheinen als Pop-up bei:** dasselbe für Texte, die das Fahrzeug sendet.
- **Bleibt sichtbar für:** wie lange jede Stufe auf dem Bildschirm bleibt. **Bis zum Schließen** lässt sie dort, bis Sie sie schließen.
- **Testmeldung anzeigen** zeigt Ihnen das Ergebnis.

Alles steht immer im Meldungsbereich, auch wenn es nicht als Pop-up erscheint. Sicherheitsalarme von einem scharfen Fahrzeug erscheinen immer als Pop-up.

## Meldungsbereich

![Der Bereich Meldungsbereich: Wiederholungen gruppieren an, eine Wiederholung zusammenfassen, die innerhalb von 2 Minuten kommt, und Spalte Jetzt aktiv an](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-panel.webp)

- **Wiederholungen gruppieren:** derselbe Text erhöht einen Zähler, statt eine neue Zeile anzulegen.
- **Eine Wiederholung zusammenfassen, die innerhalb von:** wie lange gewartet wird, bevor eine Wiederholung eine neue Zeile bekommt.
- **Spalte „Jetzt aktiv“:** zeigt Warnungen und Fehler, die noch andauern.

## Vorerst stummgeschaltet

![Der Bereich Vorerst stummgeschaltet mit einer Meldung, GPS 1: Störung erkannt, 15 Minuten übrig, und einem Button Stummschaltung aufheben](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-silenced.webp)

Klicken Sie mit der rechten Maustaste auf ein Pop-up oder eine Zeile in Meldungen, um sie für 1 Minute bis 1 Stunde stummzuschalten oder für **diesen Flug**. Sie steht weiter in Meldungen, aber sie erscheint nicht als Pop-up und wird nicht gesprochen. Stummgeschaltete Meldungen sind hier aufgelistet, mit einer Schaltfläche, um sie wieder zu aktivieren.

Solange das Fahrzeug scharf ist, kann ein Sicherheitsalarm höchstens 5 Minuten stummgeschaltet werden.

## Stummgeschaltete Texte

![Der Bereich Stummgeschaltete Texte mit einem Text, EKF3 IMU0 nutzt GPS, einem Button Stummschaltung aufheben und Meldungseinstellungen zurücksetzen](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-muted.webp)

Ein stummgeschalteter Text bleibt still, bis Sie die Stummschaltung aufheben. Schalten Sie einen Text in seiner Zeile im Meldungsbereich stumm. **Meldungseinstellungen zurücksetzen** stellt die Standardwerte wieder her.

## Stimme

![Der Bereich Stimme: Warnungen sprechen an, Stimme Ava Englisch, Lautstärke, Sprechgeschwindigkeit, Warntöne und ein Button Testen](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-voice.webp)

- **Warnungen sprechen:** schaltet die Stimme ein oder aus.
- **Stimme:** **Ava** ist eine aufgenommene englische Stimme. Sie kommt als kostenlose Erweiterung. **Systemstandard** nutzt die Stimme Ihres Computers.
- **Neue Namen und Texte aufnehmen:** Wenn Ava zum ersten Mal einen neuen Namen oder Text braucht, werden diese Wörter einmal an UAVmatrix geschickt, damit sie aufgenommen werden. Die Aufnahme wird auf diesem Computer gespeichert. Der Text wird nicht gespeichert. Schalten Sie es aus, damit nichts gesendet wird.
- **Warntöne:** ein Ton für eine Warnung, zwei für eine kritische Warnung.
- **Testen** spielt ein Beispiel ab.

## Ansagen

![Der Bereich Ansagen: ein Ein- oder Aus-Schalter für Moduswechsel, Scharfschalten, Wegpunkte, Akku, Verbindung, GPS, Autopilot-Meldungen und Verkehr, sowie Höhenansagen](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-announce.webp)

Legen Sie fest, was gesprochen wird.

- **Meldungen ansagen ab:** wie ernst eine Autopilot-Meldung sein muss, damit sie vorgelesen wird.
- **Höhenansagen:** sagt die Höhe alle so viele Meter. 0 schaltet es aus.
- **Statusansage:** sagt Höhe, Geschwindigkeit und Akku alle so viele Sekunden. 0 schaltet es aus.

Ein kritischer Akkustand wird immer angesagt.

## Warnschwellen

![Der Bereich Warnschwellen: Akku niedrig 30 %, Akku kritisch 15 %, Spannungen, Zellspreizung, Funksignal, Paketverlust, Höhe und Entfernung von Home](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-thresholds.webp)

Die Werte, bei denen MavCraft Sie im HUD, in der oberen Leiste und per Stimme warnt. 0 schaltet eine Prüfung aus.

- Verwenden Sie die beiden Stufen für die **Spannung**, wenn der Akkustand in Prozent nicht kalibriert ist. Sie gelten für den ganzen Akku.
- Die **Warnung bei Zellspreizung** braucht einen Akku, der jede Zelle meldet.
- **Höhe über Home** und **Entfernung von Home** warnen nur. Sie stoppen das Fahrzeug nicht. Dafür nutzen Sie den [Geofence](https://docs.uavmatrix.com/de/mavcraft/settings/safety/#geofence).

## Warnregeln

Erstellen Sie eigene Warnungen zu jedem Wert, den das Fahrzeug sendet.

![Eine geöffnete Warnregel: Wert Strom, wenn über 45 A, mindestens für 3 s, sagen „Hoher Strom“, Schweregrad Warnung, dann sprechen, Ton und Nachricht, für das aktive Fahrzeug, alle 30 s wiederholen](https://docs.uavmatrix.com/de/img/mavcraft/settings/alerts-rule-open.webp)

1. Klicken Sie auf **Regel hinzufügen**.
2. Wählen Sie den **Wert** aus, zum Beispiel **Strom**.
3. Wählen Sie bei **Wenn** „über“ oder „unter“ und geben Sie den Grenzwert ein. **Jetzt** zeigt den Wert in diesem Moment.
4. **Mindestens für** ist die Dauer, die der Wert anhalten muss. Einige Sekunden verhindern Fehlalarme.
5. Tragen Sie bei **Sagen** ein, was Sie hören und sehen möchten.
6. Wählen Sie den **Schweregrad** und was passieren soll: **Sprechen**, **Ton** oder **Nachricht**.
7. Klicken Sie auf **Testen**, um die Regel auszuprobieren.

Einige nützliche Regeln:

| Regel | Wert | Wenn | Mindestens für |
| --- | --- | --- | --- |
| Hoher Strom | Strom | über 45 A | 3 s |
| Nahe der Höhengrenze | Höhe | über 110 m | 1 s |
| Wenige Satelliten | Satelliten | unter 8 | 5 s |

Source: https://docs.uavmatrix.com/de/mavcraft/settings/messages-and-alerts/
