# Unterspannung und Drosselung

> UAVcast-Pro warnt vor Spannung zu niedrig oder Gedrosselt? Dimensionieren Sie das Netzteil für Pi, Modem und Kamera, beheben Sie dünne Kabel und Kühlung und stoppen Sie Neustarts.

Die Zeile **Stromversorgung** im Dashboard zeigt eine Warnung, das Modem fällt aus, die Verbindung zum Flugcontroller setzt zurück, oder der Pi startet im Flug neu. Ein zu schwach dimensioniertes Netzteil verursacht an einer Drohne mehr seltsame Fehler als jede Softwareeinstellung.

![Statuskarte des Dashboards mit der Zeile Stromversorgung unter System, die Stabil anzeigt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Dashboard → Statuskarte. Die Zeile Stromversorgung steht unter System; hier zeigt sie Stabil. Warnungen ersetzen diesen Text, wie unten aufgelistet.*

| Zeile Stromversorgung | Bedeutung |
| --- | --- |
| **Stabil** | Seit dem Start keine Unterspannung und keine Drosselung |
| **Spannung zu niedrig – nutzen Sie ein stärkeres Netzteil** | Die Versorgungsspannung liegt im Moment unter dem, was der Pi braucht |
| **Spannung ist seit dem Start gesunken** | Es ist früher passiert, zum Beispiel als sich das Modem verbunden hat oder die Motoren angelaufen sind |
| **Gedrosselt (Hitze oder Strom)** | Die CPU läuft langsamer, um sich vor Hitze oder zu niedriger Spannung zu schützen |

Die Werte stammen von der Firmware des Raspberry Pi und sind deshalb nur auf einem Raspberry Pi verfügbar.

## Prüfung 1: Das Netzteil für alles dimensionieren, was daran hängt

Der Pi versorgt das Modem und die USB-Kamera über seine USB-Ports. Ein 4G-Modem zieht beim Verbinden und bei schwachem Signal seinen Spitzenstrom.

1. Nutzen Sie einen BEC mit 5 V oder einen Regler, der weit über dem Gesamtstrom von Pi, Modem, Kamera und allem anderen an derselben Leitung liegt. Die offiziellen Spezifikationen der Raspberry-Pi-Netzteile listen auf, was jedes Modell braucht.
2. Versorgen Sie den Pi niemals über den TELEM- oder USB-Port des Flugcontrollers.
3. Zieht das Modem mehr, als der Pi durchleiten kann, versorgen Sie das Modem direkt aus dem Regler, über einen aktiven USB-Hub oder über ein USB-Kabel mit separater Stromversorgung.

## Prüfung 2: Kabel und Steckverbinder

Dünne oder lange Kabel verlieren unter Last Spannung. Verwenden Sie kurze, dicke Stromleitungen und ein gutes USB-Kabel für das Modem. Ein Kabel, das für ein Handy-Ladegerät taugt, kann bei Spitzenstrom trotzdem Unterspannung verursachen.

## Prüfung 3: Wärme

**Temperatur** unter **Systeminformationen** zeigt die CPU-Temperatur. Ein Pi, der in einem geschlossenen Rumpf in der Sonne Video kodiert, wird heiß. Bauen Sie einen Kühlkörper oder einen kleinen Lüfter ein und sorgen Sie im Gehäuse für Luftzirkulation. Ein Pi 5 braucht für dauerhafte Kodierung eine aktive Kühlung.

## Prüfung 4: Kontrolle nach der Behebung

**Spannung ist seit dem Start gesunken** bleibt bis zum nächsten Start stehen. Starten Sie neu, führen Sie auf dem Prüfstand eine typische Mission durch (Modem verbunden, Kamera streamt) und prüfen Sie, dass die Zeile **Stabil** bleibt.

## Immer noch Warnungen?

Der Protokoll-Download enthält Strom- und USB-Ereignisse aus dem Kernel in `diagnostics.txt`. [Laden Sie die Protokolle herunter](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) und schicken Sie sie mit einem Foto Ihrer Stromverkabelung an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Siehe auch: [Hardwareanforderungen](https://docs.uavmatrix.com/de/get-started/hardware-requirements/) · [Dashboard](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/de/troubleshooting/undervoltage-and-throttling/
