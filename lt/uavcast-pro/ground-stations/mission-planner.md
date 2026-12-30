# Mission Planner

> Prijunkite Mission Planner prie UAVcast-Pro drono: MAVLink per UDP 14550, gyvas H.264 vaizdas HUD su tiksliu GStreamer šaltiniu, Windows ugniasienė, antra kamera ir dažniausios klaidos.

Mission Planner gauna UAVcast-Pro telemetriją per UDP prievadą 14550 ir rodo gyvą vaizdą savo HUD per GStreamer šaltinį prievade 5600. Telemetrijai reikia vieno paspaudimo, o vaizdui – vieną kartą įklijuoti pipeline, kurį Mission Planner prisimena.

## Prieš pradedant

- Drone turi būti paskirties vieta puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su šio kompiuterio IP adresu (per 4G – VPN adresu), įjungta **Įjungti telemetriją**, o vaizdui – ir **Įjungti vaizdą**.
- Kamera transliuoja srautą, nustatytą **Kamera → Kameros nustatymai** puslapyje.
- Dabartinė Mission Planner versija Windows sistemoje. Šio kompiuterio IP rasite komandų eilutėje su `ipconfig`.

## Telemetrijos prijungimas

1. Mission Planner viršutiniame dešiniajame kampe ryšio išskleidžiamajame sąraše pasirinkite **UDP**. Perdavimo sparta ignoruojama.
2. Pasirinkite **Connect**.
3. Kai paklaus klausymo prievado, palikite `14550` (arba **Telemetrijos prievadas**, kurį nustatėte drone) ir pasirinkite **OK**.
4. Mission Planner atsisiunčia parametrus, o dronas pasirodo žemėlapyje.

![Mission Planner Flight Data rodinys, prijungtas per UDP: viršutinėje dešinėje dėžutėje rodomi UDP ir ryšys UDP14550-1-QUADRO bei mygtukas DISCONNECT; HUD rodo DISARMED, Unhealthy AHRS ir GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Prijungta. Viršutinėje dešinėje dėžutėje rodoma UDP ir ryšys UDP14550-1-QUADRO, o mygtukas dabar rodo DISCONNECT. Tai stendinė sąranka be GPS, todėl HUD rodo DISARMED, Unhealthy AHRS ir GPS: No Fix.*

## Vaizdo rodymas HUD

1. Dešiniuoju pelės klavišu spustelėkite HUD (dirbtinį horizontą) ir pasirinkite **Video → Set GStreamer Source**.

2. Įklijuokite šį pipeline ir pasirinkite **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Vaizdas per kelias sekundes pakeičia HUD foną. Skrydžio duomenys lieka viršuje.

*Mission Planner iliustracija: HUD dešiniojo spragtelėjimo meniu, kuriame paryškintas Vaizdas ir jo submeniu Set GStreamer Source.*

*Iliustracija Mission Planner, supaprastinta. (1) Dešiniuoju pelės klavišu spustelėkite HUD, (2) Video, (3) Set GStreamer Source, tada įklijuokite pipeline.*

Mission Planner HUD-ui naudoja savo GStreamer kopiją, todėl šiam tikslui atskiro diegimo iš [GStreamer sistemoje Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/) nereikia. Jei Mission Planner pasiūlo atsisiųsti GStreamer, sutikite.

Pipeline pabaigą palikite tiksliai kaip parodyta: vaizdui piešti Mission Planner reikia `video/x-raw,format=BGRA ! appsink name=outsink`. Keiskite tik prievadą.

### Mažesnė delsa

`rtpjitterbuffer` išlygina pavėluotus paketus, o kaina – apie 200 ms delsos. Geru ryšiu ją galite sumažinti:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Silpname 4G ryšyje palikite numatytąjį jitter buferį; vaizdas mažiau trūkinėja.

## Mission Planner leidimas per Windows ugniasienę

Windows paklaus, kai Mission Planner pirmą kartą pradeda klausytis tinklo. Leiskite ją **Private** ir **Public** tinkluose. ZeroTier ar Tailscale adapteris dažnai priskiriamas **Public**, todėl jei pažymėsite tik Private, VPN bus užblokuotas.

Jei langą uždarėte, atverkite prievadus administratoriaus PowerShell:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Antra kamera (dvigubas srautas)

Įjungus [dvigubą srautą](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/), kamera 2 siunčiama į **Vaizdo prievadas (kamera 2)**, pagal numatytuosius nustatymus `5601`. Mission Planner HUD rodo vieną šaltinį. Kai reikia kameros 2, arba HUD šaltinį perjunkite į prievadą 5601, arba kamerą 2 stebėkite atskirame GStreamer lange: žr. [GStreamer sistemoje Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/).

Garsą (Vaizdo prievadas + 2) Mission Planner ignoruoja. Paleiskite jį su GStreamer.

## Dažniausios problemos

| Simptomas | Priežastis ir sprendimas |
| --- | --- |
| Prisijungia per Wi-Fi, per 4G nieko | Paskirties vieta naudoja LAN IP. Naudokite šio kompiuterio VPN IP. |
| *No heartbeat packets received* | Dronas nesiunčia į šį kompiuterį: neteisingas IP, išjungta **Įjungti telemetriją** arba ugniasienė blokuoja UDP 14550. |
| Telemetrija veikia, HUD lieka juodas | Šiai paskirties vietai išjungta **Įjungti vaizdą**, kamera neveikia arba UDP 5600 blokuojamas. Patikrinkite su [GStreamer sistemoje Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/). |
| Vaizdas sustingsta arba pilkai susilieja | Prarandama paketų. Sumažinkite bitų srautą drone ir nustatykite **Srauto atsigavimo greitis** į 15–30 kadrų. |
| Vaizdas sustoja, kai atsidaro kita programa | UDP prievadą vienu metu gali klausyti tik viena programa. Uždarykite GStreamer langą ar QGroundControl, kurie taip pat naudoja 5600. |

Daugiau patikrinimų: [QGroundControl ar Mission Planner nerodo vaizdo](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/) ir [Antžeminėje stotyje nėra telemetrijos](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/
