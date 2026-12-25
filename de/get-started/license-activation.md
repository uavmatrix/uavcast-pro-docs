# Lizenz und Aktivierung

> So kaufen Sie eine UAVcast-Pro-Lizenz, aktivieren sie auf einer Drohne, prüfen die Geräteplätze, verlängern die Lizenz und ziehen sie auf einen neuen Raspberry Pi oder eine neue SD-Karte um, indem Sie die Registrierung des alten Geräts aufheben.

UAVcast-Pro braucht auf jeder Drohne einen aktivierten Lizenzschlüssel. Sie kaufen eine Lizenz im UAVmatrix-Shop, fügen den Schlüssel auf der Drohne unter **Anwendung → Lizenzverwaltung** ein und wählen **Prüfen**. Jede Lizenz hat eine Anzahl an Geräteplätzen. Eine Drohne zu aktivieren belegt einen Platz. Heben Sie die Registrierung auf, wird der Platz für eine andere Drohne frei.

> Zum Aktivieren der Drohne brauchen Sie eine UAVcast-Pro-Lizenz. Kaufen Sie eine im UAVmatrix-Store.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

## Lizenz kaufen

Lizenzen gibt es im Shop unter [uavmatrix.com/products](https://uavmatrix.com/products/). Jede Lizenz enthält Updates für ihre gesamte Laufzeit und [Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/) mit dessen VPN für den Zugriff auf die Drohne über 4G.

| Tarif | Geräteplätze | Gültig für |
| --- | --- | --- |
| Basic | 1 | 1 Jahr |
| Silver | 2 | 1 Jahr |
| Gold | 4 | 2 Jahre |

Auf der Shopseite stehen immer die aktuellen Tarife und Preise. Es gibt keine kostenlose Testlizenz.

Nach der Zahlung erhalten Sie eine Bestellbestätigung per E-Mail mit dem **Lizenzschlüssel**, fünf Gruppen aus je vier Zeichen.

Der Schlüssel steht außerdem in Ihrem Shop-Konto unter **Lizenzen**, mit den Geräteplätzen und dem Ablaufdatum.

> **Die Laufzeit beginnt mit der ersten Aktivierung**
>
> Kaufen Sie eine Lizenz heute und aktivieren Sie sie erst nächsten Monat, dann läuft die Laufzeit ab dem Aktivierungsdatum, nicht ab dem Kaufdatum.

## Lizenz auf einer Drohne aktivieren

Die Drohne braucht während der Aktivierung Internetzugang (WLAN, Ethernet oder Modem).

1. Öffnen Sie die Weboberfläche von UAVcast-Pro. Ein unlizenziertes Gerät öffnet immer **Anwendung**.
2. Fügen Sie in der **Lizenzverwaltung** den Schlüssel in **Lizenzschlüssel eingeben** ein.
3. Wählen Sie **Prüfen**. Sie sehen *Lizenz erfolgreich aktiviert*, und der Rest der Seitenleiste wird freigeschaltet.

![Lizenzverwaltung von UAVcast-Pro mit einer aktiven Lizenz, registriertem Namen, erlaubten und verbleibenden Geräten, Ablaufdatum und der Tabelle der aktivierten Geräte](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Anwendung → Lizenzverwaltung nach der Aktivierung. Das aktuelle Gerät ist unter „Aktivierte Geräte“ mit „Aktuell“ markiert.*

**Lizenzdetails** zeigt:

| Feld | Bedeutung |
| --- | --- |
| **Registrierter Name** | Das Shop-Konto, zu dem die Lizenz gehört. |
| **Lizenzstatus** | **Aktiv**, **Inaktiv** oder **Abgelaufen**. |
| **Erlaubte Geräte** | Geräteplätze insgesamt. |
| **Verbleibende Geräte** | Freie Plätze. |
| **Aktivierungsdatum** / **Ablaufdatum** | Wann die Laufzeit der Lizenz begonnen hat und wann sie endet. |

**Aktivierte Geräte** listet jede Drohne mit dieser Lizenz samt **Gerätename**, **Hostname** und **Aktivierungsdatum** auf. Die Drohne, auf der Sie gerade arbeiten, ist als **Aktuell** markiert. Wählen Sie **Bearbeiten**, um einem Gerät einen Namen zu geben, den Sie wiedererkennen.

### Aktivierungsfehler

| Meldung | Was zu tun ist |
| --- | --- |
| *Maximale Anzahl an Aktivierungen erreicht. Deaktivieren Sie zuerst ein anderes Gerät oder erweitern Sie Ihre Lizenz.* | Alle Plätze sind belegt. [Registrierung eines Geräts aufheben](https://docs.uavmatrix.com/de/get-started/license-activation/#unregister-a-device) oder Plätze hinzufügen. |
| *Ungültiger Lizenzschlüssel* | Prüfen Sie auf Tippfehler oder überflüssige Leerzeichen. Kopieren Sie den Schlüssel aus Ihrem Shop-Konto. |
| *Lizenz ist auf diesem Gerät bereits aktiviert* | Nichts zu tun. Dieses Gerät hat bereits einen Platz, zum Beispiel nach einer Neuinstallation auf derselben SD-Karte. |
| *Netzwerkfehler! Lizenzdetails konnten nicht abgerufen werden…* | Das Gerät hat keine Internetverbindung. Prüfen Sie **Netzwerke** und versuchen Sie es erneut. |

## So wird die Lizenz geprüft

- Die Drohne prüft die Lizenz alle **4 Stunden** beim UAVmatrix-Lizenzserver.
- Ist der Server nicht erreichbar, behält die Drohne den letzten bekannten Status. Sie können auch ganz ohne Internetverbindung fliegen. Offline wird nichts gesperrt.
- Ein Gerät erkennt man an der CPU-Seriennummer und der Seriennummer seines Bootlaufwerks (SD-Karte oder SSD). Eine Neuinstallation auf demselben Pi und derselben Karte behält Identität und Platz. Eine neue SD-Karte oder SSD zählt als **neues Gerät**.
- Die Lizenzdaten auf der Drohne sind mit dieser Identität verschlüsselt. Ein [Datenbank-Backup](https://docs.uavmatrix.com/de/uavcast-pro/application-settings/#database), das auf anderer Hardware zurückgespielt wird, braucht daher eine erneute Aktivierung der Lizenz.

## Registrierung eines Geräts aufheben

Wenn Sie die Registrierung aufheben, wird der Platz sofort frei. Sie können **jedes** Gerät dieser Lizenz auf **jeder** Drohne abmelden, auf der die Lizenz aktiv ist, nicht nur auf der Drohne, mit der Sie gerade arbeiten.

1. Gehen Sie zu **Anwendung → Lizenzverwaltung → Aktivierte Geräte**.
2. Suchen Sie das Gerät und wählen Sie **Registrierung aufheben**. Sie sehen *Registrierung des Geräts erfolgreich aufgehoben*.

Heben Sie die Registrierung der Drohne auf, mit der Sie gerade arbeiten, ist sie danach unlizenziert. Die Weboberfläche sperrt sich dann auf die Seite **Anwendung**, bis Sie wieder einen Schlüssel aktivieren.

> **Im Shop können Sie die Registrierung nicht aufheben**
>
> Der Shop zeigt registrierte Geräte an, kann sie aber nicht entfernen. Heben Sie die Registrierung in UAVcast-Pro auf einem der Geräte dieser Lizenz auf. Sind alle Geräte dieser Lizenz verloren oder gelöscht, schreiben Sie mit Ihrem Lizenzschlüssel an [support@uavmatrix.com](mailto:support@uavmatrix.com).

## Auf neue Hardware umziehen

Das brauchen Sie, wenn Sie den Pi ersetzen, die SD-Karte tauschen oder vom Testaufbau in das Fluggerät umziehen.

1. Gehen Sie auf dem **alten** Gerät zu **Anwendung → Lizenzverwaltung** und wählen Sie neben dem Gerät **Registrierung aufheben**. Tun Sie das, bevor Sie die Karte löschen.
2. Installieren Sie UAVcast-Pro auf der neuen Hardware. Siehe [Installation](https://docs.uavmatrix.com/de/get-started/installation/).
3. Aktivieren Sie denselben Schlüssel auf dem neuen Gerät.

Ist das alte Gerät kaputt, heben Sie die Registrierung von einer anderen Drohne mit derselben Lizenz aus auf oder wenden Sie sich an den Support.

## Verlängern oder aufrüsten

Öffnen Sie in Ihrem Shop-Konto die Lizenz und wählen Sie **Upgrade-Optionen**:

- **Abo verlängern** fügt eine weitere Laufzeit hinzu. Ist die Lizenz noch gültig, wird die neue Laufzeit an das aktuelle Ablaufdatum angehängt. Ist sie abgelaufen, beginnt sie am Tag der Verlängerung. Der Schlüssel bleibt gleich.
- **Geräte hinzufügen** fügt der Lizenz Plätze hinzu. Eine abgelaufene Lizenz muss zuerst verlängert werden.
- **Tarif wechseln** bringt die Lizenz in einen Tarif mit mehr Plätzen.

Die Drohne übernimmt das neue Ablaufdatum und die Plätze bei ihrer nächsten Prüfung innerhalb von 4 Stunden. Um sie sofort zu aktualisieren, wählen Sie in der **Lizenzverwaltung** **Ändern**, geben denselben Schlüssel ein und wählen **Prüfen**.

## Wenn eine Lizenz abläuft

> **Eine abgelaufene Lizenz sperrt UAVcast-Pro**
>
> Läuft eine Lizenz ab, lässt sich UAVcast-Pro auf keiner ihrer Drohnen mehr nutzen. Die installierte Version läuft nicht weiter.

Meldet der Lizenzserver die Lizenz als abgelaufen, markiert sich die Drohne als unlizenziert. Die Weboberfläche öffnet dann nur noch **Anwendung**. Telemetrie, Video, NTRIP und Dynamisches DNS stoppen beim nächsten Neustart ihrer Dienste. Verlängern Sie die Lizenz vor dem Ablaufdatum, damit es nicht zu Ausfällen kommt. Prüfen Sie den Schlüssel danach auf der Drohne erneut, oder warten Sie die nächste Prüfung innerhalb von 4 Stunden ab, um sie wieder freizuschalten.

## Lizenzen und Fleet Manager

Fleet Manager ist in Ihrer UAVcast-Pro-Lizenz enthalten und nutzt dieselbe Lizenz. Eine Drohne lässt sich nur dann mit einer Organisation koppeln, wenn ihre Lizenz einem Mitglied dieser Organisation gehört. Haben Sie die Lizenz mit einer anderen E-Mail-Adresse gekauft als der, mit der Sie sich bei Fleet Manager anmelden, fügen Sie diese E-Mail-Adresse in Fleet Manager hinzu (siehe [Lizenzen in Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/licenses/)). Siehe [Drohne mit Fleet Manager koppeln](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/).

Probleme bei der Aktivierung: siehe [Lizenzaktivierung fehlgeschlagen](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/de/get-started/license-activation/
