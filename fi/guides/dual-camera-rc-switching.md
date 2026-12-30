# Kaksi kameraa: RC-kanavan vaihto tai kaksoisvirta

> Kytke kaksi kameraa UAVcast-Prolla dronelle ja vaihda niiden välillä RC-lähettimestä tai striimaa molemmat kerralla kaksoisvirralla. Asetukset, portit ja suoritin.

UAVcast-Pro tukee kahta kameraa, esimerkiksi etukameraa ja alas tai zoomaavaa kameraa. Valitset kahdesta tilasta:

|  | **Vaihto** (oletus) | **Kaksoisvirta** |
| --- | --- | --- |
| Mitä maa-asema saa | Yksi videovirta, joka näyttää kameran 1 tai kameran 2 | Kaksi videovirtaa samaan aikaan |
| Miten valitset | Kameramerkit verkkokäyttöliittymässä tai RC-kanava | Molemmat suorana |
| Portit | **Videoportti** | Kamera 1 **Videoportilla**, kamera 2 **Videoportilla (kamera 2)** (oletus: videoportti + 1) |
| Suoritin ja kaistanleveys | Yksi koodaus | Kaksi koodausta, noin kaksinkertainen ylälinkki |

## 1. Lisää toinen kamera

1. Kytke molemmat kamerat. Kaksi CSI-kameraa Pi 5:llä, CSI- ja USB-kamera tai kaksi USB-kameraa toimivat kaikki.
2. Avaa **Kamera → Kameran asetukset**. Kamerapaikoissa näkyvät **KAMERA 1** ja **KAMERA 2**.
3. Napsauta toisen paikan kohdalla **Lisää kamera** ja valitse kamera.
4. Vaihtotilassa **Käytetään kameran 1 resoluutiota ja FPS-arvoa**. Jos kamera 2 tukee kameran 1 resoluutiota, ota käyttöön **Käytä kameran 1 resoluutiota**. Muuten kamera 2 käyttää omaa resoluutiotaan, joka skaalataan vastaamaan.

Jos kamera puuttuu listalta, katso [Kameraa ei tunnisteta](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/).

## 2a. Vaihda kameraa lähettimestä

1. Kohdassa **RC-kanavan kameranvaihto** ota käyttöön **Ota käyttöön kameranvaihto RC-kanavalla**.
2. Valitse vapaa kanava kohtaan **RC-kanava**. Oletus on kanava 7.
3. Määritä lähettimen kaksiasentoinen kytkin tälle kanavalle.
4. Käännä kytkintä ja seuraa kohtaa **Nykyinen PWM**: alle 1500 µs valitsee kameran 1, yli 1500 µs valitsee kameran 2.

![Kameran ohjauspaneeli, jossa Otetaanko kamera käyttöön? on Kyllä, KAMERA 1 on täytetty ja Lisää kamera -paikka on tyhjä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameran ohjauspaneeli yhdellä kameralla. RC-kanavan kameranvaihto -paneeli ilmestyy sen alle vasta, kun KAMERA 2 on lisätty ja kaksoisvirta on pois päältä.*

Kun RC-kanavan kameranvaihto on päällä, verkkokäyttöliittymän kameramerkit eivät vaihda kameraa. Kytke RC-vaihto pois, jos haluat valita kamerat taas käsin.

## 2b. Striimaa molemmat kamerat samaan aikaan

1. Ota käyttöön **Kaksoisvirta**. Merkkiin ilmestyy **Molemmat suorana**.
2. Kummallakin kameralla on nyt oma resoluutio, FPS ja bittinopeus kohdassa **Kohtaiset asetukset**.
3. Avaa **Maa-asemat**. Jokaisessa kohteessa näkyy nyt **Videoportti (kamera 2)**. Jätä se tyhjäksi, jolloin käytetään **Videoportti** + 1 (5601), tai syötä oma portti.
4. Vastaanota maa-asemalla toinen virta siinä portissa, esimerkiksi toisella QGroundControlin videolähteellä tai GStreamer-ikkunalla. Katso [Maa-asemat ja video](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/#set-up-the-receiving-side): QGroundControl, Mission Planner ja GStreamer kaikilla käyttöjärjestelmillä.

> **Seuraa suorittimen kuormaa**
>
> UAVcast-Pro koodaa videon ohjelmallisesti. Kahdella virralla seuraa kohtaa **Järjestelmän kuorma**. Kun siinä lukee **Suoritin on lähellä rajaansa**, laske toisen virran resoluutiota tai bittinopeutta tai kytke toinen virta pois. Kaksoisvirtaan suositellaan Raspberry Pi 4:ää tai 5:tä.

**Lentokartta** näyttää yhden videoikkunan kutakin aktiivista virtaa kohti. Voit piilottaa ne välilehtinä kartan alareunassa.

## Porttien suunnittelu

Kun kaksoisvirta on päällä, kukin kohde käyttää kahta videoporttia, ja ääni (jos **Lähetä ääni maa-asemille** on päällä) käyttää videoporttia + 2. Jos lisäät samaan tietokoneeseen lisää kohteita, pidä niiden videoportit vähintään kolmen portin päässä toisistaan, esimerkiksi 5600 ja 5610.

## Molempien kameroiden tallennus

Kohdassa **Kamera → Tallenteet → Asetukset** **Tallenna kamera 2** toimii vain, kun kaksoisvirta on päällä. Katso [Lentojen tallennus ja tarkastelu](https://docs.uavmatrix.com/fi/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/fi/guides/dual-camera-rc-switching/
