# VPN

> Bringen Sie Drohne und Bodenstation in ein gemeinsames privates Netz, mit Ihrem eigenen Tailscale- oder ZeroTier-Netz, damit Telemetrie und Video über 4G/LTE funktionieren.

Über 4G/LTE bekommt Ihre Drohne vom Mobilfunkbetreiber eine Adresse, die Ihre Bodenstation nicht erreicht. Ein VPN löst das: Drohne und Bodenstation treten demselben privaten Netz bei und erhalten darin feste Adressen, egal wo sie sich befinden und welches Netz sie nutzen. Öffnen Sie in der Seitenleiste **Virtuelles privates Netzwerk**.

UAVcast-Pro bringt die Drohne in Ihr eigenes **Tailscale**-Tailnet oder Ihr **ZeroTier**-Netz. Wählen Sie das, das Sie bereits nutzen, oder das, das sich für Ihr Team am einfachsten einrichten lässt.

![Seite Virtuelles privates Netzwerk mit aktiviertem VPN, ausgewähltem Tailscale und VPN-Informationen mit Nicht verbunden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelles privates Netzwerk mit ausgewähltem Tailscale auf einer Drohne, die noch nicht angemeldet ist.*

> **Fleet Manager betreibt kein eigenes VPN mehr**
>
> Fleet Manager zeigt Ihre Drohnen auf der Live-Karte und steuert sie über die eigene verschlüsselte Verbindung jeder Drohne, ohne dass ein VPN eingerichtet werden muss. Ein VPN auf dieser Seite dient nur dazu, Telemetrie und Video direkt an eine Bodenstation wie QGroundControl oder Mission Planner zu senden. Um eine gekoppelte Drohne von einer Bodenstation aus zu fliegen, siehe [Bodenstation mit Fleet Manager verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

## Welches sollte ich nehmen?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Konto | Ihr eigenes Tailscale-Konto | Ihr eigenes ZeroTier-Netz (selbst verwaltet) |
| Einrichtung auf der Drohne | Anmelden über einen Browserlink oder einen Auth-Key | Netzwerk-ID einfügen |
| Bodenstationen | Ihrem Tailnet beitreten | Ihrem Netz beitreten |
| Geeignet für | Teams, die Tailscale bereits nutzen | Teams, die ZeroTier bereits nutzen |

Die Drohne kann über diese Seite jeweils nur in einem VPN sein.

> **UAVnet wird eingestellt**
>
> UAVnet, der gehostete ZeroTier-Controller von UAVmatrix unter uavnet.uavmatrix.com, wird eingestellt. Nutzen Ihre Drohnen ein UAVnet-Netz, wechseln Sie sie auf Ihr eigenes Tailscale- oder ZeroTier-Netz. Die Schaltfläche **UAVNet-Controller öffnen** auf dieser Seite öffnet UAVnet.

## Tailscale

UAVcast-Pro installiert Tailscale. Wählen Sie auf einem der beiden Reiter, wie sich die Drohne anmeldet.

**Web-Anmeldung**

1. Stellen Sie **VPN aktivieren** auf **Ja** und wählen Sie unter **Dienste** **Tailscale**.
2. Wählen Sie unter **Web-Anmeldung** **Anmelde-URL erzeugen** und danach **Dieses Gerät authentifizieren**.
3. Melden Sie sich im neuen Tab bei Tailscale an und bestätigen Sie das Gerät.
4. Zurück in UAVcast-Pro wechselt der Status zu **Verbunden** und zeigt die **IPv4-Adresse**, den **Hostnamen** und das **Tailnet**.

**Auth-Key**

1. Erzeugen Sie in der [Tailscale-Admin-Konsole](https://login.tailscale.com/admin/settings/keys) einen Auth-Key. Machen Sie ihn vorab genehmigt und wiederverwendbar, wenn Sie mehrere Drohnen einrichten.
2. Wählen Sie in UAVcast-Pro **Tailscale**, öffnen Sie **Auth-Key**, fügen Sie den Schlüssel ein (`tskey-auth-…`) und legen Sie optional den **Hostname (optional)** fest.
3. Wählen Sie **Mit Auth-Key verbinden**.

Nutzen Sie das, wenn kein Browser zur Hand ist, oder wenn Sie viele Drohnen gleich einrichten wollen.

Installieren Sie Tailscale auf der Bodenstation, melden Sie sich im selben Tailnet an und verwenden Sie deren Tailscale-IP (`100.x.y.z`) als Ziel unter **Ground Control Stations**.

Im verbundenen Zustand deaktiviert **Schnittstelle deaktivieren** die Tailscale-Schnittstelle, ohne sich abzumelden. **Schnittstelle aktivieren** schaltet sie wieder ein, und **Abmelden** entfernt das Gerät aus dem Tailnet.

## ZeroTier

Nutzen Sie das, wenn Sie ein eigenes ZeroTier-Netz betreiben, zum Beispiel in ZeroTier Central oder auf einem eigenen Controller.

### Drohne dem Netz beitreten

1. Öffnen Sie in UAVcast-Pro **Virtuelles privates Netzwerk**.
2. Stellen Sie **VPN aktivieren** auf **Ja**.
3. Wählen Sie unter **Dienste** **ZeroTier**.
4. Fügen Sie Ihre 16-stellige Netzwerk-ID in **Netzwerk-ID** ein und wählen Sie **Netzwerk beitreten**.
5. Autorisieren Sie die Drohne in Ihrem ZeroTier-Controller, wenn das Netz privat ist. Der Bereich **ZeroTier-Netzwerk** zeigt dann **Verbunden** und die **Geräte-IP**.

**ZUGRIFF VERWEIGERT** bedeutet, dass das Mitglied noch nicht autorisiert ist.

### Bodenstation beitreten

1. Installieren Sie [ZeroTier One](https://www.zerotier.com/download/) auf dem Computer der Bodenstation.
2. Treten Sie derselben Netzwerk-ID bei: unter Windows und macOS über das ZeroTier-Symbol im Infobereich bzw. in der Menüleiste (**Join New Network**); unter Linux mit `sudo zerotier-cli join <network-id>`.
3. Autorisieren Sie es in Ihrem Controller und notieren Sie die IP-Adresse, die es erhält.

Setzen Sie unter [Ground Control Stations](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) **Ziel-IP oder Host** auf die **ZeroTier**-IP der Bodenstation. Telemetrie und Video laufen jetzt über das VPN.

> **Zwischen WLAN und 4G wechseln**
>
> ZeroTier und Tailscale folgen dem besten verfügbaren Netz. Sie können am Startplatz im WLAN starten, und die Verbindung wechselt zum Modem, sobald das WLAN außer Reichweite ist, ohne dass sich eine Adresse ändert.

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweise |
| --- | --- | --- | --- |
| **VPN aktivieren** | **Nein** | **Ja**, **Nein** |  |
| **Dienste** | **ZeroTier** | **ZeroTier**, **Tailscale** | Deaktiviert, bis das VPN aktiviert ist. |
| **Netzwerk-ID** (ZeroTier) | leer | 16-stellige ZeroTier-Netzwerk-ID | Aus Ihrem eigenen ZeroTier-Controller. |
| **Auth-Key** (Tailscale) | leer | `tskey-auth-…` |  |
| **Hostname (optional)** (Tailscale) | Systemhostname | Text | Name, der in der Tailscale-Admin-Konsole angezeigt wird. |

## Fehlerbehebung

| Symptom | Prüfen |
| --- | --- |
| ZeroTier zeigt **ZUGRIFF VERWEIGERT** | Autorisieren Sie das Mitglied in Ihrem ZeroTier-Controller. |
| Verbunden, aber keine Telemetrie an der Bodenstation | Das Ziel nutzt noch die LAN-IP. Verwenden Sie die VPN-IP der Bodenstation und erlauben Sie UDP 14550 und 5600 in deren Firewall. |
| *Keine VPN-Informationen verfügbar* | VPN ist deaktiviert oder der Dienst läuft nicht. Prüfen Sie **VPN aktivieren** und die **Aktionsprotokolle**. |
| Tailscale-Web-Anmeldung zeigt *Keine Authentifizierungs-URL* | Nutzen Sie stattdessen den Reiter **Auth-Key**. |

Die Schnittstellen erscheinen auf der Seite [Netzwerke](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/networks/) als `zt…` (ZeroTier) oder `tailscale0`, markiert mit **VPN**.

Noch nicht weiter? Siehe [VPN verbunden, aber die Drohne ist nicht erreichbar](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/
