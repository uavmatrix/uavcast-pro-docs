# 4G-Modem verbunden, aber kein Internet

> LTE-Modem zeigt Signal und Betreiber, aber die Drohne hat kein Internet? Prüfen Sie Modemtyp, APN, SIM-PIN und Daten, Netzwerkpriorität und die Standardroute.

Die Seite **Modem** zeigt Signal, einen Betreiber und vielleicht eine IP-Adresse, aber die Drohne erreicht das Internet nicht: Das VPN verbindet sich nicht, die Lizenz kann nicht geprüft werden, und Video und Telemetrie erreichen die Bodenstation über LTE nie.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Kein Modem verbunden | Linux sieht das Modem nicht, oder es hat keinen Strom | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/#check-1) |
| Fehler mit Hinweis auf ein HiLink-Modem, oder kein Button „Verbinden“ bei einem USB-Stick | Falscher Modemtyp | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/#check-2) |
| Im Netz angemeldet, aber keine IPv4-Adresse | Falscher APN, falsche PIN oder keine Daten auf der SIM | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/#check-3) |
| Modem hat eine IP-Adresse, das Internet läuft aber weiter über WLAN | Die Netzwerkpriorität bevorzugt WLAN | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/#check-4) |
| Funktioniert zu Hause, nicht im Feld (oder umgekehrt) | Roaming, Netzabdeckung oder ein Heimnetz im Subnetz des Modems | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/#check-5) |

