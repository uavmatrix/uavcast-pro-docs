# Ei videota QGroundControlissa tai Mission Plannerissa

> Telemetria toimii, mutta video pysyy mustana QGroundControlissa tai Mission Plannerissa? Tarkista kamera, Otetaanko video käyttöön, kohteen IP, UDP 5600 ja maa-asema.

Telemetria tulee perille ja drone näkyy kartalla, mutta videoalue pysyy mustana tai QGroundControlin videoikkunassa lukee **WAITING FOR VIDEO**. Käy tarkistukset läpi järjestyksessä. Useimmat tapaukset ratkeavat tarkistuksella 2 tai 3.

![QGroundControl Fly view yhdistettynä ArduPilot-kulkuneuvoon: työkalupalkissa Not Ready ja Stabilize, kartalla viiden välipisteen tehtävä ja No GPS Lock for Vehicle, vasemmassa alakulmassa videoikkuna, jossa lukee WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Oire QGroundControlissa: telemetria saapuu (työkalupalkissa Not Ready ja Stabilize; No GPS Lock, koska tässä testipenkin kokoonpanossa ei ole GPS:ää), mutta vasemmassa alakulmassa oleva videoikkuna sanoo WAITING FOR VIDEO.*

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Video on musta maa-asemalla ja UAVcast-Pron live-esikatselussa | Kamera ei käy dronella | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-1) |
| Live-esikatselu toimii, maa-asema pysyy mustana | Otetaanko video käyttöön on pois päältä tälle maa-asemalle, tai IP on väärä | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-2) |
| Toimi kotona Wi-Fi:llä, musta 4G:llä | Kohde käyttää paikallista IP:tä VPN-IP:n sijaan | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-2) |
| Kaikki näyttää oikealta, mutta Windowsissa on yhä musta | Palomuuri estää saapuvan UDP-liikenteen portissa 5600 | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl näyttää videon, Mission Planner ei | Mission Plannerilla ei ole GStreamer-lähdettä asetettuna | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-4) |

## Tarkistus 1: Varmista, että kamera lähettää dronella

Jos drone ei tuota videota, mikään maa-aseman asetus ei auta.

1. Avaa UAVcast-Pron verkkokäyttöliittymä ja siirry kohtaan **Kamera → Kameran asetukset**.
2. Tarkista, että **Otetaanko kamera käyttöön?** on **Kyllä** ja kohdassa **Valitse kamera** on valittu kamera.
3. Tarkista, että kamera käy: yleisnäkymän rivin **Video** pitäisi sanoa **Käynnissä**. Jos se on pysähtynyt, paina Kamera-sivulla **Käynnistä**-painiketta (painike lukee **Käynnistä uudelleen**, kun kamera käy).
4. Rastita **Otetaanko live-esikatselu käyttöön?** ja katso kohtaa **Live-esikatselu**. Jos näet kuvan, kamera toimii ja voit siirtyä tarkistukseen 2.
5. Jos **Valitse kamera** -kohdassa lukee **Kameroita ei ole saatavilla**, siirry kohtaan [Kameraa ei tunnisteta](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/).

