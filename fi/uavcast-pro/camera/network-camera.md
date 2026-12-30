# Verkkokamerat (IP)

> Lisää RTSP-IP-kamera tai gimbal, kuten SIYI, ViewPro, Hikvision, Dahua tai Axis, UAVcast-Proon ja lähetä sen H.264- tai H.265-video maa-asemille koodaamatta sitä uudelleen.

Verkkokamera on IP-kamera tai gimbal, joka lähettää videonsa Ethernetin yli RTSP:llä: SIYI- ja ViewPro-gimbalit, lämpökamerat sekä valvontakamerat valmistajilta Hikvision, Dahua, Axis ja muut. UAVcast-Pro ottaa videon vastaan ja lähettää sen kuten minkä tahansa muun kameran: maa-asemalistallesi, suoran yhteyden kautta, live-esikatseluun ja tallentimeen. Se toimii yksinään, [RC-kanavan vaihdon ja kaksoisvirran](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/) kanssa sekä USB- tai CSI-kameran rinnalla.

H.264- ja H.265-video välitetään sellaisenaan. Drone ei dekoodaa eikä koodaa sitä uudelleen, joten se lisää lähes ei lainkaan viivettä eikä suorittimen kuormaa.

Verkkokamerat vaativat UAVcast-Pron version, joka on v6.6.7 tai uudempi.

## Kameran yhdistäminen

Kytke kamera dronen Ethernet-porttiin tai kytkimeen, johon drone on myös kytketty. Dronen ja kameran osoitteiden on oltava samassa verkkoalueessa. Kameralla, jolla on kiinteä osoite, kuten SIYI-gimbalilla osoitteessa `192.168.144.25`, dronen Ethernet-portin osoitteen on oltava tällä alueella, esimerkiksi `192.168.144.20`.

Kortilla, jossa on NetworkManager (Raspberry Pi OS ja useimmat muut järjestelmät), aseta se kerran SSH:n kautta:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Ensimmäinen komento listaa yhteyksien nimet. Kahdessa muussa komennossa käytä sitä nimeä, joka vastaa `eth0`:aa tai `end0`:aa.

> **Vain kameran käyttämälle Ethernet-portille**
>
> Nämä komennot antavat Ethernet-portille kiinteän osoitteen ilman yhdyskäytävää. Jos tavoitat dronen tai internetin tämän portin kautta nyt, menetät sen yhteyden. Jos internet kulkee 4G-modeemin tai Wi-Fi:n kautta, mikään muu ei muutu.

Tarkista, että drone tavoittaa kameran komennolla `ping 192.168.144.25`.

## Kameran lisääminen

1. Avaa **Kamera → Kameran asetukset**.
2. Napsauta **KAMERA 1** -paikkaa tai toiselle kameralle **Lisää kamera** ja valitse **Verkkokamera (RTSP)…**.
3. Valitse kamerasi kohdasta **Kameramalli**. Se täyttää kohdan **Kameran osoite**. IP-kameralle korvaa `CAMERA-IP` kameran IP-osoitteella. Jos kameraasi ei ole luettelossa, kirjoita RTSP-osoite sen käyttöohjeesta.
4. Jos kamera vaatii kirjautumisen, anna **Käyttäjätunnus** ja **Salasana**.
5. Valitse **Testaa yhteys**. Muutaman sekunnin kuluttua näet **Kamera vastaa** -tuloksen, jossa on muoto, koko ja kuvataajuus, tai syyn ongelmaan ja mitä kannattaa tarkistaa.
6. Valitse **Lisää kamera**.

