# Sicherheit und Datenschutz

> Wie Fleet Manager Drohnen mit eigenen TLS-Zertifikaten absichert, Organisationen in eigenen WireGuard-VPNs trennt, Rollen durchsetzt und Daten speichert.

Diese Seite richtet sich an alle, die Fleet Manager freigeben müssen: Sicherheitsverantwortliche, IT- und Betriebsleitung.

## Verbindung der Drohne

- **Client-Zertifikate je Drohne.** Bei der Kopplung stellt Fleet Manager jeder Drohne ein eigenes TLS-Client-Zertifikat aus. Die Drohne nutzt es, um sich mit dem MQTT-Broker von Fleet Manager auf Port **8883** zu verbinden, dem einzigen öffentlichen Zugang des Brokers. Ein gemeinsames Passwort gibt es nicht.
- **Jede Drohne darf nur ihre eigenen Themen nutzen.** Die Identität im Zertifikat ist die Geräte-ID der Drohne. Der Broker lässt eine Drohne nur unter ihren eigenen Themen senden und empfangen. Eine kompromittierte Drohne kann also keine andere lesen oder steuern.
- **Nur nach außen.** Drohnen verbinden sich nach außen mit Fleet Manager. Sie öffnen keine eingehenden Ports auf der Drohne oder in deren Netzwerk.
- **Kurzes Kopplungsfenster.** Kopplungscodes bestehen aus 8 zufälligen Ziffern, sind 5 Minuten gültig und nur einmal verwendbar. Codeprüfungen sind begrenzt, auf 10 Prüfungen und 5 Kopplungsversuche je Benutzer und Minute. Zertifikat und VPN-Schlüssel der Drohne werden nur ausgegeben, bis sich die Drohne zum ersten Mal verbindet, und spätestens 15 Minuten nach Ablauf des Codes.
- **Zertifikats-Upgrades.** Verschärft Fleet Manager das Zertifikatsverfahren, werden ältere Drohnen mit **Erneut koppeln** gekennzeichnet, statt stillschweigend als vertrauenswürdig zu gelten.

## Privates VPN je Organisation

- Jede Organisation erhält ein eigenes Netzwerk auf dem VPN-Server von Fleet Manager (`vpn-connect.uavmatrix.com`), einem selbst betriebenen Kontrollserver, der mit Tailscale kompatibel ist. Der Datenverkehr zwischen den Geräten ist mit WireGuard Ende-zu-Ende verschlüsselt. Geräte einer Organisation sehen keine Geräte einer anderen: Der VPN-Server setzt für jede Organisation eine eigene Zugriffsregel durch. Kann Fleet Manager diese Trennung nicht bestätigen, verbirgt es den Auth-Schlüssel (*Die VPN-Trennung konnte nicht geprüft werden, daher ist der Auth-Schlüssel ausgeblendet.*), statt einen auszugeben.
- Für den Beitritt braucht man einen Auth-Schlüssel, den nur Eigentümer und Admins erstellen können. Schlüssel laufen nach 90 Tagen ab. Drohnen erhalten den Schlüssel bei der Kopplung oder bei **An Drohne senden** automatisch, und nur mit Zustimmung eines Eigentümers oder Admins.
- Das Entfernen eines Geräts unter **Netzwerk** nimmt es vom VPN-Server.

## Zugriffskontrolle

- Die Anmeldung läuft über Ihr UAVmatrix-Konto. Fleet Manager speichert keine Passwörter.
- Drei Rollen je Organisation (Eigentümer, Admin, Betrachter), auf dem Server für jede Aktion durchgesetzt. Siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/).
- Das SSH-Terminal und der Fernzugriff auf UAVcast-Pro sind auf Eigentümer und Admins beschränkt.
- Einladungslinks sind verschlüsselt, lassen sich nur einmal verwenden und laufen nach 7 Tagen ab.
- UAVmatrix kann Konten oder Organisationen sperren, die gegen die Nutzungsbedingungen verstoßen. Gesperrte Benutzer sehen **Konto gesperrt** oder **Organisation gesperrt** mit dem Grund und einem Support-Kontakt.

## Daten, die Fleet Manager speichert

| Daten | Aufbewahrung |
| --- | --- |
| Telemetrie (Position, Höhe, Geschwindigkeit, Kurs, Akku, Modus, Scharfzustand, GPS, Dienststatus), einmal pro Sekunde | Nach der Aufbewahrungseinstellung der Organisation: 7 Tage bis 1 Jahr (Standard 1 Jahr). Nach 7 Tagen komprimiert. Wird gelöscht, wenn die Drohne entfernt wird. |
| Gespeicherte Flugnamen und Zeiträume | Bis zum Löschen oder bis die Drohne entfernt wird |
| An Drohnen gesendete Befehle, mit Angabe, wer sie gesendet hat | Bis die Drohne entfernt wird |
| Aktivitätsprotokoll (wer gekoppelt, entfernt, eingeladen oder Rollen geändert hat) | Bleibt erhalten, wenn Drohnen oder Mitglieder entfernt werden |
| Missionen | Bis zum Löschen oder bis die Organisation gelöscht wird |
| Support-Tickets und ihre Screenshots | Für den Support aufbewahrt |

Fleet Manager speichert kein Video. Video und MAVLink zu Bodenstationen laufen über das VPN zwischen Ihren Geräten, und Fleet Manager zeichnet sie nicht auf.

Terminal und der Remote-Zugriff auf den UAVcast-Pro-Proxy laufen über die verschlüsselte Verbindung von Fleet Manager zur Drohne. Ihr Inhalt wird nicht gespeichert.

VPN-Datenverkehr geht direkt zwischen Ihren Geräten, wenn die Netzwerke das zulassen. Wenn nicht (zum Beispiel hinter einem strikten NAT oder bei einem Mobilfunkanbieter), weicht er auf die öffentlichen Relay-Server (DERP) von Tailscale aus. Der Datenverkehr bleibt in beiden Fällen mit WireGuard Ende-zu-Ende verschlüsselt. UAVmatrix betreibt kein Relay.

## Drittanbieter

- **Karten:** Die Kartenkacheln stammen von Esri, die Luftraumebene von OpenAIP über Fleet Manager.
- **FleetBot:** Chat-Nachrichten werden an Anthropic gesendet, um Antworten zu erzeugen. Sonst wird nichts aus Ihrer Organisation gesendet. Siehe [Support und FleetBot](https://docs.uavmatrix.com/de/fleet-manager/support/#ask-fleetbot).
- **Produktanalyse und Fehlerberichte:** Fleet Manager nutzt PostHog für Nutzungsanalysen, etwa welche Seiten geöffnet und welche Schaltflächen genutzt werden, und um App-Fehler zu melden.

Source: https://docs.uavmatrix.com/de/fleet-manager/security/
