# VPN verbunden, aber keine Verbindung zur Drohne

> Fleet-Manager-VPN, Tailscale oder ZeroTier meldet verbunden, aber Sie können die Drohne nicht pingen? Prüfen Sie Autorisierung, Netz oder Tailnet, Internet und die IP der Bodenstation.

Drohne und Laptop melden beide, dass sie im VPN sind, aber `ping` zur VPN-Adresse der Drohne läuft in eine Zeitüberschreitung, die Weboberfläche öffnet sich über das VPN nicht, oder Telemetrie und Video kommen nicht an.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| ZeroTier-Netz zeigt ZUGRIFF VERWEIGERT, oder keine IP-Adresse | Die Drohne ist im Netz nicht autorisiert | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drohne ist in Ordnung, der Laptop bekommt keine oder eine falsche Adresse | Der Laptop ist einem anderen Netz oder Tailnet beigetreten | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale hat wochenlang funktioniert, dann nicht mehr | Der Geräteschlüssel ist abgelaufen | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN auf der Drohne verbindet sich im Feld nie | Die Drohne hat über das Modem kein Internet | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping funktioniert, aber keine Telemetrie oder kein Video | Das Ziel der Bodenstation nutzt die falsche IP | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Prüfung 1: Die Drohne im Netz autorisieren

**ZeroTier:**

1. Öffnen Sie in UAVcast-Pro **Virtuelles privates Netzwerk**. Prüfen Sie, dass **VPN aktivieren** auf **Ja** steht, **Dienste** auf **ZeroTier** und die **Netzwerk-ID** die aus Ihrem ZeroTier-Controller ist.
2. Schauen Sie unter **Verbundene Netzwerke** nach Ihrem Netz. Zeigt sein Statusabzeichen **ZUGRIFF VERWEIGERT**, ist die Drohne beigetreten, aber nicht autorisiert.
3. Öffnen Sie in Ihrem ZeroTier-Controller das Netz und autorisieren Sie das Mitglied mit der Node-ID der Drohne.
4. Warten Sie in UAVcast-Pro, bis das Netz den Status `OK` und eine IP-Adresse zeigt. Das ist die Adresse, die Sie vom Laptop aus verwenden.

In einem privaten ZeroTier-Netz muss jedes Gerät, das beitritt (Drohne, Laptop, Tablet), im Controller einmal autorisiert werden, bevor es eine Adresse bekommt. (UAVnet-Netze sind ebenfalls privat. UAVnet wird eingestellt, wechseln Sie deshalb zum Fleet-Manager-VPN.)

**Tailscale:** Die Drohne zeigt **Verbunden** mit einer **IPv4-Adresse** (100.x.y.z), wenn sie drin ist. Zeigt sie **Nicht verbunden**, nutzen Sie **Web-Anmeldung → Anmelde-URL erzeugen** oder den Reiter **Auth-Key** mit einem Schlüssel aus Ihrer Tailscale-Admin-Konsole.

## Prüfung 2: Den Laptop in dasselbe Netz bringen

Beide Enden müssen im selben ZeroTier-Netz oder im selben Tailnet sein.

- **ZeroTier**: Treten Sie auf dem Laptop derselben Netzwerk-ID bei und autorisieren Sie auch den Laptop in Ihrem Controller. Unter Windows prüfen Sie das ZeroTier-Symbol im Infobereich, unter Linux führen Sie `sudo zerotier-cli listnetworks` aus. Der Status muss `OK` sein.
- **Tailscale**: Ein Tailscale-Client ist jeweils nur in einem Tailnet. Führen Sie auf dem Laptop `tailscale status` aus. Die Drohne muss in der Liste stehen. Wenn nicht, ist der Laptop bei einem anderen Konto oder Tailnet angemeldet.
- **Fleet-Manager-VPN**: Wurde die Drohne mit Fleet Manager und VPN gekoppelt, ist sie im Netz Ihrer Organisation, nicht in Ihrem persönlichen Tailscale. Verbinden Sie den Laptop mit dem Befehl, den Fleet Manager unter **Netzwerk** ausgibt (`tailscale up --login-server=… --authkey=…`), und führen Sie ihn **auf dem Laptop aus, niemals auf der Drohne**. Siehe [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

> **Die Kopplung kann das VPN der Drohne ersetzen**
>
> Koppeln Sie eine Drohne in Fleet Manager mit **Bestehendes VPN durch das Fleet Manager Netzwerk ersetzen**, verlässt die Drohne ihr bisheriges Tailscale-Netz und tritt dem Netz der Organisation bei. Laptops im alten Tailnet erreichen sie danach nicht mehr.

## Prüfung 3: Abgelaufener Tailscale-Schlüssel

Tailscale-Geräteschlüssel laufen ab. Ist der Schlüssel der Drohne abgelaufen, fällt sie aus dem Tailnet, bis sie sich erneut anmeldet. Das Feld **Läuft ab** auf der Seite **Virtuelles privates Netzwerk** zeigt das Datum. In der Tailscale-Admin-Konsole können Sie den Schlüsselablauf für die Drohne deaktivieren, damit sie nicht mitten in einem Projekt herausfällt.

## Prüfung 4: Die Drohne braucht zuerst Internet

Das VPN läuft über die eigene Internetverbindung der Drohne. Hat das Modem kein Internet, zeigt das VPN als getrennt oder bekommt nie eine Adresse. Beheben Sie zuerst die Verbindung: [Modem verbunden, aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/).

## Prüfung 5: Erreichbar, aber keine Daten

Funktioniert `ping <drone-vpn-ip>`:

- **Weboberfläche**: Öffnen Sie `http://<drone-vpn-ip>/`. Auch die Live-Vorschau braucht Port 8889, und der muss über das VPN erreichbar sein.
- **Telemetrie und Video**: Diese werden *von* der Drohne *an* die Adresse gesendet, die unter **Bodenstationen → Ziel-IP oder Host** steht. Es muss die VPN-Adresse des Laptops sein, nicht die der Drohne und nicht die WLAN-Adresse des Laptops. Dann siehe [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/) oder [Kein Video in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/).
- **Langsam, aber funktioniert**: Tailscale zeigt das genutzte **Relais** an. Eine Verbindung über ein Relais funktioniert, bringt aber Verzögerung. Manche Mobilfunknetze erlauben keine direkten Verbindungen. Dann ist ein Relais bei diesem Betreiber vielleicht das Beste, was geht.

## Immer noch nicht erreichbar?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **VPN-Manager** und an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** schicken, zusammen mit der Ausgabe von `zerotier-cli listnetworks` oder `tailscale status` von Drohne und Laptop.

Siehe auch: [VPN-Einstellungen](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/) · [Fleet-Manager-Netzwerk](https://docs.uavmatrix.com/de/fleet-manager/network/)

Source: https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/
