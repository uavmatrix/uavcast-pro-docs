# Kameraa ei tunnisteta

> Näkyykö kamerasivulla Kameroita ei ole saatavilla? Tarkista CSI-nauhakaapeli, rpicam-hello, kameratuki Ubuntussa ja v4l2-ctl USB-kameroille.

**Kamera → Kameran asetukset** näyttää kohdassa **Valitse kamera** tekstin **Kameroita ei ole saatavilla**, haluamasi kamera puuttuu listalta tai **Toimintolokit** kertoo *No camera detected*.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Raspberry Pi:n CSI-kamera (nauhakaapeli) puuttuu | Kaapeli, liitin tai kameran ohjelmisto | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/#check-1) |
| CSI-kamera Ubuntussa | Ubuntussa ei ole oletuksena Raspberry Pi:n kameran ohjelmistoa | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/#check-2) |
| USB-kamera puuttuu | Linux ei näe sitä tai se ei ole videon tallennuslaite | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/#check-3) |
| Kamera näkyy listalla, mutta video ei käynnisty | Resoluutio ei kelpaa tai toinen ohjelma varaa kameran | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/#check-4) |

## Tarkistus 1: Raspberry Pi:n CSI-kamera

1. Sammuta Pi. Kiinnitä nauhakaapeli uudelleen molempiin päihin niin, että kontaktit ovat oikein päin, ja sulje liittimen lukitukset. Pi 5 ja Pi Zero 2 W tarvitsevat kapeamman 22-nastaisen kaapelin.

2. Käynnistä Pi ja aja sen komentoriviltä:

   ```bash
   rpicam-hello --list-cameras
   ```

   Vanhemmissa Raspberry Pi OS -kuvissa komento on `libcamera-hello --list-cameras`.

3. Jos kameraa ei näy tässä listassa, Linux ei näe sitä. Kokeile toista kaapelia tai kameraa ennen kuin muutat mitään UAVcast-Pron asetuksissa.

4. Jos kamera näkyy, käynnistä se uudelleen Kamera-sivulta (**Käynnistä uudelleen**, tai **Pysäytä** ja sitten **Käynnistä**) ja avaa **Valitse kamera** uudelleen. Jokainen CSI-kamera näkyy omana kohtanaan, esimerkiksi *CSI Camera 0 - imx708 (libcamera)*.

> **Kaksi CSI-kameraa**
>
> Kahdelle kameralle kameran ajuri tarvitsee enemmän muistia. Versiosta 6.2.2 lähtien asennusohjelma nostaa CMA-muistin automaattisesti `config.txt`-tiedostossa usean kameran kokoonpanoille. Käynnistä laite uudelleen asennuksen jälkeen, jos lisäsit toisen kameran myöhemmin.

## Tarkistus 2: CSI-kamera Ubuntussa tai Debianissa

UAVcast-Pro käyttää CSI-kameroille `rpicam-vid`-ohjelmaa. Asennusohjelma asentaa `rpicam-apps`-paketin (tai `rpicam-apps-core`) Raspberry Pi OS:ään ja Debianiin. Ubuntussa Raspberry Pi:n kameran ohjelmistopakettia ei ole saatavilla, ja lokissa lukee *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Jos tarvitset CSI-kameran, käytä 64-bittistä Raspberry Pi OS:ää. Muuten käytä Ubuntussa USB-kameraa.

## Tarkistus 3: USB-kamera

1. Kytke kamera suoraan aputietokoneeseen, älä virrattoman jakajan kautta.

2. Aja:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Jos kamera puuttuu, Linux ei näe sitä. Tarkista `lsusb` ja kokeile toista porttia ja kaapelia.

4. Jos kamera näkyy, käynnistä se uudelleen **Käynnistä uudelleen** -painikkeella Kamera-sivulla ja avaa **Valitse kamera** uudelleen.

Useimmat UVC-verkkokamerat toimivat, esimerkiksi Logitech C920 ja C615. Kameroita, jotka antavat vain muodon, jota enkooderi ei hyväksy, tai laitteita, jotka eivät ole videon tallennuslaitteita (osa kaappauskorteista), ei näytetä listalla.

## Tarkistus 4: Kamera näkyy listalla, mutta video ei käynnisty

- Jos loki sanoo *Camera … does not support …x… - streaming at …x… instead*, valitse kohdasta **Resoluutio** kameran tukema resoluutio.
- Sulje muut ohjelmat, jotka käyttävät kameraa. Vain yksi ohjelma voi avata sen kerrallaan.
- Jos **Otetaanko kamera käyttöön?** näyttää *Ei riittäviä käyttöoikeuksia*, päivitä versioon 6.5.2 tai uudempaan, jossa tämä korjattiin.

## Ei vieläkään tunnisteta?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valitulla **Kaikki lokit**, lisää komentojen `rpicam-hello --list-cameras` tai `v4l2-ctl --list-devices` tulos ja lähetä kaikki osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Aiheeseen liittyvää: [Kameran asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/camera/) · [Tuetut laitteistot](https://docs.uavmatrix.com/fi/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/
