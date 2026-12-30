# Mukautettu GStreamer-putki

> Käytä UAVcast-Pron mukautettua GStreamer-putkea RTSP-IP-kameran, lämpökameran, H.265-koodauksen tai testikuvion lähettämiseen, esimerkkeineen ja tietoa esikatselun ja kohteiden toiminnasta.

Jos sisäänrakennettu kameratuki ei kata kameraasi, anna UAVcast-Prolle oma GStreamer-putki. Tyypillisiä tapauksia ovat RTSP-IP- tai gimbal-kamera, lämpökamera, H.265 tai lähetys kiinteään osoitteeseen. UAVcast-Pro ajaa putken kameran palveluna, käynnistää sen uudelleen, jos se epäonnistuu, ja voi silti syöttää live-esikatselun ja tallentimen.

> **RTSP-IP-kamera tai gimbal ei tarvitse putkea**
>
> Lisää se [verkkokamerana](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/) sen sijaan. Silloin se käyttää maa-asemalistaasi, suoraa yhteyttä, kaksoisvirtaa ja RC-kanavan vaihtoa kuten mikä tahansa muu kamera, ja yhdistää itsestään uudelleen.

## Mukautetun putken määrittäminen

1. Siirry kohtaan **Kamera → Kameran asetukset**.
2. Napsauta **KAMERA 1** -paikkaa ja valitse **Syötä mukautettu putki**.
3. Kirjoita putki kenttään **Mukautettu putki** ilman `gst-launch-1.0`-alkua. (Jos liität sen alkuosan kanssa, UAVcast-Pro poistaa sen.)
4. Valitse **Käynnistä** (tai **Käynnistä uudelleen**) ja tarkista virheet kohdasta **Toimintolokit**.

> **Mukautettu putki ohittaa maa-asemaluettelosi**
>
> Putki päättää, minne video menee. [Maa-asemien](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) **Videoportti** ja **Ota video käyttöön** ei vaikuta mihinkään: kirjoita maa-aseman osoite ja portti putken `udpsink`-elementtiin.

Testaa putki SSH:n kautta komennolla `gst-launch-1.0 -v <pipeline>` ennen liittämistä. Virheilmoitukset ovat siellä selvempiä.

## Esimerkit

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Korvaa IP-osoitteet maa-asemiesi osoitteilla (4G:n yli VPN-osoitteilla).

## Live-esikatselu ja tallennus

Kun **Otetaanko live-esikatselu käyttöön?** on rastitettuna, UAVcast-Pro lisää putkeesi haaran, joka lähettää koodatun videon sisäänrakennetulle mediapalvelimelle. Näin esikatselu, Lentokartan videoikkuna ja tallennus toimivat edelleen. Haara sijoitetaan automaattisesti:

- Jos putkessasi on `tee name=t`, se lisää haaran kyseisestä tee-elementistä.
- Muuten virta jaetaan juuri ennen `rtph264pay`- tai `rtph265pay`-elementtiä.
- RTSP-lähteessä, jossa ei ole tunnistettua jäsentäjää, putki jätetään ennalleen eikä esikatselua ole.

Ennustettavin tulos syntyy, kun koodattu virta kulkee elementin `h264parse` ja `tee name=t` kautta ja oma `udpsink` on tee-elementin haarassa.

## Rajoitukset

- Kaksoisvirta, RC-kanavan kameranvaihto ja kohtaiset asetukset eivät koske mukautettua putkea. Putki on koko videoasetus.
- Resoluutio-, FPS-, bittinopeus- ja peilausasetukset ovat piilossa, koska putki määrittää ne.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/camera/custom-pipeline/
