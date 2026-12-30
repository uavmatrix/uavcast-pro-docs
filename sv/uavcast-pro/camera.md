# Kamerainställningar

> Ställ in en Raspberry Pi-kamera eller USB-webbkamera i UAVcast-Pro och strömma H.264-video med låg latens över UDP till QGroundControl eller Mission Planner. Upplösning, FPS och bitrate.

UAVcast-Pro fångar upp video från en Raspberry Pi CSI-kamera eller en USB-webbkamera, kodar den som H.264 och skickar den som RTP över UDP till varje markstation som har **Aktivera video** påslagen. Mission Planner och QGroundControl spelar upp den direkt på port 5600. En kopia av strömmen matar direktförhandsvisningen i webbgränssnittet och inspelaren på drönaren. Öppna **Kamera → Kamerainställningar**.

![Kamerakontrollpanelen med KAM 1 inställd på en Raspberry Pi-kamera, kamerainställningar för upplösning, FPS, bitrate och återhämtning av ström, samt panelen Live-förhandsvisning](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kamerainställningar med en Raspberry Pi-kamera som KAM 1 på 1536×864 och 30 FPS, bitrate Auto. Live-förhandsvisning är av här.*

## Ställ in kameran

1. Anslut kameran och gå till **Kamera → Kamerainställningar**.
2. Sätt **Aktivera kamera?** till **Ja**.
3. Klicka på platsen **KAM 1** och välj kameran. CSI-kameror visas som *Raspberry Pi Camera - imx708 (CSI)* eller liknande. USB-kameror visas med sitt namn.
4. Under **Kamerainställningar** väljer du en **Upplösning** som din kamera stöder. Storlekar som inte stöds är markerade.
5. Låt **Markera FPS** stå på **Auto** och **Bitrate** på `0` (auto) för att börja med.
6. Under **Ströminställningar** kryssar du i **Aktivera live-förhandsvisning?** och väljer **Start**.
7. Under [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) slår du på **Aktivera video** för varje markstation som ska få video.

Om ingen kamera syns i listan tittar du i **Åtgärdsloggar** längst ned på sidan. Där visas varje enhet som kameradetektorn kontrollerade och varför den hoppades över.

## Inställningsreferens

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Aktivera kamera?** | **Ja** | **Ja**, **Nej** | **Nej** stoppar videon helt. |
| **KAM 1** | Raspberry Pi-kamera | Hittade kameror, **Nätverkskamera (RTSP)…**, **Ange anpassad pipeline** | Välj **Nätverkskamera (RTSP)…** för en IP-kamera eller gimbal. Se [Nätverkskameror (IP)](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/). Välj **Ange anpassad pipeline** för att skriva en egen GStreamer-pipeline. Se [Anpassad pipeline](https://docs.uavmatrix.com/sv/uavcast-pro/camera/custom-pipeline/). |
| **Upplösning** | `640x480` | Storlekar som kameran rapporterar | Om kameran inte klarar storleken går UAVcast-Pro tillbaka till den största storlek som stöds och loggar vilken den använde. |
| **Markera FPS** | **Auto** | **Auto** eller de bildhastigheter kameran stöder vid den här upplösningen | **Auto** låter kameran välja. |
| **Bitrate** | `0` (**Auto**) | 0–10000 kbps, i steg om 100 | Välj ett fast värde för mobillänkar. |
| **Återhämtningshastighet för ström** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 bildrutor | Nyckelbildsintervall. Lägre värden återhämtar sig snabbare efter paketförlust och åtgärdar grå utsmetning över VPN, till priset av bandbredd. |
| **Inställningar för spegling** | Av | **Vertikal spegling**, **Horisontell spegling** | CSI-kameror. |
| **Rotation** | `0°` | 0°, 90°, 180°, 270° | USB-kameror och andra kameror som inte är CSI. |
| **Aktivera live-förhandsvisning?** | På | På, av | Förhandsvisning på den här sidan och på Flygkarta. Inspelningen använder också den här kopian av strömmen. |

Inställningarna sparas när du ändrar dem. Om en pågående ström inte tar upp en ändring väljer du **Starta om** under **Ströminställningar**.

## Välj inställningar för din länk

Det finns ingen enda rätt inställning. Bitraten måste rymmas inom den långsammaste delen av länken, med plats kvar för telemetri. Utgångsvärden för en kamera:

| Länk | Upplösning | FPS | Bitrate | Återhämtningshastighet för ström |
| --- | --- | --- | --- | --- |
| Lokalt Wi-Fi eller Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Bra 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 bildrutor |
| Svagt 4G eller lång räckvidd | 1280x720 eller 854x480 | 15–20 | 800–1200 kbps | 15 bildrutor |

Om bilden fryser eller blir grå och utsmetad efter paketförlust sänker du först bitraten. Sänk sedan **Återhämtningshastighet för ström** så att nyckelbilder kommer oftare.

### CPU-belastning

Indikatorn **Systemlast** visar hur hårt kodaren arbetar. På en Raspberry Pi 5 kodas varje ström i mjukvara (Pi 5 har ingen H.264-kodare), så höga upplösningar eller två strömmar kan köra CPU:n till max. När den varnar *CPU:n är nära sin gräns. Sänk upplösningen eller bitraten.* gör du just det innan du flyger.

## Live-förhandsvisning

**Live-förhandsvisning** spelar upp strömmen i webbläsaren via den inbyggda mediaservern (WebRTC på port **8889**). Den ligger några hundra millisekunder efter UDP-strömmen som din markstation får, beroende på nätet. Använd knappen för att öppna i en ny flik om du vill titta i helskärm. Webbläsare startar förhandsvisningen utan ljud. Slå på ljudet i spelaren om du använder [ljud](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/).

Förhandsvisningen kräver att webbläsaren når port 8889 på drönaren direkt. Den fungerar på det lokala nätverket och över en VPN, men inte via Fleet Managers **Öppna via proxy**, som bara skickar webbgränssnittet. Över internet når du drönaren på dess egen VPN-adress (Tailscale eller ZeroTier) för att se förhandsvisningen.

## Hur strömmen skickas

| Ström | Transport | Port på markstationen |
| --- | --- | --- |
| Kamera 1-video | H.264, RTP över UDP | **Videoport** (standard `5600`) |
| Kamera 2-video (dubbel ström) | H.264, RTP över UDP | **Videoport (kamera 2)**, standard Videoport + 1 (`5601`) |
| Ljud (valfritt) | Opus eller [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac), RTP över UDP | Videoport + 2 (`5602`) |
| Förhandsvisning | WebRTC | Webbläsare till drönare, port 8889 |

Drönaren skickar strömmen till markstationen. Markstationen behöver inte begära den, och ingenting på drönaren lyssnar efter inkommande videoanslutningar.

## Relaterat

- [Nätverkskameror (IP)](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/)
- [Två kameror: kamerabyte via RC och dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/)
- [Ljud](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/)
- [Inspelningar och flyggranskning](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/)
- [Anpassad GStreamer-pipeline](https://docs.uavmatrix.com/sv/uavcast-pro/camera/custom-pipeline/)
- [Felsökning: kameran hittas inte](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/)
- [Felsökning: hackig eller fördröjd video](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/sv/uavcast-pro/camera/
