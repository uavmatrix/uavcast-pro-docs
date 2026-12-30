# RTK-korjaukset eivät saavu

> NTRIP jää tilaan Yhdistetään, RTCM-viestejä ei välity tai RTK fixed ei tule? Tarkista palvelimen osoite, portti, liityntäpiste, tunnukset, GGA-lähetys ja GPS-vastaanotin.

Kohdassa **Lentokontrolleri → NTRIP / RTK** tila ei saavuta tilaa **Korjaukset virtaavat**, **Välitetyt RTCM-viestit** pysyy nollassa tai korjaukset virtaavat, mutta lentokontrolleri ei koskaan pääse yli tilan **3D-kiinnitys** tai **RTK float**.

Ketjussa on neljä lenkkiä: internet → NTRIP-palvelin → UAVcast-Pro → lentokontrolleri → GPS-vastaanotin. Etsi ensimmäinen, joka katkeaa.

![NTRIP / RTK -välilehti tilapaneelilla, laskureilla ja palvelimen vastausrivillä sekä GPS-laatukortilla](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Lentokontrolleri → NTRIP / RTK laitteella, jossa palvelinta ei ole määritetty: tila Ei käytössä, laskurit nollassa ja palvelimen vastaus tyhjä. Terveessä tilanteessa tila on Korjaukset virtaavat, vastaus 200 ja laskurit kasvavat.*

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Tila Yhdistetään tai Virhe, ei palvelimen vastausta | Väärä osoite tai portti, TLS-asetus ei täsmää tai ei internetiä | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Palvelimen vastaus 401 Unauthorized | Väärä käyttäjätunnus, salasana tai liityntäpiste | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Lokissa lukee caster returned sourcetable | Liityntäpisteen nimi on väärin | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Yhdistetty, mutta ei RTCM-dataa, yhdistää uudelleen muutaman sekunnin välein | Palvelin tarvitsee ensin GGA-sijainnin | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM välitetty, kiinnitys pysyy tilassa 3D-kiinnitys | Lentokontrollerin yhteys on poikki tai vastaanotin ei osaa RTK:ta | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, ei koskaan RTK fixed | Taivaan näkyvyys, etäisyys tukiasemaan tai aika | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Tarkistus 1: Yhdistä palvelimeen

1. Tarkista **Palvelimen osoite** ja **Portti**. Useimmat julkiset palvelimet käyttävät tavallista TCP:tä portissa `2101`.
2. **Käytä TLS:ää (HTTPS)** -asetuksen on vastattava palvelinta. Kaupalliset palvelimet (Trimble, Hexagon, Topcon ja muut) vaativat usein TLS:n, yleensä yhä portissa 2101, joskus 2102 tai 443. Julkiset palvelimet eivät yleensä käytä TLS:ää.
3. Varmista, että drone on internetissä: **Yleisnäkymä → Matkapuhelinverkko** pitäisi olla yhdistetty. Jos ei, katso [Modeemi yhdistetty, mutta ei internetiä](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/).
4. Joissakin matkapuhelinliittymissä estetään epätavalliset lähtevät portit. Jos palvelin tarjoaa portin 443, kokeile sitä.

## Tarkistus 2: Tunnukset ja liityntäpiste

1. Paina **Testaa yhteys**. **Palvelin hyväksyi tunnistetiedot.** tarkoittaa, että käyttäjätunnus ja salasana ovat oikein.
2. Palvelimella rtk2go.com käytä kenttään **Käyttäjätunnus** oikeaa sähköpostiosoitetta ja jätä **Salasana** tyhjäksi.
3. Paina **Selaa liityntäpisteitä** ja valitse liityntäpiste luettelosta sen kirjoittamisen sijaan. Suosi lähellä lentopaikkaasi olevaa.

Jos palvelin vastaa datan sijaan lähdeluettelollaan (sourcetable), NTRIP-loki kertoo *caster returned sourcetable — check mountpoint*. Liityntäpisteen nimi on väärin tai sitä ei ole enää olemassa.

## Tarkistus 3: Lähetä GGA ylävirtaan

VRS- ja lähimmän liityntäpisteen palvelimet lähettävät korjauksia vasta, kun tietävät, missä olet. Liityntäpisteiden selaimen sarakkeessa **NMEA** lukee näille liityntäpisteille **Pakollinen**.

1. Kytke päälle **Lähetä GGA ylävirtaan** (oletuksena päällä). **Lähetysväli (sekuntia)** on oletuksena 10.
2. **Sijaintilähde**: **Reaaliaikainen sijainti lentokontrollerilta** sopii lentoon. Ennen kuin lentokontrolleri ilmoittaa GPS-kiinnityksen, UAVcast-Pro käyttää **Kiinteä manuaalinen sijainti** -asetusta, joten syötä penkkitestejä varten lähellä oleva leveys- ja pituusaste.
3. Seuraa, kuinka kohta **Viimeksi lähetetty GGA** päivittyy.

UAVcast-Pro yhdistää itse uudelleen, kun palvelin hiljenee, ja loki näyttää *no data from caster for …s — reconnecting*. Lyhyen internet-katkon jälkeen korjaukset jatkuvat muutamassa sekunnissa.

## Tarkistus 4: Lentokontrollerilta vastaanottimeen

Korjaukset kulkevat GPS:lle lentokontrollerin yhteyden kautta MAVLink-viestinä `GPS_RTCM_DATA`.

1. Lentokontrollerin täytyy olla **Yhdistetty** kohdassa **Lentokontrolleri → Yhteys**. Jos ei, katso [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/).
2. Katso **GPS-laatu**-korttia. **Vastaanotin ei raportoi RTK-tilaa** tarkoittaa, että lentokontrolleri ei ole koskaan raportoinut RTK-tilaa. Yhdistetty GPS ei yleensä osaa RTK:ta: RTK vaatii kantoaaltovaiheeseen perustuvan RTK-vastaanottimen, kuten u-blox F9P, Here3+ tai Septentrio Mosaic. Tavallinen M8N- tai M10-navigointimoduuli ei riitä.
3. **Viimeisimmät viestityypit** pitäisi sisältää vastaanottimesi käyttämät satelliittijärjestelmät (esimerkiksi 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) ja tukiaseman sijaintiviestin (1005 tai 1006).

## Tarkistus 5: Float, mutta ei koskaan Fixed

- Anna antennille vapaa taivas. Puut, rakennukset ja dronen oma elektroniikka aiheuttavat monitieheijastuksia ja kohinaa.
- Odota. Kylmäkäynnistys voi kestää minuutin tai kaksi jopa hyvissä olosuhteissa.
- Valitse lähempi tukiasema. Tarkkuus ja kiinnityksen todennäköisyys heikkenevät etäisyyden kasvaessa tukiasemasta.
- **Viimeisin korjaus** kohdassa **GPS-laatu** pitäisi pysyä muutamassa sekunnissa. Jos se kasvaa, korjauksia katoaa yhteydessä.

## Vieläkö ei toimi?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **NTRIP-asiakas** ja lähetä ne palveluntarjoajasi ja GPS-mallisi kanssa osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Koko asennus on kohdassa [RTK:n asennus NTRIP-palvelimella](https://docs.uavmatrix.com/fi/guides/rtk-ntrip-caster/).

Aiheeseen liittyvää: [NTRIP / RTK -asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/
