# Benutzer und Zugriff

> Die Weboberfläche von UAVcast-Pro mit einem Administrator-Login sichern, Benutzer mit Nur-Lesen-Rechten anlegen, die Telemetrie und Video sehen, aber die Drohne nicht steuern, und Passwörter ändern oder zurücksetzen.

Eine frische Installation von UAVcast-Pro hat keine Benutzer und keinen Login. Wer die Weboberfläche öffnen kann, hat volle Administratorrechte. Legen Sie einen Administrator an, um den Login einzuschalten. Danach können Sie Benutzer mit **Nur Lesen** für Beobachter, Kunden oder Nutzlastbediener anlegen. Diese sollen alles sehen, aber nichts ändern. Öffnen Sie **Verwaltung → Benutzer**.

![Seite Benutzer mit geöffnetem Dialog zum Hinzufügen eines neuen Benutzers mit Feldern für Benutzername, Passwort, Passwort bestätigen und Rolle](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Verwaltung → Benutzer mit geöffnetem Dialog für einen neuen Benutzer.*

## Login einschalten

1. Gehen Sie zu **Benutzer** und wählen Sie **Benutzer hinzufügen**.
2. Geben Sie einen **Benutzernamen** (mindestens 3 Zeichen), ein **Passwort** (mindestens 6 Zeichen) und **Passwort bestätigen** ein.
3. Wählen Sie **Benutzer erstellen**. Der erste Benutzer ist immer ein **Administrator** (*Der erste Benutzer muss ein Administrator sein*).

Ab jetzt sieht jeder Besucher eine Login-Seite. Ein Login bleibt in diesem Browser 7 Tage gültig, oder bis Sie unten in der Seitenleiste im Benutzermenü **Abmelden** wählen.

> **Die Weboberfläche nutzt einfaches HTTP**
>
> Logins und Einstellungen werden unverschlüsselt übertragen. Das ist im eigenen LAN oder innerhalb eines [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/) in Ordnung. Leiten Sie den Port der Weboberfläche aber niemals ins Internet weiter.

## Rollen

| Darf… | **Administrator** | **Nur Lesen** |
| --- | --- | --- |
| Die Seiten Dashboard, Datenströme, Flugcontroller, Flugkarte, Bodenstationen und Kamera sehen | Ja | Ja |
| Live-Video und Telemetrie verfolgen, Dashboards und Aufnahmen ansehen | Ja | Ja |
| Einstellungen ändern | Ja | Nein |
| Scharf und unscharf schalten, Flugmodus wechseln, Missionen starten oder löschen | Ja | Nein |
| Aufnahmen starten oder stoppen | Ja | Nein |
| Modem, Virtuelles privates Netzwerk, Dynamisches DNS, Netzwerke, Flottenverwaltung, Benutzer und Anwendung öffnen | Ja | Nein (ausgeblendet) |

Sie können keinen Benutzer mit **Nur Lesen** anlegen, bevor ein Administrator existiert (*Legen Sie zuerst einen Administrator an, bevor Sie Benutzer mit Nur-Lesen-Rechten hinzufügen*).

Benutzer mit Nur-Lesen-Rechten in der Weboberfläche sind nicht dasselbe wie der Schalter **Nur Lesen** bei einem Bodenstationsziel. Dieser Schalter blockiert Befehle von einem Bodenstationsprogramm. Siehe [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/).

## Passwort ändern

Wählen Sie **Passwort ändern**. Geben Sie unter **Aktuelles Passwort** Ihr bisheriges Passwort ein und unter **Neues Passwort** das neue, zweimal. Wählen Sie dann **Passwort aktualisieren**. Passwörter werden als bcrypt-Hashes gespeichert.

## Benutzer löschen

Wählen Sie **Löschen** in der Zeile des Benutzers und bestätigen Sie.

- Sie können Ihr eigenes Konto nicht löschen, solange andere Benutzer existieren.
- Wenn Sie den **letzten** Benutzer löschen, wird der Login wieder ausgeschaltet: *Nach dem Löschen ist die Anwendung ohne Authentifizierung offen, bis ein neuer Benutzer angelegt wird.*

## Administrator-Passwort vergessen

Es gibt keinen Link zum Zurücksetzen. Die Drohne hat keine E-Mail-Adresse, und die Passwortwiederherstellung läuft nicht im Selbstservice.

- Kann sich ein anderer Administrator noch anmelden, kann er Ihren Benutzer unter **Benutzer** löschen und ihn neu anlegen.
- Kann sich niemand mit der Administratorrolle anmelden, wenden Sie sich an den Support unter **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nennen Sie Ihren Lizenzschlüssel (oder die E-Mail-Adresse, mit der Sie gekauft haben), den Hostnamen oder Namen des Geräts, wie er unter **Anwendung → Lizenzverwaltung → Aktivierte Geräte** steht, die Version von UAVcast-Pro und ob Sie das Gerät per SSH erreichen können.

Source: https://docs.uavmatrix.com/de/uavcast-pro/users/
