# Pikaopas

> Yhdistä MAVLink-lentokontrolleri UAVcast-Prolle ja saa telemetria sekä live-video Mission Plannerissa tai QGroundControlissa, ensin lähiverkossa ja sitten 4G/LTE-yhteydellä.

Tämä opas vie dronen, jossa UAVcast-Pro on asennettu, live-telemetriaan ja -videoon Mission Plannerissa tai QGroundControlissa. Teet ensin lähiverkossa, missä voi mennä vähemmän pieleen, ja siirryt sitten 4G/LTE-yhteyteen. Lähiverkko-osuus vie noin 10 minuuttia.

## Ennen aloittamista

- UAVcast-Pro asennettu ja laite käynnistetty uudelleen. Katso [Asennus](https://docs.uavmatrix.com/fi/get-started/installation/).
- Lisenssiavaimesi. Katso [Lisensointi ja aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
- Lentokontrolleri liitettynä aputietokoneeseen USB:n tai TELEM-portin kautta ja virroitettuna.
- Kamera liitettynä (valinnainen).
- Kannettava tietokone, jossa on Mission Planner tai QGroundControl, **samassa verkossa** kuin drone. Huomioi kannettavan IP-osoite (`ipconfig` Windowsissa, `ip a` Linuxissa, **Järjestelmäasetukset → Verkko** macOS:ssä).

## 1. Aktivoi lisenssi

> Dronen aktivointiin tarvitset UAVcast-Pro-lisenssin. Osta se UAVmatrix-kaupasta.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

1. Avaa selaimessa `http://<drone-ip>`. Päädyt kohtaan **Sovellus**.
2. Liitä avaimesi kenttään **Syötä lisenssiavain** ja valitse **Vahvista**.

Sivupalkki avautuu. Mene nyt kohtaan **Käyttäjät**, valitse **Lisää käyttäjä** ja luo ylläpitäjätili, ettei verkkokäyttöliittymä ole avoin kaikille verkossa oleville.

## 2. Yhdistä lentokontrolleri

1. Mene kohtaan **Lentokontrolleri → Yhteys**.
2. Kohdassa **Yhteystyyppi** valitse **USB** tai **UART / sarja** kytkentäsi mukaan.
3. Jätä **Portti** ja **Siirtonopeus** asentoon **Automaattinen**.
4. Jos tilapaneelissa lukee **Yhteys pysäytetty**, valitse **Yhdistä**.
5. Odota, että tila vaihtuu tilaan **Yhdistetty**. **MAVLink-tiedot** täyttyy ajoneuvon tyypillä, lentotilalla, GPS:llä ja akulla, ja yläpalkissa näkyy **FC yhdistetty**.

![Lentokontrollerin Yhteys-sivu: USB-yhteys yhdistettynä, Yhteyden tarkistus, jossa neljä vaihetta on läpäisty, ja MAVLink-tarkastelu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Lentokontrolleri → Yhteys toimivalla USB-yhteydellä.*

Jumissa tilassa **Odotetaan laitetta**, **Tunnistetaan siirtonopeutta** tai **Ei sydämenlyöntiä**? Valitse **Tunnista automaattisesti** ja lue **Yhteyden tarkistus** -paneeli: se kertoo ensimmäisen virheen. Lisää: [Lentokontrolleri](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/).

## 3. Lähetä telemetria ja video kannettavalle

1. Mene kohtaan **Maa-asemat**. Siellä on jo yksi tyhjä kohdekortti.
2. Kirjoita **Nimi**, esimerkiksi `Laptop`.
3. Kohtaan **Kohteen IP tai isäntä** kirjoita kannettavan IPv4-osoite, esimerkiksi `192.168.1.20`, ja paina Enter. Vihreä merkki tarkoittaa, että osoite on tallennettu.
4. Jätä **Telemetriaportti** arvoon `14550` ja **Videoportti** arvoon `5600`.
5. Kytke päälle **Ota telemetria käyttöön**.
6. Kytke päälle **Ota video käyttöön**, jos sinulla on kamera.

Kentät tallentuvat, kun poistut niistä. Tallennuspainiketta ei ole.

## 4. Käynnistä kamera

Ohita tämä, jos sinulla ei ole kameraa.

1. Mene kohtaan **Kamera → Kameran asetukset**.
2. Aseta **Otetaanko kamera käyttöön?** arvoon **Kyllä**.
3. Napsauta paikkaa **KAMERA 1** ja valitse kamera, esimerkiksi *Raspberry Pi Camera - imx708 (CSI)* tai USB-verkkokamerasi.
4. Kohdassa **Kameran asetukset** valitse **Resoluutio**. Aloita arvosta `1280x720` tai lähimmästä koosta, jonka kamerasi tarjoaa.
5. Jätä **Valitse FPS** asentoon **Auto** ja **Bittinopeus** arvoon `0` (auto).
6. Kohdassa **Virran asetukset** rastita **Otetaanko live-esikatselu käyttöön?** ja valitse **Käynnistä**. **Live-esikatselu** näyttää kuvan.

## 5. Avaa maa-asemasi

**QGroundControl**

QGroundControl kuuntelee oletuksena UDP-porttia 14550, joten drone ilmestyy itsestään muutamassa sekunnissa.

Videota varten: napsauta **Q**-kuvaketta → **Sovelluksen asetukset** → **Video** (vanhemmissa versioissa **Yleiset**-osion **Video**). Aseta **Lähde** arvoon **UDP h.264 Video Stream** ja jätä oletusportti `5600`. Video näkyy Lento-näkymässä.

**Mission Planner**

Valitse oikeasta yläkulmasta **UDP**, valitse **Connect** ja hyväksy portti `14550`.

![Mission Planner, Flight Data -näkymä yhdistettynä UDP:llä: oikean yläkulman yhteysruudussa näkyy UDP, linkki UDP14550-1-QUADRO ja painike DISCONNECT. HUD näyttää DISARMED, Unhealthy AHRS ja GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner yhdistettynä UDP 14550 -porttiin: yhteysruutu (oikea yläkulma) näyttää linkin ja painikkeen DISCONNECT. Penkkitestissä ei ole GPS:ää, siksi HUD:ssa näkyy Unhealthy AHRS ja GPS: No Fix.*

Videota varten: napsauta HUD:a hiiren oikealla painikkeella → **Video** → **Set GStreamer Source** ja liitä:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Täydelliset ohjeet kuvineen ja korjauksineen: [Mission Planner](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/android/) sekä GStreamer: [Windows](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/) tai [macOS](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windowsin palomuuri**
>
> Windows estää saapuvan UDP-liikenteen, ellei sovellus pyytänyt poikkeusta. Jos telemetria tai video ei tule perille, salli Mission Planner tai QGroundControl palomuurin läpi **yksityisissä ja julkisissa** verkoissa, tai avaa UDP-portit 14550 ja 5600.

Nyt sinulla on telemetria ja video lähiverkossa. Kojelaudan **Maa-asema**-rivillä lukee *Lähetetään · … pakettia/s*.

## 6. Lennä 4G/LTE-yhteydellä

Matkapuhelinverkossa dronella ei ole osoitetta, johon kannettava pääsee käsiksi, joten molemmat liittyvät samaan VPN:ään. Fleet Managerin VPN kuuluu lisenssiisi.

1. Kytke modeemi. Kohdassa **Modeemi** aseta **Modeemin tyyppi** arvoon **HiLink** tai **Perinteinen (PPP)**. Jätä **Yhteyspisteen nimi (APN, valinnainen)** tyhjäksi: UAVcast-Pro löytää APN:n. Katso [Mobiilimodeemi](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/).
2. Kirjaudu [Fleet Manageriin](https://fleet-manager.uavmatrix.com/), avaa **Verkko** ja valitse **Ota VPN-verkko käyttöön**, jos se ei ole vielä päällä.
3. Parita drone: UAVcast-Prossa mene kohtaan **Hallinta → Laivastonhallinta → Yhdistä Fleet Manageriin**, ja syötä sitten koodi Fleet Managerissa kohtaan **Parvi → Parita laite**. Pidä **Ota VPN käyttöön tälle dronelle** rastitettuna.
4. Liitä kannettava VPN:ään: asenna Tailscale ja aja **GCS:n yhdistämiskomento** Fleet Managerin **Verkko**-sivulta, ja merkitse kannettava tietokone **Maa-asema (GCS)** -tyyppiseksi.
5. Kohdassa **Verkko → Striimikytkennät** lisää kytkentä dronelta kannettavalle. Fleet Manager lähettää kohteen dronelle, ja sarake **Portit** näyttää, mitä portteja kuunnella.
6. Kohdassa **Verkot** valitse **Modeemi ensisijainen (ulkotila)**, jotta liikenne kulkee modeemin kautta, kun Wi-Fi katkeaa.

Täydellinen ohje: [Lento näkölinjan ulkopuolelle 4G-yhteydellä](https://docs.uavmatrix.com/fi/guides/bvlos-4g/). Onko sinulla jo oma Tailscale- tai ZeroTier-verkko? Liitä drone ja kannettava siihen ja käytä kannettavan VPN-osoitetta kohteena: katso [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/).

> **Aseta GCS-failsafe ennen lentämistä LTE:n yli**
>
> Matkapuhelinyhteydet katkeavat. Varmista, että lentokontrollerille on asetettu GCS-failsafe (`FS_GCS_ENABLE` ArduPilotissa, `NAV_DLL_ACT` PX4:ssä). Yläpalkki näyttää joko **GCS-failsafe otettu käyttöön** tai **GCS-failsafe poistettu käytöstä**.

## Seuraavaksi

- [Kaksi kameraa, RC-vaihto ja kaksoisvirta](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/)
- [Tallenna jokainen lento dronella](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/)
- [RTK-korjaukset 4G:n yli NTRIP:llä](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/)
- [Parita drone Fleet Manageriin](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/fi/get-started/quick-start/
