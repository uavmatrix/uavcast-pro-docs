# Ingen video i QGroundControl eller Mission Planner

> Telemetrien virker, men videoen er svart i QGroundControl eller Mission Planner? Sjekk kameraet, Aktiver video, IP-adressen til målet, UDP 5600 og brannmuren.

Telemetrien kommer frem, og dronen vises på kartet, men videoområdet er svart, eller videovinduet i QGroundControl sier **WAITING FOR VIDEO**. Gå gjennom sjekkene i rekkefølge. De fleste tilfeller løses med sjekk 2 eller 3.

![QGroundControl Fly view koblet til et ArduPilot-fartøy: verktøylinjen med Not Ready og Stabilize, et oppdrag med fem waypoints på kartet med No GPS Lock for Vehicle, og videovinduet nederst til venstre som viser WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Symptomet i QGroundControl: telemetrien kommer frem (Not Ready og Stabilize i verktøylinjen; No GPS Lock fordi dette benkoppsettet ikke har GPS), men videovinduet nederst til venstre sier WAITING FOR VIDEO.*

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Videoen er svart i bakkestasjonen og i den direkte forhåndsvisningen i UAVcast-Pro | Kameraet kjører ikke på dronen | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-1) |
| Direkte forhåndsvisning fungerer, bakkestasjonen er fortsatt svart | Aktiver video er av for denne bakkestasjonen, eller IP-adressen er feil | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-2) |
| Fungerte på Wi-Fi hjemme, svart over 4G | Målet bruker en lokal IP-adresse i stedet for VPN-adressen | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-2) |
| Alt ser riktig ut, fortsatt svart på Windows | Brannmuren blokkerer innkommende UDP på port 5600 | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl viser video, Mission Planner gjør ikke det | Mission Planner har ingen GStreamer-kilde satt | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-4) |

## Sjekk 1: Bekreft at kameraet sender på dronen

Hvis dronen ikke lager video, hjelper ingen innstilling i bakkestasjonen.

1. Åpne nettgrensesnittet til UAVcast-Pro og gå til **Kamera → Kamerainnstillinger**.
2. Sjekk at **Aktiver kamera?** er **Ja**, og at et kamera er valgt i **Velg kamera**.
3. Sjekk at kameraet kjører: raden **Video** på dashbordet skal si **Kjører**. Hvis det er stoppet, trykk på **Start** på kamerasiden (knappen heter **Start på nytt** mens kameraet kjører).
4. Slå på **Aktiver direkte forhåndsvisning?** og se på **Direkte forhåndsvisning**. Hvis du ser et bilde, fungerer kameraet, og du kan gå til sjekk 2.
5. Hvis **Velg kamera** sier **Ingen kameraer tilgjengelig**, gå til [Kamera ikke funnet](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/).

