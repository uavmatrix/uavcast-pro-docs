# Ingen video i QGroundControl eller Mission Planner

> Telemetrien virker, men videoen er sort i QGroundControl eller Mission Planner? Tjek kameraet, Aktivér video, destinations-IP, UDP 5600 og jordstationen.

Telemetrien kommer frem, og dronen vises på kortet, men videoområdet er sort, eller videovinduet i QGroundControl siger WAITING FOR VIDEO. Arbejd dig igennem tjekkene i rækkefølge. De fleste tilfælde løses med tjek 2 eller 3.

![QGroundControl Fly-visning forbundet til et ArduPilot-køretøj: værktøjslinje med Not Ready og Stabilize, en missionsrute med fem waypoints på kortet med No GPS Lock for Vehicle, og videovinduet i nederste venstre hjørne med WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Symptomet i QGroundControl: telemetrien kommer frem (Not Ready og Stabilize i værktøjslinjen, No GPS Lock fordi denne testopsætning ikke har GPS), men videovinduet i nederste venstre hjørne siger WAITING FOR VIDEO.*

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Video er sort i jordstationen og i live-forhåndsvisningen i UAVcast-Pro | Kameraet kører ikke på dronen | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-1) |
| Live-forhåndsvisningen virker, men jordstationen er stadig sort | Aktivér video er slået fra for denne jordstation, eller IP’en er forkert | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-2) |
| Virkede hjemme på Wi-Fi, men sort over 4G | Destinationen bruger en lokal IP i stedet for VPN-IP’en | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-2) |
| Alt ser rigtigt ud, men stadig sort på Windows | Firewallen blokerer indgående UDP på port 5600 | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl viser video, Mission Planner gør ikke | Mission Planner har ingen GStreamer-kilde sat op | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-4) |

## Tjek 1: Bekræft at kameraet streamer på dronen

Producerer dronen ingen video, hjælper ingen indstilling i jordstationen.

1. Åbn webgrænsefladen i UAVcast-Pro, og gå til **Kamera → Kameraindstillinger**.
2. Tjek, at **Aktivér kamera?** er **Ja**, og at et kamera er valgt under **Vælg kamera**.
3. Tjek, at kameraet kører: rækken **Video** på dashboardet skal sige **Kører**. Er det stoppet, trykker du på **Start** på kamerasiden (knappen hedder **Genstart**, mens kameraet kører).
4. Slå **Aktivér live-forhåndsvisning?** til, og kig på **Live-forhåndsvisning**. Ser du et billede, virker kameraet, og du kan gå til tjek 2.
5. Siger **Vælg kamera**, at **Ingen kameraer tilgængelige**, så gå til [Kamera ikke fundet](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/).

![Siden Kameraindstillinger i UAVcast-Pro med CAM 1 aktiveret og panelet Live-forhåndsvisning, der viser Ingen video tilgængelig](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameraindstillinger med CAM 1 aktiveret. Live-forhåndsvisning viser Ingen video tilgængelig, indtil Aktivér live-forhåndsvisning? er markeret.*

> **Forhåndsvisningen er ikke jordstationens stream**
>
> Browserforhåndsvisningen går gennem den indbyggede medieserver (WebRTC på port 8889). Jordstationen får en separat H.264-stream over UDP. En fungerende forhåndsvisning beviser, at kameraet virker, ikke at UDP-streamen når din laptop.

Siger **Handlingslogfiler** på kamerasiden, at et kamera *does not support* en opløsning, så vælg en anden værdi under **Opløsning**. UAVcast-Pro falder tilbage til den største understøttede størrelse og logger, hvilken den brugte.

## Tjek 2: Tjek destinationen i jordstationen

UAVcast-Pro sender kun video til destinationer, hvor video er slået til. Telemetri og video har separate kontakter, og **begge er slået fra på en ny destination**.

1. Gå til **Jordstationer**, og find kortet for den computer, der kører din jordstation.
2. Sørg for, at **Aktivér endpoint** og **Aktivér video** begge er slået til.
3. Tjek **Destinations-IP eller vært**. Det skal være IPv4-adressen på jordstationens computer, set fra dronen. Værtsnavne accepteres ikke.
4. Tjek, at **Videoport** er `5600`, eller den port din jordstation lytter på.
5. Felter gemmes, når du forlader dem eller trykker på Enter. Et grønt flueben bekræfter, at de er gemt.

![Videoport 5600 og kontakten Aktivér video slået til](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Jordstationer: en destination med Aktivér video slået til og Videoport 5600.*

> **Flyver du over 4G? Brug VPN-IP'en**
>
> Over et mobilnet kan dronen ikke nå din laptops lokale adresse (som `192.168.1.20`). Brug den adresse, din laptop har på VPN'et (Fleet Manager-VPN, Tailscale eller ZeroTier). På Windows kører du `ipconfig` og leder efter Tailscale- eller ZeroTier-adapteren.

Bruger du Fleet Manager? Destinationer oprettes for dig, når du tilføjer en stream-binding, og hver ekstra drone på den samme jordstation får sine egne porte. Tjek videoporten, der vises på bindingen, ikke 5600. Se [Stream-bindinger](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/).

## Tjek 3: Tillad UDP 5600 gennem firewallen

Video kommer ind som indgående UDP-trafik. På Windows blokeres det som standard, også selv når telemetrien kommer igennem, fordi jordstationen har bedt om en undtagelse.

**Windows**

Åbn **PowerShell as Administrator**, og kør:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier- og Tailscale-adaptere er ofte klassificeret som et *Public*-netværk. En regel, der oprettes på denne måde, gælder for alle profiler.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Firewallen på macOS tillader indgående UDP for apps, du godkender. Klikkede du på *Afvis*, da QGroundControl først startede, så tillad den igen under **Systemindstillinger → Netværk → Firewall → Indstillinger**.

## Tjek 4: Sæt video op i jordstationen

**QGroundControl**

1. Klik på **Q**-ikonet, og derefter på **Application Settings**.
2. Åbn videoindstillingerne (**Video**, eller **General → Video** i ældre versioner).
3. Sæt **Source** til **UDP h.264 Video Stream**, og tjek, at UDP-adressen bruger port `5600` (**UDP URL** `0.0.0.0:5600` i nyere versioner, **UDP Port** `5600` i ældre).
4. Gå tilbage til Fly-visningen. Videoflisen skal vise et billede inden for få sekunder.

**Mission Planner**

Mission Planner viser video i HUD'et. Bliver det sort, så angiv kilden manuelt:

1. Højreklik på HUD'et, og vælg **Video → Set GStreamer Source**.
2. Indsæt denne pipeline, og bekræft:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Tjek 5: Test streamen uden jordstation

Det tager jordstationssoftwaren ud af billedet. Åbner der sig et vindue med video, er dronen, netværket og firewallen i orden, og problemet ligger i indstillingerne i jordstationen.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: vælg Complete-installationen**
>
> Når du installerer GStreamer (MSVC 64-bit runtime), så vælg **Complete**. Typical-installationen udelader H.264-dekoderen, og kommandoen fejler med `no element "avdec_h264"`.

Luk testen, før du åbner jordstationen igen: kun ét program kan lytte på port 5600 ad gangen. Trin-for-trin-opsætning af modtageren: [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/) og GStreamer på [Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video nu, men hakkende over 4G?**
>
> Se [Hakkende eller forsinket video](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/).

## Stadig ingen video?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Kameraserver** valgt på listen, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med din UAVcast-Pro-version, kameramodellen og den jordstation, du bruger.

Relateret: [Kameraindstillinger](https://docs.uavmatrix.com/da/uavcast-pro/camera/) · [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/
