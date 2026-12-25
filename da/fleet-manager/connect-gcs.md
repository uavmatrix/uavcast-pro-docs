# Forbind en jordstation

> Tilslut en computer med QGroundControl eller Mission Planner til din organisations VPN med én Tailscale-kommando, og begynd at modtage drone-video og telemetri.

En jordstation (GCS) er den laptop eller pc, hvor en pilot kører QGroundControl, Mission Planner eller lignende. For at modtage en drones video og telemetri gennem Fleet Manager skal jordstationen være med i din organisations private VPN. Derefter bestemmer du, hvilke droner der streamer til den, med [stream-bindinger](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/).

Det tager cirka fem minutter pr. jordstation.

## Inden du går i gang

- **Rollen Ejer eller Admin.** Læsere kan se siden **Netværk**, men ikke godkendelsesnøglen eller forbindelseskommandoen, og de kan ikke aktivere VPN eller konfigurere enheder. De ser teksten *Bed en ejer eller administrator i denne organisation om at forbinde en ny enhed til VPN’en.*
- **VPN aktiveret** for organisationen. Hvis **Netværk** viser **Aktivér VPN-netværk**, så vælg det først. Se [Netværk og VPN](https://docs.uavmatrix.com/da/fleet-manager/network/).
- **Admin-rettigheder på computeren** til jordstationen, så du kan installere Tailscale og køre én kommando.
- Mindst én drone, der er [parret](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/) og tilsluttet VPN’en.

> **Fleet Manager kører sin egen VPN-server**
>
> Organisationens netværk bruger Tailscale-klienten, men Fleet Managers egen kontrolserver, ikke en tailscale.com-konto. Du behøver ikke oprette dig hos Tailscale. Hvis computeren allerede er på et andet Tailscale-netværk, flytter kommandoen nedenfor den til din organisations netværk.

## Forbind jordstationen til VPN’en

1. **Installer Tailscale** på jordstationen fra [tailscale.com/download](https://tailscale.com/download) (Windows, macOS eller Linux).

2. **Kopiér forbindelseskommandoen.** I Fleet Manager åbner du **Netværk**, bliver på fanen **Enheder** og finder **Forbind en enhed**. Under **GCS-forbindelseskommando** kopierer du kommandoen. Den ser sådan ud:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kortet Forbind en enhed med advarslen GCS Computer Only og tailscale up-kommandoen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Netværk → Enheder → Forbind en enhed, med advarslen om kun GCS-computer og kopiknappen ved siden af kommandoen (godkendelsesnøglen er gjort utydelig).*

   > **Kun til jordstationen**
   >
   > Indsæt ikke denne kommando i UAVcast-Pro, og kør den ikke på dronen. Droner tilslutter sig VPN’en under parringen, eller med **Send til drone** på samme side.

3. **Kør kommandoen som administrator.**

   - Windows: åbn **Terminal** eller **PowerShell** med **Kør som administrator**, og indsæt kommandoen.
   - macOS og Linux: indsæt den i en terminal med `sudo` foran.

   Når kommandoen returnerer uden fejl, er computeren på netværket. `tailscale status` viser de droner og andre enheder, den kan se.

4. **Find computeren under Forbundne enheder.** Tilbage i Fleet Manager vises computeren under **Forbundne enheder** med sit værtsnavn og en adresse på formen `100.x.y.z`. Vælg **Synkroniser**, hvis den ikke dukker op inden for få sekunder. En ny enhed får typen **Ukendt**, og et banner fortæller, hvor mange enheder der skal konfigureres.

5. **Markér den som jordstation.** I kolonnen **Type** vælger du **Konfigurer**. Vælg **Jordstation (GCS)**, vælg **Fortsæt**, og vælg derefter **Afslut opsætning**.

   ![Opsætningsguiden, der spørger Hvilken type enhed er dette, med Jordstation valgt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialogen Konfigurer: Hvilken type enhed er dette? med Jordstation (GCS) valgt for en laptop med navnet ops-laptop-03.*

Computeren har nu **GCS**-mærket og vises i listen **Jordstation**, når du tilføjer en stream-binding.

> **Navngiv jordstationer efter person eller position**
>
> Brug **Omdøb** i enhedens handlingsmenu (knappen **⋯**) til at give den et navn som "Felt-laptop – Team Nord". Bindingslisterne er meget nemmere at læse i en stor flåde.

## Start modtagelse af en drone

1. Gå til **Netværk → Stream-bindinger** og vælg **Tilføj binding**.

2. Vælg **Drone** og **Jordstation**, og vælg derefter **Opret binding**. Dronen skal være online.

3. Læs portene i kolonnen **Porte**, for eksempel `5600 / 14550`.

4. Lyt på disse porte i din jordstationssoftware:

   - **QGroundControl:** telemetri på UDP 14550 forbindes automatisk. Til video åbner du **Applikationsindstillinger → Video** (under **Generelt** i ældre versioner), sætter **Kilde** til **UDP h.264 Video Stream** og UDP-porten til bindingens videoport (**UDP URL** `0.0.0.0:<port>` i nyere versioner). For flere droner tilføjer du et UDP-link på hver bindings telemetriport under **Applikationsindstillinger → Comm Links**.
   - **Mission Planner:** vælg **UDP** i forbindelsesmenuen, vælg **Forbind**, og indtast telemetriporten.

Mere detaljer, herunder mange droner på én jordstation: [Stream-bindinger](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/) og [Stream til flere jordstationer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/).

## Godkendelsesnøglen

Kommandoen indeholder en genbrugelig nøgle til din organisations netværk. Den er gyldig i 90 dage og kan bruges på et vilkårligt antal jordstationer. Ejere og administratorer kan vælge opdateringsknappen i **Forbind en enhed** for at oprette en ny nøgle. Jordstationer, der allerede er tilsluttet, forbliver forbundet. Hvis kortet siger **Ingen gyldig godkendelsesnøgle tilgængelig. Generer en ny nøgle for at forbinde enheder.**, er nøglen udløbet, og du skal oprette en ny.

## Fjern en jordstation

Under **Netværk → Enheder** åbner du enhedens handlingsmenu og vælger **Fjern enhed**. Det fjerner den fra VPN’en og sletter dens stream-bindinger. Vil du forbinde den igen senere, skal du køre forbindelseskommandoen igen.

## Fejlfinding

- **Kommandoen fejler eller timer ud:** Kontrollér, at computeren kan nå `https://vpn-connect.uavmatrix.com`, og at nøglen ikke er udløbet.
- **Jordstationen er forbundet, men der er ingen telemetri eller video:** Kontrollér, at der findes en binding, at **Video** og **Telemetri** er slået til, og at jordstationssoftwaren lytter på bindingens porte. Windows-firewallen blokerer ofte indgående UDP for et nyt program. Se [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/) og [Ingen video i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/).
- **Kan ikke nå dronen over VPN:** Se [VPN er forbundet, men kan ikke nå dronen](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/
