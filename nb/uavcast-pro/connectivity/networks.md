# Nettverk

> Se alle nettverksgrensesnitt på dronen og velg om Wi-Fi eller 4G/LTE-modemet skal bære trafikken, slik at forbindelsen holder seg på mobilnett når du flyr utenfor Wi-Fi-rekkevidde.

Nettverkssiden viser alle nettverksgrensesnitt på dronen (Ethernet, Wi-Fi, modem, VPN) og hvilket som er standardruten. Det er også her du velger om Wi-Fi eller mobilmodemet skal foretrekkes når begge er tilkoblet. Åpne **Nettverk** i sidepanelet.

![Nettverkssiden med oppsummeringskort, Nettverksprioritet satt til Auto og tabellen over grensesnitt med eth0 og wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Nettverk med Auto (systemstandard) aktiv og Wi-Fi som standardrute.*

## Velg nettverksprioritet

Når Wi-Fi og modemet begge er tilkoblet, sender Linux trafikken gjennom den med lavest rutemetrikk. **Nettverksprioritet** setter disse metrikkene for deg:

| Alternativ | Bruk det når | Effekt |
| --- | --- | --- |
| **WiFi-prioritet (innendørsmodus)** | På benken eller hjemme, for å spare mobildata. | Wi-Fi-metrikk 100, modem-metrikk 600. |
| **Modemprioritet (utendørsmodus)** | Før hver flyging over mobilnett. | Modem-metrikk 100, Wi-Fi-metrikk 600. |
| **Auto (systemstandard)** | Du vil ikke at UAVcast-Pro skal endre noe. | NetworkManagers egne metrikker. |

> **Bytt til Modemprioritet før avgang**
>
> Hvis dronen tar av med WiFi-prioritet, blir forbindelsen på Wi-Fi til Wi-Fi-signalet forsvinner, og må så gå over til modemet i luften. Det gir et gap i telemetri og video. Velg **Modemprioritet (utendørsmodus)** på bakken.

Endringen gjelder de aktive forbindelsene uten å starte dem på nytt (*Bruker endringene...*).

> **Hvilke forbindelser som endres**
>
> Wi-Fi-metrikken settes på NetworkManager-forbindelsen som heter `preconfigured`, som er navnet Raspberry Pi Imager gir Wi-Fi-nettverket du legger inn under flashing av kortet. Wi-Fi som er satt opp på en annen måte, beholder sin egen metrikk, og Ethernet endres aldri.

## Grensesnittinformasjon

Oppsummeringskortene viser **Aktive grensesnitt**, **Standard gateway** (og grensesnittet den går gjennom) og **Grensesnitt totalt**. **Nettverksgrensesnitt** lister hvert grensesnitt med **Navn**, **IP-adresse**, **Gateway**, **Status** (**Aktiv**, **Inaktiv**, **VPN**), **Hastighet**, **Type** og hvilket som er **Standard**.

Vanlige grensesnittnavn:

| Navn | Hva det er |
| --- | --- |
| `eth0`, `end0` | Kablet Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Tradisjonelt modem |
| `usb0`, `eth1` | HiLink-modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/networks/
