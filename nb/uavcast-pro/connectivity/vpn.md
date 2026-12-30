# VPN

> Legg dronen og bakkestasjonen på ett privat nettverk med ditt eget Tailscale- eller ZeroTier-nettverk, slik at telemetri og video fungerer over 4G/LTE.

Over 4G/LTE får dronen en adresse fra mobiloperatøren som bakkestasjonen ikke kan nå. Et VPN løser det: dronen og bakkestasjonen blir med i samme private nettverk og får faste adresser der, uansett hvor de er og hvilket nettverk de bruker. Åpne **Virtuelt privat nettverk** i sidepanelet.

UAVcast-Pro kobler dronen til ditt eget **Tailscale**-tailnet eller **ZeroTier**-nettverk. Velg det du allerede bruker, eller det som er enklest å sette opp for teamet ditt.

![Siden Virtuelt privat nettverk med VPN aktivert, Tailscale valgt og VPN-informasjon som viser Ikke tilkoblet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelt privat nettverk med Tailscale valgt på en drone som ikke er logget inn ennå.*

> **Fleet Manager kjører ikke lenger sin egen VPN**
>
> Fleet Manager viser dronene dine på det live kartet og styrer dem over hver drones egen krypterte forbindelse, uten at det er noe VPN å sette opp. Et VPN på denne siden er bare til for å sende telemetri og video direkte til en bakkestasjon, for eksempel QGroundControl eller Mission Planner. For å fly en paret drone fra en bakkestasjon, se [Koble en bakkestasjon til Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

## Hvilken bør jeg bruke?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Konto | Din egen Tailscale-konto | Ditt eget ZeroTier-nettverk (selvadministrert) |
| Oppsett på dronen | Logg inn med en nettleserlenke eller en autentiseringsnøkkel | Lim inn en nettverks-ID |
| Bakkestasjoner | Bli med i tailnettet ditt | Bli med i nettverket ditt |
| Passer best for | Team som allerede bruker Tailscale | Team som allerede bruker ZeroTier |

Dronen kan være på ett VPN om gangen via denne siden.

> **UAVnet fases ut**
>
> UAVnet, UAVmatrix sin hostede ZeroTier-kontroller på uavnet.uavmatrix.com, avvikles. Hvis dronene dine bruker et UAVnet-nettverk, flytt dem til ditt eget Tailscale- eller ZeroTier-nettverk. Knappen **Åpne UAVNet-kontrolleren** på denne siden åpner UAVnet.

## Tailscale

UAVcast-Pro installerer Tailscale. Velg hvordan dronen logger inn på en av de to fanene.

**Web-innlogging**

1. Sett **Aktiver VPN** til **Ja** og velg **Tailscale** under **Tjenester**.
2. Under **Web-innlogging** velger du **Lag innloggings-URL** og deretter **Autentiser denne enheten**.
3. Logg inn på Tailscale i den nye fanen og godkjenn enheten.
4. Tilbake i UAVcast-Pro endres statusen til **Tilkoblet**, og den viser **IPv4-adresse**, **Vertsnavn** og **tailnet**.

**Autentiseringsnøkkel**

1. I [Tailscale-administrasjonskonsollen](https://login.tailscale.com/admin/settings/keys) lager du en autentiseringsnøkkel. Gjør den forhåndsgodkjent, og gjenbrukbar hvis du setter opp flere droner.
2. I UAVcast-Pro velger du **Tailscale**, åpner **Autentiseringsnøkkel**, limer inn nøkkelen (`tskey-auth-…`) og setter eventuelt **Vertsnavn (valgfritt)**.
3. Velg **Koble til med autentiseringsnøkkel**.

Bruk dette for droner der du ikke har en nettleser for hånden, eller når du setter opp mange droner på samme måte.

Installer Tailscale på bakkestasjonen, logg inn på samme tailnet, og bruk Tailscale-IP-en (`100.x.y.z`) som mål under **Ground Control Stations**.

Når den er tilkoblet, tar **Slå av grensesnitt** Tailscale-grensesnittet ned uten å logge ut, **Slå på grensesnitt** bringer det tilbake, og **Logg ut** fjerner enheten fra tailnettet.

## ZeroTier

Bruk dette hvis du kjører ditt eget ZeroTier-nettverk, for eksempel i ZeroTier Central eller på en egen kontroller.

### Koble til dronen

1. I UAVcast-Pro går du til **Virtuelt privat nettverk**.
2. Sett **Aktiver VPN** til **Ja**.
3. Under **Tjenester** velger du **ZeroTier**.
4. Lim den 16 tegn lange nettverks-ID-en din inn i **Nettverks-ID** og velg **Bli med i nettverk**.
5. Godkjenn dronen i ZeroTier-kontrolleren din hvis nettverket er privat. Panelet **ZeroTier-nettverk** viser deretter **Tilkoblet** og **Enhets-IP**.

**ACCESS_DENIED** betyr at medlemmet ikke er godkjent ennå.

### Koble til bakkestasjonen

1. Installer [ZeroTier One](https://www.zerotier.com/download/) på bakkestasjonens datamaskin.
2. Bli med i samme nettverks-ID: på Windows og macOS fra ZeroTier-ikonet i systemstatusfeltet eller menylinjen (**Join New Network**); på Linux med `sudo zerotier-cli join <network-id>`.
3. Godkjenn den i kontrolleren og noter IP-adressen den får.

Under [Ground Control Stations](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) setter du **Mål-IP eller vert** til bakkestasjonens ZeroTier-IP. Telemetri og video går nå gjennom VPN-et.

> **Bytte mellom Wi-Fi og 4G**
>
> ZeroTier og Tailscale følger det beste tilgjengelige nettverket. Du kan starte på Wi-Fi på flyfeltet, og forbindelsen går over til modemet når Wi-Fi blir utenfor rekkevidde, uten at noen adresse endres.

## Oversikt over innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver VPN** | **Nei** | **Ja**, **Nei** |  |
| **Tjenester** | **ZeroTier** | **ZeroTier**, **Tailscale** | Deaktivert til VPN er aktivert. |
| **Nettverks-ID** (ZeroTier) | tom | 16 tegn lang ZeroTier-nettverks-ID | Fra din egen ZeroTier-kontroller. |
| **Autentiseringsnøkkel** (Tailscale) | tom | `tskey-auth-…` |  |
| **Vertsnavn (valgfritt)** (Tailscale) | systemets vertsnavn | tekst | Navnet som vises i Tailscale-administrasjonskonsollen. |

## Feilsøking

| Symptom | Sjekk |
| --- | --- |
| ZeroTier viser **ACCESS_DENIED** | Godkjenn medlemmet i ZeroTier-kontrolleren din. |
| Tilkoblet, men ingen telemetri i bakkestasjonen | Målet bruker fortsatt LAN-IP-en. Bruk bakkestasjonens VPN-IP, og tillat UDP 14550 og 5600 i brannmuren. |
| *Ingen VPN-informasjon tilgjengelig* | VPN er deaktivert, eller tjenesten kjører ikke. Sjekk **Aktiver VPN** og **Handlingslogger**. |
| Tailscale-webinnlogging viser *No Authentication URL* | Bruk fanen **Autentiseringsnøkkel** i stedet. |

Grensesnittene vises på [Nettverk](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/networks/)-siden som `zt…` (ZeroTier) eller `tailscale0`, merket **VPN**.

Fortsatt fast? Se [VPN tilkoblet, men dronen kan ikke nås](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/
