# Flåte

> Flåte-siden viser alle droner i organisasjonen din med live status, batteri og sist sett, og er stedet der du parer droner og åpner kontrollene.

**Flåte** (sidemenyen **Flåtestyring → Flåte**) viser alle droner i den valgte organisasjonen. Siden oppdateres live, så du kan la den stå på en skjerm i kontrollrommet ved siden av [kartet](https://docs.uavmatrix.com/nb/fleet-manager/map/).

![Flåte-siden med et rutenett av drone-kort som viser tilkoblet og frakoblet status, batteri og sist sett](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Flåte-siden med droner (46): kort merket TILKOBLET med batterinivå, og nedtonede kort merket FRAKOBLET med tidspunkt for Sist sett.*

## Dronekort

Overskriften viser **Droner (n)**. Hvert kort viser:

- **Navn** og et statusmerke: **TILKOBLET**, **FRAKOBLET** eller **PARING**.
- **Batteri** i prosent. Det blir gult under 50 % og rødt under 20 %.
- **Sist sett**, som relativ tid. Frakoblede kort er nedtonet.
- **Må pares på nytt**, når dronen må pares én gang til (se [Par en drone på nytt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

En drone regnes som frakoblet etter **20 sekunder** uten melding fra UAVcast-Pro, som sender en heartbeat hvert femte sekund.

To knapper på hvert kort:

- **Operasjoner** åpner [kontrollpanelet](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/): flymodus, armering og avarmering, og oppdrag.
- **Detaljer** åpner [dronesiden](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/): live telemetri, terminal, logger, systemhandlinger, gi nytt navn og fjerne.

## Knapper på siden

- **Par enhet** starter [paringsveiviseren](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/). Bare eiere og administratorer.
- **Oppdater** laster listen på nytt.
- **Trenger du flere enheter?** → **Se abonnementer** åpner UAVmatrix-butikken, der du kjøper flere lisenser for UAVcast-Pro. Se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).

## Banner for ny paring

Når én eller flere droner bruker et eldre tilkoblingssertifikat, vises et banner øverst som sier **n drone(r) må pares på nytt**. Par hver oppført drone på nytt én gang. Den beholder navnet og historikken. Se [Par en drone på nytt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Flåte-siden med et banner for ny paring og merkene Må pares på nytt på to kort](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Flåte-siden med banneret 2 droner må pares på nytt og merket Må pares på nytt på de to berørte kortene.*

## Tips for store flåter

- **Gi dronene navn som passer på kartet.** Navnene vises på kartetiketter og i bindingslister. Et registreringsnummer eller en rolle («Inspeksjon-07») er bedre enn standardverten. Gi nytt navn på dronesiden.
- **Gi hver drone sin egen farge.** Fleet Manager tildeler farger fra en palett på 24 farger automatisk. Sett en fast farge i kontrollpanelet (**Endre kartfarge**) for droner teamet skal kjenne igjen med en gang.
- **Bruk organisasjoner til å skille kunder.** Droner hører til nøyaktig én organisasjon. Hvis du driver for flere kunder som bare skal se sine egne droner, gi hver kunde en egen organisasjon.

Source: https://docs.uavmatrix.com/nb/fleet-manager/fleet/