![Kamerainnstillinger i UAVcast-Pro med CAM 1 aktivert og panelet for direkte forhåndsvisning som viser Ingen video tilgjengelig](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kamerainnstillinger med CAM 1 aktivert. Direkte forhåndsvisning viser Ingen video tilgjengelig til Aktiver direkte forhåndsvisning? er krysset av.*

> **Forhåndsvisningen er ikke strømmen til bakkestasjonen**
>
> Forhåndsvisningen i nettleseren går gjennom den innebygde mediaserveren (WebRTC på port 8889). Bakkestasjonen får en egen H.264-strøm over UDP. En fungerende forhåndsvisning beviser at kameraet virker, ikke at UDP-strømmen når den bærbare datamaskinen din.

Hvis **Handlingslogger** på kamerasiden sier at et kamera *does not support* en oppløsning, velg en annen verdi under **Oppløsning**. UAVcast-Pro går tilbake til største støttede størrelse, og logger hvilken den brukte.

## Sjekk 2: Sjekk målet i bakkestasjonen

UAVcast-Pro sender bare video til mål der video er slått på. Telemetri og video har egne brytere, og **begge er av på et nytt mål**.

1. Gå til **Bakkestasjoner** og finn kortet for datamaskinen som kjører bakkestasjonen.
2. Sjekk at **Aktiver endepunkt** og **Aktiver video** begge er på.
3. Sjekk **Mål-IP eller vert**. Det må være IPv4-adressen til datamaskinen med bakkestasjonen, sett fra dronen. Vertsnavn godtas ikke.
4. Sjekk at **Videoport** er `5600`, eller porten bakkestasjonen din lytter på.
5. Felt lagres når du forlater dem eller trykker Enter. En grønn hake bekrefter lagringen.

![Videoport 5600 og bryteren Aktiver video slått på](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Bakkestasjoner: et mål med Aktiver video på og Videoport 5600.*

> **Flyr du over 4G? Bruk VPN-IP-en**
>
> Over en mobilforbindelse kan dronen ikke nå den lokale adressen på datamaskinen din (som `192.168.1.20`). Bruk adressen datamaskinen har på VPN-en (VPN i Fleet Manager, Tailscale eller ZeroTier). På Windows kjører du `ipconfig` og ser etter Tailscale- eller ZeroTier-adapteren.

Bruker du Fleet Manager? Mål opprettes for deg når du legger til en strømbinding, og hver ekstra drone på samme bakkestasjon får sine egne porter. Sjekk videoporten som vises på bindingen, ikke 5600. Se [Strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/).

## Sjekk 3: Åpne UDP 5600 i brannmuren

Video kommer inn som innkommende UDP-trafikk. På Windows er dette blokkert som standard, også når telemetrien slipper gjennom, fordi bakkestasjonen ba om et unntak.

**Windows**

Åpne **PowerShell som administrator** og kjør:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier- og Tailscale-adapterne blir ofte klassifisert som et *offentlig* nettverk. En regel laget slik gjelder for alle profiler.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Brannmuren på macOS slipper inn innkommende UDP for apper du godkjenner. Hvis du klikket på *Avslå* da QGroundControl startet første gang, tillat det igjen under **Systeminnstillinger → Nettverk → Brannmur → Alternativer**.

## Sjekk 4: Sett opp video i bakkestasjonen

**QGroundControl**

1. Klikk på **Q**-ikonet, og deretter **Application Settings**.
2. Åpne videoinnstillingene (**Video**, eller **General → Video** i eldre versjoner).
3. Sett **Source** til **UDP h.264 Video Stream**, og sjekk at UDP-adressen bruker port `5600` (**UDP URL** `0.0.0.0:5600` i nyere versjoner, **UDP Port** `5600` i eldre).
4. Gå tilbake til Fly view. Videoflisen skal vise et bilde i løpet av noen få sekunder.

**Mission Planner**

Mission Planner viser video i HUD-en. Hvis den er svart, sett kilden manuelt:

1. Høyreklikk på HUD-en og velg **Video → Set GStreamer Source**.
2. Lim inn denne pipelinen og bekreft:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Sjekk 5: Test strømmen uten bakkestasjon

Dette tar bakkestasjonsprogrammet ut av bildet. Hvis et vindu med video åpnes, er dronen, nettverket og brannmuren i orden, og problemet ligger i innstillingene i bakkestasjonen.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: velg Complete-installasjonen**
>
> Når du installerer GStreamer (MSVC 64-bit-runtime), velg **Complete**. Typical-installasjonen utelater H.264-dekoderen, og kommandoen feiler med `no element "avdec_h264"`.

Lukk testen før du åpner bakkestasjonen igjen: bare ett program kan lytte på port 5600 om gangen. Trinnvis oppsett av mottakeren: [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/), og GStreamer på [Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video nå, men hakkete over 4G?**
>
> Se [Hakkete eller forsinket video](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/).

## Fortsatt ingen video?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Kameraserver** valgt i loggelisten, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med versjonen av UAVcast-Pro, kameramodellen og bakkestasjonen du bruker.

Se også: [Kamerainnstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/camera/) · [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/
