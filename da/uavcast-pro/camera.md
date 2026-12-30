# Kameraindstillinger

> Opsæt et Raspberry Pi-kamera eller et USB-webkamera i UAVcast-Pro, og stream H.264-video med lav latens over UDP til QGroundControl eller Mission Planner. Opløsning, FPS og bitrate.

UAVcast-Pro optager video fra et Raspberry Pi CSI-kamera eller et USB-webkamera, koder den som H.264 og sender den som RTP over UDP til hver jordstation, der har **Aktivér video** slået til. Mission Planner og QGroundControl afspiller den direkte på port 5600. En kopi af streamen forsyner live-forhåndsvisningen i webgrænsefladen og optageren på dronen. Åbn **Kamera → Kameraindstillinger**.

![Kamerakontrolpanel med CAM 1 sat til et Raspberry Pi-kamera, kameraindstillinger for opløsning, FPS, bitrate og stream-genopretning samt panelet Live-forhåndsvisning](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameraindstillinger med et Raspberry Pi-kamera som CAM 1 på 1536×864 og 30 FPS, bitrate Auto. Live-forhåndsvisning er fra her.*

## Opsæt kameraet

1. Tilslut kameraet, og gå til **Kamera → Kameraindstillinger**.
2. Sæt **Aktivér kamera?** til **Ja**.
3. Klik på **CAM 1**-pladsen, og vælg kameraet. CSI-kameraer vises som *Raspberry Pi Camera - imx708 (CSI)* eller lignende; USB-kameraer med deres navn.
4. Under **Kameraindstillinger** vælger du en **Opløsning**, som kameraet understøtter. Størrelser, der ikke understøttes, er markeret.
5. Lad **Vælg FPS** stå på **Auto**, og lad **Bitrate** være `0` (auto), til at begynde med.
6. Under **Streamindstillinger** sætter du **Aktivér live-forhåndsvisning?** til og vælger **Start**.
7. På [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) slår du **Aktivér video** til for hver jordstation, der skal have video.

Hvis ingen kamera vises på listen, så se **Handlingslogfiler** nederst på siden: de viser alle enheder, kameradetektoren har kontrolleret, og hvorfor den har sprunget dem over.

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Aktivér kamera?** | **Ja** | **Ja**, **Nej** | **Nej** stopper videoen helt. |
| **CAM 1** | Raspberry Pi-kamera | Fundne kameraer, **Netværkskamera (RTSP)…**, **Indtast brugerdefineret pipeline** | Vælg **Netværkskamera (RTSP)…** til et IP-kamera eller en gimbal. Se [Netværkskameraer (IP)](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/). Vælg **Indtast brugerdefineret pipeline** for at skrive din egen GStreamer-pipeline. Se [Brugerdefineret pipeline](https://docs.uavmatrix.com/da/uavcast-pro/camera/custom-pipeline/). |
| **Opløsning** | `640x480` | Størrelser kameraet rapporterer | Hvis kameraet ikke kan levere størrelsen, falder UAVcast-Pro tilbage til den største understøttede størrelse og logger, hvilken den brugte. |
| **Vælg FPS** | **Auto** | **Auto** eller de billedhastigheder, kameraet understøtter ved denne opløsning | **Auto** lader kameraet vælge. |
| **Bitrate** | `0` (**Auto**) | 0–10000 kbps, i trin på 100 | Sæt en fast værdi til mobilforbindelser. |
| **Stream-genopretningshastighed** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 billeder | Interval for nøglebilleder. Lavere værdier genopretter hurtigere efter pakketab og retter grå udtværing over VPN, på bekostning af båndbredde. |
| **Spejlindstillinger** | Fra | **Lodret spejling**, **Vandret spejling** | CSI-kameraer. |
| **Rotation** | `0°` | 0°, 90°, 180°, 270° | USB og andre ikke-CSI-kameraer. |
| **Aktivér live-forhåndsvisning?** | Til | Til, fra | Forhåndsvisning på denne side og i flykortet. Optagelsen bruger også denne kopi af streamen. |

Indstillinger gemmes, når du ændrer dem. Hvis en kørende stream ikke henter en ændring, så vælg **Genstart** under **Streamindstillinger**.

## Vælg indstillinger til din forbindelse

Der findes ingen enkelt rigtig indstilling: bitraten skal kunne være inden for den langsomste del af forbindelsen og have plads tilbage til telemetrien. Her er udgangspunkter for ét kamera:

| Forbindelse | Opløsning | FPS | Bitrate | Stream-genopretningshastighed |
| --- | --- | --- | --- | --- |
| Lokalt Wi-Fi eller Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| God 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 billeder |
| Svag 4G eller langdistance | 1280x720 eller 854x480 | 15–20 | 800–1200 kbps | 15 billeder |

Hvis billedet fryser eller udtværes i gråt efter pakketab, så sænk bitraten først, og sænk derefter **Stream-genopretningshastighed**, så nøglebillederne kommer oftere.

### CPU-belastning

**Systembelastning**-indikatoren viser, hvor hårdt encoderen arbejder. På en Raspberry Pi 5 bliver hver stream kodet i software (Pi 5 har ingen H.264-encoder), så høje opløsninger eller to streams kan presse CPU'en op på maksimum. Når den advarer *CPU'en er tæt på sin grænse. Sænk opløsningen eller bitraten.*, så gør det, før du flyver.

## Live-forhåndsvisning

**Live-forhåndsvisning** afspiller streamen i browseren gennem den indbyggede medieserver (WebRTC på port **8889**). Den er få hundrede millisekunder bagud i forhold til UDP-streamen, som din jordstation får, afhængigt af netværket. Brug knappen til at åbne i nyt faneblad for at se den på fuld skærm. Browsere starter forhåndsvisningen dæmpet; fjern dæmpningen i afspilleren, hvis du bruger [lyd](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/).

Forhåndsvisningen kræver, at browseren kan nå port 8889 på dronen direkte. Den virker på LAN og over en VPN, men ikke via Fleet Managers **Open via Proxy**, som kun sender webgrænsefladen. Over internettet når du dronen på dens egen VPN-adresse (Tailscale eller ZeroTier) for at se forhåndsvisningen.

## Sådan sendes streamen

| Stream | Transport | Port på jordstationen |
| --- | --- | --- |
| Kamera 1-video | H.264, RTP over UDP | **Videoport** (standard `5600`) |
| Kamera 2-video (dobbelt stream) | H.264, RTP over UDP | **Videoport (kamera 2)**, standard Videoport + 1 (`5601`) |
| Lyd (valgfri) | Opus eller [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac), RTP over UDP | Videoport + 2 (`5602`) |
| Forhåndsvisning | WebRTC | Browser til drone, port 8889 |

Dronen skubber streamen til jordstationen. Jordstationen behøver ikke anmode om den, og intet på dronen lytter efter indkommende videoforbindelser.

## Relateret

- [Netværkskameraer (IP)](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/)
- [To kameraer: RC-skift og dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/)
- [Lyd](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/)
- [Optagelser og flyvegennemgang](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/)
- [Brugerdefineret GStreamer-pipeline](https://docs.uavmatrix.com/da/uavcast-pro/camera/custom-pipeline/)
- [Fejlfinding: kamera ikke fundet](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/)
- [Fejlfinding: hakkende eller forsinket video](https://docs.uavmatrix.com/da/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/da/uavcast-pro/camera/
