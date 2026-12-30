# Laitevaatimukset

> Mikä Raspberry Pi tai Linux-tietokone, lentokontrolleri, kamera ja 4G/LTE-modeemi toimii UAVcast-Pron kanssa, sekä kytkentöjen, virransyötön ja tallennustilan vaatimukset.

UAVcast-Pro toimii 64-bittisellä Linux-aputietokoneella, joka on liitetty mihin tahansa MAVLink-lentokontrolleriin (ArduPilot tai PX4). Lisää kamera videota varten ja 4G/LTE-modeemi lennoille Wi-Fi-kantaman ulkopuolelle. Yleisin kokoonpano on Raspberry Pi 4 tai 5, Pi-kamera ja USB-modeemi.

## Aputietokone

UAVcast-Pro asentuu mille tahansa **64-bittiselle** piirilevylle tai tietokoneelle, jossa on **arm64**- tai **amd64 (x86-64)**-prosessori ja Raspberry Pi OS, Debian tai Ubuntu. 32-bittisiä järjestelmiä (`armv7l`, `i686`) ei tueta.

| Piirilevy | Tila | Huomioitavaa |
| --- | --- | --- |
| Raspberry Pi 5 | Tuettu | Ei laitteistopohjaista H.264-koodainta. Video koodataan ohjelmallisesti, joten seuraa Kamera-sivulla näkyvää **Järjestelmän kuorma** -mittaria suurilla resoluutioilla tai kahdella virralla. |
| Raspberry Pi 4 | Tuettu, suositeltava | Hyvä tasapaino suorittimen, tehonkulutuksen ja hinnan välillä. Vähintään 2 GB RAM-muistia. |
| Raspberry Pi 3 / 3B+ | Tuettu | Sopii telemetriaan ja yhteen 720p-virtaan. Asennus kestää noin 30 minuuttia. |
| Raspberry Pi Zero 2 W | Tuettu | Pienin ja kevyin. Asennus kestää noin 30 minuuttia. Pidä video kohtuullisena. |
| Raspberry Pi Compute Module 3+/4 | Tuettu | Sama kuin vastaava Pi-malli. |
| NVIDIA Jetson, Orange Pi, Banana Pi ja muut arm64-kortit | Tuettu | Käytä valmistajan 64-bittistä Ubuntu- tai Debian-levykuvaa. UAVcast-Pro tunnistaa nämä kortit ja ehdottaa niiden sarjaportteja lentokontrollerille. Käytä USB-kameraa (Raspberry Pi:n CSI-kamerat toimivat vain Raspberry Pi:ssä). |
| x86-64-PC (Intel NUC, mini-PC, kannettava) | Tuettu | Käyttää amd64-versiota. USB-sarja-adapterit näkyvät laitteina `/dev/ttyUSB*` tai `/dev/ttyACM*`. |

Tarkista kortin arkkitehtuuri komennolla `uname -m`. Tuloksen pitää olla `aarch64` tai `x86_64`.

> **Muut kuin Raspberry Pi -arm64-kortit**
>
> Jetson, Orange Pi, Banana Pi ja muut arm64-kortit, jotka eivät ole Raspberry Pi, vaativat UAVcast-Pro 6.5.3:n tai uudemman version. Vanhemmat asennusohjelmat pysähtyvät niillä viestiin *Device is not a Raspberry Pi*.

### Tallennustila

- **Vähintään 500 MB vapaana** juurilevyllä, muuten asennusohjelma pysähtyy. Käytännön vähimmäiskoko on 8 GB tai suurempi kortti. Jos tallennat videota dronella, käytä 32 GB tai suurempaa korttia.
- Käytä hyvää A1- tai A2-luokan microSD-korttia tai käynnistä SSD-levyltä. Tallenteet voi tallentaa myös USB- tai SSD-levylle (katso [Tallenteet](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/)).

