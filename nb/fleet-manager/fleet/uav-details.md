# Dronedetaljer

> Siden til en drone i Fleet Manager viser live telemetri og helse på følgedatamaskinen, en SSH-terminal og MAVLink-logg, og lar deg starte på nytt eller fjerne dronen.

Hver drone har sin egen side. Åpne den med **Detaljer** på [Flåte](https://docs.uavmatrix.com/nb/fleet-manager/fleet/)-kortet, fra dashbordet, eller med **Vis dronen** på slutten av paringen.

Overskriften viser navnet, et live statusmerke, **Må pares på nytt** ved behov, organisasjonen, enhets-**ID** og **Sist sett**. Eiere og administratorer får også **Gi nytt navn** og **Fjern**.

Siden har fire faner: **Oversikt**, **Terminal**, **Logger** og **Handlinger**.

## Oversikt

Live data, sendt til nettleseren etter hvert som den kommer inn.

![Fanen Oversikt på dronedetaljer med kortet UAVcast-applikasjonen og kortet MAVLink / flykontroller](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Fanen Oversikt for en armert VTOL i AUTO: kortet UAVcast-applikasjonen med CPU-temp., CPU, Minne og Disk, og kortet MAVLink / flykontroller med batteri, GPS, høyde og kurs.*

**UAVcast-applikasjonen** beskriver følgedatamaskinen: tilkoblingstilstand (**Tilkoblet**, **Venter på data...** eller **Kobler til...**), **Vertsnavn**, **Oppetid**, **CPU-temp.**, **CPU**, bruken av **Minne** og **Disk**, tjenestene i UAVcast-Pro og deres tilstand, og dronens nettverksadresser (LAN og VPN). Den har også knappene for å [åpne UAVcast-Pro eksternt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-uavcast/): **Åpne via proxy** og, når dronen er på VPN-en, **Åpne via VPN**.

**MAVLink / flykontroller** viser det flykontrolleren rapporterer: **ARMERT** eller **AVARMERT**, flaggene **FAILSAFE** og **GCS-failsafe**, **Batteri**, **GPS** (satellitter og posisjonsfiks), **Høyde** og **Kurs**.

> **Følg med på CPU-temperaturen på varme dager**
>
> En Raspberry Pi som blir varm, går saktere, og video er det første som lider. Hvis **CPU-temp.** stiger under en flyging, se [Underspenning og strupping](https://docs.uavmatrix.com/nb/troubleshooting/undervoltage-and-throttling/).

### Tilkoblede bakkestasjoner

Under kortene viser **Tilkoblede bakkestasjoner** bakkestasjonene som mottar strømmene fra denne dronen, med brytere for **Video** og **Telemetri** og **Pause** / **Fortsett**. **Legg til GCS** (for eiere og administratorer) binder en annen bakkestasjon til denne dronen. Den oppretter den samme strømbindingen som **Nettverk → Strømbindinger**, med de neste ledige portene på den bakkestasjonen, og sender den nye mottakeren til dronen. Se [Strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/).

## Terminal

En SSH-økt i nettleseren mot følgedatamaskinen, over den krypterte forbindelsen til Fleet Manager. Ingen portvideresending og ingen VPN trengs. Bare eiere og administratorer. Dronen må være tilkoblet.

Velg **Koble til** for å åpne et skall. Hurtigkommandoknappene kjører vanlige kontroller for deg: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` og `ps aux`. **Koble fra** lukker økten.

![Fanen Terminal med en SSH-økt som viser utdata fra df -h og hurtigkommandoknapper](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Fanen Terminal koblet til en drone i felt, etter å ha kjørt hurtigkommandoen df -h.*

> **Dette er et live skall på fartøyet**
>
> Terminalen er et ekte skall på følgedatamaskinen. Å starte tjenester eller nettverket på nytt mens dronen er i luften, kan kutte telemetri og video. Bruk den på bakken, med mindre du vet hva en kommando gjør.

## Logger

En live visning av telemetri- og heartbeat-meldingene dronen sender til Fleet Manager, med filtrene **Telemetri** og **Heartbeat**, **Autorulling**, **Pause** og **Tøm**. **Last ned logger** lagrer det som vises på skjermen i en tekstfil (`mavlink-log-<id>-<time>.txt`), som er nyttig å sende til support sammen med saksnummeret ditt (supportsaken tar bare imot bilder som vedlegg).

Dette er en live logg, ikke et arkiv for flylogger. Fleet Manager lagrer telemetri til [flyhistorikk](https://docs.uavmatrix.com/nb/fleet-manager/map/flight-history/), men lagrer ikke og eksporterer ikke DataFlash- eller `.tlog`-filer. De blir liggende på flykontrolleren og i bakkestasjonsprogrammet ditt.

![Fanen Logger med en rullende liste over telemetri- og heartbeat-oppføringer og brytere for Telemetri, Heartbeat og Autorulling](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Fanen Logger som strømmer TELEMETRY- og HEARTBEAT-oppføringer, med Telemetri, Heartbeat og Autorulling på.*

## Handlinger

**Systemhandlinger** har **Start på nytt** (starter følgedatamaskinen på nytt) og **Slå av** (slår av følgedatamaskinen). Begge krever at dronen er tilkoblet. For å bekrefte skriver du inn navnet på handlingen.

Disse virker bare på følgedatamaskinen, ikke på flykontrolleren. En avslåing kan ikke angres eksternt: noen må slå strømmen av og på igjen på dronen.

![Fanen Handlinger med kortet Systemhandlinger og knappene Start på nytt og Slå av](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Fanen Handlinger med dialogen Bekreft start på nytt åpen, som ber deg skrive inn navnet på handlingen for å bekrefte.*

## Gi nytt navn

Velg **Gi nytt navn**, skriv det nye navnet i **Rediger drone** og lagre. Navnet synkroniseres til UAVcast-Pro når dronen er tilkoblet.

## Fjern

**Fjern** sletter dronen fra organisasjonen og avparer den. Se [Fjern eller flytt en drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/
