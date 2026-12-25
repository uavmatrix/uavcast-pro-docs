# UAV-detaljer

> Dronens side i Fleet Manager viser live telemetri og companion-computerens tilstand, en SSH-terminal og MAVLink-loggen, samt genstart eller fjernelse.

Hver drone har sin egen side. Åbn den med **Detaljer** på et [Flåde](https://docs.uavmatrix.com/da/fleet-manager/fleet/)-kort, fra dashboardet eller med **Vis UAV** til sidst i parringen.

Overskriften viser navnet, et live statusmærke, **Ny parring påkrævet**, hvis det er nødvendigt, organisationen, enhedens **ID** og **Sidst set**. Ejere og administratorer får også **Omdøb** og **Fjern**.

Siden har fire faner: **Oversigt**, **Terminal**, **Logs** og **Handlinger**.

## Oversigt

Live-data, der sendes løbende til browseren.

![Fanen Oversigt under UAV-detaljer med kortet UAVcast-program og kortet MAVLink / Flycontroller](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Fanen Oversigt for en armeret VTOL i AUTO: kortet UAVcast-program med CPU-temp., CPU, Hukommelse og Disk, og kortet MAVLink / Flycontroller med batteri, GPS, højde og kurs.*

**UAVcast-program** beskriver companion-computeren: forbindelsesstatus (**Forbundet**, **Venter på data...** eller **Forbinder...**), **Værtsnavn**, **Oppetid**, **CPU-temp.**, **CPU**, forbrug af **Hukommelse** og **Disk**, UAVcast-Pro-tjenesterne og deres status samt dronens netværksadresser (LAN og VPN). Kortet har også knapperne til at [åbne UAVcast-Pro eksternt](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-uavcast/): **Åbn via proxy** og, når dronen er på VPN’et, **Åbn via VPN**.

**MAVLink / Flycontroller** viser det, flycontrolleren rapporterer: **ARMERET** eller **AFARMERET**, flagene **FAILSAFE** og **GCS-failsafe**, **Batteri**, **GPS** (satellitter og fix), **Højde** og **Kurs**.

> **Hold øje med CPU-temperaturen på varme dage**
>
> En Raspberry Pi, der bliver for varm, sætter farten ned, og video er det første, der lider under det. Hvis **CPU-temp.** stiger under en flyvning, se [Undervoltage og throttling](https://docs.uavmatrix.com/da/troubleshooting/undervoltage-and-throttling/).

### Forbundne jordstationer

Under kortene viser **Forbundne jordstationer** de jordstationer, der modtager denne drones streams, med kontakterne **Video** og **Telemetri** og knapperne **Pause** / **Genoptag**. **Tilføj GCS** (ejere og administratorer) binder en anden jordstation til denne drone. Den opretter den samme stream-binding som **Netværk → Stream-bindinger**, med de næste ledige porte på den jordstation, og sender den nye destination til dronen. Se [Stream-bindinger](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/).

## Terminal

En SSH-session i browseren til companion-computeren via Fleet Managers krypterede forbindelse. Ingen portvideresendelse og ingen VPN er nødvendig. Kun ejere og administratorer. Dronen skal være online.

Vælg **Forbind** for at åbne en shell. Hurtigkommando-knapperne kører de almindelige tjek for dig: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` og `ps aux`. **Afbryd** lukker sessionen.

![Fanen Terminal med en SSH-session, der viser output fra df -h og knapper til hurtigkommandoer](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Fanen Terminal forbundet til en drone i felten, efter at hurtigkommandoen df -h er kørt.*

> **Dette er en live-shell på dronen**
>
> Terminalen er en rigtig shell på companion-computeren. Genstart af tjenester eller netværket, mens dronen er i luften, kan afbryde telemetrien og videoen. Brug den på jorden, medmindre du ved, hvad en kommando gør.

## Logs

En live-visning af de telemetri- og heartbeat-beskeder, som dronen sender til Fleet Manager, med filtrene **Telemetri** og **Heartbeat**, **Rul automatisk**, **Pause** og **Ryd**. **Hent logs** gemmer det, der vises på skærmen, i en tekstfil (`mavlink-log-<id>-<time>.txt`), som er nyttig at sende til support på e-mail med dit ticketnummer (tickets tager kun billeder).

Dette er en live-log, ikke et arkiv med flylogs. Fleet Manager gemmer telemetri til [flyvehistorik](https://docs.uavmatrix.com/da/fleet-manager/map/flight-history/), men gemmer eller eksporterer ikke DataFlash- eller `.tlog`-filer. De bliver på flycontrolleren og i din jordstationssoftware.

![Fanen Logs med en rullende liste af telemetri- og heartbeat-poster og kontakterne Telemetri, Heartbeat og Rul automatisk](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Fanen Logs, der streamer TELEMETRY- og HEARTBEAT-poster, med Telemetri, Heartbeat og Rul automatisk slået til.*

## Handlinger

**Systemhandlinger** har **Genstart** (genstart companion-computeren) og **Luk ned** (sluk for companion-computeren). Begge kræver, at dronen er online. For at bekræfte skriver du handlingens navn.

Disse handlinger rammer kun companion-computeren, ikke flycontrolleren. En nedlukning kan ikke fortrydes eksternt: Nogen skal tage strømmen fra dronen og tænde den igen.

![Fanen Handlinger med kortet Systemhandlinger og knapperne Genstart og Luk ned](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Fanen Handlinger med dialogen Bekræft genstart åben, der beder dig skrive reboot for at bekræfte.*

## Omdøb

Vælg **Omdøb**, indtast det nye navn i **Rediger UAV**, og gem. Navnet synkroniseres til UAVcast-Pro, når dronen er online.

## Fjern

**Fjern** sletter dronen fra organisationen og fjerner parringen. Se [Par igen, fjern eller overfør en drone](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/
