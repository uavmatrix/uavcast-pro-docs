# Dynamisk DNS

> Hold et værtsnavn pegende på dronens skiftende offentlige IP med dynamisk DNS i UAVcast-Pro (No-IP, DynDNS, DuckDNS eller en generisk URL), og hvornår en VPN er det bedre valg.

Dynamisk DNS holder et værtsnavn, for eksempel `mydrone.ddns.net`, pegende på dronens aktuelle offentlige IP-adresse. UAVcast-Pro tjekker den offentlige IP hvert 5. minut og opdaterer din DNS-udbyder, når den ændrer sig. Åbn **Dynamisk DNS** i sidepanelet.

> **De fleste mobilforbindelser kræver en VPN i stedet**
>
> Dynamisk DNS hjælper kun, hvis dronens offentlige IP kan modtage indgående forbindelser. De fleste mobiloperatører sætter SIM-kort bag carrier-grade NAT, så den offentlige IP tilhører operatøren og ikke din drone. Brug en [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/), medmindre dit SIM har en offentlig IP-adresse (ofte kaldet “statisk” eller “M2M”).

Dynamisk DNS ændrer ikke, hvor UAVcast-Pro sender telemetri og video: Det går altid til IP-adresserne på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/). Funktionen er til at nå dronens webgrænseflade eller SSH udefra.

## Sådan opsætter du det

1. Opret et værtsnavn hos din DNS-udbyder (No-IP, DynDNS eller DuckDNS).
2. I UAVcast-Pro går du til **Dynamisk DNS**. Sæt **Aktivér dynamisk DNS?** til **Ja**.
3. Vælg dit **DNS-system**.
4. Indtast dit kontobrugernavn (feltet er mærket **Konfiguration af dynamisk DNS**), din **Adgangskode** og værtsnavnet i **Alias**. Til DuckDNS skriver du din token i brugernavnsfeltet og en hvilken som helst værdi i **Adgangskode** (formularen kræver det, men DuckDNS ignorerer det). Felterne gemmes, når du forlader dem.
5. Vælg **Forbind** for at starte opdateringsprogrammet. Det sender den aktuelle IP med det samme og tjekker derefter hvert 5. minut. **Afbryd** stopper det.

![Dynamisk DNS-manager med Aktivér dynamisk DNS sat til Nej, tomme felter til brugernavn, adgangskode og alias, og DNS-system noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dynamisk DNS-manager, før den er aktiveret.*

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Bemærkninger |
| --- | --- | --- | --- |
| **Aktivér dynamisk DNS?** | **Nej** | **Ja**, **Nej** |  |
| **DNS-system** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Generisk** |  |
| **DNS-URL** | tom | URL til opdatering | Kun for **Generisk**. Udbyderens DynDNS-kompatible URL til opdatering. |
| **Konfiguration af dynamisk DNS** (brugernavn) | tom |  | Dit DNS-kontobrugernavn, eller din token til DuckDNS. Brugerfladen mærker feltet lidt underligt; det er brugernavnet. |
| **Adgangskode** | tom |  | Adgangskoden til din DNS-konto. Formularen kræver den; DuckDNS ignorerer den. |
| **Alias** | tom | værtsnavn | Værtsnavnet, der skal opdateres, for eksempel `mydrone.ddns.net`. |
| Opdateringsinterval | 5 minutter | fast |  |

Rækken **Dynamisk DNS** på [Dashboard](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/) viser, om opdateringsprogrammet kører. **Handlingslogfiler** viser hver opdatering og udbyderens svar.

Source: https://docs.uavmatrix.com/da/uavcast-pro/connectivity/dynamic-dns/
