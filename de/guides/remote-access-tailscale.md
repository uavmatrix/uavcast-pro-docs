# Fernzugriff mit Tailscale

> Erreichen Sie die Drohne über LTE mit Tailscale und UAVcast-Pro, ohne Portweiterleitung: Anmeldung per URL oder Auth-Key, Laptop als GCS hinzufügen, Schlüsselablauf abschalten.

Tailscale ist ein VPN auf Basis von WireGuard. Nutzt Ihr Team es schon, ist es der schnellste Weg, über 4G auf eine Drohne zuzugreifen: Drohne und Laptop treten demselben Tailnet bei und sprechen über ihre `100.x.y.z`-Adressen miteinander.

Sie haben kein Tailnet? Das VPN von Fleet Manager, das in Ihrer Lizenz enthalten ist, leistet dasselbe ohne Tailscale-Konto: siehe [Außerhalb der Sichtweite über 4G fliegen](https://docs.uavmatrix.com/de/guides/bvlos-4g/) und [Flotte einrichten](https://docs.uavmatrix.com/de/guides/fleet-onboarding/).

**Sie brauchen:** UAVcast-Pro mit Internetzugang auf der Drohne (WLAN oder Modem), ein Tailscale-Konto und den Tailscale-Client auf Ihrem Laptop.

## 1. Die Drohne bei Tailscale anmelden

1. Öffnen Sie in UAVcast-Pro **Virtuelles privates Netzwerk**.

2. Stellen Sie **VPN aktivieren** auf **Ja** und **Dienste** auf **Tailscale**.

3. Wählen Sie, wie die Anmeldung erfolgen soll:

   - **Web-Anmeldung**: Drücken Sie **Anmelde-URL erzeugen**, dann **Dieses Gerät authentifizieren** und melden Sie sich auf der sich öffnenden Seite mit Ihrem Tailscale-Konto an.
   - **Auth Key**: Erzeugen Sie in der Tailscale-Admin-Konsole einen Auth-Key, fügen Sie ihn unter **Auth Key** ein, setzen Sie bei Bedarf **Hostname (optional)** und drücken Sie **Mit Auth-Key verbinden**. Nutzen Sie das, wenn Sie Drohnen für andere einrichten oder viele auf einmal.

4. Warten Sie auf **Verbunden**. Notieren Sie die **IPv4-Adresse** (100.x.y.z).

![Seite Virtuelles privates Netzwerk mit VPN aktivieren auf Ja, Dienste auf Tailscale, den Reitern Fleet Manager, Web-Anmeldung und Auth Key sowie VPN-Informationen mit Nicht verbunden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelles privates Netzwerk mit Dienste auf Tailscale, bevor sich die Drohne angemeldet hat (Nicht verbunden). Nach der Anmeldung zeigen die VPN-Informationen die Verbindungsdetails.*

> **Schlüsselablauf für Drohnen abschalten**
>
> Tailscale-Gerätschlüssel laufen ab. Eine Drohne mit abgelaufenem Schlüssel fällt aus dem Tailnet, bis jemand sie erneut anmeldet. Das Feld **Läuft ab** zeigt, wann es so weit ist. Schalten Sie in der Tailscale-Admin-Konsole den Schlüsselablauf für alle Drohnen ab, die Sie einsetzen.

## 2. Den Laptop ins selbe Tailnet bringen

Installieren Sie Tailscale auf dem Laptop und melden Sie sich mit demselben Konto oder Tailnet an. Führen Sie `tailscale status` aus: Die Drohne muss in der Liste stehen. Dann:

```bash
ping <drone tailscale ip>
```

Öffnen Sie die Weboberfläche der Drohne unter `http://<drone tailscale ip>/`.

## 3. Telemetrie und Video an den Laptop senden

1. Gehen Sie in UAVcast-Pro zu **Bodenstationen** und drücken Sie **Ziel hinzufügen**.
2. Tragen Sie unter **Ziel-IP oder Host** die IPv4-Adresse des **Laptops** im Tailscale-Netz ein (führen Sie `tailscale ip -4` auf dem Laptop aus).
3. Schalten Sie **Telemetrie aktivieren** und **Video aktivieren** ein.
4. Erlauben Sie eingehendes UDP 14550 und 5600 in der Firewall des Laptops. Windows behandelt den Tailscale-Adapter oft als öffentliches Netzwerk.

Öffnen Sie QGroundControl oder Mission Planner. Die Telemetrie kommt über UDP 14550 an, das Video über UDP 5600.

## 4. Die Verbindungsqualität prüfen

Das Feld **Relais** auf der Seite **Virtuelles privates Netzwerk** zeigt, ob der Datenverkehr über ein Tailscale-Relais läuft. Ein Pfad über ein Relais funktioniert, fügt aber Verzögerung hinzu. Manche Mobilfunkanbieter erlauben keine direkten Verbindungen, testen Sie deshalb mit dem Anbieter, mit dem Sie fliegen.

## Fehlerbehebung

- Die Drohne lässt sich nicht pingen: [VPN verbunden, aber Drohne nicht erreichbar](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/)
- Ping funktioniert, keine Telemetrie: [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/)
- Wird die Drohne später mit Fleet Manager gekoppelt und wählen Sie **Bestehendes VPN durch das Fleet Manager Netzwerk ersetzen**, verlässt sie Ihr Tailnet und tritt dem Netzwerk der Organisation bei.

Source: https://docs.uavmatrix.com/de/guides/remote-access-tailscale/