![Modem-Seite von UAVcast-Pro mit ausgewähltem Herkömmlich (PPP) und dem Bereich Kein Modem verbunden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Seite Modem mit ausgewähltem Herkömmlich (PPP) und ohne angeschlossenes Modem. Ist ein Modem verbunden, zeigt die rechte Karte Signalqualität, Status, Betreiber und IPv4-Informationen.*

## Prüfung 1: Wird das Modem erkannt?

Zeigt die Seite **Kein Modem verbunden**:

1. Prüfen Sie, ob die Betriebsanzeige des Modems leuchtet und es fest in einem USB-Port steckt.
2. Ein Modem kann mehr Strom ziehen, als ein USB-Port des Raspberry Pi liefert. Beobachten Sie die Zeile **Stromversorgung** im Dashboard. Zeigt sie **Spannung zu niedrig – nutzen Sie ein stärkeres Netzteil**, beheben Sie zuerst die Stromversorgung: [Unterspannung und Drosselung](https://docs.uavmatrix.com/de/troubleshooting/undervoltage-and-throttling/).
3. Führen Sie auf dem Pi `lsusb` aus, um das Modem zu sehen, und `mmcli -L`, um zu prüfen, ob ModemManager es gefunden hat. Ein HiLink-Modem taucht in `mmcli` nicht auf. Es erscheint stattdessen als Netzwerkschnittstelle in `ip addr`.

Das Modem erscheint von selbst auf der Seite, sobald es erkannt wird.

## Prüfung 2: Den richtigen Modemtyp wählen

Es gibt zwei Arten von USB-Modems, und **Modemtyp** muss zu Ihrem passen.

|  | **HiLink** | **Herkömmlich (PPP)** |
| --- | --- | --- |
| So sieht Linux es | Ein Netzwerkadapter (das Modem ist ein kleiner Router) | Ein Modem, das vom ModemManager verwaltet wird |
| Wer verbindet | Das Modem selbst, automatisch | UAVcast-Pro, mit den Schaltflächen **Verbinden** und **Trennen** |
| Beispiel Huawei | E3372**h** | E3372**s** |

Wählen Sie für ein HiLink-Modem **Herkömmlich (PPP)**, meldet das Protokoll *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Ändern Sie **Modemtyp**, dann verschwindet der Fehler.

## Prüfung 3: APN, PIN und SIM

Bei einem Modem vom Typ **Herkömmlich (PPP)**:

1. Lassen Sie das Feld **Access Point Name (optional)** zuerst leer. UAVcast-Pro versucht dann den Standard-APN Ihres Netzes und bekannte APNs für die SIM und merkt sich den, der funktioniert (*Found a working … it will be used from now on* im Protokoll).
2. Schlägt das fehl, geben Sie den APN ein, den Ihr Betreiber für mobile Daten angibt. Manche Betreiber brauchen auch **Benutzername (optional)** und **Passwort (optional)**.
3. Hat die SIM eine PIN, geben Sie sie unter **PIN-Code (optional)** ein, oder deaktivieren Sie die PIN, indem Sie die SIM in ein Handy stecken. **Entsperrung erforderlich** unter **Modeminformationen** zeigt, ob die SIM gesperrt ist.
4. Stecken Sie die SIM in ein Handy und prüfen Sie, ob mobile Daten funktionieren und der Tarif noch Datenvolumen hat.

Bei einem HiLink-Modem wird der APN in der eigenen Weboberfläche des Modems eingestellt, meist unter `http://192.168.8.1`. Öffnen Sie sie vom Pi aus oder stecken Sie das Modem an einen Laptop.

> **UAVcast-Pro versucht es weiter**
>
> Ein Modem vom Typ Herkömmlich (PPP) verbindet sich beim Start und verbindet sich nach einem Signalverlust selbstständig neu. Verbindet sich ein Modem, ohne eine Adresse zu bekommen, schaltet UAVcast-Pro es in den Raw-IP-Modus um und versucht es erneut. Geben Sie dem Gerät nach dem Start eine Minute, bevor Sie Einstellungen ändern.

## Prüfung 4: Das Modem zur Standardroute machen

Ist der Pi zusätzlich mit WLAN oder Ethernet verbunden, läuft der Verkehr über die Schnittstelle mit der höchsten Priorität, nicht unbedingt über das Modem.

1. Gehen Sie zu **Netzwerke**.
2. Wählen Sie unter **Netzwerkpriorität** vor dem Flug **Modempriorität (Außenmodus)**. **WiFi-Priorität (Innenmodus)** spart zu Hause Mobilfunkdaten, schickt aber alles über WLAN.
3. Prüfen Sie unter **Netzwerkschnittstellen**, ob die Modem-Schnittstelle als **Standard** markiert ist und ob **Standard-Gateway** *via* die Modem-Schnittstelle anzeigt.

![Seite Netzwerke mit Netzwerkpriorität auf Auto und der Schnittstellentabelle, in der wlan0 als Standard markiert ist](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Seite Netzwerke mit aktivem Auto (Systemstandard) und WLAN (wlan0) als Standardroute. Wählen Sie hier Modempriorität (Außenmodus), um über das Modem zu routen.*

Testen Sie vom Pi aus nur über das Modem:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Modem vom Typ Herkömmlich (PPP) (Schnittstellenname kann abweichen)
ip route                     # die erste Zeile mit "default via" ist die aktive Route
```

## Prüfung 5: Probleme nur im Feld

- **Roaming**: Eine SIM, die im Ausland genutzt wird, braucht unter Umständen Roaming, das der Betreiber freischalten muss. Prüfen Sie das mit einem Handy mit derselben SIM.
- **Abdeckung**: Schauen Sie auf **Signalqualität** und **Technologie**. Manche IoT-SIMs funktionieren nur in bestimmten Frequenzbändern oder Technologien.
- **Subnetz-Konflikt**: HiLink-Modems vergeben Adressen aus `192.168.8.x`. Nutzt Ihr Heim- oder Büronetz auch `192.168.8.0/24`, stimmt das Routing nicht mehr. Ändern Sie das LAN oder das Subnetz des Modems.

## Immer noch kein Internet?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **Modem-Manager**. Fügen Sie die Ausgabe von `mmcli -m 0` und `ip route` hinzu und schicken Sie alles mit dem Modellnamen des Modems und dem Betreiber an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Siehe auch: [Mobilfunkmodem](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/) · [Netzwerke](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/
