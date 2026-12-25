# Strømbindinger

> Send video og MAVLink fra en hvilken som helst drone til en hvilken som helst bakkestasjon over VPN, hvordan Fleet Manager tildeler UDP-porter, og oppsett av QGC og Mission Planner.

En strømbinding forteller en drone at den skal sende video og telemetri til én bakkestasjon over organisasjonens VPN. Én drone kan strømme til flere bakkestasjoner, og én bakkestasjon kan motta flere droner. Fleet Manager velger portene slik at strømmene aldri kolliderer.

## Før du begynner

- [VPN aktivert](https://docs.uavmatrix.com/nb/fleet-manager/network/#enable-vpn) og dronen på VPN-en (type **UAV** under **Tilkoblede enheter**).
- Bakkestasjonen [tilkoblet og konfigurert som **GCS**](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).
- Rollen **Eier** eller **Administrator**.
- Dronen **tilkoblet**. Fleet Manager sender de nye mottakerne til UAVcast-Pro med en gang og venter på at den bekrefter.

## Legg til en binding

1. Gå til **Nettverk → Strømbindinger** og velg **Legg til binding**.
2. I **Legg til strømbinding** velger du **Drone** og **Bakkestasjon**.
3. Velg **Opprett binding**.

![Dialogen Legg til strømbinding med velgere for drone og bakkestasjon og en merknad om automatiske porter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialogen Legg til strømbinding med en drone og en bakkestasjon valgt, og merknaden om at portene tildeles automatisk.*

Bindingen vises i tabellen med **Video** og **Telemetri** slått på, og **Porter** (video / telemetri). UAVcast-Pro begynner å sende innen noen sekunder.

Hvis dronen ikke bekrefter innen 15 sekunder, avbryter Fleet Manager bindingen med **Kunne ikke sende konfigurasjonen til dronen – den kan være frakoblet**. Sjekk at dronen er tilkoblet, og prøv igjen.

## Hvordan porter tildeles

Porter telles **per bakkestasjon**. Hver binding får sin egen blokk med UDP-porter på den bakkestasjonen, så droner aldri overlapper:

- en **video**-port for kamera 1, etterfulgt av plass til **kamera 2** (dobbel strøm) og **lyd**, som UAVcast-Pro sender til de neste portene etter videoporten;
- en **telemetri**-port for MAVLink.

Den første bindingen på en bakkestasjon bruker standardene, video **5600** og telemetri **14550**. Senere bindinger får neste ledige blokk.

Noen konsekvenser er verdt å vite:

- **Hver bakkestasjon starter på standardene.** Samme drone kan ha ulike porter på to maskiner, avhengig av hva hver maskin ellers mottar.
- **Ledige porter gjenbrukes.** Når du fjerner en binding, frigjøres blokken for neste nye binding til den maskinen.
- **Portene følger ikke dronen.** Hvis du fjerner og legger til en binding på nytt, kan den få andre porter. Les alltid kolonnen **Porter** før du setter opp bakkestasjonsprogramvaren.
- Porter tildeles av Fleet Manager og kan ikke endres i appen.
- En **Videoport (Kamera 2)** som er satt manuelt på dronen, beholdes når Fleet Manager oppdaterer mottakerne bare fra UAVcast-Pro 6.5.3. På eldre versjoner fjerner neste oppdatering den.

## Sett opp bakkestasjonsprogrammet

Bruk portene fra kolonnen **Porter** i bindingen. Strømmen kommer fra dronens VPN-adresse.

**QGroundControl**

- **Telemetri:** QGroundControl lytter på UDP 14550 som standard, så den første dronen kobler seg til av seg selv. For flere droner åpner du **Application Settings → Comm Links**, legger til en forbindelse av typen **UDP** med bindingens telemetriport, og kobler til den.
- **Video:** I **Application Settings → Video** (under **General** i eldre versjoner) setter du **Source** til **UDP h.264 Video Stream** og UDP-porten til bindingens videoport (**UDP URL** `0.0.0.0:<port>` i nyere versjoner). QGroundControl viser én video om gangen. For å se flere droner, kjør en andre instans, eller bruk en videospiller for de andre.

**Mission Planner**

- **Telemetri:** i rullegardinmenyen øverst til høyre velger du **UDP**, velger **Connect** og skriver inn bindingens telemetriport. For flere droner kobler du til én gang per port; Mission Planner lister hvert fartøy etter system-ID.
- **Video:** høyreklikk på HUD-en, velg **Video → Set GStreamer Source** og skriv inn en pipeline som lytter på bindingens videoport. Se [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/) for den nøyaktige pipelinen.

> **Gi hver drone sitt eget MAVLink-system-ID**
>
> Når én bakkestasjon mottar flere droner, trenger hver flykontroller et unikt `SYSID_THISMAV` (ArduPilot) eller `MAV_SYS_ID` (PX4). Ellers blander bakkestasjonen dem sammen.

Mer om å styre mange fartøy fra én stasjon: [Strøm til flere bakkestasjoner](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/).

## Pause eller fjern en binding

- Slå av **Video** eller **Telemetri** i tabellen for å stoppe den strømmen uten å miste bindingen eller portene. Gjør dette mens dronen er tilkoblet, så den får endringen.
- Velg søppelbøtteikonet for å fjerne bindingen. Portene blir ledige for neste binding til den bakkestasjonen.

Bruk søkefeltet og filteret **Videostatus** (**All video**, **Video på**, **Video av**) for å finne bindinger i en stor flåte.

![Tabellen Strømbindinger med droner, bakkestasjoner, brytere for video og telemetri og porter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Fanen Strømbindinger: hver binding viser drone, bakkestasjon, brytere for Video og Telemetri og portene.*

## Bindinger på dronesiden

[Dronesiden](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/#connected-ground-stations) for hver drone lister bakkestasjonene under **Tilkoblede bakkestasjoner**, med de samme bryterne og **Pause** / **Fortsett**. **Legg til GCS** der lager en binding på samme måte som **Legg til binding** her, med de neste ledige portene på den bakkestasjonen.

## Kommer det ingen strøm?

Se [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/) og [Ingen video i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/). De vanlige årsakene er en brannmur på maskinen som blokkerer innkommende UDP, at bakkestasjonsprogramvaren lytter på feil port, eller at strømmen er slått av i bindingen.

Source: https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/
