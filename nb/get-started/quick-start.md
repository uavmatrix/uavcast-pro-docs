# Hurtigstart

> Koble en MAVLink-flykontroller til UAVcast-Pro og få telemetri og direkte video i Mission Planner eller QGroundControl, først på ditt lokale nettverk og deretter over 4G/LTE.

Denne veiledningen tar en drone med UAVcast-Pro installert frem til direkte telemetri og video i Mission Planner eller QGroundControl. Du gjør det først på ditt lokale nettverk, der det er færre ting som kan gå galt, og bytter deretter til 4G/LTE. Den lokale delen tar omtrent 10 minutter.

## Før du begynner

- UAVcast-Pro er installert, og enheten er startet på nytt. Se [Installasjon](https://docs.uavmatrix.com/nb/get-started/installation/).
- Lisensnøkkelen din. Se [Lisens og aktivering](https://docs.uavmatrix.com/nb/get-started/license-activation/).
- Flykontrolleren er koblet til følgedatamaskinen via USB eller en TELEM-port, og den har strøm.
- Et kamera er koblet til (valgfritt).
- En bærbar PC med Mission Planner eller QGroundControl på **samme nettverk** som dronen. Noter IP-adressen til den bærbare PC-en (`ipconfig` på Windows, `ip a` på Linux, **Systeminnstillinger → Nettverk** på macOS).

## 1. Aktiver lisensen

> Du trenger en UAVcast-Pro-lisens for å aktivere dronen. Kjøp en i UAVmatrix-butikken.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

1. Åpne `http://<drone-ip>` i en nettleser. Du havner på **Applikasjon**.
2. Lim nøkkelen inn i **Skriv inn lisensnøkkel** og velg **Valider**.

Sidepanelet låses opp. Gå nå til **Brukere**, velg **Legg til bruker** og opprett en administratorkonto, slik at nettgrensesnittet ikke er åpent for alle på nettverket.

## 2. Koble til flykontrolleren

1. Gå til **Flykontroller → Tilkobling**.
2. Under **Forbindelsestype** velger du **USB** eller **UART / Seriell**, avhengig av kablingen din.
3. La **Port** og **Baud-hastighet** stå på **Automatisk**.
4. Hvis statuspanelet viser **Forbindelsen er stoppet**, velger du **Koble til**.
5. Vent til tilstanden endres til **Tilkoblet**. **MAVLink-informasjon** fylles med kjøretøytype, flymodus, GPS og batteri, og øverste linje viser **FC tilkoblet**.

![Flykontroller-siden for tilkobling som viser Tilkoblet over USB, tilkoblingssjekken med fire godkjente trinn og MAVLink-inspektøren](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flykontroller → Tilkobling med en fungerende USB-forbindelse.*

Står du fast på **Venter på enhet**, **Finner baudrate** eller **Ingen heartbeat**? Velg **Finn automatisk** og les panelet **Tilkoblingssjekk**: det sier hva som er galt først. Mer finner du under [Flykontroller](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/).

## 3. Send telemetri og video til den bærbare PC-en

1. Gå til **Bakkestasjoner**. Der finnes allerede ett tomt destinasjonskort.
2. Skriv inn et **Navn**, for eksempel `Laptop`.
3. I **Mål-IP eller vert** skriver du inn den bærbare PC-ens IPv4-adresse, for eksempel `192.168.1.20`, og trykker Enter. Et grønt hakemerke betyr at den er lagret.
4. La **Telemetriport** stå på `14550` og **Videoport** på `5600`.
5. Slå på **Aktiver telemetri**.
6. Slå på **Aktiver video** hvis du har et kamera.

Feltene lagres når du forlater dem. Det finnes ingen lagre-knapp.

## 4. Start kameraet

Hopp over dette hvis du ikke har et kamera.

1. Gå til **Kamera → Kamerainnstillinger**.
2. Sett **Aktiver kamera?** til **Ja**.
3. Velg **KAM 1**-plassen og velg kameraet ditt, for eksempel *Raspberry Pi Camera - imx708 (CSI)* eller USB-webkameraet ditt.
4. Under **Kamerainnstillinger** velger du en **Oppløsning**. Start med `1280x720` eller nærmeste størrelse kameraet støtter.
5. La **Velg FPS** stå på **Auto** og **Bitrate** på `0` (auto).
6. Under **Strøminnstillinger** krysser du av for **Aktiver direkte forhåndsvisning?** og velger **Start**. **Direkte forhåndsvisning** viser bildet.

## 5. Åpne bakkestasjonen

**QGroundControl**

QGroundControl lytter på UDP 14550 som standard, så dronen dukker opp av seg selv i løpet av noen få sekunder.

For video: klikk på **Q**-ikonet → **Application Settings** → **Video** (i eldre versjoner, **Video**-seksjonen under **General**). Sett **Source** til **UDP h.264 Video Stream** og behold standard UDP-port `5600`. Videoen vises i Fly view.

**Mission Planner**

Øverst til høyre velger du **UDP**, velger **Connect** og godtar port `14550`.

![Mission Planner-visningen Flight Data koblet til over UDP: forbindelsesboksen øverst til høyre viser UDP, forbindelsen UDP14550-1-QUADRO og knappen DISCONNECT. HUD-en viser DISARMED, Unhealthy AHRS og GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner koblet til over UDP 14550: forbindelsesboksen (øverst til høyre) viser forbindelsen og DISCONNECT. Benkoppsett uten GPS, derfor Unhealthy AHRS og GPS: No Fix på HUD-en.*

For video: høyreklikk på HUD-en → **Video** → **Set GStreamer Source**, og lim inn:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Fullstendige gjennomganger med skjermbilder og løsninger finner du under [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/android/), og GStreamer på [Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/).

> **Brannmur i Windows**
>
> Windows blokkerer innkommende UDP med mindre appen har bedt om et unntak. Hvis telemetri eller video ikke kommer frem, tillat Mission Planner eller QGroundControl gjennom brannmuren for **private og offentlige** nettverk, eller åpne UDP 14550 og 5600.

Nå har du telemetri og video på det lokale nettverket. Raden **Bakkestasjon** på dashbordet viser *Sender · … pakker/s*.

## 6. Fly over 4G/LTE

Over et mobilnett har dronen ingen adresse som den bærbare PC-en din kan nå, så begge må koble seg til samme VPN. VPN-en i Fleet Manager følger med lisensen din.

1. Koble til modemet. Under **Modem** setter du **Modemtype** til **HiLink** eller **Tradisjonell (PPP)**. La **Access Point Name** være tomt: UAVcast-Pro finner APN-en selv. Se [Mobilmodem](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/).
2. Logg inn i [Fleet Manager](https://fleet-manager.uavmatrix.com/), åpne **Nettverk** og velg **Aktiver VPN-nettverk** hvis det ikke er på ennå.
3. Par dronen: i UAVcast-Pro går du til **Administrasjon → Flåtestyring → Koble til Fleet Manager**, og skriver inn koden i Fleet Manager under **Flåte → Par enhet**. La **Aktiver VPN for denne dronen** være krysset av.
4. Koble den bærbare PC-en til VPN-et: installer Tailscale og kjør **Tilkoblingskommando for GCS** fra siden **Nettverk** i Fleet Manager, og merk deretter den bærbare PC-en som en **Bakkestasjon (GCS)**.
5. Under **Nettverk → Strømbindinger** legger du til en binding fra dronen til den bærbare PC-en. Fleet Manager sender målet til dronen, og kolonnen **Porter** viser hvilke porter du skal lytte på.
6. Under **Nettverk** i UAVcast-Pro velger du **Modemprioritet (utendørsmodus)**, slik at trafikken går over modemet når Wi-Fi faller bort.

Full gjennomgang: [Fly utenfor synsrekkevidde over 4G](https://docs.uavmatrix.com/nb/guides/bvlos-4g/). Har du allerede et eget Tailscale- eller ZeroTier-nettverk? Koble dronen og den bærbare PC-en til det i stedet, og bruk den bærbare PC-ens VPN-IP som mål. Se [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/).

> **Sett en GCS-failsafe før du flyr over LTE**
>
> Mobilforbindelser faller ut. Sørg for at flykontrolleren har en GCS-failsafe konfigurert (`FS_GCS_ENABLE` på ArduPilot, `NAV_DLL_ACT` på PX4). Den øverste linjen viser **GCS-failsafe aktivert** eller **GCS-failsafe deaktivert**.

## Neste steg

- [To kameraer, RC-bytte og dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/)
- [Ta opp hver flytur på dronen](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/)
- [RTK-korreksjoner over 4G med NTRIP](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/)
- [Par dronen med Fleet Manager](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/nb/get-started/quick-start/
