# Mission Planner

> Yhdistä Mission Planner UAVcast-Pro-droneen: MAVLink UDP-portin 14550 kautta, live H.264-video HUD:ssa tarkalla GStreamer-lähteellä, Windowsin palomuuri, toinen kamera ja yleisimmät virheet.

Mission Planner vastaanottaa UAVcast-Pro-telemetrian UDP-portin 14550 kautta ja näyttää live-videon HUD:ssaan GStreamer-lähteen kautta portissa 5600. Telemetria vaatii yhden napsautuksen. Video vaatii putken, joka liitetään kerran, ja Mission Planner muistaa sen.

## Ennen aloitusta

- Dronessa kohde sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/), jossa on tämän tietokoneen IP-osoite (4G:n yli VPN-osoite), **Ota telemetria käyttöön** päällä ja videolle **Ota video käyttöön** päällä.
- Kamera lähettää virtaa asetuksessa **Kamera → Kameran asetukset**.
- Ajantasainen Mission Planner Windowsissa. Selvitä tämän tietokoneen IP komentokehotteessa komennolla `ipconfig`.

## Yhdistä telemetria

1. Valitse Mission Plannerin oikeassa yläkulmassa yhteysvalikosta **UDP**. Baud-nopeus ohitetaan.
2. Valitse **Connect**.
3. Kun kuunteluporttia kysytään, jätä `14550` (tai dronelle asettamasi **Telemetriaportti**) ja valitse **OK**.
4. Mission Planner lataa parametrit, ja drone ilmestyy kartalle.

![Mission Planner Flight Data -näkymä, yhdistettynä UDP:llä: yläkulman yhteyslaatikossa lukee UDP, linkki UDP14550-1-QUADRO ja painike DISCONNECT; HUD näyttää DISARMED, Unhealthy AHRS ja GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Yhdistetty. Yläkulman laatikossa lukee UDP ja linkki UDP14550-1-QUADRO, ja painike lukee nyt DISCONNECT. Tämä on penkkiyhteys ilman GPS:ää, joten HUD näyttää DISARMED, Unhealthy AHRS ja GPS: No Fix.*

## Näytä video HUD:ssa

1. Napsauta HUD:ia (keinotekoista horisonttia) hiiren oikealla painikkeella ja valitse **Video → Set GStreamer Source**.

2. Liitä tämä putki ja valitse **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video korvaa HUD:n taustan muutamassa sekunnissa. Lentotiedot pysyvät sen päällä.

*Kuva Mission Plannerista: HUD:n hiiren oikean painikkeen valikko, jossa Video on korostettuna ja sen alavalikon kohta Set GStreamer Source.*

*Kuva Mission Planner, yksinkertaistettuna. (1) Napsauta HUD:ia hiiren oikealla, (2) Video, (3) Set GStreamer Source ja liitä putki.*

Mission Planner käyttää HUD:ssa omaa GStreameriään, joten tätä varten ei tarvitse erillistä asennusta sivulta [GStreamer Windowsissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/). Jos Mission Planner tarjoutuu lataamaan GStreamerin, anna sen tehdä niin.

Pidä putken loppu täsmälleen näytetyssä muodossa: Mission Planner tarvitsee kohdan `video/x-raw,format=BGRA ! appsink name=outsink` kuvan piirtämiseen. Muuta vain porttia.

### Pienempi viive

`rtpjitterbuffer` tasoittaa myöhässä saapuvia paketteja, mutta maksaa noin 200 ms viivettä. Hyvällä yhteydellä sitä voi pienentää:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Heikolla 4G-yhteydellä säilytä oletusarvoinen jitter-puskuri, sillä kuva pätkii vähemmän.

## Salli Mission Planner Windowsin palomuurin läpi

Windows kysyy ensimmäisellä kerralla, kun Mission Planner kuuntelee verkkoa. Salli se sekä **Private**- että **Public**-verkoissa. ZeroTier- tai Tailscale-sovitin luokitellaan usein **Public**-verkoksi, joten pelkän Private-valinnan tekeminen estää VPN:n.

Jos suljit kysymyksen, avaa portit järjestelmänvalvojan PowerShellissä:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Toinen kamera (kaksoisvirta)

Kun [kaksoisvirta](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/) on päällä, kamera 2 menee kenttään **Videoportti (kamera 2)**, oletuksena `5601`. Mission Plannerin HUD näyttää yhden lähteen. Vaihda HUD:n lähde porttiin 5601, kun tarvitset kameran 2, tai katso kameraa 2 erillisessä GStreamer-ikkunassa: katso [GStreamer Windowsissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/).

Mission Planner ohittaa äänen (Videoportti + 2). Toista se GStreamerilla.

## Yleisiä ongelmia

| Oire | Syy ja korjaus |
| --- | --- |
| Yhdistyy Wi-Fi:llä, mutta 4G:n yli ei mitään | Kohde käyttää lähiverkon IP-osoitetta. Käytä tämän tietokoneen VPN-IP-osoitetta. |
| *No heartbeat packets received* | Drone ei lähetä tähän tietokoneeseen: väärä IP-osoite, **Ota telemetria käyttöön** pois päältä tai palomuuri estää UDP 14550:n. |
| Telemetria toimii, HUD pysyy mustana | **Ota video käyttöön** on pois päältä tälle kohteelle, kamera ei ole käynnissä tai UDP 5600 on estetty. Testaa [GStreamer Windowsissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video jäätyy tai sumenee harmaaksi | Pakettihäviö. Laske bittinopeutta dronessa ja aseta **Virran palautumisnopeus** arvoon 15–30 kehystä. |
| Video pysähtyy, kun toinen ohjelma avautuu | UDP-porttia voi kuunnella vain yksi ohjelma. Sulje GStreamer-ikkuna tai QGroundControl, joka myös käyttää porttia 5600. |

Lisätarkistuksia: [Ei videota QGroundControlissa tai Mission Plannerissa](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/) ja [Maa-asemalla ei ole telemetriaa](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/
