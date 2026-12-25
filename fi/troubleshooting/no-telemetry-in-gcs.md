# Ei telemetriaa QGroundControlissa tai Mission Plannerissa

> Lentokontrolleri näkyy yhdistettynä UAVcast-Pro:ssa, mutta QGroundControl tai Mission Planner odottaa yhä? Tarkista telemetrian käyttöönotto, IP, UDP 14550 ja VPN.

UAVcast-Pro näyttää lentokontrollerin tilassa **Yhdistetty**, mutta QGroundControl kertoo *Waiting for vehicle connection* tai Mission Planner aikakatkaistaan viestillä *No heartbeat packets received*. Drone kuulee lentokontrollerin, mutta telemetria ei vain pääse maa-asemalle.

Jos UAVcast-Pro itse näyttää **Ei sydämenlyöntiä**, korjaa se ensin: [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/).

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Yleisnäkymä: Maa-asema on Ei määritettyjä tai Ei lähetetä | Kohdetta ei ole, tai Ota telemetria käyttöön on pois päältä | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Yleisnäkymä kertoo lähetyksestä, mutta maa-asema ei näe mitään | Väärä IP, palomuuri tai maa-asema kuuntelee toista porttia | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Toimi Wi-Fi:llä, mutta ei 4G:llä | Kohde on paikallinen IP eikä VPN-IP | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Yhdisti ennen TCP 5760:n kautta, lakkasi päivityksen jälkeen | TCP 5760 suljettiin versiossa 6.5.0 | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetria näkyy, mutta komennot ja tilamuutokset eivät tee mitään | Vain luku on päällä tälle kohteelle | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Tarkistus 1: Lähetetäänkö telemetriaa?

1. Avaa **Yleisnäkymä** ja lue tilakortin rivi **Maa-asema**.

   - **Ei määritettyjä**: kohdetta ei ole. Lisää sellainen kohdassa 2.
   - **Ei lähetetä**: kohde on olemassa, mutta mitään ei lähde.
   - **Lähetetään kohteeseen … · n packets/s**: telemetria lähtee dronesta. Siirry tarkistukseen 2.

2. Siirry kohtaan **Maa-asemat**. Paina **Lisää kohde**, jos luettelo on tyhjä.

3. Kortilla tietokoneellesi kytke päälle **Ota päätepiste käyttöön** ja **Ota telemetria käyttöön**. Sekä video että telemetria ovat pois päältä uudella kohteella.

4. Syötä tietokoneen IPv4-osoite kenttään **Kohteen IP tai isäntä** ja jätä **Telemetriaportti** arvoon `14550`.

![Kohteen telemetriaosio, jossa Ota telemetria käyttöön on päällä ja Vain luku on pois päältä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Maa-asemat: kohde, jolla Ota telemetria käyttöön on päällä.*

> **Virheelliset osoitteet ohitetaan**
>
> UAVcast-Pro hyväksyy vain IPv4-osoitteita, kuten `192.168.1.10`. Jos yrität tallentaa isäntänimen, saat viestin *Syötä kelvollinen IPv4-osoite, esimerkiksi 192.168.1.10.* Puuttuva tai virheellinen osoite jätetään pois telemetriareitittimestä, ja **Yhteyden tarkistus** Lentokontrolleri-sivulla luettelee sen.

## Tarkistus 2: Varmista, että maa-asema kuuntelee

UAVcast-Pro lähettää MAVLinkiä UDP:llä asettamaasi osoitteeseen ja porttiin. Maa-aseman on kuunneltava tätä porttia.

- **QGroundControl** kuuntelee oletuksena UDP-porttia 14550. Jos muutit kohdan **Telemetriaportti** arvoa, lisää samaan porttiin UDP-yhteys kohtaan **Application Settings → Comm Links**.
- **Mission Planner**: valitse yhteysvalikosta oikeassa yläkulmassa **UDP**, paina **Connect** ja hyväksy portti `14550`.
- Vain yksi ohjelma voi kuunnella porttia kerrallaan. Sulje MAVProxy, toinen QGroundControl tai muu työkalu, joka saattaa pitää porttia 14550 hallussaan.
- Salli saapuva UDP 14550 palomuurissa. Komennot ovat kohdassa [Ei videota, tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-3).

## Tarkistus 3: Käytä VPN-osoitetta mobiiliyhteydellä

4G:llä drone ei tavoita paikallista osoitetta kuten `192.168.1.20`. Syötä tietokoneesi VPN-osoite (Fleet Managerin VPN, Tailscale tai ZeroTier) kenttään **Kohteen IP tai isäntä**.

Pingaa dronen VPN-osoite tietokoneelta. Jos ping epäonnistuu, ongelma on VPN:ssä. Katso [VPN on yhdistetty, mutta drone ei tavoitettavissa](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/).

## Tarkistus 4: TCP 5760 ei enää toimi

Versiosta 6.5.0 lähtien telemetriareititin ei hyväksy TCP-yhteyksiä porttiin 5760, joten dataa saavat vain lisäämäsi ja päälle kytkemäsi maa-asemat. Jos yhdistit Mission Plannerilla ennen TCP 5760:n kautta, lisää tietokoneesi kohteeksi ja yhdistä sen sijaan UDP:llä.

## Tarkistus 5: Komennot jäävät huomiotta

Jos telemetria näkyy, mutta armaus, tilamuutokset tai tehtävän lataukset eivät tee mitään, tarkista kohteen **Vain luku**. Vain luku estää kaiken, mikä muuttaisi kulkuneuvoa (komennot, tilamuutokset sekä parametrien ja tehtävien kirjoitukset), joten maa-asema voi vain seurata. Tämä koskee UAVcast-Pro 6.5.3:sta alkaen. Vanhemmissa versioissa Vain luku ei estä parametrien kirjoitusta. Jotkin maa-asemat näyttävät tässä tilassa varoituksia, koska osa niiden pyynnöistä jää vastaamatta.

## Vieläkö ei mitään?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **Mavlink-hallinta** ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Mainitse, mitä maa-asemaa käytät ja sen IP-osoite.

Aiheeseen liittyvää: [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) · [Portit ja protokollat](https://docs.uavmatrix.com/fi/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/
