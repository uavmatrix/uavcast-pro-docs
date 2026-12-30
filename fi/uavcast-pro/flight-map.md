# Lentokartta

> Seuraa dronea livenä UAVcast-Pro-lentokartalla: ohjaamon HUD, videoikkunat, armaus ja disarmaus, lentotilat, RTL, kiertäminen, GCS-failsafe ja lentokontrollerin viestit.

Lentokartta on UAVcast-Prosta löytyvä selainpohjainen maa-asema. Se näyttää dronen kartalla sen jäljen, aktiivisen lentosuunnitelman ja kotipisteen, ohjaamon HUD:n, livevideon ja lentokontrollerin viestit. Voit armata ja disarmata, vaihtaa lentotilaa, käynnistää lentosuunnitelman sekä RTL:n tai kiertämisen. Kaikki komennot vahvistetaan ensin ikkunassa. Avaa **Lentokartta → Karttanäkymä**.

Se on tarkoitettu seurantaan ja yksinkertaisiin komentoihin mistä tahansa puhelimesta, tabletista tai kannettavasta. Täydelliseen lentosuunnitteluun ja parametrien säätöön käytä edelleen Mission Planneria tai QGroundControlia sen rinnalla.

![Lentokartta, jossa kartta, ohjaamon HUD oikealla ja Tila-välilehti, jossa kortit YHTEYS, akku, lentokontrolleri, telemetria, GPS ja asento](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Lentokartta → Karttanäkymä penkkiyksikössä ilman GPS-kiinnitystä, joten kartalla ei näy dronen sijaintia.*

## Asettelu

- **Kartta** (vasemmalla): drone suuntineen, jälkineen, kotimerkkeineen ja lentosuunnitelmineen. **Sat** näyttää satelliittien määrän; **Automaattinen siirto** pitää dronen keskellä. Vaihda kerroksia kerrospainikkeella (**Katukartta**, **Satelliitti** ja muut). Jos dronella ei ole kiinnitystä, näet **Ei GPS-kiinnitystä**: *Vähintään 4 satelliittia vaaditaan*.
- **Yläpalkki**: **Tallennus**-painikkeet (**Telemetria**, **KAMERA 1**, **KAMERA 2**), vapaa tallennustila, telemetrian päivitysnopeus (**1 Hz** ja **10 Hz** välillä), nykyinen datanopeus sekä painike, joka avaa kartan omaan ikkunaansa.
- **Ohjaamo** (oikealla): asennon HUD, jossa nopeus- ja korkeusnauhat, nykyinen lentotila, armauksen tila, akkujännite ja viimeisin esiarmauksen viesti.
- **Sivuvälilehdet**: **Tila**, **Mittari**, **Toiminnot**, **Viestit** ja **Tallenteet**. Muuta paneelin kokoa vetämällä sen reunasta; palauta koko kaksoisnapsauttamalla kahvaa.
- **Videoikkunat**: yksi per aktiivinen kameravirta. Voit vetää ikkunoita, suurentaa, pienentää tai piilottaa niitä. Piilotetut ikkunat telakoituvat kartan alareunaan välilehdiksi.

Joka sivun yläpalkissa näkyvät myös **FC yhdistetty**, **Armattu** tai **Disarmattu**, ilma-aluksen tyyppi, lentotila sekä **GCS-failsafe otettu käyttöön** tai **GCS-failsafe poistettu käytöstä**.

## Armaus ja disarmaus

1. Avaa **Toiminnot**-välilehti tai käytä ohjaamon alla olevaa armauksen säädintä.
2. Valitse **Arm**. Ikkuna varoittaa: *Potkurit voivat alkaa pyöriä. Varmista, ettei lähellä ole ketään ja että dronen ympäristö on vapaa.*
3. Vahvista painikkeella **Arm**.

Lentokontrollerin omat esiarmaustarkistukset päättävät edelleen. Jos se hylkää komennon, näet: *Drone hylkäsi Arm-komennon. Tarkista näytöllä oleva PreArm-viesti.* Syy näkyy ohjaamon alla ja kohdassa **Viestit**.

**Disarm** pysäyttää moottorit välittömästi. Lentokontrolleri hylkää komennon, kun drone lentää.

## Lentotilan vaihtaminen

Valitse tila lentotilasäätimestä. Lista vastaa ilma-aluksen tyyppiä (Copter, Plane, Rover, Sub) ja on ryhmitelty: **Turvatilat** (paikkapito ja stabilointi), **Navigointi** (autonomiset tilat) ja **Edistyneet** (manuaaliset ja hätätilat). Riskialttiimmat tilat on merkitty varoituskuvakkeella, ja ne vaativat vahvistuksen ennen kuin komento lähetetään.

## Toiminnot-välilehti

| Ryhmä | Painikkeet | Mitä tapahtuu |
| --- | --- | --- |
| **Lentosuunnitelma** | **Lue**, **Piilota**, **Käynnistä**, **Tyhjennä** | **Lue** lataa lentosuunnitelman lentokontrollerilta kartalle. **Käynnistä** käynnistää sen (vahvistuksella). **Tyhjennä** poistaa lentosuunnitelman lentokontrollerilta ja odottaa sen vahvistusta. |
| **Tilat** | **Kiertäminen rajatta**, **RTL** | Nopeat tilanvaihdot. |
| **Ennen lentoa** | **Ennen lentoa -kalibrointi**, **Lataa lentosuunnitelma**, **Tyhjennä lentosuunnitelma** | Kalibrointi suorittaa lentokontrollerin maakalibroinnin (gyro, baro). Vain maassa. |
| **Hätäkomennot** | **Paluu lähtöpaikkaan**, **Kiertäminen rajatta** | Vaatii vahvistuksen. RTL palaa lähtöpaikkaan ja laskeutuu tai kiertää lentokontrollerin asetusten mukaan. Kiertäminen rajatta kiertää nykyisessä sijainnissa. |
| **Failsafe** | kytkin **GCS-failsafe** | Kirjoittaa lentokontrollerille arvon `FS_GCS_ENABLE` (Copter) ja `FS_GCS_ENABL` (Plane). |

> **Ota GCS-failsafe käyttöön matkapuhelinverkossa lennettäessä**
>
> GCS-failsafe laukeaa, kun lentokontrolleri lakkaa vastaanottamasta heartbeat-viestejä maa-asemalta. 4G/LTE-yhteys voi katketa milloin tahansa. Määritä, mitä failsafe tekee (`FS_GCS_ENABLE`-toiminto, `FS_GCS_TIMEOUT`), maa-asemassasi ennen kuin luotat siihen.

Vain luku -käyttäjät näkevät Toiminnot-välilehden, mutta eivät voi käyttää sitä (*Vain luku -käyttäjät eivät voi ohjata dronea*).

## Viestit

**Viestit** listaa kaikki lentokontrollerin tekstiviestit. **Aktiiviset hälytykset** näyttää nykyiset ongelmat (esimerkiksi esiarmauksen virheet) erillään kohdasta **Viestiloki**. Piilota rutiiniviestit ottamalla käyttöön **Vain ongelmat**, ja aloita alusta valitsemalla **Tyhjennä loki**. Välilehdessä näkyy merkki, jossa on aktiivisten hälytysten määrä.

## Tila- ja Mittari-välilehdet

- **Tila**: kortit **YHTEYS** (pakettihäviö, yhdistetty), **LENTOKONTROLLERI** (armattu, tila, ilma-alus), telemetrian datanopeus, sijainti, **GPS** (kiinnitys, satelliitit, **KORKEUS (AGL)**, **KORKEUS (AMSL)**) ja **AKKU**.
- **Mittari**: pyöreät mittarit samoille tiedoille.

AGL on korkeus lähtöpisteestä, AMSL on korkeus merenpinnasta.

## Kartan asetukset

| Asetus | Mitä se tekee |
| --- | --- |
| **Automaattinen siirto** | Pitää dronen kartan keskellä. |
| **Näytä ilma-aluksen suunta** | Piirtää suuntaviivan dronesta. |
| **Jäljen pituus** | Lentoreitin jäljessä säilytettävien pisteiden määrä. |
| **Jäljen väri** | Jäljen väri. **Tyhjennä lentoreitin jälki** poistaa jäljen. |
| **Näytä etäisyys kotipisteestä** | Näyttää etäisyyden kotimerkkiin. |
| **Palauta oletusasetukset** | Palauttaa kaikki karttasetukset. |

## Erilliset ikkunat

- **Lentokartta-ikkuna**: yläpalkin oikeassa reunassa oleva painike avaa kartan yksin uuteen ikkunaan (`/flightmapwindow`), sopivassa koossa toiselle näytölle.
- **HUD-ikkuna**: ohjaamosta voit avata HUD:n omaan ikkunaansa (`/hud`).

![Ohjaamon HUD, jossa on asennon näyttö, nopeus- ja korkeusnauhat, suunta ja lentotila](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Ohjaamon HUD osoitteessa /hud. Horisontti on tässä ylösalaisin, koska tämän penkkiyksikön lentokontrolleri on asennettu ylösalaisin.*

## Telemetrian päivitysnopeus

Yläpalkin nopeusvalitsin (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) määrittää, kuinka usein UAVcast-Pro lähettää telemetrian selaimeen. Se ei muuta sitä, mitä maa-asemasi vastaanottavat. Käytä matalaa nopeutta hitaalla yhteydellä verkkokäyttöliittymään.

## Liittyvää

- [Lentosuunnittelu-välilehti](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/mission-planner/)
- [Radio (RC-kanavat)](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/radio/)
- [MAVLink-tarkastelija](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/inspector/)
- [Lentoanalytiikka](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/flight-analytics/)
- [Tallenteet ja lennon katselu](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/
