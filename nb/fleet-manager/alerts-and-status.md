# Statusindikatorer og varsler

> Hva indikatorene for frakoblet, manglende MAVLink, GPS, failsafe og batteri i Fleet Manager betyr, med systemmeldinger, statusside og varsler.

Fleet Manager viser problemer der du allerede ser: på kartet, i flåtelisten og på hver drones side. Denne siden lister alle indikatorene og forklarer hva du bør gjøre med dem.

## Indikatorer for drone

| Indikator | Hvor | Betydning | Det første du bør sjekke |
| --- | --- | --- | --- |
| **FRAKOBLET**, grå markør med klokkemerke | Flåte, kart, side for dronen | Ingen data mottatt fra UAVcast-Pro på 20 sekunder | Internettforbindelsen til dronen og port 8883. Se [Drone frakoblet i Fleet Manager](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/). |
| **INGEN MAVLINK**, oransje ring med **!** | Kart | UAVcast-Pro er tilkoblet, men har ikke fått data fra flykontrolleren på 10 sekunder | Strøm og kabel til flykontrolleren. Se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/). |
| Rød stiplet ring, **INGEN GPS** | Kart | Ingen satellitter, eller ingen posisjon | Utsikt mot himmelen for antennen, og GPS-kabelen. |
| Gul stiplet ring, **SVAK GPS** | Kart | Færre enn 6 satellitter, eller bare 2D-posisjon | Vent på flere satellitter før flyging. |
| Batteri i gult / rødt | Flåtekort | Under 50 % / under 20 % | Planlegg landingen. |
| **ARMERT** | Side for dronen, kontrollpanel, kartpopup | Motorene er armert | Behandle flyet som skarpt. |
| **FAILSAFE** | Side for dronen, kontrollpanel | Flykontrolleren er i failsafe | Meldingene fra flykontrolleren, som vises i kartpopupen og under **Logger**. |
| **GCS-failsafe** / **GCS-failsafe er ikke aktivert.** | Side for dronen, kontrollpanel | Failsafe i bakkestasjonen er utløst, eller er ikke satt opp | Sett `FS_GCS_ENABLE` før BVLOS-flyging. |
| **Må pares på nytt** | Flåte, side for dronen | Dronen bruker et gammelt tilkoblingssertifikat | [Par dronen på nytt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal**, svakt | Kartpopup | Rundreisetid til dronen over 600 ms, eller tre tapte pinger | Mobildekning, eller en overbelastet forbindelse. |

Indikatorene oppdateres fortløpende mens siden er åpen. Fleet Manager sjekker om droner er frakoblet hvert 5. sekund.

![Nærbilde av kartet med markører for frakoblet, ingen MAVLink og svak GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Nærbilde av fire markører: en drone uten problemer, én FRAKOBLET med klokkemerke, én INGEN MAVLINK med oransje ring og én SVAK GPS med gul stiplet ring.*

## Aktivitetslogg

Endringer teamet gjør (paring, fjerning av droner, strømbindinger, invitasjoner, rolleendringer og VPN) logges under **Siste aktivitet** på [Dashbord](https://docs.uavmatrix.com/nb/fleet-manager/dashboard/), med hvem som gjorde dem.

## Systemmeldinger

Når UAVmatrix har planlagt vedlikehold eller en hendelse, vises et banner øverst på alle sider: blått for informasjon, gult for advarsel og rødt for kritisk. Lukker du banneret, er det skjult til du åpner Fleet Manager i en ny nettleserøkt.

## Statusside

**System → Status** (siden **Systemstatus**) viser om Fleet Manager fungerer som normalt: **Alle systemer fungerer**, eller **Vi har noen problemer** med **Pågående hendelser**. **Tidligere hendelser** viser de siste løste, med deres **Oppløsning**. Sjekk denne først når mange droner blir frakoblet samtidig.

![Systemstatus-siden med Alle systemer fungerer og en liste over tidligere hendelser](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Systemstatus som viser Alle systemer fungerer, og to tidligere hendelser merket Løst.*

## E-post- og webhook-varsler

Fleet Manager sender ikke e-post-, SMS- eller webhook-varsler om hendelser med droner ennå (for eksempel lavt batteri eller at en drone blir frakoblet). Hold kartet eller flåtelisten åpen i kontrollrommet, og stol på flykontrollerens egne failsafe-funksjoner ved lavt batteri og tap av forbindelse.

Source: https://docs.uavmatrix.com/nb/fleet-manager/alerts-and-status/
