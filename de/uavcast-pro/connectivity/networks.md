# Netzwerke

> Sehen Sie jede Netzwerkschnittstelle der Drohne und wählen Sie, ob WLAN oder das 4G/LTE-Modem den Datenverkehr führt, damit die Verbindung beim Flug außerhalb der WLAN-Reichweite im Mobilfunk bleibt.

Die Seite Netzwerke zeigt jede Netzwerkschnittstelle der Drohne (Ethernet, WLAN, Modem, VPN) und welche davon die Standardroute ist. Hier legen Sie außerdem fest, ob WLAN oder das Mobilfunkmodem bevorzugt wird, wenn beide verbunden sind. Öffnen Sie in der Seitenleiste **Netzwerke**.

![Seite Netzwerke mit Übersichtskarten, Netzwerkpriorität auf Auto und der Schnittstellentabelle mit eth0 und wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Netzwerke mit aktiver Option Auto (Systemstandard) und WLAN als Standardroute.*

## Netzwerkpriorität wählen

Wenn WLAN und Modem beide verbunden sind, schickt Linux den Datenverkehr über die Verbindung mit der niedrigsten Routenmetrik. **Netzwerkpriorität** setzt diese Metriken für Sie:

| Option | Verwenden, wenn | Wirkung |
| --- | --- | --- |
| **WiFi-Priorität (Innenmodus)** | Am Arbeitsplatz oder zu Hause, um mobile Daten zu sparen. | WLAN-Metrik 100, Modem-Metrik 600. |
| **Modempriorität (Außenmodus)** | Vor jedem Flug über Mobilfunk. | Modem-Metrik 100, WLAN-Metrik 600. |
| **Auto (Systemstandard)** | Sie wollen nicht, dass UAVcast-Pro etwas ändert. | Die eigenen Metriken von NetworkManager. |

> **Vor dem Start auf Modempriorität umschalten**
>
> Startet die Drohne mit WLAN-Priorität, bleibt die Verbindung im WLAN, bis das WLAN verloren geht. Dann muss sie in der Luft auf das Modem umschalten. Das führt zu einer Lücke bei Telemetrie und Video. Wählen Sie **Modempriorität (Außenmodus)** am Boden.

Die Änderung gilt für die aktiven Verbindungen, ohne sie neu zu starten (*Änderungen werden übernommen...*).

> **Welche Verbindungen geändert werden**
>
> Die WLAN-Metrik wird auf der NetworkManager-Verbindung mit dem Namen `preconfigured` gesetzt. Das ist der Name, den der Raspberry Pi Imager dem WLAN beim Schreiben des Images gibt, das Sie eingeben. WLAN, das auf andere Weise eingerichtet wurde, behält seine eigene Metrik, und Ethernet wird nie geändert.

## Informationen zu den Schnittstellen

Die Übersichtskarten zeigen **Aktive Schnittstellen**, das **Standard-Gateway** (und über welche Schnittstelle es läuft) und **Schnittstellen gesamt**. **Netzwerkschnittstellen** listet jede Schnittstelle mit **Name**, **IP-Adresse**, **Gateway**, **Status** (**Aktiv**, **Inaktiv**, **VPN**), **Geschwindigkeit**, **Typ** und welche Schnittstelle **Standard** ist.

Übliche Schnittstellennamen:

| Name | Bedeutung |
| --- | --- |
| `eth0`, `end0` | Kabelgebundenes Ethernet |
| `wlan0` | WLAN |
| `ppp0`, `wwan0` | Herkömmliches Modem |
| `usb0`, `eth1` | HiLink-Modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/de/uavcast-pro/connectivity/networks/
