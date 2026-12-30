# Netværk

> Se alle netværksgrænseflader på dronen, og vælg om Wi-Fi eller 4G/LTE-modemmet bærer trafikken, så forbindelsen bliver på mobilnettet, når du flyver uden for Wi-Fi-rækkevidde.

Netværkssiden viser alle netværksgrænseflader på dronen (Ethernet, Wi-Fi, modem, VPN) og hvilken der er standardruten. Det er også her, du vælger, om Wi-Fi eller mobilmodemmet foretrækkes, når begge er forbundet. Åbn **Netværk** i sidepanelet.

![Netværkssiden med oversigtskort, Netværksprioritet sat til Auto, og en tabel over grænseflader med eth0 og wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Netværk med Auto (systemstandard) aktiv og Wi-Fi som standardrute.*

## Vælg netværksprioritet

Når Wi-Fi og modemmet er forbundet, sender Linux trafikken gennem den med den laveste rutemetrik. **Netværksprioritet** sætter metrikkerne for dig:

| Valgmulighed | Brug den, når | Effekt |
| --- | --- | --- |
| **WiFi-prioritet (indendørstilstand)** | På værkstedet eller hjemme, for at spare mobildata. | Wi-Fi-metrik 100, modem-metrik 600. |
| **Modemprioritet (udendørstilstand)** | Før hver flyvning over mobilnettet. | Modem-metrik 100, Wi-Fi-metrik 600. |
| **Auto (systemstandard)** | Du vil ikke have, at UAVcast-Pro ændrer noget. | NetworkManagers egne metrikker. |

> **Skift til Modemprioritet før start**
>
> Hvis dronen letter med WiFi-prioritet, bliver forbindelsen på Wi-Fi, indtil Wi-Fi går tabt, og så skal den skifte til modemmet i luften. Det giver et hul i telemetrien og videoen. Vælg **Modemprioritet (udendørstilstand)** på jorden.

Ændringen træder i kraft for de aktive forbindelser uden at genstarte dem (*Anvender ændringer...*).

> **Hvilke forbindelser der ændres**
>
> Wi-Fi-metrikken sættes på NetworkManager-forbindelsen med navnet `preconfigured`, som Raspberry Pi Imager giver det Wi-Fi, du indtaster, når du skriver imaget. Wi-Fi, der er sat op på anden måde, beholder sin egen metrik, og Ethernet ændres aldrig.

## Oplysninger om grænseflader

Oversigtskortene viser **Aktive interfaces**, **Standard-gateway** (og det interface, den går igennem) og **Interfaces i alt**. **Netværksinterfaces** lister hver grænseflade med **Navn**, **IP-adresse**, **Gateway**, **Status** (**Aktiv**, **Inaktiv**, **VPN**), **Hastighed**, **Type** og hvilken der er **Standard**.

Almindelige grænsefladenavne:

| Navn | Hvad det er |
| --- | --- |
| `eth0`, `end0` | Kabelforbundet Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Traditionelt modem |
| `usb0`, `eth1` | HiLink-modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/da/uavcast-pro/connectivity/networks/