![Verkkokameran ikkuna, jossa näkyvät kameran osoite, käyttäjätunnus, tallennettu salasana ja läpäisty yhteystesti: H.264, 1280×720 ja 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Läpäisty testi näyttää, mitä kamera lähettää. Tämän kameran H.264-video välitetään sellaisenaan.*

Virta käynnistyy itsestään. Jokaisella verkkokameralla on oma rivinsä kameran paikkojen alla, ja siinä näkyvät sen osoite, tila ja mitä se lähettää. **Muokkaa** avaa asetukset uudelleen.

![Kaksi verkkokameraa, Gimbal ja Thermal, molemmat Live-tilassa, osoitteineen, muotoineen, kokoineen ja kuvataajuuksineen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Kaksi verkkokameraa kaksoisvirrassa. Vihreä piste ja Live tarkoittavat, että kamera lähettää.*

### Kameroiden osoitteet

**Kameramalli** tuntee nämä osoitteet. Monilla kameroilla on koko kokoinen pääkanava ja pienempi sub-virta. Mobiiliyhteyden yli sub-virta on usein parempi valinta.

| Kamera | Osoite |
| --- | --- |
| SIYI A8 mini, ZR10 ja muut | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (lämpö), `/video2` (päivänvalo) |
| ViewPro (T-sarja) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (sub-virta: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (sub-virta: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (sub-virta: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Nämä ovat valmistajien oletusosoitteita. Kamera, jonka asetukset on muutettu tai jossa on toinen laiteohjelmisto, voi käyttää toista: sen käyttöohje tai kameran oma asetussivu kertoo sen.

## Välitys vai uudelleenkoodaus

Kohdassa **Video** valitset, mitä drone tekee kameran videolle:

| Valinta | Mitä tapahtuu | Käytä, kun |
| --- | --- | --- |
| **Välitä sellaisenaan** (oletus) | Video menee maa-asemille täsmälleen sellaisena kuin kamera sen lähettää. Pienin viive ja lähes ei suorittimen kuormaa. | Melkein aina. Aseta koko, kuvataajuus ja bittinopeus itse kamerassa. |
| **Koodaa uudelleen dronella** | Drone dekoodaa videon ja koodaa sen uudelleen H.264-muotoon Kamera-sivulla valitsemillasi arvoilla **Resoluutio**, **Kehysnopeus** ja **Bittinopeus**. Voit myös kääntää tai kiertää kuvaa. Kuluttaa suorittimen kuormaa ja lisää hieman viivettä. | Kameran bittinopeus on liian suuri linkillesi eikä sitä voi laskea kamerassa, tai maa-asema ei osaa toistaa H.265:tä. |

Kun kameran videota välitetään sellaisenaan, Kamera-sivulla piilotetaan asetukset **Resoluutio**, **Kehysnopeus** ja **Bittinopeus** sekä kuvan peilaus- ja kiertoasetukset, koska drone ei muuta kuvaa. Ne tulevat takaisin, kun valitset **Koodaa uudelleen dronella**.

Video koodataan aina uudelleen kahdessa tapauksessa:

- Kamera lähettää MJPEG-muotoa. Drone koodaa sen silloin H.264:ksi. Jos kamera osaa lähettää H.264:ää tai H.265:tä, valitse se kamerassa, jotta säästät suorittimen kuormaa.
- Kaksi kameraa [RC-kanavan vaihdolla](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/). Vaihto vaatii yhden yhteisen kuvan. Kaksoisvirrassa kukin kamera välitetään sellaisenaan.

### H.265-kamerat

H.265 välitetään H.265:nä, joten vastaanottajan on osattava sen:

- **MavCraft GCS** toistaa H.264:ää ja H.265:tä samasta portista. Mitään ei tarvitse muuttaa.
- **QGroundControl**: aseta **Source** arvoon **UDP h.265 Video Stream** arvon **UDP h.264 Video Stream** sijaan. Katso [QGroundControl](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: napsauta HUD:ia hiiren oikealla, valitse **Video → Set GStreamer Source** ja syötä tämä putki. Katso [Mission Planner](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Jotkin selaimet eivät osaa toistaa H.265:tä. Live-esikatselu jää silloin mustaksi, ja Kamera-sivu kertoo sen. Maa-asemasi saavat videon silti. Tallenteet H.265-kamerasta ovat H.265-tiedostoja: toista ne VLC:llä, jos selaimesi ei osaa niitä.

## Lisäasetukset

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Nimi** | Tyhjä | Vapaa teksti | Näkyy kameran paikassa ja esikatselussa, esimerkiksi *Gimbal*. |
| **Yhteys** | **Automaattinen (UDP, sitten TCP)** | Automaattinen, **UDP (pienin viive)**, **TCP (ei kadonneita paketteja)** | Miten drone saa videon kamerasta. Valitse TCP, kun kuva hajoaa kameran ja dronen välillä. |
| **Puskuri** | **Ei mitään (pienin viive)** | Ei mitään, 100 ms, 300 ms, 1000 ms | Tasoittaa nykivän kameran kuvaa. Se lisää viivettä saman verran. |

## Kun kamera ei vastaa

Drone odottaa verkkokameraa eikä pysähdy. Käynnistyessään se aloittaa virran heti, kun kamera vastaa, ja jos kamera lakkaa lähettämästä lennon aikana, se yhdistää itse uudelleen. Kaksoisvirrassa ja RC-kanavan vaihdossa toinen kamera jatkaa sillä välin lähettämistä. Kameran rivi näyttää syyn:

| Ilmoitus | Mitä tarkistaa |
| --- | --- |
| **Ei vastausta osoitteesta** kameran osoite | Kaapeli, kameran virta ja että dronella on osoite samalla verkkoalueella kuin kameralla. Katso [Kameran yhdistäminen](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera hylkäsi kirjautumisen** | Käyttäjätunnus ja salasana. |
| **Kamera vastaa, mutta tässä osoitteessa ei ole videota** | Osoitteen osa IP-osoitteen jälkeen. Se vaihtelee kameramallin mukaan. |
| **Kamera vastasi, mutta videota ei tullut ajoissa** | Yritä uudelleen. Jos se toistuu, aseta **Yhteys** arvoon TCP. |
| **Kamera lähettää videomuotoa, jota ei voi käyttää** | Aseta kamera lähettämään H.264:ää tai H.265:tä sen omista asetuksista. |
| **Kamera lopetti lähettämisen** | Kaapeli ja kameran virta. |

## Salasana

Kameran salasana tallennetaan vain dronelle. Sitä ei koskaan lähetetä takaisin selaimeen eikä kirjoiteta lokeihin, joten sitä ei voi lukea verkkokäyttöliittymästä jälkeenpäin. Jos haluat vaihtaa sen, avaa **Muokkaa** ja kirjoita uusi. Tyhjä kenttä säilyttää tallennetun salasanan, ja **Poista se** poistaa sen.

## Rajoitukset

- Verkkokameran ääntä ei välitetä. Ääntä varten lisää drone-mikrofoni: katso [Ääni](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/).
- Kameroita ei löydetä automaattisesti. Syötät osoitteen tai valitset kameramallin.
- Vain RTSP-kamerat. Kameralle, joka lähettää jotain muuta, käytä [mukautettua putkea](https://docs.uavmatrix.com/fi/uavcast-pro/camera/custom-pipeline/).

## Aiheeseen liittyvää

- [Kameran asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/camera/)
- [Kaksi kameraa: RC-kanavan vaihto ja kaksoisvirta](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/)
- [Tallenteet ja lennon katselu](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/)
- [Vianmääritys: ei videota maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/
