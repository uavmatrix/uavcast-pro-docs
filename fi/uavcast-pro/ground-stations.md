# Maa-asemat

> Lisää UAVcast-Prossa kohteet, joihin telemetria (UDP 14550) ja H.264-video (UDP 5600) lähetetään Mission Plannerille, QGroundControlille tai useille tietokoneille.

Kohde kertoo UAVcast-Prolle, minne telemetria ja video lähetetään. Jokainen kohde on IP-osoite sekä telemetriaportti ja videoportti. UAVcast-Pro lähettää UDP-yhteydellä samaan aikaan kaikkiin käytössä oleviin kohteisiin, joten Mission Planner yhdellä kannettavalla ja QGroundControl tabletilla voivat molemmat vastaanottaa dronen. Avaa sivupalkista **Maa-asemat**.

![Maa-asemat-sivu, jolla on kaksi kohdekorttia ja painike Lisää kohde](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Kaksi kohdekorttia: tyhjä ja pois käytöstä oleva sekä käytössä oleva kohde, jossa telemetria ja video ovat päällä.*

## Lisää kohde

1. Valitse **Lisää kohde**. Uusi kortti ilmestyy. (Tuore asennus sisältää jo yhden tyhjän kortin.)
2. Anna **Nimi**, esimerkiksi `Pilot laptop`.
3. Kirjoita maa-aseman tietokoneen IPv4-osoite kenttään **Kohteen IP tai isäntä** ja paina Enter. Vihreä merkki kertoo, että se on tallennettu.
4. Tarkista **Telemetriaportti** (oletus `14550`) ja **Videoportti** (oletus `5600`). Käytä portteja, joita maa-asemasi kuuntelee.
5. Kytke päälle **Ota telemetria käyttöön** ja halutessasi **Ota video käyttöön**.

Jokainen kenttä tallentuu, kun painat Enter tai siirryt pois siitä. Tallennuspainiketta ei ole. Telemetriareititys ottaa muutoksen käyttöön muutamassa sekunnissa.

> **Käytä IPv4-osoitetta, ei isäntänimeä**
>
> Kentän nimestä **Kohteen IP tai isäntä** huolimatta UAVcast-Pro hyväksyy vain IPv4-osoitteen, kuten `192.168.1.20`, tai VPN-osoitteen, kuten `10.147.17.5`. Isäntänimet hylätään viestillä *Anna kelvollinen IPv4-osoite, esimerkiksi 192.168.1.10.*

## Mikä IP-osoite kannattaa valita

| Missä maa-asema on | Käytä |
| --- | --- |
| Samassa Wi-Fi- tai Ethernet-verkossa kuin drone | Maa-aseman lähiverkko-osoite, esimerkiksi `192.168.1.20`. |
| Missä tahansa 4G/LTE:n yli | Maa-aseman **VPN**-osoite (oma ZeroTier- tai Tailscale-verkkosi). Katso [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/). |
| Useita tietokoneita | Yksi kohde per tietokone. |

## Kohteen asetukset

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Ota päätepiste käyttöön** | Päällä | Päällä, Pois | Pääkytkin. Pois päältä pysäyttää telemetrian, videon ja äänen tähän kohteeseen, mutta säilyttää sen asetukset. |
| **Nimi** | tyhjä | enintään 49 merkkiä | Näkyy kortilla ja Yleisnäkymässä. |
| **Kohteen IP tai isäntä** | tyhjä | IPv4-osoite | Vaaditaan ennen kuin telemetria tai video voidaan kytkeä päälle. |
| **Telemetriaportti** | `14550` | 1–65535 | UDP-portti, jota maa-asema kuuntelee MAVLinkille. |
| **Videoportti** | `5600` | 1–65535 | UDP-portti H.264 RTP -videolle (kamera 1). |
| **Videoportti (kamera 2)** | tyhjä = Videoportti + 1 | 1–65535 | Näkyy vain, kun [kaksoisvirta](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/) on päällä. |
| **Ota video käyttöön** | Pois | Päällä, Pois | Lähettää kameravirran tähän kohteeseen. |
| **Ota telemetria käyttöön** | Pois | Päällä, Pois | Lähettää MAVLinkin tähän kohteeseen ja hyväksyy komennot takaisin sieltä. |
| **Vain luku** | Pois | Päällä, Pois | Vaatii **Ota telemetria käyttöön** -asetuksen. Maa-asema vastaanottaa telemetrian, mutta ei voi muuttaa mitään ilma-aluksessa: komennot, armaus, tilanvaihdot, parametrikirjoitukset, lentosuunnitelman kirjoitukset, RC-ohitus ja manuaaliohjaus sieltä ovat estettyjä. Tämä koskee UAVcast-Pro 6.5.3 -versiosta alkaen; aiemmissa versioissa Vain luku ei estä parametrikirjoituksia. |

Ääni menee, kun kytket päälle **Lähetä ääni maa-asemille** Kamera-sivulla, jokaiseen kohteeseen, joka vastaanottaa videota, portissa **Videoportti + 2** (esimerkiksi `5602`). Katso [Ääni](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/).

Jokainen kohde vie siis kolme videoportin paikkaa: **Videoportti**, + 1 (kamera 2) ja + 2 (ääni). Jos kaksi kohdetta osoittaa samaan tietokoneeseen, jätä niiden videoportit 3 portin päähän toisistaan, esimerkiksi `5600` ja `5603`. Katso [Kaksi asemaa yhdessä tietokoneessa](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Vastaanottopuolen asetukset

Valitse maassa käyttämäsi ohjelma. Jokaisella sivulla on tarkat asetukset, palomuuriohje ja korjaukset yleisimpiin virheisiin.

| Maa-asema | Telemetria | Video | Sivu |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer-lähde portissa 5600 | [Mission Planner](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, yhdistyy itse | UDP h.264 portissa 5600 | [QGroundControl](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android-tabletti tai -puhelin | QGroundControl, UDP 14550 | UDP h.264 portissa 5600 | [Android](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/android/) |
| GStreamer Windowsissa | – | `gst-launch-1.0` portissa 5600 | [GStreamer Windowsissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer Linuxissa | – | `gst-launch-1.0` portissa 5600 | [GStreamer Linuxissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer macOS:ssä | – | `gst-launch-1.0` portissa 5600 | [GStreamer macOS:ssä](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC tai RTSP-haku dronelta | – | SDP-tiedosto tai RTSP portissa 8554 | [VLC ja RTSP](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Mitä drone lähettää

| Virta | Muoto | Portti maa-asemalla |
| --- | --- | --- |
| Telemetria | MAVLink UDP:n yli | **Telemetriaportti** (oletus `14550`) |
| Kameran 1 video | H.264 RTP:ssä, payload-tyyppi 96, UDP:n yli | **Videoportti** (oletus `5600`) |
| Kameran 2 video (kaksoisvirta) | H.264 RTP:ssä, payload-tyyppi 96, UDP:n yli | **Videoportti (kamera 2)** (oletus Videoportti + 1, `5601`) |
| Ääni (valinnainen) | Opus RTP:ssä, payload-tyyppi 97, 48 kHz, UDP:n yli. [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac)-muodossa: payload-tyyppi 98 | Videoportti + 2 (`5602`) |

Dronen virrat työnnetään kohteeseen. Mihinkään ei tarvitse yhdistää dronelle, mutta maa-aseman palomuurin täytyy päästää UDP-paketit sisään.

## Useita maa-asemia

Lisää yksi kohde per tietokone. Jos kaksi maa-asemaa toimii **samalla** tietokoneella (esimerkiksi QGroundControl ja lokityökalu), anna niille eri telemetriaportit, kuten `14550` ja `14551`, ja aseta kullekin sovellus omaan porttiinsa.

Käytä **Vain luku** -asetusta tarkkailijoille, hyötykuorman operaattoreille tai toiselle näytölle: he näkevät kaiken, mutta eivät voi ohjata ilma-alusta.

## Hyväksy suora yhteys Fleet Managerista

Kun drone on paritettu Fleet Manageriin, MavCraft-maa-asema voi tavoittaa sen dronen suoran yhteyden kautta. Odottava pyyntö näkyy tällä sivulla kohdassa **Direct link**: valitse **Allow** ja vahvista 6-numeroinen koodi. Katso [Yhdistä maa-asema Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

## Tarkista, että data kulkee

- [Yleisnäkymän](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/) rivi **Maa-asema** näyttää *Lähetetään · 16 pakettia/s* tai *Lähetetään 2:lle · … pakettia/s*.
- **Lentokontrolleri → Yhteys → Yhteyden tarkistus** listaa jokaisen kohteen pakettinopeuksineen.
- *1 määritetty · odotetaan lentokontrolleria* tarkoittaa, että kohde on kunnossa, mutta lentokontrollerilta ei tule vielä telemetriaa.

Vain luku -käyttäjät näkevät tämän sivun, mutta eivät voi muuttaa sitä.

## Vianmääritys

- [Maa-asemalla ei ole telemetriaa](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/)
- [Ei videota QGroundControlissa tai Mission Plannerissa](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/
