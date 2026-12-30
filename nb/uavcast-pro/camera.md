# Kamerainnstillinger

> Sett opp et Raspberry Pi-kamera eller et USB-webkamera i UAVcast-Pro, og strøm lavforsinket H.264-video over UDP til QGroundControl eller Mission Planner. Oppløsning, FPS og bitrate.

UAVcast-Pro henter video fra et CSI-kamera på en Raspberry Pi eller et USB-webkamera, koder den som H.264 og sender den som RTP over UDP til alle bakkestasjoner som har **Aktiver video** slått på. Mission Planner og QGroundControl spiller den av direkte på port 5600. En kopi av strømmen mater den direkte forhåndsvisningen i nettgrensesnittet og opptakeren på dronen. Åpne **Kamera → Kamerainnstillinger**.

![Kamerakontrollpanel med KAM 1 satt til et Raspberry Pi-kamera, kamerainnstillinger for oppløsning, FPS, bitrate og strømgjenoppretting, og panelet for direkte forhåndsvisning](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kamerainnstillinger med et Raspberry Pi-kamera som KAM 1 på 1536×864 og 30 FPS, bitrate Auto. Direkte forhåndsvisning er av her.*

## Sett opp kameraet

1. Koble til kameraet og gå til **Kamera → Kamerainnstillinger**.
2. Sett **Aktiver kamera?** til **Ja**.
3. Klikk på plassen **KAM 1** og velg kameraet. CSI-kameraer vises som *Raspberry Pi Camera - imx708 (CSI)* eller lignende. USB-kameraer vises med navnet sitt.
4. Under **Kamerainnstillinger** velger du en **Oppløsning** som kameraet støtter. Størrelser som ikke støttes, er merket.
5. La **Velg FPS** stå på **Auto**, og **Bitrate** på `0` (auto), for å starte med.
6. Under **Strøminnstillinger** krysser du av for **Aktiver direkte forhåndsvisning?** og velger **Start**.
7. På [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) slår du på **Aktiver video** for hver bakkestasjon som skal få video.

Hvis ingen kamera vises i listen, se **Handlingslogger** nederst på siden. De viser alle enhetene kameradetektoren sjekket, og hvorfor den hoppet over dem.

## Innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver kamera?** | **Ja** | **Ja**, **Nei** | **Nei** stopper videoen helt. |
| **KAM 1** | Raspberry Pi-kamera | Oppdagede kameraer, **Nettverkskamera (RTSP)…**, **Skriv inn egendefinert pipeline** | Velg **Nettverkskamera (RTSP)…** for et IP-kamera eller gimbal. Se [Nettverkskameraer (IP)](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/). Velg **Skriv inn egendefinert pipeline** for å skrive din egen GStreamer-pipeline. Se [Egendefinert pipeline](https://docs.uavmatrix.com/nb/uavcast-pro/camera/custom-pipeline/). |
| **Oppløsning** | `640x480` | Størrelsene kameraet melder | Hvis kameraet ikke kan levere størrelsen, går UAVcast-Pro til den største støttede størrelsen og logger hvilken den brukte. |
| **Velg FPS** | **Auto** | **Auto** eller bildefrekvensene kameraet støtter ved denne oppløsningen | **Auto** lar kameraet velge. |
| **Bitrate** | `0` (**Auto**) | 0–10000 kbps, i steg på 100 | Sett en fast verdi for mobilforbindelser. |
| **Gjenopprettingshastighet for strømmen** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 bilder | Intervall for nøkkelbilder. Lavere verdier gir raskere gjenoppretting etter pakketap og fjerner grått utsmøring over VPN, på bekostning av båndbredde. |
| **Speilinnstillinger** | Av | **Vertikal speiling**, **Horisontal speiling** | CSI-kameraer. |
| **Rotasjon** | `0°` | 0°, 90°, 180°, 270° | USB og andre kameraer som ikke er CSI. |
| **Aktiver direkte forhåndsvisning?** | På | På, av | Forhåndsvisning på denne siden og i Flykart. Opptak bruker også denne kopien av strømmen. |

Innstillingene lagres etter hvert som du endrer dem. Hvis en kjørende strøm ikke tar i bruk en endring, velger du **Start på nytt** under **Strøminnstillinger**.

## Velg innstillinger for forbindelsen

Det finnes ingen enkelt riktig innstilling. Bitraten må få plass i den svakeste delen av forbindelsen, med rom igjen til telemetrien. Utgangspunkter for ett kamera:

| Forbindelse | Oppløsning | FPS | Bitrate | Gjenopprettingshastighet for strømmen |
| --- | --- | --- | --- | --- |
| Lokalt Wi-Fi eller Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| God 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 bilder |
| Svakt 4G eller lang rekkevidde | 1280x720 eller 854x480 | 15–20 | 800–1200 kbps | 15 bilder |

Hvis bildet fryser eller får grå utsmøring etter pakketap, senk bitraten først. Senk deretter **Gjenopprettingshastighet for strømmen**, slik at nøkkelbilder kommer oftere.

### CPU-belastning

Indikatoren **Systembelastning** viser hvor hardt koderen jobber. På en Raspberry Pi 5 kodes hver strøm i programvare (Pi 5 har ingen H.264-koder), så høye oppløsninger eller to strømmer kan belaste CPU-en fullt. Når den varsler *CPU-en er nær grensen. Senk oppløsningen eller bitraten.*, gjør du det før du flyr.

## Direkte forhåndsvisning

**Direkte forhåndsvisning** spiller strømmen i nettleseren gjennom den innebygde mediaserveren (WebRTC på port **8889**). Den ligger noen hundre millisekunder bak UDP-strømmen som bakkestasjonen får, avhengig av nettverket. Bruk knappen for å åpne i en ny fane hvis du vil se på fullskjerm. Nettlesere starter forhåndsvisningen uten lyd. Slå lyden på i spilleren hvis du bruker [lyd](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/).

Forhåndsvisningen krever at nettleseren kan nå port 8889 på dronen direkte. Den fungerer på LAN og over en VPN, men ikke gjennom Fleet Managers **Open via Proxy**, som bare bærer nettgrensesnittet. Over internett når du dronen på dens egen VPN-adresse (Tailscale eller ZeroTier) for å se forhåndsvisningen.

## Slik sendes strømmen

| Strøm | Transport | Port på bakkestasjonen |
| --- | --- | --- |
| Kamera 1-video | H.264, RTP over UDP | **Videoport** (standard `5600`) |
| Kamera 2-video (dobbel strøm) | H.264, RTP over UDP | **Videoport (Kamera 2)**, standard Videoport + 1 (`5601`) |
| Lyd (valgfritt) | Opus eller [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac), RTP over UDP | Videoport + 2 (`5602`) |
| Forhåndsvisning | WebRTC | Nettleser til drone, port 8889 |

Dronen sender strømmen til bakkestasjonen. Bakkestasjonen trenger ikke å be om den, og ingenting på dronen venter på innkommende videotilkoblinger.

## Relatert

- [Nettverkskameraer (IP)](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/)
- [To kameraer: bytte med RC-kanal og dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/)
- [Lyd](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/)
- [Opptak og flygjennomgang](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/)
- [Egendefinert GStreamer-pipeline](https://docs.uavmatrix.com/nb/uavcast-pro/camera/custom-pipeline/)
- [Feilsøking: kameraet blir ikke oppdaget](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/)
- [Feilsøking: hakkende eller forsinket video](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/nb/uavcast-pro/camera/
