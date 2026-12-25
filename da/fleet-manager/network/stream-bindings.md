# Stream-bindinger

> Send video og MAVLink fra enhver drone til enhver jordstation over VPN, hvordan Fleet Manager tildeler UDP-porte, samt opsætning af QGC og Mission Planner.

En stream-binding fortæller en drone, at den skal sende sin video og telemetri til én jordstation over organisationens VPN. En drone kan streame til flere jordstationer, og en jordstation kan modtage flere droner. Fleet Manager vælger portene, så streams aldrig kolliderer.

## Før du begynder

- [VPN slået til](https://docs.uavmatrix.com/da/fleet-manager/network/#enable-vpn), og dronen er på VPN’et (typen **UAV** under **Forbundne enheder**).
- Jordstationen er [forbundet og konfigureret som **GCS**](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).
- Rollen **Ejer** eller **Administrator**.
- Dronen er **online**. Fleet Manager sender de nye destinationer til UAVcast-Pro med det samme og venter på, at den bekræfter.

## Tilføj en binding

1. Gå til **Netværk → Stream-bindinger**, og vælg **Tilføj binding**.
2. I **Tilføj stream-binding** vælger du **Drone** og **Jordstation**.
3. Vælg **Opret binding**.

![Dialogen Tilføj stream-binding med vælgere for drone og jordstation og en note om automatiske porte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialogen Tilføj stream-binding med en drone og en jordstation valgt, og noten om, at portene tildeles automatisk.*

Bindingen vises i tabellen med **Video** og **Telemetri** slået til og sine **Porte** (video / telemetri). UAVcast-Pro begynder at sende inden for få sekunder.

Hvis dronen ikke bekræfter inden for 15 sekunder, annullerer Fleet Manager bindingen med **Kunne ikke sende konfigurationen til dronen - den er muligvis offline**. Tjek, at dronen er online, og prøv igen.

## Sådan tildeles portene

Portene tælles **pr. jordstation**. Hver binding får sin egen blok af UDP-porte på den jordstation, så droner aldrig overlapper:

- en **video**-port til kamera 1, efterfulgt af plads til **kamera 2** (dobbelt stream) og **lyd**, som UAVcast-Pro sender til de næste porte efter video-porten;
- en **telemetri**-port til MAVLink.

Den første binding på en jordstation bruger standardværdierne, video **5600** og telemetri **14550**. Senere bindinger får den næste ledige blok.

Et par konsekvenser, du bør kende:

- **Hver jordstation starter med standardværdierne.** Den samme drone kan have forskellige porte på to laptops, afhængigt af hvad de ellers modtager.
- **Frigivne porte genbruges.** Når du fjerner en binding, frigives dens blok til den næste nye binding til den laptop.
- **Porte følger ikke dronen.** Hvis du fjerner en binding og tilføjer den igen, kan den få andre porte. Læs altid kolonnen **Porte**, før du opsætter jordstationssoftwaren.
- Portene tildeles af Fleet Manager og kan ikke redigeres i appen.
- En **Videoport (kamera 2)**, der er sat manuelt på dronen, bevares kun, når Fleet Manager opdaterer dens destinationer fra UAVcast-Pro 6.5.3. På ældre versioner fjerner næste opdatering den.

## Opsæt jordstationssoftwaren

Brug portene fra bindingens kolonne **Porte**. Streamen kommer fra dronens VPN-adresse.

**QGroundControl**

- **Telemetri:** QGroundControl lytter på UDP 14550 som standard, så den første drone forbinder af sig selv. Til flere droner åbner du **Application Settings → Comm Links**, tilføjer en forbindelse af typen **UDP** med bindingens telemetriport og forbinder den.
- **Video:** I **Application Settings → Video** (under **General** i ældre versioner) sætter du **Source** til **UDP h.264 Video Stream** og UDP-porten til bindingens videoport (**UDP URL** `0.0.0.0:<port>` i nyere versioner). QGroundControl viser kun én video ad gangen; for at se flere droner skal du køre en ekstra instans eller bruge en videoafspiller til de andre.

**Mission Planner**

- **Telemetri:** i forbindelseslisten øverst til højre vælger du **UDP**, vælger **Connect** og indtaster bindingens telemetriport. Til flere droner forbinder du én gang pr. port; Mission Planner viser hver drone under sit system-ID.
- **Video:** højreklik på HUD’et, vælg **Video → Set GStreamer Source**, og indtast en pipeline, der lytter på bindingens videoport. Se [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/) for den præcise pipeline.

> **Giv hver drone sit eget MAVLink-system-ID**
>
> Når én jordstation modtager flere droner, skal hver flycontroller have et unikt `SYSID_THISMAV` (ArduPilot) eller `MAV_SYS_ID` (PX4). Ellers blander jordstationen dem sammen.

Mere om at styre mange droner fra én station: [Stream til flere jordstationer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/).

## Sæt en binding på pause eller fjern den

- Slå **Video** eller **Telemetri** fra i tabellen for at stoppe den stream uden at miste bindingen eller dens porte. Gør det, mens dronen er online, så den får ændringen.
- Vælg papirkurvsikonet for at fjerne bindingen. Portene bliver ledige til den næste binding til jordstationen.

Brug søgefeltet og filteret **Videostatus** (**Al video**, **Video til**, **Video fra**) til at finde bindinger i en stor flåde.

![Tabellen Stream-bindinger med drone, jordstation, afbrydere for video og telemetri og porte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Fanen Stream-bindinger: hver binding viser sin drone, jordstation, kontakterne Video og Telemetri og sine porte.*

## Bindinger på UAV-siden

[UAV-siden](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/#connected-ground-stations) for hver drone viser dens jordstationer under **Forbundne jordstationer** med de samme kontakter og **Pause** / **Genoptag**. **Tilføj GCS** der opretter en binding på samme måde som **Tilføj binding** her, med de næste ledige porte på den jordstation.

## Kommer der ingen stream?

Se [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/) og [Ingen video i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/). De typiske årsager er en firewall på laptop’en, der blokerer indgående UDP, jordstationssoftwaren, der lytter på den forkerte port, eller streamen, der er slået fra i bindingen.

Source: https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/
