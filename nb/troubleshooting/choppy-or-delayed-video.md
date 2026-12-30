# Hakkete, forsinket eller grå video over 4G

> Fiks hakking, grå flekker og forsinkelse i UAVcast-Pro-video over LTE eller VPN ved å tilpasse bitrate, oppløsning, FPS og gjenopprettingshastigheten for strømmen til forbindelsen.

Bildet kommer frem, men det hakker, fryser, får grå blokker over skjermen eller henger noen sekunder etter. Nesten alltid ber strømmen om mer enn forbindelsen klarer, eller så sender koderen nøkkelbilder for sjelden til at bildet kan repareres etter tapte pakker.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Grå eller grønne flekker som forsvinner etter et sekund eller to | Pakker er tapt, og det er for få nøkkelbilder til å reparere bildet | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/#check-2) |
| Jevnt på Wi-Fi, men hakker eller fryser over LTE | Bitraten er høyere enn mobiluplinken klarer | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/#check-1) |
| Hakker selv på det lokale nettverket | CPU-grensen på dronen, eller bakkestasjonen rekker ikke å dekode raskt nok | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/#check-3) |
| Videoen henger flere sekunder etter dronen | Du ser på forhåndsvisningen i nettleseren, eller bakkestasjonen buffrer | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/#check-4) |

## Sjekk 1: Senk bitraten og oppløsningen

En mobiluplink er mye tregere enn nedlastingshastigheten, og den endrer seg når dronen beveger seg mellom celler. Start lavt og øk trinnvis.

1. Gå til **Kamera → Kamerainnstillinger**.
2. Sett **Oppløsning** til 1280×720 eller lavere.
3. Sett **Velg FPS** til 15 eller 20.
4. Dra glidebryteren for **Bitrate:** til omtrent 1000–1500 kbps. `0` betyr auto.
5. Innstillingene lagres etter hvert som du endrer dem, og kameraet tar dem i bruk.
6. Fly, eller kjør, ruten du trenger. Holder den, øker du én verdi om gangen.

![Kamerainnstillinger-kortet med Oppløsning, Velg FPS, Bitrate og Gjenopprettingshastighet for strømmen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kamerainnstillinger: Oppløsning, Velg FPS, Bitrate og Gjenopprettingshastighet for strømmen er verdiene du justerer for opplinken.*

> **Hvor mye bærer forbindelsen?**
>
> **Dashbord → Nettverkstrafikk** viser TX-hastigheten live per grensesnitt. Hvis modemgrensesnittet står på samme tak uansett hvilken bitrate du velger, er det taket for opplinken din.

## Sjekk 2: Velg raskere gjenopprettingshastighet for strømmen

Grå overlegg kommer av tapte pakker. Dekoderen kan bare reparere bildet ved neste nøkkelbilde. **Gjenopprettingshastighet for strømmen** styrer hvor ofte nøkkelbilder sendes.

1. Under **Kamera → Kamerainnstillinger** finner du **Gjenopprettingshastighet for strømmen**.
2. Dra glidebryteren fra **Auto** mot **Ekstra rask**: færre bilder mellom nøkkelbildene reparerer bildet raskere, men bruker mer båndbredde. Mot **Båndbreddesparing** sparer du båndbredde, men gjenopprettingen går tregere. Hintet under glidebryteren (for eksempel *VPN/WiFi-vennlig*) forteller deg hva hver posisjon passer til.
3. Lagre og sammenlign. Hvis forbindelsen er svært treg, kombiner en raskere gjenopprettingshastighet med lavere bitrate (sjekk 1).

På **Auto** sender UAVcast-Pro ett nøkkelbilde per sekund (ett per *FPS* bilder, eller hvert 30. bilde når FPS står på auto).

## Sjekk 3: Se på CPU-belastningen

UAVcast-Pro koder H.264 i programvare. På en Raspberry Pi Zero 2 W, eller med to kameraer som strømmer samtidig, kan CPU-en gå tom for kapasitet.

1. Åpne **Kamera → Kamerainnstillinger** og se på kortet **Systembelastning**.
2. Hvis det står **CPU-en er nær grensen. Senk oppløsningen eller bitraten.**, gjør nøyaktig det.
3. Med **Dobbel strøm** på, senk oppløsningen eller bitraten for én av strømmene, eller slå av den andre strømmen.
4. Sjekk **Dashbord** for **Redusert hastighet (varme eller strøm)** under **Strømforsyning**. En CPU som er strupet, koder saktere. Se [Underspenning og strupning](https://docs.uavmatrix.com/nb/troubleshooting/undervoltage-and-throttling/).

## Sjekk 4: Vit hvilken strøm du ser på

**Direkte forhåndsvisning** i nettleseren og videovinduet i **Flykart** går gjennom den innebygde mediaserveren, og det gir forsinkelse. Den er laget for oppsett, ikke for flyging. Strømmen til bakkestasjonen går rett over UDP og har mye lavere forsinkelse.

Hvis selve bakkestasjonen henger etter:

- I QGroundControl: sjekk at lavlatensmodus er på i videoinnstillingene.
- I GStreamer-pipelines: bruk `sync=false` på videosinken, som i [testkommandoen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-5).
- Over VPN: sørg for at ZeroTier eller Tailscale når dronen direkte og ikke via et rele. Tailscale viser reléet i bruk under **Rele** på siden **Virtuelt privat nettverk**.

## Sjekk 5: Sjekk mobilsignalet

Gå til **Modem** og se på **Signalkvalitet** og **Teknologi** under **Modemopplysninger**. Et svakt signal, eller at modemet faller tilbake fra LTE til 3G, kutter opplinken. Flytt modemet bort fra flykontrolleren, ESC-ene og strømledningene, eller bruk et modem med eksterne antenner.

## Fortsatt hakkete?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) (**Kameraserver**, siste 30 minutter) og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med kameramodellen din, oppløsning, FPS, bitrate og hva slags forbindelse du flyr med.

Se også: [Kamerainnstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/camera/) · [Mobilmodem](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/
