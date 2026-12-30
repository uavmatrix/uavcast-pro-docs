# Fejlfinding

> Ret manglende video, intet MAVLink-heartbeat, modem- og VPN-problemer, licensfejl og parring i Fleet Manager. Start ved det, du ser, og følg tjekkene.

Start fra symptomet. Hver side nedenfor lister de sandsynlige årsager i den rækkefølge, de typisk opstår i praksis, med nummererede tjek, der bruger de præcise navne fra UAVcast-Pro- og Fleet Manager-grænsefladerne.

> **Tjek dashboardet først**
>
> Åbn **Dashboard** i UAVcast-Pro. Statuskortet opsummerer dronen på én linje (**Alle systemer normale**, eller antallet af problemer og advarsler), og der er en række hver for **Flycontroller**, **Jordstation**, **Mobil**, **VPN**, **RTK-korrektioner**, **Video** og **Strømforsyning**. Den første røde række er normalt det sted, du skal starte.

![UAVcast-Pro-dashboard med statuskortet, der viser 2 problemer: GPS uden fix og VPN ikke forbundet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard → statuskort. Rækker med et problem bliver røde og tælles med i problemmærket, her GPS (ingen fix) og VPN (ikke forbundet).*

## Find dit symptom

| Hvad du ser | Sandsynlig årsag | Gå til |
| --- | --- | --- |
| Telemetrien virker, men videoområdet i QGroundControl eller Mission Planner er sort | **Aktivér video** er slået fra for den jordstation, forkert IP, eller en firewall | [Ingen video i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/) |
| Video fryser, får grå klatter eller er sekunder bagud | Bitrate for høj til forbindelsen, eller nøglebilleder for langt fra hinanden | [Hakkende eller forsinket video](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/) |
| Flycontrollersiden viser **Intet heartbeat**, **Venter på enhed** eller **Finder baudrate** | Kabel, ledningsføring, port eller baudrate | [Intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro viser flycontrolleren som **Forbundet**, og jordstationen venter | Telemetri sendes ikke til jordstationen, eller jordstationen lytter ikke | [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/) |
| **Ingen kameraer tilgængelige** under **Vælg kamera** | CSI-kamerastakken mangler, båndkabel, eller USB-kamera ikke set | [Kamera ikke fundet](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/) |
| **Ugyldig licensnøgle**, **Det maksimale antal aktiveringer er nået** eller **Licensaktiveringen mislykkedes** | Forkert nøgle, ingen ledig enhedsplads, eller intet internet | [Licens aktiveres ikke](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/) |
| Modemmet viser et signal og en operatør, men intet indlæses | APN, netværksprioritet eller SIM-data | [4G-modem tilsluttet, men intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/) |
| Browseren kan ikke nå `http://<device-ip>/` efter installation | Forkert adresse, tjenesten kører ikke, eller porten er ændret | [Webgrænsefladen åbner ikke](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/) |
| Installationsprogrammet stopper med en fejl | 32-bit OS, intet internet, eller lidt diskplads | [Installation fejler](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/) |
| ZeroTier eller Tailscale siger forbundet, men du kan ikke pinge eller åbne dronen | Medlemmet er ikke godkendt, forkert netværk, eller jordstationen er ikke på VPN'et | [VPN forbundet, men kan ikke nå dronen](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP-status er ikke **Streamer korrektioner**, eller fixet når aldrig **RTK fixed** | Caster-indstillinger, GGA, eller en modtager, der ikke kan RTK | [RTK-korrektioner ankommer ikke](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/) |
| **Spændingen er for lav – brug en kraftigere strømforsyning** eller **Nedsat hastighed (varme eller strøm)** | Svag strømforsyning eller kabel, overophedning | [Undervoltage og CPU-throttling](https://docs.uavmatrix.com/da/troubleshooting/undervoltage-and-throttling/) |
| Dronen er **Offline** i Fleet Manager | Dronen har intet internet, MQTT-porten er blokeret, eller ny parring er påkrævet | [Drone offline i Fleet Manager](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/) |
| **Ugyldig parringskode**, **Denne parringskode er udløbet** eller **Licensen ejes ikke af nogen medlemmer i denne organisation** | Koden er tastet forkert eller er for gammel, eller licensen ejes af en person uden for organisationen | [Parringskode ugyldig eller udløbet](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/) |

## Stadig fast?

1. [Indsaml logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/). Downloaden indeholder et `diagnostics.txt`-øjebliksbillede af dine indstillinger og din hardware, så support ikke behøver at spørge efter dem.
2. Send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med din UAVcast-Pro-version, den hardware du bruger, og hvad du allerede har prøvet. Du kan også spørge på [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Korte svar på almindelige spørgsmål finder du i [FAQ'en](https://docs.uavmatrix.com/da/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/da/troubleshooting/
