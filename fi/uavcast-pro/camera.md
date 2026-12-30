# Kameran asetukset

> Ota Raspberry Pi -kamera tai USB-verkkokamera käyttöön UAVcast-Prossa ja suoratoista matalan viiveen H.264-video UDP:n yli QGroundControliin tai Mission Planneriin. Resoluutio, FPS ja bittinopeus.

UAVcast-Pro ottaa kuvaa Raspberry Pi:n CSI-kamerasta tai USB-verkkokamerasta, koodaa sen H.264-muotoon ja lähettää sen RTP-protokollalla UDP:n yli jokaiseen maa-asemaan, jolla **Ota video käyttöön** on päällä. Mission Planner ja QGroundControl toistavat sen suoraan portista 5600. Kopio virrasta syöttää verkkokäyttöliittymän live-esikatselun ja dronen tallentimen. Avaa **Kamera → Kameran asetukset**.

![Kameran ohjauspaneeli, jossa KAMERA 1 on asetettu Raspberry Pi -kameraksi. Mukana kameran asetukset resoluutiolle, FPS:lle, bittinopeudelle ja virran palautumiselle sekä Live-esikatselu-paneeli](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameran asetukset, jossa KAMERA 1 on Raspberry Pi -kamera 1536×864 resoluutiolla ja 30 FPS:llä, bittinopeus Auto. Live-esikatselu on tässä pois päältä.*

## Kameran käyttöönotto

1. Kytke kamera ja avaa **Kamera → Kameran asetukset**.
2. Aseta **Otetaanko kamera käyttöön?** arvoon **Kyllä**.
3. Napsauta **KAMERA 1** -paikkaa ja valitse kamera. CSI-kamerat näkyvät nimellä *Raspberry Pi Camera - imx708 (CSI)* tai vastaavalla, USB-kamerat omalla nimellään.
4. Valitse kohdassa **Kameran asetukset** kameran tukema **Resoluutio**. Tukemattomat koot on merkitty.
5. Jätä aluksi **Valitse FPS** asentoon **Auto** ja **Bittinopeus** arvoon `0` (automaattinen).
6. Kohdassa **Virran asetukset** rastita **Otetaanko live-esikatselu käyttöön?** ja valitse **Käynnistä**.
7. Kytke [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)-sivulla **Ota video käyttöön** päälle jokaiselle maa-asemalle, jonka pitää saada video.

Jos luettelossa ei näy yhtään kameraa, katso sivun alareunan **Toimintolokit**. Ne näyttävät jokaisen laitteen, jonka kameran tunnistus tarkisti, ja syyn, miksi se ohitettiin.

## Asetusluettelo

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Otetaanko kamera käyttöön?** | **Kyllä** | **Kyllä**, **Ei** | **Ei** pysäyttää videon kokonaan. |
| **KAMERA 1** | Raspberry Pi -kamera | Tunnistetut kamerat, **Verkkokamera (RTSP)…**, **Syötä mukautettu putki** | Valitse **Verkkokamera (RTSP)…**, jos haluat IP-kameran tai gimbalin. Katso [Verkkokamerat (IP)](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/). Valitse **Syötä mukautettu putki**, jos haluat kirjoittaa oman GStreamer-putken. Katso [Mukautettu putki](https://docs.uavmatrix.com/fi/uavcast-pro/camera/custom-pipeline/). |
| **Resoluutio** | `640x480` | Kameran ilmoittamat koot | Jos kamera ei pysty tuottamaan kokoa, UAVcast-Pro siirtyy suurimpaan tuettuun kokoon ja kirjaa lokiin, mitä käytettiin. |
| **Valitse FPS** | **Auto** | **Auto** tai kameran tukemat nopeudet tällä resoluutiolla | **Auto** antaa kameran valita. |
| **Bittinopeus** | `0` (**Auto**) | 0–10000 kbps, 100 kbps:n askelin | Aseta kiinteä arvo mobiiliyhteyksille. |
| **Virran palautumisnopeus** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 kehystä | Avainkehysten väli. Pienemmät arvot palautuvat nopeammin pakettihäviön jälkeen ja korjaavat harmaat sotkut VPN:n yli, mutta kuluttavat enemmän kaistaa. |
| **Peilausasetukset** | Pois | **Pystysuuntainen peilaus**, **Vaakasuuntainen peilaus** | CSI-kamerat. |
| **Kierto** | `0°` | 0°, 90°, 180°, 270° | USB- ja muut ei-CSI-kamerat. |
| **Otetaanko live-esikatselu käyttöön?** | Päällä | Päällä, pois | Esikatselu tällä sivulla ja Lentokartalla. Tallennus käyttää myös tätä kopiota virrasta. |

Asetukset tallentuvat heti, kun muutat niitä. Jos käynnissä oleva virta ei ota muutosta käyttöön, valitse **Virran asetukset** -kohdasta **Käynnistä uudelleen**.

## Valitse asetukset yhteydellesi

Ei ole yhtä oikeaa asetusta: bittinopeuden on mahduttava yhteyden hitaimpaan osaan ja jätettävä tilaa telemetrialle. Lähtöarvot yhdelle kameralle:

| Yhteys | Resoluutio | FPS | Bittinopeus | Virran palautumisnopeus |
| --- | --- | --- | --- | --- |
| Paikallinen Wi-Fi tai Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Hyvä 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 kehystä |
| Heikko 4G tai pitkä kantama | 1280x720 tai 854x480 | 15–20 | 800–1200 kbps | 15 kehystä |

Jos kuva jäätyy tai sotkeutuu harmaaksi pakettihäviön jälkeen, laske ensin bittinopeutta ja sitten **Virran palautumisnopeutta**, jotta avainkehyksiä tulee useammin.

### Suorittimen kuorma

**Järjestelmän kuorma** -mittari näyttää, kuinka kovalla koodain työskentelee. Raspberry Pi 5:llä jokainen virta koodataan ohjelmallisesti (Pi 5:ssä ei ole H.264-koodainta), joten suuret resoluutiot tai kaksi virtaa voivat kuormittaa suorittimen täyteen. Kun se varoittaa *Suoritin on lähellä rajaansa. Laske resoluutiota tai bittinopeutta.*, tee se ennen lentoa.

## Live-esikatselu

**Live-esikatselu** toistaa virran selaimessa sisäänrakennetun mediapalvelimen kautta (WebRTC portissa **8889**). Se on verkosta riippuen muutaman sadan millisekunnin jäljessä UDP-virrasta, jonka maa-asemasi saa. Katso video kokoruudulla uuteen välilehteen avaavalla painikkeella. Selaimet käynnistävät esikatselun mykistettynä. Poista mykistys soittimesta, jos käytät [ääntä](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/).

Esikatselu vaatii, että selain yhdistää suoraan dronen porttiin 8889. Se toimii lähiverkossa ja VPN:n yli, mutta ei Fleet Managerin **Open via Proxy** -toiminnon kautta, joka välittää vain verkkokäyttöliittymän. Internetin yli näet esikatselun tavoittamalla dronen sen omalla VPN-osoitteella (Tailscale tai ZeroTier).

## Virran lähettäminen

| Virta | Siirto | Portti maa-asemalla |
| --- | --- | --- |
| Kameran 1 video | H.264, RTP UDP:n yli | **Videoportti** (oletus `5600`) |
| Kameran 2 video (kaksoisvirta) | H.264, RTP UDP:n yli | **Videoportti (kamera 2)**, oletuksena Videoportti + 1 (`5601`) |
| Ääni (valinnainen) | Opus tai [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac), RTP UDP:n yli | Videoportti + 2 (`5602`) |
| Esikatselu | WebRTC | Selain dronelle, portti 8889 |

Drone lähettää virran maa-asemalle. Maa-aseman ei tarvitse pyytää sitä, eikä dronessa mikään kuuntele saapuvia videoyhteyksiä.

## Aiheeseen liittyvää

- [Verkkokamerat (IP)](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/)
- [Kaksi kameraa: RC-kanavan vaihto ja kaksoisvirta](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/)
- [Ääni](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/)
- [Tallenteet ja lennon katselu](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/)
- [Mukautettu GStreamer-putki](https://docs.uavmatrix.com/fi/uavcast-pro/camera/custom-pipeline/)
- [Vianmääritys: kameraa ei tunnisteta](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/)
- [Vianmääritys: nykivä tai viivästynyt video](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/fi/uavcast-pro/camera/
