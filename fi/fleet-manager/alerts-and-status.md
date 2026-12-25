# Tilamerkit ja ilmoitukset

> Mitä Fleet Managerin offline-, MAVLink-, GPS-, failsafe- ja akkumerkit tarkoittavat sekä järjestelmätiedotteet, tilasivu ja hälytykset.

Fleet Manager näyttää ongelmat siellä, missä katsot jo valmiiksi: kartalla, parvilistassa ja jokaisen dronen sivulla. Tämä sivu listaa kaikki merkit ja kertoo, mitä niiden kanssa tehdään.

## Dronen merkit

| Merkki | Missä | Mitä se tarkoittaa | Ensimmäinen tarkistettava asia |
| --- | --- | --- | --- |
| **OFFLINE**, harmaa merkki kellomerkillä | Parvi, kartta, dronen sivu | UAVcast-Prolta ei ole tullut mitään 20 sekuntiin | Dronen internetyhteys ja portti 8883. Katso [Drone on offline-tilassa Fleet Managerissa](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/). |
| **EI MAVLINKIÄ**, oranssi rengas ja **!** | Kartta | UAVcast-Pro on online-tilassa, mutta lentokontrollerilta ei ole tullut dataa 10 sekuntiin | Lentokontrollerin virta ja kaapeli. Katso [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/). |
| Punainen katkoviivarengas, **EI GPS:ÄÄ** | Kartta | Ei satelliitteja tai ei kiinteää paikkaa | Antennin näkyvyys taivaalle, GPS-kaapeli. |
| Keltainen katkoviivarengas, **HEIKKO GPS** | Kartta | Alle 6 satelliittia tai vain 2D-paikka | Odota lisää satelliitteja ennen lentoa. |
| Akku keltaisena / punaisena | Parvikortit | Alle 50 % / alle 20 % | Suunnittele laskeutuminen. |
| **ARMATTU** | Dronen sivu, ohjauspaneeli, kartan ponnahdusikkuna | Moottorit on armattu | Käsittele konetta kuin sen moottorit olisivat käynnissä. |
| **FAILSAFE** | Dronen sivu, ohjauspaneeli | Lentokontrolleri on failsafe-tilassa | Lentokontrollerin viestit. Ne näkyvät kartan ponnahdusikkunassa ja kohdassa **Lokit**. |
| **GCS-failsafe** / **GCS-failsafe ei ole käytössä** | Dronen sivu, ohjauspaneeli | Maa-aseman failsafe on laukaistu tai sitä ei ole määritetty | Aseta `FS_GCS_ENABLE` ennen BVLOS-lentoja. |
| **Paritettava uudelleen** | Parvi, dronen sivu | Drone käyttää vanhaa yhteysvarmennetta | [Parita drone uudelleen](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **Signaali** heikko | Kartan ponnahdusikkuna | Kierrosaika dronelle yli 600 ms tai kolme ping-viestiä on jäänyt vastaamatta | Matkapuhelinverkon kuuluvuus tai ruuhkainen yhteys. |

Merkit päivittyvät reaaliajassa, kun sivu on auki. Fleet Manager tarkistaa offline-dronet 5 sekunnin välein.

![Kartan lähikuva, jossa merkeissä näkyvät offline-, EI MAVLINKIÄ- ja HEIKKO GPS -renkaat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Lähikuva neljästä merkistä: terve drone, yksi OFFLINE kellomerkillä, yksi EI MAVLINKIÄ oranssilla renkaalla ja yksi HEIKKO GPS keltaisella katkoviivarenkaalla.*

## Tapahtumaloki

Tiimisi tekemät muutokset (paritukset, dronien poistot, striimikytkennät, kutsut, roolimuutokset ja VPN) kirjataan kohtaan **Viimeaikaiset tapahtumat** [kojelaudalla](https://docs.uavmatrix.com/fi/fleet-manager/dashboard/). Siinä näkyy, kuka muutoksen teki.

## Järjestelmätiedotteet

Kun UAVmatrixilla on suunniteltu huolto tai häiriö, jokaisen sivun yläreunaan ilmestyy banneri. Se on sininen tiedoksi, keltainen varoitukseksi tai punainen kriittiseksi. Jos suljet bannerin, se pysyy piilossa, kunnes avaat Fleet Managerin uudessa selainistunnossa.

## Tilasivu

**Järjestelmä → Tila** (sivu **Järjestelmän tila**) näyttää, toimiiko Fleet Manager normaalisti. Sivulla lukee joko **Kaikki järjestelmät toiminnassa** tai **Meillä on parhaillaan ongelmia**, ja alla ovat **Aktiiviset häiriöt**. **Aiemmat häiriöt** listaa viimeisimmät ratkaistut häiriöt ja niiden **Resoluution**. Kun monta dronea menee offline-tilaan yhtä aikaa, tarkista tämä sivu ensin.

![Järjestelmän tila -sivu, jolla näkyy Kaikki järjestelmät toiminnassa ja lista aiemmista häiriöistä](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Järjestelmän tila: Kaikki järjestelmät toiminnassa ja kaksi aiempaa häiriötä merkittynä Ratkaistu.*

## Sähköposti- ja webhook-hälytykset

Fleet Manager ei vielä lähetä sähköposti-, tekstiviesti- eikä webhook-hälytyksiä dronetapahtumista, esimerkiksi matalasta akusta tai dronen offline-tilaan joutumisesta. Pidä kartta tai parvilista auki valvomossa. Akun ja yhteyden katkeamisen varalta luota lentokontrollerin omiin failsafe-toimintoihin.

Source: https://docs.uavmatrix.com/fi/fleet-manager/alerts-and-status/
