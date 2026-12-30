# Lentokontrollerin yhdistäminen

> Yhdistä Pixhawk tai mikä tahansa muu ArduPilot- tai PX4-lentokontrolleri UAVcast-Proon USB- tai UART-yhteyden kautta, portin ja siirtonopeuden automaattisella tunnistuksella ja jatkuvalla yhteystarkistuksella.

UAVcast-Pro lukee MAVLinkiä lentokontrollerilta (ArduPilot, PX4 tai mikä tahansa muu MAVLink-autopilotti) USB:n tai UART:n (TELEM-portti) kautta ja välittää sen jokaiseen lisäämääsi maa-asemaan. Kun **Portti** ja **Siirtonopeus** ovat oletuksena **Automaattinen**, se löytää lentokontrollerin itse, muistaa, mikä toimi, ja yhdistää uudelleen uudelleenkäynnistyksen, USB-häiriön tai sen jälkeen, kun lentokontrolleri käynnistyy myöhemmin. Löydät sen kohdasta **Lentokontrolleri → Yhteys**.

![Lentokontrollerin Yhteys-sivu: tila Yhdistetty, Yhteyden tarkistus neljällä läpäistyllä vaiheella ja MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Lentokontrolleri → Yhteys, USB-yhteys Pixhawkiin.*

## Yhdistäminen USB:n kautta

1. Kytke lentokontrollerin USB-portti aputietokoneeseen datakaapelilla.
2. Avaa **Lentokontrolleri → Yhteys** ja valitse kohdasta **Yhteystyyppi** **USB**.
3. Jätä **Portti** arvoon **Automaattinen**. USB-yhteyksissä ei käytetä siirtonopeutta.
4. Jos tilapaneelissa lukee **Yhteys pysäytetty**, valitse **Yhdistä**.

Muutaman sekunnin kuluttua tila näyttää **YHDISTETTY** ja ajoneuvon tyypin ja järjestelmätunnuksen, esimerkiksi *Connected to Quadrotor (system 1) on ArduPilot fmuv2 (ttyACM0)*.

## Yhdistäminen TELEM-portin (UART) kautta

1. Kytke TELEM-portti: lentokontrollerin **TX → RX** aputietokoneeseen, **RX → TX** ja **GND → GND**. Älä kytke 5 V:ia, jos kummallakin levyllä on oma virtalähde.
2. Aseta lentokontrollerissa portti MAVLink 2:lle: TELEM2:lle se on `SERIAL2_PROTOCOL = 2`. Merkitse `SERIAL2_BAUD` muistiin.
3. Valitse UAVcast-Prossa kohdasta **Yhteystyyppi** vaihtoehto **UART / sarja**.
4. Jätä **Portti** ja **Siirtonopeus** arvoon **Automaattinen** tai valitse portti (Raspberry Pi:llä GPIO-UART on merkitty **suositeltu**) ja siirtonopeus, joka vastaa arvoa `SERIALx_BAUD`.
5. Valitse **Yhdistä**, jos yhteys on pysähtynyt.

Muutokset tulevat voimaan heti. Mitään ei tarvitse käynnistää uudelleen.

> **Automaattinen siirtonopeus**
>
> Automaattisessa tilassa UAVcast-Pro kokeilee nopeuksia 57600, 115200, 921600, 1500000, 460800, 230400 ja 500000 baudia alkaen viimeksi toimineesta nopeudesta. Jos heartbeat-viestit lakkaavat 20 sekunniksi, vaikka dataa yhä tulee (esimerkiksi kun muutat arvoa `SERIALx_BAUD`), se etsii uudelleen.

## Asetusluettelo

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Yhteys käytössä** | Päällä | Päällä, pois | Pois vapauttaa sarjaportin ja pysäyttää telemetrian kaikkiin maa-asemiin. |
| **Yhteystyyppi** | **USB** | **USB**, **UART / sarja** | Määrää, mitä portteja **Automaattinen** etsii. |
| **Portti** | **Automaattinen** | **Automaattinen**, tunnistettu portti, **Oma polku…** | Automaattinen suosii vakaata polkua `/dev/serial/by-id/…` ja seuraa laitetta, jos sen numero vaihtuu. Oma polku ottaa minkä tahansa laitteen, kuten `/dev/ttyAMA0`. Toisen ohjelman käyttämät portit näkyvät muodossa *käytössä: …*. |
| **Siirtonopeus** | **Automaattinen** | **Automaattinen** tai kiinteä nopeus | USB:ssä sitä ei käytetä. Kiinteän nopeuden on vastattava arvoa `SERIALx_BAUD`. |

## Tilapaneelin lukeminen

| Tila | Merkitys |
| --- | --- |
| **Yhdistetty** | Heartbeat-viestejä saapuu. Kohdat **Yhdistetty** (aika), **Viimeisin sydämenlyönti** ja **Automaattiset uudelleenyhteydet** kertovat yhteyden kunnosta. |
| **Odotetaan laitetta** | Porttia ei ole olemassa. Lentokontrolleri on irrotettu, siihen ei tule virtaa tai se käynnistyy yhä. |
| **Tunnistetaan siirtonopeutta** | Kokeillaan siirtonopeuksia (*Trying 115200 baud (2 of 7)*). |
| **Ei sydämenlyöntiä** | Portti on auki, mutta kelvollista MAVLinkiä ei tule: väärä siirtonopeus, TX ja RX vaihdettu tai porttia ei ole asetettu MAVLinkille. |
| **Yhdistetään uudelleen** | Yhteys katkesi ja palautuu itsestään. |
| **Etsitään** | **Tunnista automaattisesti** tarkistaa jokaisen portin ja nopeuden. Tämä voi kestää jopa minuutin. |
| **Pois** / **Pysäytetty** | Yhteys on pois päältä tai pysäytetty. Valitse **Yhdistä**. |

### Yhteyden tarkistus

**Yhteyden tarkistus** -kortti päivittyy joka sekunti ja seuraa dataa johdosta maa-asemalle. Ensimmäinen ei-vihreä rivi on ongelma:

1. **Lentokontrolleri kytketty** (USB) tai **Sarjaportti käytettävissä** (UART). *Ei havaittu* tarkoittaa yleensä pelkkään lataukseen tarkoitettua USB-kaapelia tai virran puutetta.
2. **Signaali johdossa**: tavut saapuvat porttiin.
3. **Luettava lentokontrollerin data**: tavut tulkitaan MAVLinkiksi. *% vioittunut* viittaa löysään tai pitkään johtoon, puuttuvaan maadoitukseen tai virtakaapelien häiriöön.
4. **Lentokontrolleri vastaa**: heartbeat-viestit ajoneuvolta.
5. **Lähetetään maa-asemalle**: paketteja sekunnissa jokaiseen käytössä olevaan kohteeseen tai *Maa-asemaa ei ole määritetty*.

### Tunnista automaattisesti

**Tunnista automaattisesti** keskeyttää yhteyden, kuuntelee jokaista sarjaporttia jokaisella siirtonopeudella, tallentaa löytämänsä portin ja nopeuden ja käynnistää yhteyden niillä. Käytä sitä, kun et tiedä, mitä porttia tai siirtonopeutta lentokontrolleri käyttää. **Näytä kokeillut** luettelee jokaisen yrityksen.

## MAVLink Inspector -paneeli

Oikeanpuoleisessa sarakkeessa näkyy ajoneuvon tila reaaliajassa: yhteys, **GCS-failsafe-tiedot**, **Ilma-aluksen tiedot** (tyyppi, ohjain, lentotila, armattu), **Akun tila**, **GPS-tiedot** ja lentodata. Jos paneelissa lukee **Varoitus – failsafe pois käytöstä**, lentokontrollerilla ei ole GCS-failsafea. Ota se käyttöön (`FS_GCS_ENABLE` ArduPilotissa) ennen lentoa mobiiliyhteyden yli.

## Turvallisuus: ei avointa telemetriaporttia

UAVcast-Pro ei hyväksy saapuvia telemetriayhteyksiä. Portissa 5760 oleva TCP-palvelin, jonka mavlink-router yleensä avaa, on sammutettu, joten telemetriaa saavat vain ne [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)-sivulla lisäämäsi maa-asemat, ja vain silloin, kun **Ota telemetria käyttöön** on päällä.

> **Vanhemmasta versiosta**
>
> Aiemmat versiot käyttivät oletuksena porttia `/dev/ttyACM0` nopeudella 57600 baud ja hyväksyivät TCP-yhteyksiä portissa 5760. Versiosta 6.4.3 alkaen jokainen laite siirtyy kerran tilaan **Automaattinen**, ja vanha portti ja nopeus kokeillaan ensin. Versiosta 6.5.0 alkaen TCP 5760 on suljettu: lisää tietokoneesi maa-asemaksi ja yhdistä UDP:n kautta.

## Aiheeseen liittyvää

- [NTRIP / RTK-korjaukset](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektorit: lähetä omat anturidatat MAVLinkiin](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/)
- [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)
- [Vianmääritys: MAVLink-heartbeat puuttuu](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/
