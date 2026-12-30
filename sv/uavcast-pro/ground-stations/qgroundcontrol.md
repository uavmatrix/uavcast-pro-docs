# QGroundControl

> Få UAVcast-Pro-telemetri och direkt H.264-video in i QGroundControl på Windows, macOS eller Linux: automatisk UDP-anslutning på 14550, videokälla UDP h.264 på port 5600, läge för låg latens och åtgärder.

QGroundControl lyssnar efter MAVLink på UDP-port 14550 som standard, så en UAVcast-Pro-drönare visas så snart dess telemetri kommer fram. För video ställer du en gång in videokällan till **UDP h.264 Video Stream** på port 5600. QGroundControl har GStreamer inbyggt, så det finns inget annat att installera. Det här fungerar likadant på Windows, macOS och Linux. För surfplattor, se [Android](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/android/).

## Innan du börjar

- På drönaren ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med den här datorns IP-adress (VPN-adressen över 4G), **Aktivera telemetri** på och **Aktivera video** på för video.
- Kameran strömmar på **Kamera → Kamerainställningar**.
- QGroundControl från [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetri

Starta QGroundControl. Inom några sekunder efter det första paketet visas farkosten, och verktygsfältet visar dess flygläge och batteri.

![QGroundControl-vyn Flyg ansluten till en ArduPilot-farkost: verktygsfält med Not Ready och Stabilize, en uppdragsplan med fem vägpunkter på kartan med No GPS Lock for Vehicle, och videofönstret nere till vänster med WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetri fungerar: verktygsfältet visar farkostens tillstånd och flygläge (Not Ready, Stabilize). Det här är en bänkuppställning utan GPS, därav No GPS Lock for Vehicle. Videofönstret (nere till vänster) säger WAITING FOR VIDEO tills videon är inställd nedan.*

Syns inget? Kontrollera att automatisk UDP-anslutning är på: ikonen **Q** → **Applikationsinställningar**, sedan **Anslut automatiskt till följande enheter** → **UDP** ibockat (standard). Beroende på QGroundControl-version finns listan för automatisk anslutning på sidan **Kommunikationslänkar** eller på sidan **Allmänt**. Har du angett en annan **Telemetriport** än 14550 på drönaren lägger du till en länk i stället: **Applikationsinställningar** → **Kommunikationslänkar** → **Lägg till**, skriv **UDP**, porten du valde och sedan **Anslut**.

## Video

1. Klicka på ikonen **Q** (uppe till vänster) → **Applikationsinställningar**.
2. Öppna sidan **Video**. I äldre versioner är video ett avsnitt **Video** på sidan **Allmänt**.
3. Sätt **Källa** till **UDP h.264 Video Stream**.
4. Kontrollera UDP-adressen. Standardvärdet `0.0.0.0:5600` lyssnar på port 5600, vilket matchar drönarens standard **Videoport**. Har du ändrat **Videoport** på drönaren använder du den porten här. Nyare versioner kallar fältet **UDP URL**. Äldre visar ett fält för **UDP-port** med ett nummer.
5. Gå tillbaka till vyn **Flyg**. Videon visas i det lilla fönstret i hörnet. Klicka på det för att byta video och karta.

*Illustration av QGroundControls programinställningar: sidan Video med Källa inställd på UDP h.264 Video Stream, UDP-adressen 0.0.0.0:5600 och Low Latency Mode.*

*Illustration QGroundControl, förenklad. (1) Q-ikonen → Applikationsinställningar, (2) Video, (3) Källa UDP h.264 Video Stream, (4) UDP URL med port 5600.*

### Läge för låg latens

I samma videoinställningar slår du på **Läge för låg latens**. QGroundControl släpper då sena bildrutor i stället för att buffra dem, vilket minskar fördröjningen märkbart på en bra länk. På en svag 4G-länk kan bilden hacka. Stäng av det igen om det händer.

## Brandvägg

- **Windows**: tillåt QGroundControl på **Privata** och **Offentliga** nätverk när Windows frågar. VPN-adaptrar (ZeroTier, Tailscale) klassas ofta som offentliga. För att öppna portarna själv, se [Mission Planner: Windows-brandvägg](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall). Samma regler gäller.
- **macOS**: tillåt inkommande anslutningar för QGroundControl när macOS frågar.
- **Linux**: om `ufw` är aktivt kör du `sudo ufw allow 14550/udp` och `sudo ufw allow 5600:5602/udp`.

## Andra kamera och ljud

QGroundControl spelar upp en videoström. Med [dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/) på går kamera 2 till port 5601. Ändra UDP-porten till `5601` för att se den, eller öppna kamera 2 i ett GStreamer-fönster ([Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/)) bredvid QGroundControl.

QGroundControl ignorerar ljud. Spela upp det med GStreamer på Videoport + 2 (`5602`).

## Vanliga problem

| Symptom | Orsak och åtgärd |
| --- | --- |
| *Waiting For Vehicle Connection* | Ingen telemetri når den här datorn. Kontrollera målets IP (VPN-IP över 4G), **Aktivera telemetri** och brandväggen. |
| Telemetrin fungerar, men videofönstret säger no video | **Aktivera video** är av, kameran körs inte, källan är inte **UDP h.264 Video Stream**, eller UDP 5600 är blockerad. |
| Video visas, fryser sedan över 4G | Paketförlust. Sänk bitraten på drönaren, sätt **Återhämtningshastighet för ström** till 15–30 bildrutor och stäng av **Läge för låg latens**. |
| Farkosten visas två gånger | Två mål pekar på den här datorn, eller en andra länk dubblerar den automatiska anslutningen. Ta bort en. |
| Videon stannar när du startar ett GStreamer-test | Bara ett program kan lyssna på en UDP-port. Stäng ett av dem. |

Fler kontroller: [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/
