# Fly utenfor synsrekkevidde over 4G

> Fly en drone over 4G/LTE med UAVcast-Pro, en mobilmodem og VPN fra Fleet Manager, med telemetri og direkte video i QGroundControl eller Mission Planner.

Denne guiden tar deg fra arbeidsbenken til en flyging over mobilnettet: telemetri og direkte video i QGroundControl eller Mission Planner, der begge ender har dekning. Den bruker VPN-en som følger med [Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/), og som er inkludert i UAVcast-Pro-lisensen din. Da trenger ingen av sidene offentlig IP-adresse eller portvideresending.

**Tid:** omtrent én time. **Du trenger:**

- En følgedatamaskin (Raspberry Pi 4 eller 5, eller en annen [støttet maskinvare](https://docs.uavmatrix.com/nb/reference/supported-hardware/)) med UAVcast-Pro [installert](https://docs.uavmatrix.com/nb/get-started/installation/) og [lisensen aktivert](https://docs.uavmatrix.com/nb/get-started/license-activation/).
- En MAVLink-flykontroller (ArduPilot eller PX4), en USB-datakabel eller TELEM-kabling.
- Et USB-modem for 4G/LTE og et SIM-kort med data. Slå av PIN-koden for SIM-kortet i en telefon først, det sparer deg for trøbbel.
- Et kamera, hvis du vil ha video.
- En bærbar PC med QGroundControl eller Mission Planner, og [Tailscale-klienten](https://tailscale.com/download).
- En [organisasjon i Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/set-up-organization/) der du er eier eller administrator.

> **Regler for flyging utenfor synsrekkevidde**
>
> Flyging utenfor synsrekkevidde (BVLOS) krever tillatelse i de fleste land. UAVcast-Pro gir deg forbindelsen; den operative godkjenningen, risikovurderingen og failsafe-løsningene er ditt ansvar.

## Slik henger det sammen

```text
Flykontroller     ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetri og video på portene til strømbindingen
```

Dronen sender MAVLink og H.264-video til VPN-adressen til den bærbare PC-en. VPN-en gjør at PC-en kan nås over 4G, som om begge var på samme lokalnettverk.

> **Vil du heller kjøre egen VPN?**
>
> Du kan bruke ditt eget ZeroTier-nettverk eller Tailscale-tailnet i stedet for Fleet Manager: se [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/) og [Fjerntilgang med Tailscale](https://docs.uavmatrix.com/nb/guides/remote-access-tailscale/). Steg 1, 2 og 7 til 9 under er de samme.

## 1. Koble til flykontrolleren

1. Koble flykontrolleren til følgedatamaskinen med USB, eller kable en TELEM-port (TX→RX, RX→TX, GND→GND) og aktiver MAVLink på porten (`SERIALx_PROTOCOL = 2` på ArduPilot, `MAV_x_CONFIG` på PX4).
2. I UAVcast-Pro åpner du **Flykontroller → Tilkobling**. Velg **USB** eller **UART / Seriell** under **Forbindelsestype**, og la **Port** og **Baud-hastighet** stå på **Automatisk**.
3. Vent til statusen **Tilkoblet** vises, og et fartøy står under **Fartøy**. Hvis det står på **Ingen heartbeat**, se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/).

## 2. Sett opp modemet

1. Koble til modemet og åpne **Modem**.
2. Sett **Aktiver mobilmodem?** til **Ja**, og velg **Modemtype**: **HiLink** for modemer som virker som en USB-nettverksadapter (for eksempel Huawei E3372h), **Tradisjonell (PPP)** for resten.
3. For et modem av typen tradisjonell (PPP): la **Access Point Name (valgfritt)** stå tomt. UAVcast-Pro finner APN-en for SIM-kortet ditt og husker den.
4. Under **Modemopplysninger** venter du til en mobiloperatør og en IPv4-adresse vises.
5. Gå til **Nettverk** og velg **Modemprioritet (utendørsmodus)**, slik at trafikken går via modemet også når det finnes Wi-Fi i nærheten.

Detaljer: [Mobilmodem](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/). Hvis modemet kobler seg til, men ingenting lastes: [Modem tilkoblet, men ingen internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/).

## 3. Slå på VPN-en i Fleet Manager

I Fleet Manager åpner du **Nettverk**. Hvis du ser **Aktiver VPN-nettverk**, velger du det. Dette oppretter det private nettverket til organisasjonen din. Se [Nettverk og VPN](https://docs.uavmatrix.com/nb/fleet-manager/network/).

## 4. Par dronen og sett den på VPN-en

1. I UAVcast-Pro går du til **Administrasjon → Flåtestyring** og velger **Koble til Fleet Manager**. Noter den 8-sifrede koden.
2. I Fleet Manager går du til **Flåte → Par enhet**, skriver inn koden og bekrefter enheten.
3. I trinnet **VPN-tilkobling** lar du **Aktiver VPN for denne dronen** stå avkrysset, og velger **Fullfør paringen**.
4. Dronen vises under **Nettverk → Tilkoblede enheter** med typen **UAV** og adressen `100.x.y.z`.

Full veiledning: [Legg til den første dronen i Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).

## 5. Sett den bærbare PC-en på VPN-en

1. Installer Tailscale på den bærbare PC-en. Du trenger ikke en Tailscale-konto: Fleet Manager kjører sin egen VPN-server.
2. I Fleet Manager går du til **Nettverk → Enheter**, kopierer **Tilkoblingskommando for GCS** under **Koble til en enhet**, og kjører den på den bærbare PC-en som administrator (`sudo` på macOS og Linux).
3. Den bærbare PC-en vises under **Tilkoblede enheter**. I kolonnen **Type** velger du **Konfigurer**, velger **Bakkestasjon (GCS)** og velger **Fullfør oppsettet**.
4. Test: `ping <drone VPN IP>` fra den bærbare PC-en. Nå kan du åpne dronens nettgrensesnitt på `http://<drone VPN IP>/`.

Detaljer og skjermbilder: [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

## 6. Send telemetri og video til den bærbare PC-en

1. I Fleet Manager går du til **Nettverk → Strømbindinger** og velger **Legg til binding**.
2. Velg dronen og den bærbare PC-en, og velg deretter **Opprett binding**. Fleet Manager sender målet til dronen. Det vises på dronens side **Bakkestasjoner** med et skyikon.
3. Les av video- og telemetriportene til bindingen i kolonnen **Porter**. For den første dronen på en bærbar PC er det standardverdiene, `5600` og `14550`.
4. På den bærbare PC-en tillater du innkommende UDP på disse portene i brannmuren (kommandoer i [Ingen video, sjekk 3](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Start kameraet

1. Åpne **Kamera → Kamerainnstillinger**, sett **Aktiver kamera?** til **Ja**, og velg kameraet under **Velg kamera**.
2. For LTE starter du med **Oppløsning** 1280×720, **Velg FPS** 15–20 og **Bitrate:** rundt 1000–1500 kbps.
3. Innstillingene lagres etter hvert som du endrer dem. Trykk på **Start** hvis kameraet ikke kjører ennå.

## 8. Åpne bakkestasjonen

- **QGroundControl** kobler seg til UDP 14550 selv. For video setter du **Source** til **UDP h.264 Video Stream** med bindingens videoport i videoinnstillingene.
- **Mission Planner**: velg **UDP**, trykk på **Connect**, og skriv inn telemetriporten til bindingen. For video setter du GStreamer-kilden som beskrevet på siden [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/).

## 9. Test på 4G før du flyr

1. Slå av Wi-Fi på følgedatamaskinen, eller flytt dronen bort fra den, slik at modemet er den eneste veien.
2. Sjekk dashbordet: **Mobilnett** tilkoblet, **VPN** tilkoblet, **Bakkestasjon** *Sender*, **Video** kjører.
3. Følg forbindelsen i 10 minutter på bakken, helst på startstedet. Se etter frysing av video og hull i telemetrien.
4. Under **Flykontroller → Tilkobling** sjekker du **GCS-failsafe-informasjon**. Hvis det står **Advarsel – GCS-failsafe er deaktivert**, aktiverer du GCS-failsafe på flykontrolleren (ArduPilot: `FS_GCS_ENABL` på Plane, `FS_GCS_ENABLE` på Copter; PX4: `NAV_DLL_ACT`) og velger handlingen, slik at dronen reagerer selv når forbindelsen brytes.

> **Ta opp hver flyging**
>
> Slå på **Ta opp automatisk når armert** under **Kamera → Opptak → Innstillinger**. Da får du video og en telemetrilogg fra hver flyging til senere gjennomgang: [Ta opp flyginger og gå gjennom dem](https://docs.uavmatrix.com/nb/guides/recording-flight-review/).

> **UAVnet utfases**
>
> UAVnet, den vertsbaserte ZeroTier-kontrolleren til UAVmatrix, avvikles til fordel for Fleet Manager. Hvis dronene dine bruker et UAVnet-nettverk i dag, flytt dem til VPN-en i Fleet Manager som beskrevet over.

## Neste steg

- [Send til flere bakkestasjoner](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/)
- [Legg til RTK-korreksjoner fra en NTRIP-caster](https://docs.uavmatrix.com/nb/guides/rtk-ntrip-caster/)
- Skal du administrere flere droner? [Legg inn en flåte i Fleet Manager](https://docs.uavmatrix.com/nb/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/nb/guides/bvlos-4g/
