# Elävä kartta

> Seuraa koko parveasi yhdellä elävällä kartalla: tilarenkaat, suuntaviivat, 5 minuutin lentojäljet, seurantatila ja OpenAIP-ilmatilatasot.

**Parven kartta** (sivupalkki **Yleiskatsaus → Parven kartta**) näyttää kaikki valitun organisaation dronet yhdellä kartalla. Se päivittyy reaaliajassa telemetrian saapuessa. Kartta on tehty valvomoon: kun jätät sen auki, näet yhdellä silmäyksellä, mitkä ilma-alukset ovat ilmassa, minne ne suuntaavat ja mitkä tarvitsevat huomiota.

![Parven kartta, jolla on monta värillistä dronemerkkiä, suuntaviivoja ja lentojälkiä alueen päällä](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Parven kartta tummalla tyylillä Rotterdamin satamasta: jokainen drone omalla värillään suuntaviivoineen ja jälkineen sekä harmaat offline-merkit, joissa on aika viimeisestä näkemisestä.*

## Merkin lukeminen

Jokainen drone piirtyy omalla värillään, ja kuvake kertoo ajoneuvotyypin: quadcopter, heksakopteri, lentokone, VTOL, rover, vene tai sukellusvene. Merkin ympärillä olevat renkaat ja merkit kertovat ongelmista:

| Merkissä | Merkitys |
| --- | --- |
| Dronen oma väri, ei rengasta | Online-tilassa ja kunnossa. |
| Harmaa merkki, harmaa katkoviivarengas ja kellomerkki | **Offline**: ei mitään vastaanotettua 20 sekuntiin. |
| Oranssi rengas ja **!**-merkki | **EI MAVLINKIÄ**: UAVcast-Pro on online-tilassa, mutta lentokontrolleriltä ei ole tullut telemetriaa 10 sekuntiin. Tarkista lentokontrollerin yhteys. |
| Punainen katkoviivarengas | **GPS menetetty**: ei satelliitteja tai paikannusta. |
| Keltainen katkoviivarengas | **HEIKKO GPS**: alle 6 satelliittia tai vain 2D-paikannus. |
| **K**-merkki | Dronen kotipiste, joka asetetaan armauksessa. Vie hiiri päälle nähdäksesi sen korkeuden (AMSL). |

Armattu tai disarmattu tila ei näy itse merkissä. Avaa ponnahdusikkuna tai [ohjauspaneeli](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/) nähdäksesi **Armattu**.

Merkin vieressä oleva nimilappu on muotoa `Name • FLIGHTMODE`. Siihen lisätään **EI MAVLINKIÄ**, **EI GPS:ÄÄ** tai **HEIKKO GPS** tarpeen mukaan. Offline-dronella lappu on muotoa `Name • OFFLINE • 5 mins ago`.

### Suuntaviiva ja lentojälki

- **Suuntaviiva** on dronen värinen katkoviiva, joka osoittaa, mihin nokka osoittaa. Se piilotetaan, kun drone on offline-tilassa.
- **Lentojälki** näyttää reitin viimeiset **5 minuuttia** dronen värisenä katkoviivana (harmaana, kun drone on offline-tilassa). Uusi piste lisätään noin 11 metrin liikkeen välein.

## Dronen ponnahdusikkuna

Valitse merkki avataksesi sen ponnahdusikkunan: nimi, organisaatio ja tila, sitten **Akku**, **Korkeus**, **Tila**, **Armattu**, **GPS** (satelliitit ja paikannuksen tyyppi: ei paikannusta, 2D, 3D, DGPS tai RTK), **Signaali** ja offline-tilassa **Viimeksi nähty**. Mukana on myös lentokontrollerin viimeisin tilaviesti, ja se on usein nopein tapa lukea lähtövalmiuden virhe.

**Signaali** on kierrosaika Fleet Managerin ja dronen välillä. Se mitataan 10 sekunnin välein: erinomainen alle 100 ms, hyvä alle 300 ms, kohtalainen alle 600 ms, heikko sitä suurempi tai kun kolme pingiä on jäänyt vastaamatta.

![Dronen ponnahdusikkuna kartalla: akku, korkeus, tila, armattu, GPS ja signaali sekä painikkeet Seuraa, Historia ja Ohjaimet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Ponnahdusikkuna armatulle kartoitusdronelle AUTO-tilassa: Akku 71 %, Korkeus 85,5 m, GPS 20 satelliittia (3D), Signaali 61 ms (Erinomainen), painikkeet Seuraa, Historia ja Ohjaimet.*

Kolme painiketta:

- **Seuraa** pitää dronen näkyvissä. Katso alla.
- **Historia** avaa tälle dronelle [lentohistorian](https://docs.uavmatrix.com/fi/fleet-manager/map/flight-history/).
- **Ohjaimet** avaa [dronen ohjauspaneelin](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/).

## Dronen seuraaminen

Valitse ponnahdusikkunasta **Seuraa**. Kartta zoomaa lähemmäs (vähintään zoomitasolle 14) ja keskittyy dronen kohdalle. Se liikkuu vasta, kun drone lähestyy näytön reunaa, joten kartta ei tärise. Ilmoitus **Seurataan *nimi*** ilmestyy. Lopeta seuranta valitsemalla sen **X** tai **Lopeta seuranta**. Historian avaaminen lopettaa seurannan myös.

![Kartta seuraa yhtä dronea, ja yläreunassa on Seurataan-ilmoitus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Seurantatila kiinteäsiipisellä koneella, joka kartoittaa käytävää. Näkyvissä ovat Seurataan-ilmoitus ja jälki dronen takana.*

## Dronet ilman GPS:ää

Online-tilassa olevat dronet, joilla ei ole vielä sijaintia, luetellaan kartan laatikossa **Dronet ilman GPS:ää**. Valitse yksi avataksesi sen ohjauspaneelin. Laskuri **n dronea kartalla** kertoo, montako drone on merkitty kartalle.

## Kartan asetukset

Avaa **Kartan asetukset** valitsemalla hammaspyöräpainike oikeasta yläkulmasta. Valintasi tallentuvat tähän selaimeen.

| Osio | Valinta | Oletus |
| --- | --- | --- |
| **Karttatasot** | **Ilmatilatasot**: rajoitetut ilmatilat, lentokentät, helikopterikentät | Pois |
| **Dronejen suodatus** | **Kaikki dronet**, **Vain online** tai **Vain offline** | Kaikki dronet |
| **Merkkien asetukset** | **Suuntaviiva** | Päällä |
|  | **Merkin selite**: nimilappu merkeissä | Päällä |
|  | **Aina näkyvissä**: näytä lappu pysyvästi, ei vain osoitettaessa | Päällä |
|  | **Lentojälki**: viimeaikainen lentoreitti (viimeiset 5 min) | Päällä |
| **Kartan tyyli** | **Satelliitti**, **Vaalea** tai **Tumma** | Tumma |

![Kartan asetukset -paneeli karttatasoineen, dronejen suodatuksella, merkkiasetuksilla ja kartan tyylillä](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Kartan asetukset -paneeli: Ilmatilatasot päällä, Dronejen suodatus asetettu arvoon Vain online ja Kartan tyyli Satelliitti.*

> **Vilkkaalle kartalle**
>
> Kun yhdellä alueella on yli 20 dronea, kytke **Aina näkyvissä** pois, jolloin lapput näkyvät vain osoitettaessa. Piilota paikallaan olevat ilma-alukset valinnalla **Vain online**.

## Ilmatilatasot

**Ilmatilatasot** piirtää OpenAIP:n rajoitetut ilmatilat, lentokentät ja helikopterikentät kartan päälle. Taso näkyy zoomitasolta 7 lähemmäs. Se on yksi yhdistetty taso, eikä luokkia voi kytkeä erikseen päälle ja pois.

> **Ei korvaa virallisia ilmatilatarkistuksia**
>
> Ilmatilataso on tilannetietoisuutta varten. Tarkista NOTAM-tiedotteet ja kansallinen dronekartta tai UTM-palvelu ennen jokaista lentoa.

Source: https://docs.uavmatrix.com/fi/fleet-manager/map/
