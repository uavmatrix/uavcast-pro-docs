# Kaksi kameraa: RC-kanavan vaihto ja kaksoisvirta

> Kytke kaksi kameraa UAVcast-Proon ja vaihda kameraa RC-lähettimeltä tai lähetä molemmat kamerat samanaikaisesti QGroundControliin tai Mission Planneriin erillisissä UDP-porteissa.

UAVcast-Pro tukee kahta kameraa, esimerkiksi etukameraa FPV-kuvaan ja alaspäin suunnattua tai gimbal-kameraa. Niitä voi käyttää kahdella tavalla:

- **Vaihto**: yksi virta, ja valitset, mikä kamera syöttää sitä, verkkokäyttöliittymästä tai lähettimen RC-kanavasta. Käyttää yhden virran kaistan ja suorittimen.
- **Kaksoisvirta**: molemmat kamerat lähettävät samanaikaisesti, kukin omaan UDP-porttiinsa, omalla resoluutiollaan, FPS:llä ja bittinopeudellaan. Käyttää kaksinkertaisen kaistan ja suorittimen.

Tuetut yhdistelmät: CSI + USB, kaksi USB-kameraa tai kaksi CSI-kameraa levyissä, joissa on kaksi kameraliitäntää (Raspberry Pi 5, Compute Module -kantalevyt).

## Toisen kameran lisääminen

1. Avaa **Kamera → Kameran asetukset**. Varmista, että **KAMERA 1** -paikassa on kamera.
2. Valitse **Lisää kamera** KAMERA 1:n vierestä ja valitse toinen kamera. Se ilmestyy **KAMERA 2** -paikkaan.
3. Napsauta paikkaa, jotta siitä tulee aktiivinen kamera (*Vaihda kameraan 2 napsauttamalla*).

Vaihtotilassa molemmat kamerat käyttävät kameran 1 resoluutiota ja kuvataajuutta (*Käytetään kameran 1 resoluutiota ja FPS-arvoa*). Jos kamera 2 ei tue tuota kokoa, se käyttää omaa resoluutiotaan ja skaalataan, paitsi jos kytket päälle **Käytä kameran 1 resoluutiota** kameralle, joka sen tukee.

## Kameroiden vaihtaminen RC-lähettimeltä

**RC-kanavan kameranvaihto** näkyy, kun kaksi kameraa on asetettu ja kaksoisvirta on pois päältä.

1. Määritä lähettimessäsi kaksiasentoinen kytkin vapaalle kanavalle, esimerkiksi kanavalle 7. Tarkista Mission Plannerista tai kohdasta **Lentokartta → Radio**, että kanava liikkuu noin 1000 ja 2000 µs:n välillä.
2. Kytke kohdassa **RC-kanavan kameranvaihto** päälle **Ota käyttöön kameranvaihto RC-kanavalla**.
3. Valitse **RC-kanava**.
4. Käännä kytkintä ja seuraa kohtaa **Nykyinen PWM**. Alle 1500 valitsee kameran 1, yli 1500 valitsee kameran 2.

![Kameran ohjauspaneeli, jossa KAMERA 1 on käytössä ja tyhjä Lisää kamera -paikka](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameran paikat: KAMERA 1 on käytössä ja Lisää kamera toista kameraa varten. RC-kanavan kameranvaihto näkyy, kun molemmat paikat on täytetty ja kaksoisvirta on pois päältä.*

Kun RC-kanavan kameranvaihto on päällä, kameran paikan napsauttaminen ei tee mitään: lähetin hallitsee. Kytke RC-kanavan kameranvaihto pois päältä, jos haluat valita kamerat käsin.

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Ota käyttöön kameranvaihto RC-kanavalla** | Pois | Päällä, pois |  |
| **RC-kanava** | Kanava 7 | Kanava 1–18 | Luetaan lentokontrollerin RC-sisääntulosta. |
| Vaihtopiste | 1500 µs | kiinteä | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |

## Molempien kameroiden samanaikainen lähetys (kaksoisvirta)

1. Kun kaksi kameraa on asetettu, kytke **Kaksoisvirta** päälle Kamera-sivulla. Merkki näyttää **Molemmat suorana**.
2. Aseta kohdassa **Kohtaiset asetukset** kullekin kameralle resoluutio, FPS ja bittinopeus.
3. [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)-sivulla jokaisella kohteella on nyt **Videoportti (kamera 2)**. Jätä se tyhjäksi, jolloin käytetään **Videoportti** + 1 (`5601`), tai kirjoita toinen portti. Kun useita kohteita on samalla tietokoneella, pidä niiden videoportit 3 välein (`5600`, `5603` …), jotta kamera 2 ja ääni eivät osu toisen kohteen portille.
4. Määritä maa-asemalle toinen videovastaanotin tälle portille.

Kamera 1 menee kunkin maa-aseman **Videoporttiin** (oletus `5600`) ja kamera 2 kohtaan **Videoportti (kamera 2)** (oletus `5601`).

QGroundControl näyttää kerrallaan yhden videovirran. Jotta näet kameran 2, käytä toista vastaanotinta, esimerkiksi toista QGroundControl-instanssia portissa 5601, Mission Planneria GStreamer-lähteellä portissa 5601 tai suoraan GStreameria:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Seuraa suoritinta ja yhteyttä**
>
> Kaksi virtaa kaksinkertaistaa koodauskuorman ja kaistan tarpeen. Seuraa **Järjestelmän kuorma** -mittaria (*Suoritin on lähellä rajaansa. Laske virran resoluutiota tai bittinopeutta tai sammuta toinen virta.*) ja pidä yhdistetty bittinopeus selvästi mobiiliyhteytesi kapasiteetin sisällä. Yleinen jako on 1280x720 1500 kbps:llä pääkameralle ja 854x480 600 kbps:llä toiselle.

Lentokartta näyttää yhden videoikkunan jokaista aktiivista virtaa kohden. Tallenteisiin voi kuulua molemmat kamerat: katso kohta **Tallenna kamera 2** kohdasta [Tallenteet](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/).

## Vianmääritys

- **Toinen kamera puuttuu luettelosta**: kaksi CSI-kameraa tarvitsevat levyn, jossa on kaksi kameraporttia. Raspberry Pi:llä käynnistä laite UAVcast-Pron asennuksen jälkeen uudelleen: asennusohjelma laajentaa kameran muistialueen (CMA), jotta kaksi kameraa voi toimia yhtä aikaa.
- **Kameran 2 kuva venynyt**: kamera 2 skaalataan kameran 1 resoluutioon vaihtotilassa. Käytä kameroita, joilla on sama kuvasuhde, tai kytke päälle **Käytä kameran 1 resoluutiota**.
- **Vaihto ei tee mitään**: tarkista **Nykyinen PWM**. *Ei signaalia* tarkoittaa, että lentokontrolleri ei raportoi RC-sisääntuloa kyseiseltä kanavalta.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/
