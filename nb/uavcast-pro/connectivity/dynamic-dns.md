# Dynamisk DNS

> Hold et vertsnavn pekt mot dronens skiftende offentlige IP-adresse med dynamisk DNS i UAVcast-Pro (No-IP, DynDNS, DuckDNS eller en generisk URL), og når et VPN er det bedre valget.

Dynamisk DNS holder et vertsnavn, for eksempel `mydrone.ddns.net`, pekt mot dronens nåværende offentlige IP-adresse. UAVcast-Pro sjekker den offentlige IP-en hvert 5. minutt og oppdaterer DNS-leverandøren din når den endrer seg. Åpne **Dynamisk DNS** i sidepanelet.

> **Mobilforbindelser trenger oftest VPN i stedet**
>
> Dynamisk DNS hjelper bare hvis dronens offentlige IP-adresse kan ta imot innkommende forbindelser. Mobiloperatører plasserer som regel SIM-kort bak carrier-grade NAT, så den offentlige IP-en tilhører operatøren, ikke dronen. Bruk et [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/) med mindre SIM-kortet ditt har en offentlig IP-adresse (ofte kalt «statisk» eller «M2M»).

Dynamisk DNS endrer ikke hvor UAVcast-Pro sender telemetri og video: det går alltid til IP-adressene under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/). Funksjonen er for å nå dronens webgrensesnitt eller SSH utenfra.

## Sett det opp

1. Opprett et vertsnavn hos DNS-leverandøren din (No-IP, DynDNS eller DuckDNS).
2. I UAVcast-Pro går du til **Dynamisk DNS**. Sett **Aktiver dynamisk DNS?** til **Ja**.
3. Velg **DNS-system**.
4. Skriv inn brukernavnet ditt for kontoen (feltet heter **Konfigurasjon for dynamisk DNS**), **Passord** og vertsnavnet i **Alias**. For DuckDNS legger du tokenet ditt i brukernavnfeltet og skriver hva som helst i **Passord** (skjemaet krever det, men DuckDNS ignorerer det). Feltene lagres når du forlater dem.
5. Velg **Koble til** for å starte oppdateringsprogrammet. Det sender den nåværende IP-en med én gang og sjekker deretter hvert 5. minutt. **Koble fra** stopper det.

![Dynamisk DNS-behandler med Aktiver dynamisk DNS satt til Nei, tomme felt for brukernavn, passord og alias, og DNS-system noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dynamisk DNS-behandler før den er aktivert.*

## Oversikt over innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver dynamisk DNS?** | **Nei** | **Ja**, **Nei** |  |
| **DNS-system** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **generisk** |  |
| **DNS-URL** | tom | oppdateringsadresse | Bare for **generisk**. Leverandørens DynDNS-kompatible oppdateringsadresse. |
| **Konfigurasjon for dynamisk DNS** (brukernavn) | tom |  | Brukernavnet til DNS-kontoen din, eller tokenet for DuckDNS. Grensesnittet har en merkelig etikett på dette feltet; det er brukernavnet. |
| **Passord** | tom |  | Passordet til DNS-kontoen din. Kreves av skjemaet; ignoreres for DuckDNS. |
| **Alias** | tom | vertsnavn | Vertsnavnet som skal oppdateres, for eksempel `mydrone.ddns.net`. |
| Oppdateringsintervall | 5 minutter | fast |  |

Raden **Dynamisk DNS** på [dashbordet](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/) viser om oppdateringsprogrammet kjører. **Handlingslogger** viser hver oppdatering og svaret fra leverandøren.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/dynamic-dns/
