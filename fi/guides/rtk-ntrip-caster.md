# RTK-GPS 4G:n yli NTRIP-palvelimen kautta

> Striimaa RTCM3-korjaukset NTRIP-palvelimelta LTE:n yli lentokontrollerille UAVcast-Prolla RTK fixed -tilaa varten, ilman tukiasemaa paikalla.

UAVcast-Pro voi hakea RTCM3-korjaukset NTRIP-palvelimelta dronen omaa internetyhteyttä pitkin ja välittää ne lentokontrollerille. Saat RTK float- tai RTK fixed -paikannuksen ilman tukiasemaa tai erillistä radiota mukana. Mikä tahansa tavallinen NTRIP v1:n tai v2:n palvelin toimii.

```text
NTRIP-palvelin ──RTCM3 TCP/TLS:n yli──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► lentokontrolleri ──► RTK GPS
      ▲                                    │
      └──────── GGA-sijainti (VRS) ────────┘
```

**Tarvitset:**

- Lentokontrollerissa RTK-kykenevän GPS:n, kuten u-blox F9P -moduulin, Here3+:n tai Septentrio Mosaicin. Tavalliset M8N/M10-navigointimoduulit eivät osaa RTK:ta.
- UAVcast-Pro, jossa lentokontrolleri on **Yhdistetty**, ja dronella internetyhteys.
- NTRIP-palvelimen tili: kansallinen CORS-verkko, kaupallinen palvelu (Trimble, Hexagon, Topcon …) tai ilmainen yhteisöpalvelin rtk2go.com.

## 1. Syötä NTRIP-palvelin

1. Avaa **Lentokontrolleri → NTRIP / RTK**.
2. Syötä **Palvelimen osoite** ja **Portti** (yleensä `2101`).
3. Ota **Käytä TLS:ää (HTTPS)** käyttöön vain, jos palveluntarjoajasi vaatii sitä. Kaupalliset palvelimet vaativat sitä usein, julkiset harvoin.
4. Syötä **Käyttäjätunnus** ja **Salasana**. Palvelimella rtk2go.com käytä käyttäjätunnuksena sähköpostiosoitettasi ja jätä salasana tyhjäksi.
5. Paina **Testaa yhteys**. Odota, että näkyviin tulee **Palvelin hyväksyi tunnistetiedot.**

## 2. Valitse liityntäpiste

1. Paina **Selaa liityntäpisteitä**. UAVcast-Pro lataa palvelimen listan.
2. Valitse liityntäpiste, joka on lähinnä lentopaikkaasi. Listalla näkyvät **Muoto**, **GNSS**, **Maa**, **Sijainti** ja se, vaatiiko piste sijainnin (**NMEA**: **Pakollinen**).
3. Paina **Valitse**. Nimi tulee kenttään **Liityntäpiste**.

![Palvelin-kortti, jossa Ota NTRIP-asiakas käyttöön, palvelimen osoite, portti 2101, liityntäpistekenttä, painike Selaa liityntäpisteitä ja Käytä TLS:ää](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Palvelin-kortti. Selaa liityntäpisteitä kentän Liityntäpiste vieressä avaa liityntäpisteiden listan.*

## 3. Lähetä sijaintisi (VRS- ja lähin liityntäpiste -palvelimet)

VRS- ja lähimmän liityntäpisteen palvelimet laskevat korjaukset sijaintiasi varten, joten ne tarvitsevat sijaintisi NMEA GGA -lauseena.

1. Pidä **Lähetä GGA ylävirtaan** päällä (oletus) ja **Lähetysväli (sekuntia)** arvossa 10.
2. Pidä **Sijaintilähde** asetuksessa **Reaaliaikainen sijainti lentokontrolleilta**.
3. Syötä myös **Leveysaste**, **Pituusaste** ja **Korkeus (m)** manuaalisen sijainnin alle. UAVcast-Pro käyttää sitä, kunnes lentokontrollerilla on GPS-kiinnitys.

Yhden kiinteän tukiaseman kanssa GGA ei haittaa, mutta sen voi kytkeä pois päältä.

## 4. Käynnistä virta

Kytke **Ota NTRIP-asiakas käyttöön** päälle. Muutamassa sekunnissa tilapaneelissa pitäisi näkyä:

1. **Tila**: **Korjaukset virtaavat**, ja **Palvelimen vastaus** kuten `ICY 200 OK`.
2. **Välitetyt RTCM-viestit** kasvavat ja **Viimeisin RTCM-kehys** on *juuri nyt*.
3. **Viimeisimmät viestityypit** satelliittijärjestelmiesi mukaan, esimerkiksi 1005, 1077, 1087, 1097.
4. RTK-kiinnityksen merkki siirtyy tilasta **3D-kiinnitys** tilaan **RTK float** ja sen jälkeen tilaan **RTK fixed**, kun taivas on avoin.

![NTRIP / RTK -välilehti, jossa tilapaneeli näyttää Ei käytössä ja nollalaskurit sekä GPS-laatukortti näyttää Ei kiinnitystä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Tilapaneeli ja GPS-laatukortti ennen palvelimen määritystä (Ei käytössä, ei GPS-kiinnitystä). Kun korjaukset virtaavat, seuraa näitä kenttiä.*

Kortti **GPS-laatu** lisää vastaanottimen ilmoittaman tarkkuuden ja mitatun **Sijainnin vakaus (1σ)** -arvon, joka ei nojaa vastaanottimen omaan arvioon. Yleisnäkymä näyttää tilan kohdassa **RTK-korjaukset** ja kiinnitystyypin kohdassa **GPS**.

## Esiasetukset

```text
Palvelimen osoite   rtk2go.com
Portti              2101
TLS                 pois
Käyttäjätunnus      you@example.com
Salasana            (tyhjä)
Liityntäpiste       lähin liityntäpiste listalta Selaa liityntäpisteitä
```

```text
Palvelimen osoite   palveluntarjoajan palvelinnimi
Portti              2101 (joskus 2102 tai 443)
TLS                 palveluntarjoajan ohjeen mukaan
Käyttäjätunnus      palveluntarjoajan tili
Salasana            palveluntarjoajan salasana
Liityntäpiste       palveluntarjoajan VRS-liityntäpiste
GGA ylävirtaan      päällä, 10 s, reaaliaikainen sijainti lentokontrolleilta
```

## Hyvä tietää

- Korjaukset kulkevat samaa MAVLink-yhteyttä pitkin kuin telemetria, joten lentokontrollerin yhteyden on oltava toimiva.
- Lyhyen internet-katkon jälkeen korjaukset jatkuvat muutamassa sekunnissa. Jos palvelin lakkaa lähettämästä, UAVcast-Pro yhdistää itsestään uudelleen.
- Tarkkuus heikkenee etäisyyden kasvaessa tukiasemasta. Valitse lähin liityntäpiste tai käytä VRS-palvelua.

## Vianmääritys

Jos yhdistäminen jää jumiin tilaan **Yhdistetään**, palvelin vastaa `401`, RTCM-dataa ei tule tai RTK-kiinnitystä ei synny: [NTRIP RTK -korjaukset eivät saavu](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/). Kaikki tämän sivun asetukset on kuvattu kohdassa [NTRIP / RTK](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/fi/guides/rtk-ntrip-caster/
