# NTRIP / RTK-korjaukset

> Suoratoista RTCM3-korjaukset NTRIP-palvelimelta 4G/LTE-yhteyden yli lentokontrollerille RTK fixed -sijaintia varten. Palvelin, liityntäpiste, VRS- ja GGA-asetukset.

UAVcast-Prossa on sisäänrakennettu NTRIP-asiakas. Se yhdistää NTRIP v1- tai v2-palvelimeen dronen internet-yhteyden kautta, vastaanottaa RTCM3-korjaukset ja välittää ne lentokontrollerille MAVLink-viestinä `GPS_RTCM_DATA`. Tämä tapahtuu samalla tavalla kuin Mission Plannerin ”Inject GPS”, mutta suoraan dronelta. Paikan päällä ei tarvita maa-asemaa tai tukiasemaa. Avaa se kohdasta **Lentokontrolleri → NTRIP / RTK**.

## Ennen aloittamista

- RTK-yhteensopiva GPS lentokontrollerissa: monitaajuuksinen kantoaaltovaihevastaanotin, kuten u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ tai Septentrio Mosaic. Tavallinen M8/M10-GPS ohittaa korjaukset.
- Tili NTRIP-palvelimelle: valtakunnallinen CORS-verkko, kaupallinen palvelu (Trimble, Hexagon, Topcon ja muut) tai [RTK2go](http://rtk2go.com/). Tarvitset osoitteen, portin, liityntäpisteen ja yleensä käyttäjätunnuksen ja salasanan.
- Dronella on internet-yhteys ja yhdistetty lentokontrolleri.

## NTRIP-asiakkaan määrittäminen

1. Avaa **Lentokontrolleri → NTRIP / RTK**.
2. Kohdassa **Palvelin** kirjoita **Palvelimen osoite** (esimerkiksi `ntrip.example.com`) ja **Portti** (`2101` useimmille palvelimille).
3. Kirjoita kohdassa **Todennus** **Käyttäjätunnus** ja **Salasana**. Tarkista ne valitsemalla **Testaa yhteys**: *Palvelin hyväksyi tunnistetiedot.*
4. Valitse **Selaa liityntäpisteitä**, valitse listalta lähin ja valitse **Valitse**. Voit myös kirjoittaa sen kenttään **Liityntäpiste**.
5. Jos liityntäpiste on VRS- tai ”lähin tukiasema” -virta (sarakkeessa **NMEA** lukee **Pakollinen**), pidä **Lähetä GGA ylävirtaan** päällä.
6. Kytke päälle **Ota NTRIP-asiakas käyttöön**.

**Tila**-kortti vaihtuu tilaan **Korjaukset virtaavat** ja näyttää **Vastaanotettu yhteensä**, **Tiedonsiirto**, **Viimeisin RTCM-kehys** ja **Viimeisimmät viestityypit**. Kun taivas on selkeä, lentokontrollerin RTK-kiinnitys siirtyy tilasta **3D-kiinnitys** tilaan **RTK float** ja sitten **RTK fixed**, yleensä minuutin tai kahden kuluessa.

![NTRIP / RTK -välilehti, jonka tilapaneelissa lukee Ei käytössä ja laskurit ovat nollassa, sekä GPS-laatu-kortti](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Lentokontrolleri → NTRIP / RTK ennen palvelimen määrittämistä: tila Ei käytössä, laskurit nollassa ja ei GPS-kiinnitystä.*

## Asetusluettelo

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Ota NTRIP-asiakas käyttöön** | Pois | Päällä, pois |  |
| **Palvelimen osoite** | tyhjä | isäntänimi tai IP-osoite | Pakollinen. |
| **Portti** | `2101` | 1–65535 | Osa TLS-palvelimista käyttää porttia 2102 tai 443. |
| **Liityntäpiste** | tyhjä | palvelimen liityntäpisteen nimi | Pakollinen. Lue palvelimen lähdeluettelo valitsemalla **Selaa liityntäpisteitä**. |
| **Käytä TLS:ää (HTTPS)** | Pois | Päällä, pois | Palvelimille, jotka vaativat TLS:n. Useimmat julkiset palvelimet käyttävät tavallista TCP:tä. |
| **Käyttäjätunnus** / **Salasana** | tyhjä |  | Jätä tyhjäksi anonyymeille palvelimille. RTK2go haluaa käyttäjätunnukseksi oikean sähköpostiosoitteen ja ei salasanaa. |
| **Lähetä GGA ylävirtaan** | Päällä | Päällä, pois | Lähettää sijaintisi NMEA-viestinä `$GPGGA`, jotta VRS- ja lähimmän liityntäpisteen palvelimet voivat laskea korjaukset sijainnillesi. |
| **Lähetysväli (sekuntia)** | `10` | sekuntia | Kuinka usein GGA lähetetään. |
| **Sijaintilähde** | **Reaaliaikainen sijainti lentokontrollerilta** | **Reaaliaikainen sijainti lentokontrollerilta**, **Kiinteä manuaalinen sijainti** |  |
| **Leveysaste** / **Pituusaste** / **Korkeus (m)** | `0` |  | Manuaalinen sijainti. Käytetään myös varasijaintina, kunnes lentokontrollerilla on GPS-kiinnitys. |

## GPS-laatukortin lukeminen

**GPS-laatu** näyttää lentokontrollerin reaaliaikaisen kiinnityksen sekä mittauksen, joka ei nojaa vastaanottimen omaan arvioon:

- **Kiinnityksen tyyppi** ja **Satelliitit**.
- **Vaakatarkkuus** ja **Pystytarkkuus**: vastaanottimen oma arvio.
- **Sijainnin vakaus (1σ)**: kuinka paljon sijainti todellisuudessa liikkuu, kun drone seisoo paikallaan, mitattuna lyhyellä aikaikkunalla. Lennon aikana näkyy **Liikkuu**.
- **Viimeisin korjaus**: aika viimeisestä välitetystä RTCM-kehyksestä. Jos tämä kasvaa jatkuvasti, korjaukset ovat pysähtyneet.

Jos näet kohdan **Vastaanotin ei raportoi RTK-tilaa**, lentokontrolleri ei ole koskaan raportoinut RTK-tilaa. Yleensä GPS ei ole RTK-yhteensopiva. Korjaukset välitetään silti.

## Mobiiliyhteyden yli

Korjaukset ovat pieniä (tyypillisesti 1–5 kbit/s), joten ne mahtuvat helposti telemetrian ja videon rinnalle. Lyhyen internet-katkon jälkeen asiakas yhdistää uudelleen muutamassa sekunnissa. Hiljainen palvelinyhteys havaitaan 15 sekunnin kuluessa ja avataan uudelleen.

[Yleisnäkymä](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/) näyttää asiakkaan tilan rivillä **RTK-korjaukset**.

## Vianmääritys

| Oire | Tarkista |
| --- | --- |
| Tila **Virhe**, **Palvelimen vastaus** näyttää `401` | Väärä käyttäjätunnus tai salasana, tai tili ei ole sallittu tässä liityntäpisteessä. |
| **Yhdistetty**, mutta ei RTCM-kehyksiä | Liityntäpiste tarvitsee GGA:n. Kytke **Lähetä GGA ylävirtaan** päälle ja varmista, että lentokontrollerilla on 3D-kiinnitys, tai aseta manuaalinen sijainti. |
| RTCM saapuu, mutta kiinnitys pysyy tilassa **3D-kiinnitys** | GPS ei ole RTK-yhteensopiva, tai liityntäpisteen GNSS-järjestelmät eivät vastaa vastaanotintasi. Tarkista lähdeluettelon sarake **GNSS**. |
| **RTK float**, ei koskaan **RTK fixed** | Tukiasema on liian kaukana (pyri alle 20–30 km:n päähän), huono näkyvyys taivaalle tai monitie. Kokeile lähempää liityntäpistettä. |

Sivun alareunan **NTRIP-palvelun loki** näyttää jokaisen yhdistämisen, uudelleenyhdistämisen ja palvelimen vastauksen.

Lisätarkistuksia: [RTK-korjaukset eivät saavu](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/
