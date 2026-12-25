# Video

> Aseta dronen video MavCraft GCS:ssä: etsi kamera tai kirjoita RTSP-, UDP- tai MJPEG-osoite, aseta HUD videon päälle, valitse purkaja ja tallenna levylle.

**Video**-välilehti asettaa, mistä video tulee ja miten se näytetään ja tallennetaan. Videon lähettämiseen katsojille katso [Lähetä suorana](https://docs.uavmatrix.com/fi/mavcraft/settings/go-live/) ja [HUD-ulostulo](https://docs.uavmatrix.com/fi/mavcraft/settings/hud-output/).

## Lähde

![Lähde-osio: osoitekenttä, jossa on udp://0.0.0.0:5600, painikkeet Näytä ja Pysäytä sekä Tila: Video pois](https://docs.uavmatrix.com/fi/img/mavcraft/settings/video-source.webp)

Kirjoita tai liitä virtasi osoite ja napsauta **Näytä**. **Tila** kertoo, mitä on meneillään.

Jos et tiedä osoitetta, käytä seuraavan osion painiketta **Etsi videolähteitä**.

```text
udp://0.0.0.0:5600                        H.264 tai H.265 RTP:llä, tämän tietokoneen porttiin 5600
udp://239.255.0.1:5600                    sama, monilähetysryhmästä
rtsp://192.168.1.20:8554/main             RTSP-kamera tai -palvelin
rtsp://user:password@192.168.1.20/stream  RTSP-kamera kirjautumistiedoilla
http://192.168.1.20:8080/video            MJPEG verkkosivulla
```

Drone, jossa on UAVcast-Pro ja [suora yhteys](https://docs.uavmatrix.com/fi/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g), ei tarvitse osoitetta. Sen video käynnistyy itsestään.

## Lähteet

![Lähteet-osio: Ei vielä videolähteitä löydetty, painike Etsi videolähteitä, painike USB-kaappauslaitteet ja Käynnistä video automaattisesti päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/video-sources.webp)

- **Etsi videolähteitä** etsii verkosta virtoja ja listaa ne. Napsauta yhtä näyttääksesi sen tai lisää se toisena virtana.
- **USB-kaappauslaitteet** listaa tämän tietokoneen web-kamerat ja HDMI-kaappaustikut, esimerkiksi analogisen tai digitaalisen FPV-lasien vastaanottimen.
- **Käynnistä video automaattisesti** näyttää ensimmäisen löytämänsä virran: UDP:llä portit 5600–5602, RTSP:llä kulkuneuvolta tai kulkuneuvon kameran ilmoittamana.

## Näyttö

![Näyttö-osio: HUD-peitto Täysi, Seuraa aktiivista ajoneuvoa päällä, Enintään striimejä kerralla 6, Päänäkymä Kartta, Kuvasuhde Auto ja videon äänenvoimakkuus](https://docs.uavmatrix.com/fi/img/mavcraft/settings/video-display.webp)

- **HUD-peitto:** mittarit videon päällä. Valitse **Täysi**, **Minimi** tai **Pois**.
- **Seuraa aktiivista ajoneuvoa:** kun vaihdat toiseen kulkuneuvoon, video vaihtuu sen kameraan.
- **Enintään striimejä kerralla:** kuinka monta videoruutua voi toistaa yhtä aikaa. Laske lukua hitaalla tietokoneella.
- **Päänäkymä:** täyttääkö kartta vai video ikkunan. Kaksoisnapsauta pientä näkymää vaihtaaksesi ne keskenään.
- **Kuvasuhde:** jätä **Auto**-asetukseen, ellei kuva näytä venyneeltä.
- **Videon äänenvoimakkuus:** kytke yhden videon ääni päälle sen kaiutinpainikkeesta.

## Purku

![Purku-osio: Videon purkaja Automaattinen ja Matalan viiveen tila päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/video-decoding.webp)

- **Videon purkaja:** **Automaattinen** käyttää näytönohjainta, kun se pystyy siihen, muuten ohjelmistoa. Valitse toinen vain, jos kuva on rikki tai jäätyy.
- **Matalan viiveen tila:** ohittaa myöhästyneet kuvat lyhimmän viiveen saamiseksi. Kytke se pois päältä tasaisemman kuvan vuoksi hieman suuremmalla viiveellä, esimerkiksi kun vain katsot tai tallennat.

## Paikallinen videotallennus

![Paikallinen videotallennus -osio: Tallennetiedoston muoto MP4, Poista tallennetut tallenteet automaattisesti pois päältä ja Tallennustilan enimmäiskäyttö 20 GB](https://docs.uavmatrix.com/fi/img/mavcraft/settings/video-storage.webp)

- **Tallennetiedoston muoto:** MP4 toimii kaikkialla, ja sen voi toistaa lentolokien kanssa. MKV säilyttää tallennetun, jos sovellus tai tietokone pysähtyy kesken. H.265-virrat tallennetaan aina MKV-muodossa.
- **Poista tallennetut tallenteet automaattisesti:** kun tämä on päällä, uusi tallenne poistaa vanhimmat, kun kansio on suurempi kuin **Tallennustilan enimmäiskäyttö**.

Aloita tallennus videon hiiren oikean painikkeen valikosta.

Video on pois päältä, kunnes käynnistät sen. [Demo](https://docs.uavmatrix.com/fi/mavcraft/connections/#demo) näyttää simuloidun kameran.

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/video/
