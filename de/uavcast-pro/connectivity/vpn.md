# VPN

> Bringen Sie Drohne und Bodenstation in ein gemeinsames privates Netz, mit dem Fleet-Manager-VPN oder Ihrem eigenen Tailscale- oder ZeroTier-Netz, damit Telemetrie und Video über 4G/LTE funktionieren.

Über 4G/LTE bekommt Ihre Drohne vom Mobilfunkbetreiber eine Adresse, die Ihre Bodenstation nicht erreicht. Ein VPN löst das: Drohne und Bodenstation treten demselben privaten Netz bei und erhalten darin feste Adressen, egal wo sie sich befinden und welches Netz sie nutzen. Öffnen Sie in der Seitenleiste **Virtuelles privates Netzwerk**.

Am schnellsten geht es mit dem **Fleet-Manager-VPN**, das in Ihrer UAVcast-Pro-Lizenz enthalten ist. Betreiben Sie bereits ein eigenes Tailscale-Tailnet oder ein ZeroTier-Netz, kann UAVcast-Pro stattdessen diesem beitreten.

![Seite Virtuelles privates Netzwerk mit aktiviertem VPN, ausgewähltem Tailscale, dem Reiter Fleet Manager und VPN-Informationen mit Nicht verbunden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelles privates Netzwerk mit ausgewähltem Tailscale auf einer Drohne, die noch nicht gekoppelt oder angemeldet ist.*

## Welches sollte ich nehmen?

|  | Fleet-Manager-VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Konto | Ihre Organisation in Fleet Manager (in Ihrer Lizenz enthalten) | Ihr eigenes Tailscale-Konto | Ihr eigenes ZeroTier-Netz (selbst verwaltet) |
| Einrichtung auf der Drohne | Ein Klick bei oder nach der Kopplung | Anmelden über einen Browserlink oder einen Auth-Key | Netzwerk-ID einfügen |
| Bodenstationen | Hinzugefügt auf der Seite **Netzwerk** in Fleet Manager, Streams über Stream-Bindings eingerichtet | Ihrem Tailnet beitreten | Ihrem Netz beitreten |
| Geeignet für | Die meisten Betreiber und jede Flotte | Teams, die Tailscale bereits nutzen | Teams, die ZeroTier bereits nutzen |

Die Drohne kann über diese Seite jeweils nur in einem VPN sein.

> **UAVnet wird eingestellt**
>
> UAVnet, der gehostete ZeroTier-Controller von UAVmatrix unter uavnet.uavmatrix.com, wird zugunsten von Fleet Manager eingestellt. Nutzen Ihre Drohnen ein UAVnet-Netz, wechseln Sie sie auf das Fleet-Manager-VPN. Die Schaltfläche **UAVNet-Controller öffnen** auf dieser Seite öffnet UAVnet.

## Fleet-Manager-VPN

Das Fleet-Manager-VPN ist das private Netz Ihrer Organisation. Fleet Manager betreibt es über den Tailscale-Client. Sie brauchen kein Tailscale-Konto.

1. Öffnen Sie in Fleet Manager die Seite **Netzwerk** und wählen Sie **VPN-Netzwerk aktivieren**, falls es noch nicht aktiv ist. Siehe [Netzwerk und VPN](https://docs.uavmatrix.com/de/fleet-manager/network/).
2. [Koppeln Sie die Drohne](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/) und lassen Sie **VPN für dieses UAV aktivieren** im Kopplungsassistenten angehakt. Eine bereits gekoppelte Drohne tritt über den Reiter **Fleet Manager** auf dieser Seite bei (siehe unten) oder mit **An Drohne senden** auf der Seite **Netzwerk** in Fleet Manager.
3. Nehmen Sie jede Bodenstation über die Seite **Netzwerk** in Fleet Manager ins Netz auf: [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).
4. Senden Sie Streams mit einem [Stream-Binding](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/) dorthin. Fleet Manager trägt das Ziel für Sie auf der Seite [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) der Drohne ein.

Eine Schritt-für-Schritt-Anleitung für den Flug über 4G finden Sie unter [Flug außerhalb der Sichtweite über 4G](https://docs.uavmatrix.com/de/guides/bvlos-4g/).

## Tailscale

Verwenden Sie das für Ihr eigenes Tailnet oder für das Fleet-Manager-VPN auf einer bereits gekoppelten Drohne. UAVcast-Pro installiert Tailscale. Wählen Sie auf einem der drei Reiter, wie sich die Drohne anmeldet.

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

**Fleet Manager**

Ist die Drohne [mit Fleet Manager gekoppelt](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/) und hat Ihre Organisation das VPN aktiviert, wählen Sie **Mit dem VPN von Fleet Manager verbinden**. Die Verbindung kann bis zu 30 Sekunden dauern. Der Status zeigt dann **Mit Fleet Manager verbunden**.

Noch nicht gekoppelt? Der Reiter zeigt **Nicht mit Fleet Manager gekoppelt** und verlinkt auf **Zur Kopplung mit Fleet Manager**.

Installieren Sie Tailscale auf der Bodenstation, melden Sie sich im selben Tailnet an und verwenden Sie deren Tailscale-IP (`100.x.y.z`) als Ziel unter Bodenstationen.

Im verbundenen Zustand deaktiviert **Schnittstelle deaktivieren** die Tailscale-Schnittstelle, ohne sich abzumelden. **Schnittstelle aktivieren** schaltet sie wieder ein, und **Abmelden** entfernt das Gerät aus dem Tailnet.

> **Das Fleet-Manager-VPN ersetzt Ihre eigene Tailscale-Anmeldung**
>
> Das Fleet-Manager-VPN läuft auf Tailscale mit dem eigenen Anmeldeserver von Fleet Manager. Die Verbindung damit meldet die Drohne von Ihrem eigenen Tailnet ab. Läuft Ihre SSH-Sitzung über dieses Tailnet, bricht sie ab. Führen Sie das aus dem lokalen Netz aus.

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

Setzen Sie auf [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) **Ziel-IP oder Host** auf die **ZeroTier**-IP der Bodenstation. Telemetrie und Video laufen jetzt über das VPN.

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
