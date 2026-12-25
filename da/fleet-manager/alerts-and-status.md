# Statusindikatorer og notifikationer

> Hvad Fleet Managers indikatorer for offline, manglende MAVLink, GPS, failsafe og batteri betyder, samt systemmeddelelser, statussiden og alarmer.

Fleet Manager viser problemer dér, hvor du allerede kigger: på kortet, på flådelisten og på hver drones side. Her står alle indikatorerne, og hvad du skal gøre ved dem.

## Droneindikatorer

| Indikator | Hvor | Betydning | Første ting at tjekke |
| --- | --- | --- | --- |
| **OFFLINE**, grå markør med ur-mærke | Flåde, kort, UAV-side | Der er ikke modtaget noget fra UAVcast-Pro i 20 sekunder | Dronens internetforbindelse og port 8883. Se [Drone offline i Fleet Manager](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/). |
| **NO MAVLINK**, orange ring med **!** | Kort | UAVcast-Pro er online, men har ikke haft data fra flycontrolleren i 10 sekunder | Strøm til flycontrolleren og kablet. Se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/). |
| Rød stiplet ring, **NO GPS** | Kort | Ingen satellitter eller ingen fix | Antennens udsyn mod himlen, GPS-kablet. |
| Gul stiplet ring, **WEAK GPS** | Kort | Færre end 6 satellitter, eller kun en 2D-fix | Vent på flere satellitter, før flyvningen. |
| Batteri i gul / rød | Flådekort | Under 50 % / under 20 % | Planlæg landingen. |
| **ARMED** | UAV-side, kontrolpanel, pop-up på kortet | Motorerne er armeret | Behandl flyet som aktivt. |
| **FAILSAFE** | UAV-side, kontrolpanel | Flycontrolleren er i failsafe | Flycontrollerens beskeder, som vises i pop-up'en på kortet og under **Logs**. |
| **GCS FAILSAFE** / **GCS Failsafe not enabled** | UAV-side, kontrolpanel | Jordstations-failsafe er udløst, eller den er ikke sat op | Sæt `FS_GCS_ENABLE`, før BVLOS-flyvninger. |
| **Ny parring påkrævet** | Flåde, UAV-side | Dronen bruger et gammelt forbindelsescertifikat | [Par dronen igen](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal**, svagt | Pop-up på kortet | Rundturstiden til dronen er over 600 ms, eller tre pings er udeblevet | Mobildækning, eller et overbelastet link. |

Indikatorerne opdateres live, mens siden er åben. Fleet Manager kontrollerer for offline-droner hvert 5. sekund.

![Nærbillede af kortet med markører for offline, ingen MAVLink og svagt GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Nærbillede af fire markører: en drone uden problemer, én OFFLINE med ur-mærke, én NO MAVLINK med orange ring og én WEAK GPS med gul stiplet ring.*

## Aktivitetslog

Ændringer, dit team laver (parring, fjernelse af droner, stream-bindinger, invitationer, rolleændringer og VPN), logges under **Seneste aktivitet** på [Dashboard](https://docs.uavmatrix.com/da/fleet-manager/dashboard/), sammen med hvem der lavede dem.

## Systemmeddelelser

Når UAVmatrix har planlagt vedligeholdelse eller en hændelse, vises et banner øverst på alle sider: blåt for information, gult for en advarsel og rødt for kritisk. Når du lukker det, er det skjult, indtil du åbner Fleet Manager i en ny browsersession.

## Statusside

**System → Status** (siden **Systemstatus**) viser, om Fleet Manager kører normalt: **Alle systemer kører**, eller **Vi oplever nogle problemer** med **Aktive hændelser**. **Tidligere hændelser** lister de sidste, der er løst, med deres **Løsning**. Tjek den først, når mange droner går offline på én gang.

![Siden Systemstatus med Alle systemer kører og en liste over tidligere hændelser](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Systemstatus, der viser Alle systemer kører og to tidligere hændelser markeret Løst.*

## E-mail- og webhook-alarmer

Fleet Manager sender endnu ikke e-mail-, sms- eller webhook-alarmer for drone-hændelser (for eksempel lavt batteri eller en drone, der går offline). Hold kortet eller flådelisten åben i kontrolrummet, og stol på flycontrollerens egne failsafes ved batteri og tab af forbindelse.

Source: https://docs.uavmatrix.com/da/fleet-manager/alerts-and-status/
