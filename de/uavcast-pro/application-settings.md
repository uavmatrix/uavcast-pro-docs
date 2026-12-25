# Anwendungseinstellungen, Logs und Sicherungen

> Web-Port und Sprache von UAVcast-Pro ändern, Logs für den Support mit Debug-Modus herunterladen und die Einstellungsdatenbank auf der Seite Anwendung sichern, wiederherstellen oder zurücksetzen.

Auf der Seite **Anwendung** finden Sie alles zu UAVcast-Pro selbst: die Lizenz, Updates, Oberflächeneinstellungen, Log-Downloads und die Einstellungsdatenbank. Sie ist nur für Administratoren sichtbar und die einzige Seite, die auch funktioniert, bevor das Gerät lizenziert ist. Öffnen Sie **Verwaltung → Anwendung**.

![Seite Anwendung mit Lizenzverwaltung und Anwendung aktualisieren links sowie den Karten Einstellungen, Protokollierung und Datenbank rechts](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Verwaltung → Anwendung.*

| Karte | Beschrieben in |
| --- | --- |
| **Lizenzverwaltung** | [Lizenzierung und Aktivierung](https://docs.uavmatrix.com/de/get-started/license-activation/) |
| **Anwendung aktualisieren** | [UAVcast-Pro aktualisieren](https://docs.uavmatrix.com/de/get-started/updating/) |
| **Einstellungen**, **Protokollierung**, **Datenbank** | Diese Seite |

## Einstellungen

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Tour starten** |  |  | Startet die geführte Tour durch die Oberfläche neu. |
| **Dunkles Design** | Ein | Ein, Aus | Pro Browser gespeichert. Auch über den Design-Umschalter in der oberen Leiste. |
| **Serverport** | `80` | 1–65535 | Port der Weboberfläche. Siehe unten. |
| **Sprache** | Browser-Sprache, sonst Englisch | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Auch im Benutzermenü unten in der Seitenleiste. |

### Web-Port der Oberfläche ändern

1. Geben Sie den neuen Port unter **Serverport** ein.
2. Wählen Sie **Absenden und Server neu starten**. Ein Dialog zeigt die **Neue URL**, zum Beispiel `http://192.168.1.50:8080`.
3. Warten Sie einige Sekunden und öffnen Sie die neue URL.

Lesezeichen und Links zur alten Adresse funktionieren dann nicht mehr. Nach einer Portänderung erscheint die Warnung *Der Serverport wurde vom Standardport 80 geändert.* Ab UAVcast-Pro 6.5.3 bleibt der Port beim Update erhalten. Ältere Versionen setzen ihn auf 80 zurück.

## Protokollierung

UAVcast-Pro protokolliert jeden Dienst getrennt. Laden Sie die Logs herunter, wenn etwas nicht funktioniert, und schicken Sie sie an den Support.

1. Schalten Sie den **Debug-Modus** ein, um mehr Details zu erhalten. Reproduzieren Sie das Problem.
2. Lassen Sie unter **Logs zum Herunterladen auswählen** **Alle Logs** stehen oder wählen Sie einen Dienst.
3. Wählen Sie unter **Zeitraum auswählen** ein Zeitfenster, das das Problem abdeckt (**Letzte 10 Minuten** bis **Gesamte Zeit**).
4. Wählen Sie **Herunterladen**. Sie erhalten eine ZIP-Datei.
5. Schicken Sie die Datei mit einer kurzen Beschreibung des Vorfalls an [support@uavmatrix.com](mailto:support@uavmatrix.com). Schalten Sie danach den **Debug-Modus** wieder aus.

Der Download enthält eine Momentaufnahme `diagnostics.txt` mit Einstellungen, seriellen Ports sowie Strom- und USB-Ereignissen. Sie beschleunigt die Hilfe durch den Support.

| Log | Inhalt |
| --- | --- |
| **Mavlink-Manager**, **Mavlink Publisher** | Verbindung zum Flugcontroller, Weiterleitung an Bodenstationen |
| **Kameraserver**, **Camera Detector** | Videopipeline, Kamera-Erkennung |
| **Modem-Manager**, **Modem Detector** | Modemverbindung, APN-Versuche |
| **VPN-Manager** | ZeroTier und Tailscale |
| **NTRIP-Client** | RTK-Korrekturen |
| **DNS-Manager** | Updates für Dynamic DNS |
| **License Manager** | Aktivierung und die alle 4 Stunden erfolgende Lizenzprüfung |
| **Application Updater**, **Anwendungsinstallation** | Updates und Installationen |
| **Backend API Server** | Die interne API |

**Alle Logs bereinigen** löscht alle Logdateien. Das lässt sich nicht rückgängig machen. Tun Sie das vor dem Nachstellen eines Problems, wenn Sie ein sauberes Protokoll wollen. Auf der Drohne liegen die Logs in `/opt/uavcast-pro/logs`.

Jede Seite hat außerdem eine Konsole **Aktionsprotokolle**, die das Live-Protokoll des Dienstes dieser Seite zeigt.

## Datenbank

Alle Einstellungen (Bodenstationen, Flugcontroller, Kamera, Modem, VPN, NTRIP, Benutzer, Dashboards, Injektoren und Lizenzdaten) liegen in einer einzigen SQLite-Datenbank, `/opt/uavcast-pro/uavcast.db`.

| Aktion | Funktion |
| --- | --- |
| **Datenbank sichern** | Lädt die Datenbank als `uavcast_backup.db` herunter. |
| **Datenbank wiederherstellen** | Lädt eine Sicherung `.db` hoch und ersetzt die aktuellen Einstellungen, einschließlich der Benutzer. |
| **Datenbank zurücksetzen** | Setzt die Einstellungen für Bodenstationen, Flugcontroller, Kamera, VPN und Dynamic DNS auf die Standardwerte zurück. Benutzer, Lizenz, Modem, NTRIP, Aufnahmeeinstellungen, Dashboards, Injektoren und die Kopplung mit Fleet Manager bleiben erhalten. Das lässt sich nicht rückgängig machen. |

Nutzen Sie Sicherungen, um vor Änderungen eine funktionierende Konfiguration zu sichern, oder um eine zweite Drohne genauso einzurichten. Starten Sie nach einer Wiederherstellung neu, damit jeder Dienst mit den wiederhergestellten Einstellungen startet.

> **Wiederherstellung auf anderer Hardware**
>
> Die Lizenzdaten in der Datenbank sind an das Gerät gebunden, von dem sie stammen. Wenn Sie eine Sicherung auf einem anderen Pi oder einer anderen SD-Karte wiederherstellen, aktivieren Sie die Lizenz auf dem neuen Gerät. Die Wiederherstellung bringt außerdem die Benutzer und Passwörter aus der Sicherung zurück.

Source: https://docs.uavmatrix.com/de/uavcast-pro/application-settings/
