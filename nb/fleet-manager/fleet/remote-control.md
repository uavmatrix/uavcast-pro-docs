# Fjernstyring

> Bytt flymodus, armér eller avarmér, kjør oppdrag og start preflight-kalibrering fra kontrollpanelet for droner i Fleet Manager, med sikkerhetskontroller.

**Kontrollpanel for drone** sender kommandoer til flykontrolleren via UAVcast-Pro, over den krypterte forbindelsen til Fleet Manager. Det fungerer over alle internettforbindelser dronen har, også 4G, og trenger ingen VPN.

Åpne det med **Operasjoner** på et [Flåte](https://docs.uavmatrix.com/nb/fleet-manager/fleet/)-kort, eller **Styring** i en drones popup på [Flåtekartet](https://docs.uavmatrix.com/nb/fleet-manager/map/). På kartet har panelet i tillegg fanene **Terminal** og **Logger**.

![Kontrollpanel for drone med kolonnene Flymodus, Oppdrag og Handlinger for en armert firerotor](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Kontrollpanel for drone for en armert firerotor i LOITER: Flymodus med knappene RTL, Sirkel og Sveve, Oppdrag med et kartleggingsoppdrag på 18 waypoint valgt, og Handlinger med Armér og Avarmér.*

Bare **eiere** og **administratorer** kan sende kommandoer. Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/).

> **Fjernkommandoer flytter ekte fly**
>
> En kommando fra Fleet Manager virker på fartøyet akkurat som om en bakkestasjon hadde sendt den. Ha alltid en pilot med bakkestasjon eller RC-sender i kontroll over hver flyging, følg lokale regler for fjern- og BVLOS-flyging, og bruk Fleet Manager som et verktøy for tilsyn og koordinering, ikke som din eneste forbindelse.

## Header

Øverst vises statusen til dronen, flaggene **ARMERT** og **FAILSAFE**, et merke for **GCS-failsafe**, fargevelgeren for kartet (**Endre kartfarge**, med **Tilbakestill til auto**) og en lenke **Detaljer** til [dronesiden](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/).

Hvis GCS-failsafe på flykontrolleren er av, advarer panelet: **GCS-failsafe er ikke aktivert. Uten GCS-failsafe returnerer ikke fartøyet til startpunktet hvis det mister forbindelsen til bakkestasjonen.** Sett opp failsafe i bakkestasjonsprogrammet ditt (ArduPilot-parameter `FS_GCS_ENABLE`) før du flyr utenfor synsvidde.

## Flymodus

Velg en modus fra nedtrekksmenyen, eller bruk hurtigknappene **RTL**, **Sirkel** og **Sveve** (**Hold** på roverne). Hver modusendring krever bekreftelse, og jo farligere modusen er, jo sterkere er sjekken:

| Bekreftelse | Moduser |
| --- | --- |
| Enkel **Bytt til *MODUS*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Bekreftelse med en beskrivelse av hva modusen gjør | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Skriv inn modusnavnet for å bekrefte | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog for endring av modus som ber om at du skriver LAND for å bekrefte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Bekreftelse for LAND, en modus som du må skrive inn for å bekrefte.*

Modus-listene er ArduPilots (Copter, Plane, Rover og Sub). På en PX4-flykontroller bytter du modus i bakkestasjonsprogrammet.

## Oppdrag

Kjører [oppdrag](https://docs.uavmatrix.com/nb/fleet-manager/missions/) som er lagret i organisasjonen din:

- **Velg oppdrag** velger et lagret oppdrag. Telleren viser gjeldende og totalt waypoint, for eksempel `3/18`, eller **Ingen**.
- **Start** leser først oppdraget på dronen og sammenligner det med det du valgte. Hvis de er ulike, vises **Oppdraget er ikke lastet på dronen** med knappen **Last opp og start**.
- **Stopp**, **Les** (hent oppdraget fra dronen) og **Tøm**.

Hver handling ber deg bekrefte.

## Handlinger

- **Armér** og **Avarmér**. Armeringsdialogen sier **Dette armerer dronen. Forsikre deg om at alle holder seg unna propellene før du armerer.** Kryss av for **Tving armering (hopp over sjekkene før armering)** bare på verkstedet: det hopper over sjekkene som hindrer en utrygg avgang.
- **Velg handling... → Preflight-kalibrering** kalibrerer gyroskopet og utjevner akselerometeret. Hold fartøyet helt i ro på en jevn flate, og velg deretter **Start kalibrering**.

![Armeringsdialog med advarsel om propeller og avkrysningsboksen for Tving armering](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Armeringsdialogen med advarselen om propellene og boksen Tving armering ikke avkrysset.*

Armering, avarmering og preflight-kalibrering krever UAVcast-Pro **6.3.0_rc13** eller nyere på dronen. På eldre versjoner viser panelet **UAVcast må oppgraderes**. Se [Oppdatering](https://docs.uavmatrix.com/nb/get-started/updating/).

## Når en kommando ikke går gjennom

- Dronen må være tilkoblet. Kommandoer til en frakoblet drone mislykkes.
- Fleet Manager venter på at dronen bekrefter hver kommando. Hvis flykontrolleren avviser den, for eksempel ved armering med feilede sjekker før armering, vises feilen i panelet og i dronens statusmeldinger.
- Meldinger fra flykontrolleren (feil før armering, endringer av modus) vises i dronens popup på kartet og på fanen [Logger](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/#logs).

For skjermer i telefonstørrelse, se [Lite-visning](https://docs.uavmatrix.com/nb/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/
