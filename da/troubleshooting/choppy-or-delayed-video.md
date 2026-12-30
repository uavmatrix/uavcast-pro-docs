# Hakkende, forsinket eller grå video over 4G

> Ret hakkende video, grå klatter og forsinkelse i UAVcast-Pro over LTE eller VPN ved at tilpasse bitrate, opløsning, FPS og Stream-genopretningshastighed til forbindelsen.

Billedet kommer frem, men det hakker, fryser, får grå klodser hen over skærmen eller kører flere sekunder bagud. Næsten altid kræver streamen mere, end forbindelsen kan bære, eller også sender encoderen nøglebilleder for sjældent til at kunne reparere billedet, når pakker går tabt.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Grå eller grønne klatter, som forsvinder efter et sekund eller to | Pakker er tabt, og der er for få nøglebilleder til at reparere billedet | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/#check-2) |
| Jævnt på Wi-Fi, men hakker eller fryser over LTE | Bitrate over det, den mobile uplink kan bære | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/#check-1) |
| Hakker, selv på det lokale netværk | CPU-grænse på dronen, eller jordstationen kan ikke afkode hurtigt nok | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/#check-3) |
| Videoen er flere sekunder bagud i forhold til dronen | Du kigger på browserforhåndsvisningen, eller GCS’en buffer’er videoen | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/#check-4) |

## Tjek 1: Sænk bitrate og opløsning

En mobil uplink er meget langsommere end downloadhastigheden, og den ændrer sig, når dronen flytter sig mellem celler. Start lavt, og skru op i trin.

1. Gå til **Kamera → Kameraindstillinger**.
2. Sæt **Opløsning** til 1280×720 eller lavere.
3. Sæt **Vælg FPS** til 15 eller 20.
4. Flyt skyderen **Bitrate:** til cirka 1000–1500 kbps. `0` betyder auto.
5. Indstillinger gemmes, når du ændrer dem, og kameraet henter dem.
6. Flyv, eller kør, den rute, du har mest brug for. Holder den, så hæv én værdi ad gangen.

![Kortet Kameraindstillinger med Opløsning, Vælg FPS, Bitrate og Stream-genopretningshastighed](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kameraindstillinger: Opløsning, Vælg FPS, Bitrate og Stream-genopretningshastighed er de værdier, du skal finjustere efter forbindelsen.*

> **Hvor meget kan forbindelsen bære?**
>
> **Dashboard → Netværkstrafik** viser den live TX-hastighed for hvert interface. Står modeminterfacet på det samme loft, uanset hvilken bitrate du sætter, er det loft din uplink.

## Tjek 2: Sæt en hurtigere Stream-genopretningshastighed

Grå overlejringer skyldes tabte pakker. Afkoderen kan kun reparere billedet ved næste nøglebillede. **Stream-genopretningshastighed** styrer, hvor ofte nøglebilleder sendes.

1. Find **Stream-genopretningshastighed** under **Kamera → Kameraindstillinger**.
2. Flyt skyderen fra **Auto** mod **Ultrahurtig**. Færre billeder mellem nøglebillederne gør, at billedet repareres hurtigere, men det bruger mere båndbredde. Mod **Båndbreddebesparende** sparer du båndbredde, men billedet genoprettes langsomt. Teksten under skyderen (for eksempel *Egnet til VPN/Wi-Fi*) fortæller, hvad hver position passer til.
3. Gem, og sammenlign. Er forbindelsen meget langsom, så kombinér en hurtigere genopretningshastighed med en lavere bitrate (tjek 1).

På **Auto** sender UAVcast-Pro ét nøglebillede i sekundet (et for hver *FPS*-billeder, eller hvert 30. billede, når FPS står på auto).

## Tjek 3: Se på CPU-belastningen

UAVcast-Pro encoder H.264 i software. På en Raspberry Pi Zero 2 W, eller når to kameraer streamer samtidig, kan CPU'en løbe tør.

1. Åbn **Kamera → Kameraindstillinger**, og kig på kortet **Systembelastning**.
2. Står der **CPU'en er tæt på sin grænse. Sænk opløsningen eller bitraten.**, så gør netop det.
3. Med **Dobbelt stream** slået til sænker du opløsningen eller bitraten for den ene stream, eller slår den anden stream fra.
4. Tjek **Dashboard** for **Nedsat hastighed (varme eller strøm)** under **Strømforsyning**. En CPU med nedsat hastighed encoder langsommere. Se [Undervoltage og CPU-throttling](https://docs.uavmatrix.com/da/troubleshooting/undervoltage-and-throttling/).

## Tjek 4: Vid, hvilken stream du kigger på

Både forhåndsvisningen i browseren (**Live-forhåndsvisning**) og videovinduet på **Flykort** går gennem den indbyggede medieserver, som tilføjer forsinkelse. De er til opsætning, ikke til flyvning. Streamen til din jordstation går direkte over UDP og har meget lavere latens.

Hvis selve jordstationen er forsinket:

- I QGroundControl skal du tjekke, at low-latency-tilstand er slået til i videoindstillingerne.
- I GStreamer-pipelines bruger du `sync=false` på video-sinken, som i [testkommandoen](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-5).
- Over VPN skal du sikre, at ZeroTier eller Tailscale når dronen direkte og ikke via et relæ. Tailscale viser det relæ, der bruges, under **Relæ** på siden **Virtuelt privat netværk**.

## Tjek 5: Tjek mobilsignalet

Gå til **Modem**, og kig på **Signalkvalitet** og **Teknologi** under **Modemoplysninger**. Et svagt signal, eller et fald fra LTE til 3G, afbryder uplinket. Flyt modemmet væk fra flycontrolleren, ESC'erne og strømkablerne, eller brug et modem med eksterne antenner.

## Stadig hakkende?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) (**Kameraserver**, sidste 30 minutter) og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med din kameramodel, opløsning, FPS, bitrate og den type forbindelse, du flyver med.

Relateret: [Kameraindstillinger](https://docs.uavmatrix.com/da/uavcast-pro/camera/) · [Mobilmodem](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/
