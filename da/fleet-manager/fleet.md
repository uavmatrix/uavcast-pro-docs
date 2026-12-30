# Flåde

> Flåde-siden viser alle UAV’er i din organisation med live-status, batteri og seneste check-in, og her parrer du droner og åbner betjeningen.

**Flåde** (sidepanel **Flådestyring → Flåde**) viser alle UAV’er i den valgte organisation. Siden opdateres løbende, så du kan lade den stå på en storskærm i kontrolrummet ved siden af [kortet](https://docs.uavmatrix.com/da/fleet-manager/map/).

![Flåde-siden med et gitter af UAV-kort, der viser online- og offline-status, batteri og sidst set](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Flåde-siden med UAV’er (46): ONLINE-kort med batteriniveauer og nedtonede OFFLINE-kort med tidspunkter for Sidst set.*

## UAV-kort

Overskriften viser **UAV’er (n)**. Hvert kort viser:

- **Navn** og et statusmærke: **ONLINE**, **OFFLINE** eller **PARRER**.
- **Batteri** i procent. Det bliver gult under 50 % og rødt under 20 %.
- **Sidst set** som relativ tid. Offline-kort er nedtonede.
- **Ny parring påkrævet**, når dronen skal parres igen (se [Par dronen igen](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

En drone regnes som offline efter **20 sekunder** uden en besked fra UAVcast-Pro, som sender et heartbeat hvert 5. sekund.

Hvert kort har to knapper:

- **Operationer** åbner [betjeningspanelet](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/): flyvetilstande, arm og afarm, missioner.
- **Detaljer** åbner [UAV-siden](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/): live-telemetri, terminal, logs, systemhandlinger, omdøbning og fjernelse.

## Knapper på siden

- **Par enhed** starter [parringsguiden](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/). Kun for ejere og administratorer.
- **Opdater** genindlæser listen.
- **Brug for flere enheder?** → **Se abonnementer** åbner UAVmatrix-butikken, hvor du køber flere UAVcast-Pro-licenser. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/).

## Banner om ny parring

Hvis en eller flere droner bruger et ældre forbindelsescertifikat, står der et banner øverst: **n UAV’er skal parres igen**. Par hver af de viste droner én gang; den beholder sit navn og sin historik. Se [Par dronen igen](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Flåde-siden med et banner om ny parring og mærket Ny parring påkrævet på to kort](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Flåde-siden med banneret 2 UAV’er skal parres igen og mærket Ny parring påkrævet på de to berørte kort.*

## Tips til store flåder

- **Giv dronerne navne, der virker på kortet.** Navnene vises på kortets etiketter og i listerne over bindinger. Et halenummer eller en rolle (“Inspection-07”) er bedre end standardværtsnavnet. Omdøb fra UAV-siden.
- **Giv hver drone sin egen farve.** Fleet Manager tildeler automatisk farver fra en palet med 24 farver. Angiv en fast farve i betjeningspanelet (**Skift farve på kortet**) for droner, dit team skal kunne genkende med det samme.
- **Brug organisationer til at adskille kunder.** En drone hører til præcis én organisation. Hvis du flyver for flere kunder, som hver kun skal se deres egne droner, så giv hver kunde sin egen organisation.

Source: https://docs.uavmatrix.com/da/fleet-manager/fleet/