![UAVcast-Pron kameran asetussivu, jossa CAM 1 on käytössä ja Live-esikatselu-paneelissa lukee Ei videota saatavilla](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameran asetukset, CAM 1 käytössä. Live-esikatselu näyttää Ei videota saatavilla, kunnes Otetaanko live-esikatselu käyttöön? on rastitettu.*

Jos Kamera-sivun **Toimintolokit** kertoo, että kamera *does not support* jotakin resoluutiota, valitse toinen arvo kohdasta **Resoluutio**. UAVcast-Pro siirtyy suurimpaan tuettuun kokoon ja kirjaa lokiin, minkä se käytti.

> **Esikatselu ei ole maa-aseman virta**
>
> Selaimen esikatselu kulkee sisäänrakennetun mediapalvelimen kautta (WebRTC portissa 8889). Maa-asema saa erillisen H.264-virran UDP:n yli. Toimiva esikatselu todistaa, että kamera toimii, mutta ei sitä, että UDP-virta tulee kannettavallesi.

## Tarkistus 2: Tarkista maa-aseman kohde

UAVcast-Pro lähettää videota vain kohteisiin, joissa video on kytketty päälle. Telemetrialla ja videolla on omat kytkimet, ja **molemmat ovat pois päältä uudella kohteella**.

1. Siirry kohtaan **Maa-asemat** ja etsi tietokoneen kortti, jolla maa-asemaohjelmasi on.
2. Varmista, että **Ota päätepiste käyttöön** ja **Ota video käyttöön** ovat molemmat päällä.
3. Tarkista **Kohteen IP tai isäntä**. Sen on oltava maa-asematietokoneen IPv4-osoite niin kuin drone sen näkee. Isäntänimiä ei hyväksytä.
4. Tarkista, että **Videoportti** on `5600` tai portti, jota maa-asemasi kuuntelee.
5. Kentät tallentuvat, kun poistut kentästä tai painat Enter. Vihreä valintamerkki vahvistaa tallennuksen.

![Videoportti 5600 ja Ota video käyttöön -kytkin päällä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Maa-asemat: kohde, jolla Ota video käyttöön on päällä ja Videoportti 5600.*

> **Lennätkö 4G:llä? Käytä VPN-IP:tä**
>
> Mobiiliyhteydellä drone ei tavoita kannettavasi paikallista osoitetta (kuten `192.168.1.20`). Käytä osoitetta, jonka kannettavasi saa VPN:ssä (Fleet Managerin VPN, Tailscale tai ZeroTier). Windowsissa aja `ipconfig` ja etsi Tailscale- tai ZeroTier-sovitin.

Käytätkö Fleet Manageria? Kohteet luodaan puolestasi, kun lisäät virtasidoksen, ja jokainen lisädrone samalla maa-asemalla saa omat porttinsa. Tarkista sidoksessa näkyvä videoportti, ei 5600. Katso [Virtasidokset](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/).

## Tarkistus 3: Salli UDP 5600 palomuurissa

Video tulee perille saapuvana UDP-liikenteenä. Windowsissa tämä on oletuksena estetty, vaikka telemetria pääsee läpi, koska maa-asema pyysi poikkeuksen.

**Windows**

Avaa **PowerShell järjestelmänvalvojana** ja aja:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier- ja Tailscale-sovittimet luokitellaan usein *Julkinen*-verkoiksi. Näin luotu sääntö koskee kaikkia profiileja.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

macOS:n palomuuri sallii saapuvan UDP-liikenteen sovelluksille, jotka hyväksyt. Jos painoit *Estä* QGroundControlin ensimmäisellä käynnistyskerralla, salli se uudelleen kohdassa **System Settings → Network → Firewall → Options**.

## Tarkistus 4: Määritä video maa-asemassa

**QGroundControl**

1. Napsauta **Q**-kuvaketta ja sitten **Application Settings**.
2. Avaa videoasetukset (**Video**, tai **General → Video** vanhemmissa versioissa).
3. Aseta **Source** arvoon **UDP h.264 Video Stream** ja tarkista, että UDP-osoite käyttää porttia `5600` (**UDP URL** `0.0.0.0:5600` nykyisissä versioissa, **UDP Port** `5600` vanhemmissa).
4. Palaa Fly view -näkymään. Videoruudun pitäisi näyttää kuvaa muutaman sekunnin kuluessa.

**Mission Planner**

Mission Planner näyttää videon HUD:ssa. Jos se pysyy mustana, aseta lähde käsin:

1. Napsauta HUD:ta hiiren oikealla painikkeella ja valitse **Video → Set GStreamer Source**.
2. Liitä tämä putki ja vahvista:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Tarkistus 5: Testaa virta ilman maa-asemaa

Tämä jättää maa-asemaohjelman pois kuvasta. Jos videoikkuna aukeaa, drone, verkko ja palomuuri ovat kunnossa ja ongelma on maa-aseman asetuksissa.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: valitse Complete-asennus**
>
> Kun asennat GStreameria (MSVC 64-bit runtime), valitse **Complete**. Typical-asennus jättää H.264-dekooderin pois, ja komento epäonnistuu viestillä `no element "avdec_h264"`.

Sulje testi ennen kuin avaat maa-asemaohjelman uudelleen: vain yksi ohjelma voi kuunnella porttia 5600 kerrallaan. Vaiheittainen vastaanottimen asennus: [Mission Planner](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/) sekä GStreamer [Windowsissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/) tai [macOS:ssä](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video toimii, mutta nykii 4G:llä?**
>
> Katso [Nykivä tai viivästynyt video](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/).

## Vieläkö ei videota?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten lokilistasta **Kamerapalvelin** ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** UAVcast-Pron version, kameramallin ja käyttämäsi maa-asemaohjelman kanssa.

Aiheeseen liittyvää: [Kameran asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/camera/) · [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/
