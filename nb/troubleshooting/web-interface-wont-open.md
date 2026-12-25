# Nettgrensesnittet åpnes ikke

> Får du ikke åpnet UAVcast-Pro på enhetens IP-adresse etter installasjonen? Finn riktig adresse, sjekk tjenesten uavcast-web, serverporten og port 80.

Installasjonsprogrammet ble ferdig, men `http://<device-ip>/` får tidsavbrudd, forbindelsen avvises, eller siden viser et annet programs side.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Tidsavbrudd, eller siden laster aldri | Feil adresse, eller du er på et annet nettverk | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/#check-1) |
| Forbindelsen avvises | Webtjenesten kjører ikke | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/#check-2) |
| En annen nettside, for eksempel nginx eller Apache | Noe annet bruker port 80 | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/#check-3) |
| Fungerte før, sluttet etter en endring av innstillinger | Serverporten ble endret | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/#check-4) |
| Laster, men alle sider hopper til App | Ingen aktiv lisens ennå | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/#check-5) |

## Sjekk 1: Bruk riktig adresse

Nettgrensesnittet kjører på **port 80** som standard, så adressen er bare `http://<device-ip>/`.

1. Finn IP-adressen til enheten. Installasjonsprogrammet skriver den ut til slutt. På enheten kan du også kjøre `hostname -I`.
2. På en Raspberry Pi med standard vertsnavn prøver du `http://raspberrypi.local/`.
3. Bruk `http://`, ikke `https://`. Nettgrensesnittet bruker ikke HTTPS.
4. Sjekk at datamaskinen din er på samme nettverk som enheten, eller på samme VPN. Over 4G må du bruke dronens VPN-adresse.

## Sjekk 2: Kjører webtjenesten?

Kjør dette på enheten:

```bash
sudo systemctl status uavcast-web
```

Den skal si **active (running)**. Hvis ikke, start den og les hvorfor den stoppet:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Nettgrensesnittet trenger også bakgrunnstjenestene. Sjekk dem på samme måte: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` og `redis-server`. Hele listen står i [Tjenester og filer](https://docs.uavmatrix.com/nb/reference/services-and-files/).

## Sjekk 3: Port 80 er allerede i bruk

Hvis en annen webserver er installert på enheten, kan den holde på port 80. Finn ut hvem som lytter:

```bash
sudo ss -ltnp | grep ':80 '
```

Stopp og deaktiver den andre serveren (for eksempel `sudo systemctl disable --now nginx`), og start deretter `uavcast-web` på nytt.

## Sjekk 4: Serverporten er endret

**App → Innstillinger → Serverport** flytter nettgrensesnittet til en annen port, og adressen blir `http://<device-ip>:<port>/`. Hvis du ikke husker porten, les den av på enheten:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Sjekk 5: Alle sider går til App

Det er forventet til en lisens er aktiv på enheten. Aktiver den under **App → Lisensbehandler**. Hvis det mislykkes, se [Lisensen aktiveres ikke](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/).

## Sjekk 6: Installasjonen ble ikke fullført

Hvis `uavcast-web` ikke finnes (`Unit uavcast-web.service could not be found`), stoppet installasjonen tidlig. Se [Installasjonen feiler](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/).

## Fortsatt uten hell?

Send utdata fra `systemctl status uavcast-web` og `journalctl -u uavcast-web --since yesterday`, pluss `/opt/uavcast-pro/installer.log`, til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Se også: [Installer UAVcast-Pro](https://docs.uavmatrix.com/nb/get-started/installation/) · [Appinnstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/
