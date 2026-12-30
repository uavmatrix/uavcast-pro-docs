# Einstellungsübersicht

> Alle UAVcast-Pro-Einstellungen auf einer Seite mit exakter Bezeichnung, Standardwert und Bereich: Flugcontroller, NTRIP, Bodenstationen, Kamera, Aufnahme, Modem, VPN.

Jede Einstellung der UAVcast-Pro-Weboberfläche, nach Seiten gruppiert, mit der Bezeichnung genau so, wie die App sie zeigt, und dem Standardwert bei einer Neuinstallation. Die meisten Seiten übernehmen Änderungen sofort, sofern nicht anders vermerkt. Die Funktionsseiten erklären jeden Bereich ausführlich. Diese Seite dient zum Nachschlagen.

## Flugcontroller → Verbindung

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Verbindung aktiv** | Ein | Schaltet die Verbindung zum Flugcontroller ein oder aus. |
| **Verbindungstyp** | **USB** | **USB** (der eigene USB-Port des Flugcontrollers) oder **UART / Seriell** (TELEM-Port an den GPIO-Pins oder ein USB-Seriell-Kabel). |
| **Port** | **Automatisch** | Automatisch findet den Flugcontroller und folgt ihm, wenn sich die Gerätenummer ändert. **Eigener Pfad…** akzeptiert ein Gerät wie `/dev/ttyAMA0`. |
| **Baudrate** | **Automatisch** | Muss mit `SERIALx_BAUD` am Flugcontroller übereinstimmen. Automatisch probiert 57600, 115200, 921600, 1500000, 460800, 230400 und 500000 aus. Bei USB nicht genutzt. |

Schaltflächen: **Automatisch erkennen** (durchsucht alle Ports und Geschwindigkeiten und speichert das Ergebnis), **Verbinden**, **Verbindung neu starten**, **Stoppen**. Änderungen wirken sofort, ohne Neustart.

## Flugcontroller → NTRIP / RTK

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **NTRIP-Client aktivieren** | Aus |  |
| **Caster-Host** | leer | Hostname des NTRIP-Casters. |
| **Port** | `2101` | Manche TLS-Caster nutzen 2102 oder 443. |
| **Mountpoint** | leer | Auswahl mit **Mountpoints durchsuchen**. |
| **TLS (HTTPS) verwenden** | Aus | Für Caster, die TLS verlangen. |
| **Benutzername** / **Passwort** | leer | rtk2go.com: E-Mail-Adresse als Benutzername, kein Passwort. |
| **GGA upstream senden** | Ein | Nötig für VRS und Caster mit einem Mountpoint in der Nähe. |
| **Sendeintervall (Sekunden)** | `10` |  |
| **Positionsquelle** | **Live-Position vom Flugcontroller** | Oder **Feste manuelle Position** (**Breite**, **Länge**, **Höhe (m)**). Diese Position dient außerdem als Ersatz vor dem ersten GPS-Fix. |

## Flugcontroller → Injektoren

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Eingabetyp** |  | **HTTP**, **UDP** oder **Seriell**. Nach dem Anlegen nicht mehr änderbar. |
| **MAVLink-sysid** | `1` | Wie beim Flugcontroller. |
| **MAVLink-compid** | `194` | Nutzlast für eigene Daten. |
| **Namenspräfix** | leer | Bis zu 8 ASCII-Zeichen, die jedem Signalnamen vorangestellt werden. |
| **Ratenbegrenzung (Hz pro Signal)** |  | Maximale Messwerte pro Sekunde und Signalname. |
| **Protokoll** (UDP, Seriell) |  | **Key=Value (zeilenweise)** oder **JSON** (`{name, value}`). |
| **Port** / **Bindeadresse** (UDP) |  | Wählen Sie einen freien Port, zum Beispiel 14600. `0.0.0.0` = alle Schnittstellen, `127.0.0.1` = nur lokal. |
| **Gerätepfad** / **Baudrate** (Seriell) |  | Zum Beispiel `/dev/ttyUSB0`. Die Baudrate muss zum Sender passen. |

## Bodenstationen

Eine Karte pro Ziel.

| Einstellung | Standard bei einem neuen Ziel | Werte und Hinweise |
| --- | --- | --- |
| **Name** | leer | Bis zu 50 Zeichen. |
| **Ziel-IP oder Host** | leer | Eine IPv4-Adresse. Muss gesetzt sein, bevor Video oder Telemetrie eingeschaltet werden können. |
| **Telemetrie-Port** | `14550` | 1–65535. |
| **Videoport** | `5600` | 1–65535. |
| **Videoport (Kamera 2)** | leer (= Videoport + 1) | Wird nur angezeigt, wenn **Doppelstream** aktiv ist. |
| **Endpunkt aktivieren** | Ein | Aus stoppt alles an dieses Ziel: Telemetrie, Video und Audio. |
| **Video aktivieren** | **Aus** |  |
| **Telemetrie aktivieren** | **Aus** |  |
| **Nur Lesen** | Aus | Die Bodenstation empfängt Telemetrie, kann aber nichts am Fluggerät ändern. Gilt ab UAVcast-Pro 6.5.3. In älteren Versionen blockiert Nur Lesen keine Parameter-Schreibzugriffe. |

