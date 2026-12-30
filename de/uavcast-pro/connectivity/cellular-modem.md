# Mobilfunkmodem (4G/LTE)

> Verbinden Sie ein HiLink- oder herkömmliches 4G/LTE-USB-Modem mit UAVcast-Pro, mit automatischer APN-Erkennung, SIM-PIN, automatischem Wiederverbinden und Modeminformationen für Flüge über Mobilfunk.

Ein 4G/LTE-Modem verschafft der Drohne Internetzugang, überall dort, wo Mobilfunkabdeckung besteht. So erreichen Telemetrie und Video Ihre Bodenstation weit über die WLAN-Reichweite hinaus. UAVcast-Pro unterstützt **HiLink**-Modems, die sich selbst verbinden, und **Herkömmlich (PPP)**-Modems, die UAVcast-Pro über ModemManager verbindet. Bei herkömmlichen Modems findet es den APN automatisch, verbindet sich beim Start und stellt die Verbindung nach Abbrüchen wieder her. Öffnen Sie in der Seitenleiste **Modem**.

![Seite Modem mit ausgewähltem Herkömmlich (PPP), APN auf Automatisch belassen und dem Bereich Kein Modem verbunden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Seite Modem mit ausgewähltem Herkömmlich (PPP) und APN auf Automatisch, bevor ein Modem angeschlossen ist.*

## Welchen Typ hat mein Modem?

|  | HiLink | Herkömmlich (PPP) |
| --- | --- | --- |
| Wie es erscheint | Eine Netzwerkkarte (`usb0` oder `eth1`). Das Modem betreibt einen eigenen Router und eine eigene Webseite, oft unter `192.168.8.1`. | Ein Modemgerät, das ModemManager verwaltet. Die Verbindung erscheint meist als `ppp0` oder `wwan0`. |
| Wer verbindet | Das Modem selbst. | UAVcast-Pro, über ModemManager und NetworkManager. |
| Einstellungen in UAVcast-Pro | Keine. Den APN bei Bedarf auf der Webseite des Modems einstellen. | APN (optional), Benutzername, Passwort, PIN. |
| Beispiele | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Unsicher? Stecken Sie das Modem ein und führen Sie auf der Drohne `mmcli -L` aus. Wenn ModemManager es auflistet, wählen Sie **Herkömmlich (PPP)**. Wenn nicht, und unter **Netzwerke** eine neue Netzwerkschnittstelle erscheint, handelt es sich um ein HiLink-Modem.

## Herkömmliches Modem einrichten

1. Legen Sie eine Daten-SIM-Karte ein und stecken Sie das Modem in den Begleitcomputer.
2. Öffnen Sie **Modem**. Stellen Sie **Modem aktivieren** auf **Ja** und **Modemtyp** auf **Herkömmlich (PPP)**.
3. Lassen Sie **Access Point Name (optional)** leer. UAVcast-Pro erkennt ihn automatisch.
4. Geben Sie **PIN-Code (optional)** ein, wenn Ihre SIM eine PIN verlangt.
5. Warten Sie 30 bis 90 Sekunden. Sobald die Verbindung steht, zeigt **Modeminformationen** den Betreiber, die Technologie und die **IPv4-Informationen** an.

Ein eingestecktes Modem verbindet sich automatisch. Wenn Sie **Trennen** wählen, bleibt es getrennt, bis Sie es wieder verbinden, auch nach einem Neustart.

### So funktioniert die automatische APN-Erkennung

Wenn das APN-Feld leer ist, probiert UAVcast-Pro in dieser Reihenfolge:

1. den APN, der zuletzt mit dem Mobilfunkanbieter dieser SIM funktioniert hat,
2. den Standard des Netzes (leerer APN),
3. den APN, mit dem sich das Modem im LTE-Netz angemeldet hat,
4. die Internet-APNs des Betreibers aus der Datenbank der Mobilfunkbetreiber.

Der erste Eintrag, der eine Internetadresse liefert, wird für diesen Betreiber gespeichert. Legen Sie eine SIM eines anderen Betreibers ein, und die Erkennung läuft erneut. Braucht Ihr Betreiber einen besonderen APN (privater APN, M2M- oder Firmen-SIMs), geben Sie ihn von Hand ein. Ist ein APN von Ihnen eingestellt, wird nur dieser ausprobiert.

## HiLink-Modem einrichten

1. Stecken Sie das Modem ein. Warten Sie, bis die LED eine dauerhafte Verbindung anzeigt.
2. Stellen Sie auf **Modem** **Modem aktivieren** auf **Ja** und **Modemtyp** auf **HiLink**.
3. Prüfen Sie **HiLink-Modem-Informationen**: Dort sollten die **Schnittstelle** und eine **IP-Adresse** stehen.

HiLink-Modems verbinden sich, wählen das Netz und stellen die Verbindung selbstständig wieder her. Deshalb gibt es keine Verbindungsschaltflächen. Ändern Sie APN, PIN oder Netzwerkmodus auf der eigenen Webseite des Modems. Öffnen Sie sie im Netz der Drohne, oft unter `http://192.168.8.1`.

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweise |
| --- | --- | --- | --- |
| **Modem aktivieren** | **Ja** | **Ja**, **Nein** |  |
| **Modemtyp** | **Herkömmlich (PPP)** | **HiLink**, **Herkömmlich (PPP)** |  |
| **Access Point Name (optional)** | leer (**Automatisch**) | APN Ihres Betreibers | Nur bei herkömmlichem Modem. |
| **Benutzername (optional)** / **Passwort (optional)** | leer |  | Nur bei herkömmlichem Modem. Die meisten Betreiber brauchen keines von beiden. |
| **PIN-Code (optional)** | leer | SIM-PIN | Nur bei herkömmlichem Modem. Leer lassen, wenn die SIM keine PIN hat. |

## Modeminformationen

Bei herkömmlichen Modems zeigt **Modeminformationen** die **Signalqualität**, die **Technologie** (LTE, UMTS …), **Entsperrung erforderlich**, den **Zustand**, den **Hersteller**, die **IMEI**, das Netz (**Betreiber**, **Code**, **Registrierung**), die **IPv4-Informationen** (**IP-Adresse**, **Gateway**, **DNS**, **MTU**) und die **Verbindungseigenschaften** (**APN**, **IP-Typ**, **Roaming**).

Die Zeile **Mobilfunk** auf dem Dashboard zeigt dieselbe Signalübersicht.

## Vor dem Flug über Mobilfunk

- Wählen Sie auf [Netzwerke](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/networks/) **Modempriorität (Außenmodus)**, damit der Datenverkehr beim Start im Modem bleibt, solange das WLAN noch in Reichweite ist.
- Verwenden Sie ein [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/). Mobilfunkbetreiber vergeben der Drohne keine Adresse, die Ihre Bodenstation erreichen kann.
- Schalten Sie den GCS-Failsafe am Flugcontroller ein.
- Prüfen Sie das Signal in der Höhe: Die Mobilfunkabdeckung ist am Boden geplant, und das Signal ändert sich beim Steigen.

## Fehlerbehebung

| Symptom | Prüfen |
| --- | --- |
| *Kein Modem verbunden* | Das Modem wird nicht erkannt. Prüfen Sie die USB-Verbindung und die Betriebs-LED des Modems. Verwenden Sie einen Hub mit eigener Stromversorgung, wenn sich der Pi beim Verbinden des Modems neu startet. |
| **Entsperrung erforderlich** zeigt *gesperrt* | Geben Sie die SIM-PIN ein oder deaktivieren Sie die PIN in einem Handy. |
| Angemeldet, aber keine IP-Adresse | Falscher APN. Geben Sie den APN des Betreibers ein, statt die automatische Erkennung zu nutzen. |
| Verbindet sich, bricht aber unter Last ab | Meist liegt es an der Stromversorgung. Prüfen Sie die Zeile **Stromversorgung** auf dem Dashboard. |

Die **Aktionsprotokolle** zeigen jeden APN-Versuch und den Grund für den Fehlschlag. Weitere Hilfe finden Sie unter [Modem verbunden, aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/
