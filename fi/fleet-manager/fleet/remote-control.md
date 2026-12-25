# Etäohjaus

> Vaihda lentotiloja, armaa tai disarmaa dronet, suorita tehtäviä ja käynnistä lentoa edeltävä kalibrointi Fleet Managerin ohjauspaneelista turvatarkistuksin.

**Dronen ohjauspaneeli** lähettää komennot lentokontrollerille UAVcast-Pron kautta Fleet Managerin salatun yhteyden yli. Se toimii millä tahansa dronen internet-yhteydellä, myös 4G:llä, eikä se tarvitse VPN:ää.

Avaa paneeli [Parvi](https://docs.uavmatrix.com/fi/fleet-manager/fleet/)-kortin painikkeesta **Toiminnot** tai dronen ponnahdusikkunan painikkeesta **Ohjaimet** [Parven kartalla](https://docs.uavmatrix.com/fi/fleet-manager/map/). Kartalla paneelissa on lisäksi välilehdet **Pääte** ja **Lokit**.

![Dronen ohjauspaneeli, jossa on sarakkeet Lentotila, Tehtävä ja Toiminnot armatulle quadcopterille](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Dronen ohjauspaneeli armatulle quadcopterille LOITER-tilassa: Lentotila-osiossa painikkeet RTL, Circle ja Loiter, Tehtävä-osiossa valittuna 18 välipisteen kartoituslento ja Toiminnot-osiossa Arm ja Disarm.*

Vain **omistajat** ja **ylläpitäjät** voivat lähettää komentoja. Katso [Roolit ja käyttöoikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/).

> **Etäkomennot liikuttavat oikeaa ilma-alusta**
>
> Fleet Managerin komento vaikuttaa ilma-alukseen samalla tavalla kuin jos maa-asema olisi lähettänyt sen. Pidä lentäjä maa-aseman tai kaukosäätimen kanssa hallinnassa jokaisella lennolla, noudata paikallisia sääntöjä etäohjatuille ja näköyhteyden ulkopuolisille lennoille (BVLOS), ja käytä Fleet Manageria valvonta- ja ohjaustyökaluna, älä ainoana yhteytenä.

## Otsikkorivi

Otsikkorivillä näkyvät dronen tila, liput **ARMATTU** ja **FAILSAFE**, merkki **GCS-failsafe**, kartan värinvalitsin (**Vaihda väriä kartalla**, ja **Palauta automaattinen**) sekä linkki **Tiedot**, joka vie [dronen sivulle](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/).

Jos lentokontrollerin GCS-failsafe on pois käytöstä, paneeli varoittaa: **GCS-failsafe ei ole käytössä. Ilman GCS-failsafea ajoneuvo ei palaa lähtöpaikkaan, jos se menettää yhteyden maa-asemaan.** Ota failsafe käyttöön maa-asemaohjelmistossasi (ArduPilot-parametri `FS_GCS_ENABLE`) ennen kuin lennät näköyhteyden ulkopuolelle.

## Lentotila

Valitse tila pudotusvalikosta tai käytä pikapainikkeita **RTL**, **Circle** ja **Loiter** (roverilla **Hold**). Jokaisesta tilanvaihdosta kysytään vahvistus, ja mitä vaarallisempi tila on, sitä tiukempi tarkistus on:

| Vahvistus | Tilat |
| --- | --- |
| Yksinkertainen **Vaihdetaanko tilaan *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Vahvistus, jossa kerrotaan tilan toiminta | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Kirjoita tilan nimi vahvistukseksi | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Tilanvaihdon vahvistusikkuna, jossa pyydetään kirjoittamaan LAND vahvistukseksi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Vahvistus LANDille, tilalle, joka on kirjoitettava vahvistukseksi.*

Tilalistat ovat ArduPilotin (Copter, Plane, Rover ja Sub). PX4-lentokontrollerin kanssa vaihda tilat maa-asemasta.

## Tehtävä

Suorittaa organisaatioosi tallennettuja [tehtäviä](https://docs.uavmatrix.com/fi/fleet-manager/missions/):

- Valintakenttä **Valitse lentosuunnitelma** poimii tallennetun tehtävän. Laskuri näyttää nykyisen ja kaikkien välipisteiden määrän, esimerkiksi `3/18`, tai **Ei mitään**.
- **Käynnistä** lukee ensin tehtävän dronelta ja vertaa sitä valitsemaasi tehtävään. Jos ne eroavat, **Lentosuunnitelmaa ei ole ladattu droneen** tarjoaa painikkeen **Lähetä ja käynnistä**.
- **Lopeta**, **Lue** (hakee tehtävän dronelta) ja **Tyhjennä**.

Jokainen toiminto kysyy vahvistuksen.

## Toiminnot

- **Arm** ja **Disarm**. Armausikkunassa lukee **Tämä armaa dronen. Varmista ennen armausta, että kaikki ihmiset ovat loitolla potkureista.** Rastita **Pakota Arm (ohita lähtövalmiuden tarkistukset)** vain testipenkillä: se ohittaa tarkistukset, jotka estävät turvattoman nousun.
- **Valitse toiminto... → Lentoa edeltävä kalibrointi** kalibroi gyroskoopin ja kiihtyvyysanturin tason. Pidä ajoneuvo täysin paikallaan vaakasuoralla alustalla ja valitse sitten **Aloita kalibrointi**.

![Armauksen vahvistusikkuna, jossa on potkurivaroitus ja Pakota Arm -valintaruutu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Armausikkuna potkurivaroituksella. Ruutu Pakota Arm (ohita lähtövalmiuden tarkistukset) on rastittamaton.*

Arm- ja disarm-toiminnot sekä lentoa edeltävä kalibrointi vaativat dronella UAVcast-Pro **6.3.0_rc13** -version tai uudemman. Vanhemmissa versioissa paneelissa lukee **UAVcast on päivitettävä**. Katso [Päivittäminen](https://docs.uavmatrix.com/fi/get-started/updating/).

## Kun komento ei mene perille

- Dronen on oltava online-tilassa. Komennot offline-tilassa olevalle dronelle epäonnistuvat.
- Fleet Manager odottaa, että drone vahvistaa jokaisen komennon. Jos lentokontrolleri hylkää komennon, esimerkiksi jos armaus epäonnistuu lähtövalmiuden tarkistusten takia, virhe näkyy paneelissa ja dronen tilaviesteissä.
- Lentokontrollerin viestit (lähtövalmiuden virheet, tilanvaihdot) näkyvät kartalla dronen ponnahdusikkunassa ja välilehdellä [Lokit](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/#logs).

Puhelimen näytöille katso [Kevyt näkymä](https://docs.uavmatrix.com/fi/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/
