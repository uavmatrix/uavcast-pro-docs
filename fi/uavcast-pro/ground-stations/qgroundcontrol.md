# QGroundControl

> Saa UAVcast-Pro-telemetria ja live H.264-video QGroundControliin Windowsissa, macOS:ssä tai Linuxissa: UDP 14550 -automaattiyhdistys, videolähteenä UDP h.264 portissa 5600, matalan viiveen tila ja korjaukset.

QGroundControl kuuntelee MAVLinkia oletuksena UDP-portissa 14550, joten UAVcast-Pro-drone ilmestyy heti, kun sen telemetria saapuu. Videota varten aseta videolähteeksi kerran **UDP h.264 Video Stream** portissa 5600. QGroundControlissa on GStreamer valmiina, joten muuta ei tarvitse asentaa. Toiminta on sama Windowsissa, macOS:ssä ja Linuxissa. Tablettien ohjeet ovat sivulla [Android](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/android/).

## Ennen aloitusta

- Dronessa kohde sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/), jossa on tämän tietokoneen IP-osoite (4G:n yli VPN-osoite), **Ota telemetria käyttöön** päällä ja videolle **Ota video käyttöön** päällä.
- Kamera lähettää virtaa asetuksessa **Kamera → Kameran asetukset**.
- QGroundControl sivustolta [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetria

Käynnistä QGroundControl. Muutaman sekunnin kuluessa ensimmäisestä paketista kulkuneuvo ilmestyy ja työkalurivi näyttää sen lentotilan ja akun.

![QGroundControl Fly -näkymä, yhdistettynä ArduPilot-kulkuneuvoon: työkalurivillä Not Ready ja Stabilize, viiden välipisteen tehtävä kartalla, No GPS Lock for Vehicle, ja videoikkuna vasemmassa alakulmassa näyttää WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetria toimii: työkalurivi näyttää kulkuneuvon tilan ja lentotilan (Not Ready, Stabilize). Tämä on penkkiasetelma ilman GPS:ää, siksi No GPS Lock for Vehicle. Videoikkuna (vasemmalla alhaalla) sanoo WAITING FOR VIDEO, kunnes video on määritetty alla.*

Eikö mitään näy? Tarkista, että automaattinen UDP-yhdistys on päällä: **Q**-kuvake → **Application Settings**, sitten **AutoConnect to the following devices** → **UDP** rastitettuna (oletus). QGroundControl-versiosta riippuen AutoConnect-lista on sivulla **Comm Links** tai sivulla **General**. Jos asetit dronessa **Telemetriaportin** muuksi kuin 14550, lisää sen sijaan yhteys: **Application Settings** → **Comm Links** → **Add**, valitse **UDP**, valitsemasi portti ja valitse **Connect**.

## Video

1. Valitse **Q**-kuvake (vasemmassa yläkulmassa) → **Application Settings**.
2. Avaa **Video**-sivu. Vanhemmissa versioissa video on **General**-sivun **Video**-osiossa.
3. Aseta **Source** arvoon **UDP h.264 Video Stream**.
4. Tarkista UDP-osoite. Oletus `0.0.0.0:5600` kuuntelee porttia 5600, joka vastaa dronen oletus-**Videoporttia**. Jos muutit dronen **Videoporttia**, käytä sitä porttia tässä. Uudemmissa versioissa kenttä on nimeltään **UDP URL**; vanhemmat näyttävät **UDP Port** -numeron.
5. Palaa **Fly**-näkymään. Video näkyy pienessä ikkunassa kulmassa. Napsauta sitä vaihtaaksesi video ja kartta keskenään.

*Kuva QGroundControlin sovellusasetuksista: Video-sivu, jossa Lähde on UDP h.264 Video Stream, UDP-osoite 0.0.0.0:5600 ja Low Latency Mode.*

*Kuva QGroundControl, yksinkertaistettuna. (1) Q-kuvake → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL portilla 5600.*

### Matalan viiveen tila

Ota samoissa videoasetuksissa käyttöön **Low Latency Mode**. QGroundControl pudottaa silloin myöhässä olevat kehykset puskuroinnin sijaan, mikä leikkaa viivettä selvästi hyvällä yhteydellä. Heikolla 4G-yhteydellä se voi saada kuvan nykimään; kytke se silloin uudelleen pois päältä.

## Palomuuri

- **Windows**: salli QGroundControl **Private**- ja **Public**-verkoissa, kun Windows kysyy. VPN-sovittimet (ZeroTier, Tailscale) luokitellaan usein Public-verkoiksi. Avataksesi portit käsin katso [Mission Planner: Windowsin palomuuri](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); samat säännöt pätevät.
- **macOS**: salli QGroundControlille saapuvat yhteydet, kun macOS kysyy.
- **Linux**: jos `ufw` on käytössä, aja `sudo ufw allow 14550/udp` ja `sudo ufw allow 5600:5602/udp`.

## Toinen kamera ja ääni

QGroundControl toistaa yhden videovirran. Kun [kaksoisvirta](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/) on päällä, kamera 2 menee porttiin 5601: vaihda UDP-portiksi `5601` nähdäksesi sen, tai avaa kamera 2 GStreamer-ikkunassa ([Windows](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/)) QGroundControlin rinnalla.

QGroundControl ohittaa äänen. Toista se GStreamerilla Videoportissa + 2 (`5602`).

## Yleisiä ongelmia

| Oire | Syy ja korjaus |
| --- | --- |
| *Waiting For Vehicle Connection* | Tähän tietokoneeseen ei tule telemetriaa. Tarkista kohteen IP-osoite (4G:n yli VPN-IP), **Ota telemetria käyttöön** ja palomuuri. |
| Telemetria toimii, videoikkuna sanoo ettei videota ole | **Ota video käyttöön** on pois päältä, kamera ei ole käynnissä, lähde ei ole **UDP h.264 Video Stream** tai UDP 5600 on estetty. |
| Video ilmestyy ja jäätyy 4G:n yli | Pakettihäviö. Laske bittinopeutta dronessa, aseta **Virran palautumisnopeus** arvoon 15–30 kehystä ja kytke **Low Latency Mode** pois päältä. |
| Kulkuneuvo ilmestyy kaksi kertaa | Kaksi kohdetta osoittaa tähän tietokoneeseen tai toinen yhteys kaksinkertaistaa automaattiyhdistyksen. Poista toinen. |
| Video pysähtyy, kun käynnistät GStreamer-testin | UDP-porttia voi kuunnella vain yksi ohjelma. Sulje toinen niistä. |

Lisätarkistuksia: [Ei videota QGroundControlissa tai Mission Plannerissa](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/
