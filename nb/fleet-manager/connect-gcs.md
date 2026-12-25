# Koble til en bakkestasjon

> Koble en QGroundControl- eller Mission Planner-maskin til organisasjonens VPN med én Tailscale-kommando, og begynn å motta video og telemetri fra dronen.

En bakkestasjon (GCS) er laptopen eller PC-en der piloten kjører QGroundControl, Mission Planner eller lignende. For å motta en drones video og telemetri gjennom Fleet Manager, må bakkestasjonen koble seg til organisasjonens private VPN. Deretter bestemmer du hvilke droner som skal strømme til den, med [strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/).

Dette tar ca. fem minutter per bakkestasjon.

## Før du begynner

- **Rollen eier eller administrator.** Observatører kan se siden **Nettverk**, men ikke autentiseringsnøkkelen eller tilkoblingskommandoen, og de kan ikke aktivere VPN eller konfigurere enheter. De ser *Be en eier eller administrator i denne organisasjonen om å koble en ny enhet til VPN-et.*
- **VPN aktivert** for organisasjonen. Hvis **Nettverk** viser **Aktiver VPN-nettverk**, velger du den først. Se [Nettverk og VPN](https://docs.uavmatrix.com/nb/fleet-manager/network/).
- **Administratorrettigheter på bakkestasjonen**, for å installere Tailscale og kjøre én kommando.
- Minst én drone [paret](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/) og koblet til VPN-et.

> **Fleet Manager kjører sin egen VPN-server**
>
> Organisasjonens nettverk bruker Tailscale-klienten, men Fleet Manager har sin egen kontrollserver, ikke en tailscale.com-konto. Du trenger ikke å registrere deg hos Tailscale. Hvis maskinen allerede er på et annet Tailscale-nettverk, flytter kommandoen under den over til organisasjonens nettverk.

## Koble bakkestasjonen til VPN-et

1. **Installer Tailscale** på bakkestasjonen fra [tailscale.com/download](https://tailscale.com/download) (Windows, macOS eller Linux).

2. **Kopier tilkoblingskommandoen.** I Fleet Manager åpner du **Nettverk**, blir på fanen **Enheter** og finner **Koble til en enhet**. Under **Tilkoblingskommando for GCS** kopierer du kommandoen. Den ser slik ut:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kortet Koble til en enhet med advarselen om GCS-maskin og tailscale up-kommandoen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Nettverk → Enheter → Koble til en enhet, med advarselen om GCS-maskin og kopieringsknappen ved siden av kommandoen (autentiseringsnøkkel slørt).*

   > **Kun for bakkestasjonen**
   >
   > Ikke lim inn denne kommandoen i UAVcast-Pro, og ikke kjør den på dronen. Droner blir med i VPN-et under paringen, eller med **Send til drone** på samme side.

3. **Kjør kommandoen som administrator.**

   - Windows: åpne **Terminal** eller **PowerShell** med **Kjør som administrator**, og lim inn kommandoen.
   - macOS og Linux: lim den inn i en terminal, med `sudo` foran.

   Når kommandoen er ferdig uten feil, er maskinen på nettverket. `tailscale status` viser droner og andre enheter den kan se.

4. **Finn maskinen under Tilkoblede enheter.** Tilbake i Fleet Manager vises maskinen under **Tilkoblede enheter** med vertsnavnet og en adresse på formen `100.x.y.z`. Velg **Synkroniser** hvis den ikke dukker opp i løpet av noen sekunder. En ny enhet har typen **Ukjent**, og et banner viser hvor mange enheter som må konfigureres.

5. **Merk den som bakkestasjon.** I kolonnen **Type** velger du **Konfigurer**. Velg **Bakkestasjon (GCS)**, velg **Fortsett**, og deretter **Fullfør oppsettet**.

   ![Oppsettveiviseren som spør hva slags enhet dette er, med Bakkestasjon valgt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialogen Konfigurer: hva slags enhet dette er, med Bakkestasjon (GCS) valgt for en laptop som heter ops-laptop-03.*

Maskinen har nå merket **GCS**, og den vises i listen **Bakkestasjon** når du legger til en strømbinding.

> **Gi bakkestasjonene navn etter person eller stilling**
>
> Velg **Gi nytt navn** i enhetens handlingsmeny (knappen **⋯**), og gi den et navn som «Feltlaptop – Team Nord». Bindingslistene blir mye enklere å lese i en stor flåte.

## Begynn å motta en drone

1. Gå til **Nettverk → Strømbindinger** og velg **Legg til binding**.

2. Velg **Drone** og **Bakkestasjon**, og velg deretter **Opprett binding**. Dronen må være tilkoblet.

3. Les portene i kolonnen **Porter**, for eksempel `5600 / 14550`.

4. I bakkestasjonsprogramvaren lytter du på disse portene:

   - **QGroundControl:** Telemetri på UDP 14550 kobles til automatisk. For video åpner du **Application Settings → Video** (under **General** i eldre versjoner), setter **Source** til **UDP h.264 Video Stream** og UDP-porten til bindingens videoport (**UDP URL** `0.0.0.0:<port>` i nyere versjoner). For flere droner legger du til en UDP-forbindelse på telemetriporten for hver binding under **Application Settings → Comm Links**.
   - **Mission Planner:** velg **UDP** i rullegardinlisten, velg **Connect** og skriv inn telemetriporten.

Mer om dette, også flere droner på én bakkestasjon: [Strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/) og [Strøm til flere bakkestasjoner](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/).

## Autentiseringsnøkkelen

Kommandoen inneholder en gjenbrukbar nøkkel for organisasjonens nettverk. Den er gyldig i 90 dager og kan brukes på et vilkårlig antall bakkestasjoner. Eiere og administratorer kan velge oppdateringsknappen i **Koble til en enhet** for å lage en ny nøkkel. Bakkestasjoner som allerede er med, forblir tilkoblet. Hvis kortet sier **Ingen gyldig autentiseringsnøkkel tilgjengelig. Generer en ny nøkkel for å koble til enheter.**, er nøkkelen utløpt. Lag en ny.

## Fjern en bakkestasjon

Under **Nettverk → Enheter** åpner du enhetens handlingsmeny og velger **Fjern enhet**. Dette fjerner den fra VPN-et og sletter bindingene. For å koble den til igjen senere kjører du tilkoblingskommandoen på nytt.

## Feilsøking

- **Kommandoen feiler eller tidsavbrytes:** Sjekk at maskinen kan nå `https://vpn-connect.uavmatrix.com`, og at nøkkelen ikke er utløpt.
- **Bakkestasjonen er tilkoblet, men det kommer ingen telemetri eller video:** Sjekk at det finnes en binding, at **Video** og **Telemetri** er slått på, og at bakkestasjonsprogramvaren lytter på bindingens porter. Brannmuren i Windows blokkerer ofte innkommende UDP for et nytt program. Se [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/) og [Ingen video i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/).
- **Kan ikke nå dronen over VPN:** Se [VPN tilkoblet, men kan ikke nå dronen](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/
