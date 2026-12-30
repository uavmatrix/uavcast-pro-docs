# Vianmääritys

> Korjaa videon puuttuminen, heartbeatin puuttuminen, modeemi- ja VPN-ongelmat, lisenssivirheet ja Fleet Manager -paritus. Aloita siitä, mitä näet, ja käy tarkistukset läpi.

Aloita oireesta. Jokaisella alla olevalla sivulla on todennäköiset syyt siinä järjestyksessä, jossa ne kentällä yleensä ilmenevät, sekä numeroidut tarkistukset. Tarkistukset käyttävät UAVcast-Pron ja Fleet Managerin käyttöliittymän tarkkoja nimiä.

> **Tarkista ensin yleisnäkymä**
>
> Avaa UAVcast-Pron **Yleisnäkymä**. Tilakortti kertoo droneen tilanteen yhdellä rivillä (**Kaikki järjestelmät normaalit** tai ongelmien ja varoitusten määrä). Sen alla on oma rivinsä jokaiselle: **Lentokontrolleri**, **Maa-asema**, **Matkapuhelinverkko**, **VPN**, **RTK-korjaukset**, **Video** ja **Virransyöttö**. Ensimmäinen punainen rivi on yleensä se, josta kannattaa aloittaa.

![UAVcast-Pron yleisnäkymä, jossa tilakortti näyttää 2 ongelmaa: GPS ei kiinnitystä ja VPN ei yhdistetty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Yleisnäkymä → tilakortti. Ongelman sisältävät rivit muuttuvat punaisiksi ja lasketaan ongelmamerkkiin. Tässä GPS (ei kiinnitystä) ja VPN (ei yhdistetty).*

## Löydä oireesi

| Mitä näet | Todennäköinen syy | Mene kohtaan |
| --- | --- | --- |
| Telemetria toimii, mutta videoalue QGroundControlissa tai Mission Plannerissa on musta | **Ota video käyttöön** on pois päältä kyseiseltä maa-asemalta, IP on väärä tai palomuuri estää yhteyden | [Ei videota maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/) |
| Video jäätyy, siinä näkyy harmaita sotkeumia tai se jää sekunteja jälkeen | Bittinopeus on liian suuri yhteydelle tai avainkehykset ovat liian harvassa | [Nykivä tai viivästynyt video](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/) |
| Lentokontrolleri-sivulla lukee **Ei sydämenlyöntiä**, **Odotetaan laitetta** tai **Tunnistetaan siirtonopeutta** | Kaapeli, kytkennät, portti tai siirtonopeus | [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro näyttää lentokontrollerin tilassa **Yhdistetty**, mutta maa-asema odottaa yhteyttä | Telemetriaa ei lähetetä maa-asemalle tai maa-asema ei kuuntele | [Ei telemetriaa maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/) |
| **Kameroita ei ole saatavilla** kohdassa **Valitse kamera** | CSI-kameran ohjelmisto puuttuu, nauhakaapeli on irti tai USB-kameraa ei näy | [Kameraa ei tunnisteta](https://docs.uavmatrix.com/fi/troubleshooting/camera-not-detected/) |
| **Virheellinen lisenssiavain**, **Aktivointien enimmäismäärä on täynnä** tai **Lisenssin aktivointi epäonnistui** | Väärä avain, ei vapaata laitepaikkaa tai ei internetiä | [Lisenssiä ei voi aktivoida](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/) |
| Modeemi näyttää signaalin ja operaattorin, mutta mikään ei lataudu | APN, verkon prioriteetti tai SIM-kortin data | [Modeemi yhdistetty, mutta ei internetiä](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/) |
| Selain ei saa yhteyttä osoitteeseen `http://<device-ip>/` asennuksen jälkeen | Väärä osoite, palvelu ei ole käynnissä tai portti on vaihtunut | [Verkkokäyttöliittymä ei avaudu](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/) |
| Asennusohjelma pysähtyy virheeseen | 32-bittinen käyttöjärjestelmä, ei internetiä tai vähän levytilaa | [Asennus epäonnistuu](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/) |
| ZeroTier tai Tailscale kertoo yhdistetyksi, mutta droneen ei saa pingiä eikä sitä voi avata | Jäsentä ei ole valtuutettu, väärä verkko tai maa-asema ei ole VPN:ssä | [VPN on yhdistetty, mutta drone ei tavoitettavissa](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP-tila ei ole **Korjaukset virtaavat**, tai kiinnitys ei koskaan saavuta tilaa **RTK fixed** | NTRIP-palvelimen asetukset, GGA tai vastaanotin, joka ei osaa RTK:ta | [RTK-korjaukset eivät saavu](https://docs.uavmatrix.com/fi/troubleshooting/rtk-corrections-not-arriving/) |
| **Jännite liian matala – käytä tehokkaampaa virtalähdettä** tai **Hidastettu (lämpö tai teho)** | Heikko virtalähde tai kaapeli, ylikuumeneminen | [Alijännite ja suorituskyvyn rajoitus](https://docs.uavmatrix.com/fi/troubleshooting/undervoltage-and-throttling/) |
| Drone näkyy tilassa **Offline** Fleet Managerissa | Dronella ei ole internetiä, MQTT-portti on estetty tai laite on paritettava uudelleen | [Drone offline Fleet Managerissa](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/) |
| **Virheellinen parituskoodi**, **Tämä parituskoodi on vanhentunut** tai **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle** | Koodi kirjoitettu väärin tai liian vanha, tai lisenssi kuuluu organisaation ulkopuoliselle | [Parituskoodi virheellinen tai vanhentunut](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/) |

## Ongelma jatkuu?

1. [Kerää lokitiedostot](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/). Lataus sisältää `diagnostics.txt`-tiedoston, jossa on asetuksesi ja laitteistosi, joten tuen ei tarvitse kysyä niitä erikseen.
2. Lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Liitä mukaan UAVcast-Pron versio, käyttämäsi laitteisto ja se, mitä olet jo kokeillut. Voit kysyä myös [UAVmatrix Discordissa](https://discord.gg/xwqMTXh).

Lyhyet vastaukset yleisiin kysymyksiin löytyvät [UKK:sta](https://docs.uavmatrix.com/fi/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/fi/troubleshooting/