> **Lisenssi on sidottu tallennuslaitteeseen**
>
> UAVcast-Pro tunnistaa laitteen prosessorin sarjanumeron ja käynnistyslevyn (SD-kortin tai SSD:n) sarjanumeron perusteella. Uusi SD-kortti lasketaan uudeksi laitteeksi. Poista vanha laite ensin rekisteröinnistä. Katso [Siirrä lisenssi uuteen laitteistoon](https://docs.uavmatrix.com/fi/get-started/license-activation/#move-to-new-hardware).

### Virransyöttö

Raspberry Pi tarvitsee vakaan **5,1 V**:n virtalähteen, joka kestää Pi:n ja kaikki sen USB-portteihin kytketyt laitteet. 4G-modeemi voi ottaa lähetyksen aikana reilusti yli 500 mA, ja USB-kamera lisää kulutusta.

- Syötä Pi:lle virta erillisestä 5 V:n BEC:stä tai jännitteensäätimestä, joka riittää koko kuormalle. Lentokontrollerin TELEM- tai USB-portti ei pysty syöttämään virtaa Pi:lle.
- Jos modeemi saa Pi:n jännitteen laskemaan liian alas, syötä virta virtalähteellisen USB-keskittimen tai erillisen 5 V:n virtalähteen kautta.
- Tarkista **Virransyöttö**-rivi [Kojelaudalta](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/). *Jännite liian matala – käytä tehokkaampaa virtalähdettä* tarkoittaa, että Pi:n jännite on juuri nyt liian matala. *Hidastettu (lämpö tai teho)* tarkoittaa, että suoritin kuristaa itseään.

## Lentokontrolleri

UAVcast-Pro toimii **minkä tahansa MAVLink-lentokontrollerin** kanssa: ArduPilot (Copter, Plane, Rover, Sub) ja PX4, Pixhawk- ja Cube-perheen kortit, Matek, Holybro, CUAV, mRo ja useimmat muut kortit. Suositeltu on MAVLink 2.

Lentotilojen nimet ja tilapainikkeet (Lentokartassa ja Fleet Managerissa) käyttävät ArduPilotin tilanimiä Copterille, Planelle, Roverille ja Subille. PX4-lentokontrollerilla telemetria, video, reititys maa-asemille, kartta ja HUD toimivat samalla tavalla. Vaihda PX4:n lentotilat maa-asemalta.

Yhdistä se kahdella tavalla:

| Yhteys | Kytkentä | Milloin käytetään |
| --- | --- | --- |
| **USB** | USB-kaapeli lentokontrollerin USB-portista aputietokoneeseen. | Helpoin tapa. Siirtonopeutta ei tarvitse asettaa. Käytä lyhyttä, laadukasta datakaapelia. |
| **UART / sarja** | TELEM-portin TX → aputietokoneen RX, RX → aputietokoneen TX, GND → GND. Tai USB-sarjakaapeli (FTDI). | Kun USB-porttia käytetään johonkin muuhun tai kun haluat siistimmän asennuksen. Ota MAVLink käyttöön kyseisessä portissa: `SERIALx_PROTOCOL = 2` (MAVLink2) ArduPilotissa, `MAV_x_CONFIG` PX4:ssä. |

**Vain Raspberry Pi:** GPIO-UART on `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Asennusohjelma vapauttaa sen lentokontrollerille: se poistaa sarjakonsolin kirjautumisen käytöstä ja Pi 3:ssa, Pi 4:ssä ja Zero 2 W:ssä siirtää Bluetoothin pois UART:ilta. Älä koskaan kytke lentokontrollerin 5 V -nastaa Pi:hin, jos molemmilla on oma virransyöttö.

Muilla korteilla käytä kortin omaa UART-porttia (esimerkiksi `ttyTHS*` Jetsonilla, `ttyS*` Orange Pi:llä) tai USB-sarja-adapteria.

| Lentokontrollerin TELEM-portti | Raspberry Pi GPIO-liitin |
| --- | --- |
| TX | GPIO 15 (RXD), nasta 10 |
| RX | GPIO 14 (TXD), nasta 8 |
| GND | GND, esimerkiksi nasta 6 |

TX menee aina RX:ään. Jätä TELEM-portin 5 V -nasta kytkemättä.

UAVcast-Pro löytää portin ja siirtonopeuden automaattisesti. Katso [Yhdistä lentokontrolleri](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/).

## Kamerat

| Kamera | Huomioitavaa |
| --- | --- |
| Raspberry Pi -kameramoduulit (v1, v2, v3, HQ, Global Shutter) ja muut libcamera-CSI-kamerat | Pienin viive. Raspberry Pi 5 ja Compute Module -kortit voivat käyttää kahta CSI-kameraa. |
| USB (UVC) -verkkokamerat, kuten Logitech C920 tai C615 | Toimii heti kytkettynä. Näkyy polkuna `/dev/video*`. |
| HDMI-lähteet (GoPro, kameran gimbalit) | HDMI-CSI-sillan kautta (näkyy CSI-kamerana) tai USB-HDMI-kaappauskepin kautta (näkyy USB-kamerana). |
| IP-kamerat ja gimbalit RTSP:llä | Lisätty [verkkokamerana](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/). |
| Kaikki muu, minkä GStreamer osaa lukea | [Mukautetun putken](https://docs.uavmatrix.com/fi/uavcast-pro/camera/custom-pipeline/) kautta. |

Kaksi kameraa voi toimia samaan aikaan: ne vaihdetaan RC-kanavalta tai striimataan yhdessä. Katso [Kaksi kameraa ja RC-vaihto](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/). Ääntä varten käy mikä tahansa USB-mikrofoni tai verkkokamera, jossa on sisäinen mikrofoni. Katso [Ääni](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/).

## 4G/LTE-modeemit

UAVcast-Pro tukee kahta USB-modeemityyppiä:

| Tyyppi | Toimintatapa | Esimerkkejä |
| --- | --- | --- |
| **HiLink** | Modeemi on pieni reititin. Se näkyy verkkokorttina (yleensä `eth1` tai `usb0`) ja yhdistää itse. UAVcast-Pro ei vaadi asetuksia. | Huawei E3372**h** (HiLink-laiteohjelmisto), E8372 ja useimmat web-käyttöliittymällä varustetut LTE-USB-tikut |
| **Perinteinen (PPP)** | ModemManager ja NetworkManager hallitsevat sitä. UAVcast-Pro yhdistää modeemin, löytää APN:n ja muodostaa yhteyden uudelleen katkojen jälkeen. | Huawei E3372**s** (tikkuohjelmisto), Quectel EC25 / EG25 / EM06 ja Sierra Wireless -moduulit USB-sovittimessa |

Kaikkien [ModemManagerin tukemien laitteiden luettelossa](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) olevien modeemien pitäisi toimia perinteisinä modeemeina. Käytä SIM-korttia, jossa on datapaketti alueellesi, ja tarkista, estääkö operaattorisi saapuvan liikenteen (VPN kiertää tämän). Katso [Mobiilimodeemi](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/).

## Maa-aseman tietokone

Mikä tahansa tietokone, jolla on Mission Planner, QGroundControl tai muu MAVLink-maa-asema. Se vastaanottaa oletuksena telemetrian UDP-portissa 14550 ja videon UDP-portissa 5600. Videota varten Mission Plannerissa tarvitset asennetun GStreamerin; QGroundControlissa se on sisäänrakennettu.

Source: https://docs.uavmatrix.com/fi/get-started/hardware-requirements/