## Kamera → Kameraeinstellungen

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Kamera aktivieren?** | Ja |  |
| **Kamera auswählen** | Raspberry-Pi-Kamera | Erkannte CSI- und USB-Kameras. |
| **Auflösung** | 640×480 | Es werden nur Größen angeboten, die die Kamera unterstützt. |
| **FPS auswählen** | **Auto** | Die Kamera handelt den Wert aus. |
| **Bitrate:** | `0` (auto) | 0–10000 kbps. |
| **Wiederherstellungsrate des Streams** | **Auto** | Abstand der Keyframes. Auto = ein Keyframe pro Sekunde. Schnellere Stufen erholen sich früher von Paketverlust und brauchen mehr Bandbreite. |
| **Drehung:** / **Spiegelung** | 0°, keine Spiegelung | **Horizontal spiegeln**, **Vertikal spiegeln**. |
| **Live-Vorschau aktivieren?** | Ja | Vorschau auf dieser Seite und in der Flugkarte. |
| **Eigene Pipeline** | Testpipeline | Ersetzt die Ziele der Bodenstationen. Lassen Sie das Präfix `gst-launch-1.0` weg. |
| **RC-Kanal-Kamerawechsel aktivieren** | Aus |  |
| **RC-Kanal** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Auflösung von Kamera 1 übernehmen** | Aus | Kamera 2 nimmt mit der Auflösung von Kamera 1 auf. |
| **Doppelstream** | Aus | Streamt beide Kameras gleichzeitig. |
| **Audio** | Aus | Ton von einem Mikrofon in der Vorschau. |
| **Audiogerät** | **Auto (Kameramikrofon, falls vorhanden)** | Oder ein Aufnahmegerät oder **Testton (kein Mikrofon nötig)**. |
| **Format** (Audio) | **Opus** | Oder [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac) für Streamingserver und Player ohne Opus-Unterstützung. Braucht v6.6.5 oder neuer. |
| **Bitrate** (Audio) | 64 kbps |  |
| **Audio an Bodenstationen senden** | Aus | RTP (Opus oder AAC) an jedes Video-Ziel auf Videoport + 2. |

## Kamera → Aufnahmen → Einstellungen

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Speicherort** | **Interner Speicher** | Ein USB-Laufwerk oder eine SSD oder **Oder anderer Ordner**. |
| **Freihalten** | 2 GB | 0,5–1000 GB. |
| **Älteste Aufnahmen löschen, wenn der Platz knapp wird** | Ein | Aus = Aufnahme stoppt, wenn der Datenträger voll ist. |
| **Aufnahmen löschen, die älter sind als** | 0 Tage | 0 behält sie, bis der Platz gebraucht wird. |
| **Bei Scharfschaltung automatisch aufnehmen** | Ein |  |
| **Kamera 1 aufnehmen** / **Kamera 2 aufnehmen** | Ein / Ein | Kamera 2 nur mit Doppelstream. |
| **Dateilänge** | 1 Min. | 1–30 Minuten pro Datei. |
| **Telemetrie aufzeichnen** | **Wenn scharf** | **Immer bei Verbindung** oder **Aus**. |

## Modem

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Mobilfunkmodem aktivieren?** | Ja |  |
| **Modemtyp** | **Herkömmlich (PPP)** | Oder **HiLink**. |
| **Access Point Name (optional)** | leer (**Automatisch**) | Leer lassen, damit er automatisch erkannt wird. |
| **Benutzername (optional)** / **Passwort (optional)** | leer | Die meisten Mobilfunkanbieter brauchen keines von beiden. |
| **PIN-Code (optional)** | leer | SIM-PIN, sofern die PIN-Abfrage nicht deaktiviert ist. |

## Virtuelles privates Netzwerk (VPN)

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **VPN aktivieren** | Nein |  |
| **Dienste** | **ZeroTier** | **ZeroTier** oder **Tailscale**. |
| **Netzwerk-ID** (ZeroTier) | leer | Aus Ihrem eigenen ZeroTier-Controller. |
| **Auth-Key** / **Hostname (optional)** (Tailscale) | leer | Oder melden Sie sich mit **Web-Anmeldung** an oder nutzen Sie nach der Kopplung den Tab **Fleet Manager**. |

## Dynamisches DNS

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Dynamisches DNS aktivieren?** | Nein |  |
| **DNS-System** | `noip` | `generic` (mit **DNS-URL**), `noip`, `dyndns`, `duck`. |
| Benutzername, **Passwort**, **Alias** | leer | Von Ihrem DNS-Anbieter. |

## Netzwerke

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Netzwerkpriorität** | Routing des Systems | **WiFi-Priorität (Innenmodus)**, **Modempriorität (Außenmodus)** oder **Auto (Systemstandard)**. |

## Flottenverwaltung

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Gerätename** | leer | In Fleet Manager angezeigt. Ohne ihn wird der Hostname verwendet. |

## Benutzer

| Einstellung | Werte und Hinweise |
| --- | --- |
| **Rolle** | **Administrator – voller Zugriff** oder **Nur Lesen – nur Ansicht**. Der erste Benutzer muss ein Administrator sein. |

## Anwendung

| Einstellung | Standard | Werte und Hinweise |
| --- | --- | --- |
| **Serverport** | `80` | 80 oder höher. **Absenden und Server neu starten** übernimmt ihn. Die Adresse wird dann zu `http://<device>:<port>/`. |
| **Sprache** | Sprache des Browsers | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Dunkles Design** |  |  |
| **Protokollierung**: Liste der Protokolle / Zeitraum | **Alle Logs** / **Letzte 2 Stunden** | Siehe [Protokolle sammeln](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/). |

**Datenbank** bietet **Datenbank sichern**, **Datenbank wiederherstellen** (eine `.db`-Datei) und **Datenbank zurücksetzen**. Letzteres löscht alle Einstellungen.

Source: https://docs.uavmatrix.com/de/reference/settings/
