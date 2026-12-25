# Webbgränssnittet öppnas inte

> Kan inte öppna UAVcast-Pro på http://enhetens-ip efter installationen? Hitta rätt adress, kontrollera tjänsten uavcast-web, serverporten och port 80.

Installationsprogrammet blev klart, men `http://<device-ip>/` får tidsgräns, nekar anslutningen eller visar ett annat programs sida.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Tidsgräns, eller sidan laddas aldrig | Fel adress, eller din dator är på ett annat nätverk | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/#check-1) |
| Anslutningen nekas | Webbtjänsten körs inte | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/#check-2) |
| En annan webbsida, till exempel nginx eller Apache | Något annat använder port 80 | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/#check-3) |
| Fungerade förut, slutade efter en ändring av inställningarna | Serverporten har ändrats | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/#check-4) |
| Laddas, men varje sida hoppar till Applikation | Ingen aktiv licens ännu | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/#check-5) |

## Använd rätt adress

Webbgränssnittet körs på **port 80** som standard, så adressen är bara `http://<device-ip>/`.

1. Hitta enhetens IP-adress. Installationsprogrammet skriver ut den i slutet. På enheten kan du också köra `hostname -I`.
2. På en Raspberry Pi med standardvärdnamnet prövar du `http://raspberrypi.local/`.
3. Använd `http://`, inte `https://`. Webbgränssnittet erbjuder inte HTTPS.
4. Kontrollera att din dator är på samma nätverk som enheten, eller på samma VPN. Över 4G måste du använda drönarens VPN-adress.

## Körs webbtjänsten?

Kör följande på enheten:

```bash
sudo systemctl status uavcast-web
```

Det ska stå **active (running)**. Om inte, starta den och läs varför den stannade:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Webbgränssnittet behöver också bakgrundstjänsterna. Kontrollera dem på samma sätt: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` och `redis-server`. Hela listan finns i [Tjänster och filer](https://docs.uavmatrix.com/sv/reference/services-and-files/).

## Port 80 används redan

Om en annan webbserver är installerad på enheten kan den använda port 80. Ta reda på vem som lyssnar:

```bash
sudo ss -ltnp | grep ':80 '
```

Stoppa och inaktivera den andra servern (`sudo systemctl disable --now nginx` till exempel) och starta sedan om `uavcast-web`.

## Serverporten har ändrats

**Applikation → Inställningar → Serverport** flyttar webbgränssnittet till en annan port, och adressen blir `http://<device-ip>:<port>/`. Om du inte minns porten läser du den på enheten:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Alla sidor går till Applikation

Det är väntat tills en licens är aktiv på enheten. Aktivera den under **Applikation → Licenshantering**. Om det misslyckas, se [Licensen aktiveras inte](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/).

## Installationsprogrammet blev inte klart

Om `uavcast-web` inte finns (`Unit uavcast-web.service could not be found`) avbröts installationen tidigt. Se [Installationen misslyckas](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/).

## Fortfarande inget resultat?

Skicka utdatan från `systemctl status uavcast-web` och `journalctl -u uavcast-web --since yesterday`, samt `/opt/uavcast-pro/installer.log`, till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relaterat: [Installera UAVcast-Pro](https://docs.uavmatrix.com/sv/get-started/installation/) · [Applikationsinställningar](https://docs.uavmatrix.com/sv/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/
