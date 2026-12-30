# UAVcast-Pro-Lizenz lässt sich nicht aktivieren

> Beheben Sie Ungültiger Lizenzschlüssel, Maximale Anzahl an Aktivierungen erreicht und Lizenzaktivierung fehlgeschlagen in UAVcast-Pro: Schlüssel, Internet, freie Plätze und getauschte Hardware.

Sie geben den Schlüssel unter **Anwendung → Lizenzverwaltung** ein, drücken **Prüfen** und erhalten einen Fehler statt **Lizenz erfolgreich aktiviert**. Solange auf diesem Gerät keine Lizenz aktiv ist, schickt Sie jede Seite zurück zu **Anwendung**.

> Zum Aktivieren der Drohne brauchen Sie eine UAVcast-Pro-Lizenz. Kaufen Sie eine im UAVmatrix-Store.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

![Seite Anwendung mit Lizenzverwaltung, Feld für den Lizenzschlüssel, Lizenzdetails und der Tabelle Aktivierte Geräte](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Anwendung → Lizenzverwaltung auf einem aktivierten Gerät: Lizenzdetails und die Tabelle Aktivierte Geräte, mit diesem Gerät als Aktuell markiert.*

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Invalid license key, oder Invalid license key format | Tippfehler, Leerzeichen oder ein Schlüssel für ein anderes Produkt | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/#check-1) |
| Maximale Anzahl an Aktivierungen erreicht | Alle Geräteplätze des Schlüssels sind belegt | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/#check-2) |
| Lief früher, fragt nach neuer SD-Karte oder neuem Board erneut | Das Gerät zählt als neues Gerät | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/#check-3) |
| Lizenzaktivierung fehlgeschlagen, oder es passiert nichts | Kein Internet oder falsche Uhrzeit auf dem Gerät | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/#check-4) |
| Keine Verbindung zum Lizenzdienst möglich | Der Hintergrunddienst von UAVcast-Pro läuft nicht | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/#check-5) |
| Lizenzstatus: Expired | Eine zeitlich begrenzte Lizenz ist abgelaufen | [Prüfung 6](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/#check-6) |

## Prüfung 1: Der Schlüssel selbst

1. Kopieren Sie den Schlüssel aus Ihrer Bestellbestätigung oder aus Ihrem Konto auf [uavmatrix.com](https://uavmatrix.com/) und fügen Sie ihn in das Feld **Lizenzschlüssel** ein. Von Hand abzutippen ist die häufigste Fehlerquelle.
2. Achten Sie darauf, dass vor und nach dem Schlüssel keine Leerzeichen stehen.
3. Drücken Sie **Prüfen**.

## Prüfung 2: Einen Geräteplatz freigeben

Jede Lizenz erlaubt eine feste Anzahl an Geräten (**Erlaubte Geräte**). Ist **Verbleibende Geräte** 0, schlägt die Aktivierung mit **Maximale Anzahl an Aktivierungen erreicht. Deaktivieren Sie zuerst ein anderes Gerät oder erweitern Sie Ihre Lizenz.** fehl.

1. Öffnen Sie auf einem Gerät, auf dem die Lizenz aktiv ist, **Anwendung → Lizenzverwaltung → Aktivierte Geräte**.
2. Suchen Sie das Gerät, das Sie nicht mehr nutzen, und drücken Sie **Registrierung aufheben**. Der Platz ist sofort frei.
3. Aktivieren Sie das neue Gerät.

Erreichen Sie kein aktiviertes Gerät mehr, wenden Sie sich mit dem Lizenzschlüssel an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Dann kann der Support einen Platz freigeben. Um Plätze hinzuzufügen, kaufen Sie weitere Geräte für die Lizenz auf [uavmatrix.com](https://uavmatrix.com/).

## Prüfung 3: SD-Karte oder Board getauscht

Die Lizenz ist an die Hardware gebunden, auch an den Speicher. Eine neue SD-Karte, eine neue SSD oder ein neues Board zählt als neues Gerät und belegt einen neuen Platz. Heben Sie den alten Eintrag unter **Aktivierte Geräte** vor oder nach dem Umzug auf, wie in Prüfung 2. **Lizenz ist auf diesem Gerät bereits aktiviert** ist kein Fehler: Der Schlüssel war hier schon aktiv.

## Prüfung 4: Internetzugang und Uhrzeit

Die Aktivierung kontaktiert den Lizenzserver von UAVmatrix über HTTPS (Port 443). Deshalb braucht das Gerät in diesem Moment eine funktionierende Internetverbindung.

1. Führen Sie auf dem Gerät `curl -I https://uavmatrix.com` aus. Sie sollten eine HTTP-Antwort erhalten, kein Timeout.
2. Nutzen Sie ein Mobilfunkmodem, prüfen Sie, ob es wirklich Internet hat: [Modem verbunden, aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/).
3. Prüfen Sie die Uhrzeit mit `date`. Ein Gerät mit falscher Uhr kann keine HTTPS-Verbindungen öffnen. Boards ohne Echtzeituhr stellen die Zeit nach dem Start aus dem Internet ein. Warten Sie also nach dem Start eine Minute und versuchen Sie es erneut.

## Prüfung 5: Keine Verbindung zum Lizenzdienst

Diese Meldung bedeutet, dass die Weboberfläche den Hintergrunddienst von UAVcast-Pro nicht erreicht, nicht das Internet. Starten Sie ihn neu und versuchen Sie es erneut:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Bleibt er nicht auf **active (running)**, [sammeln Sie die Logs](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewählter **Lizenzverwaltung**.

## Prüfung 6: Abgelaufene Lizenz

Die Lizenzdetails zeigen **Lizenzstatus:** und **Ablaufdatum:**. Eine abgelaufene Lizenz muss auf [uavmatrix.com](https://uavmatrix.com/) verlängert werden.

> **64-Bit-Betriebssystem**
>
> UAVcast-Pro v6 läuft nur auf einem 64-Bit-Betriebssystem. Wenn Sie bis hierher gekommen sind, ist das Betriebssystem in Ordnung. Auf einem 32-Bit-System bricht der Installer schon mit *No installation candidate* ab.

## Immer noch Fehler?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewählter **Lizenzverwaltung**. Sie enthalten den Antwortcode des Lizenzservers, zum Beispiel `code 550` für keine freien Plätze. Schicken Sie sie mit den ersten und letzten vier Zeichen Ihres Schlüssels an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Nutzen Sie Fleet Manager? Eine Lizenz, die sich aktivieren lässt, kann bei der Kopplung trotzdem abgelehnt werden. Siehe [Kopplungscode ungültig oder abgelaufen](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/).

Siehe auch: [UAVcast-Pro-Lizenz aktivieren](https://docs.uavmatrix.com/de/get-started/license-activation/)

Source: https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/
