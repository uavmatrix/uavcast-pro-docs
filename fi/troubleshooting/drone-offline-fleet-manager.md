# Drone näkyy Offline-tilassa Fleet Managerissa

> UAV on paritettu, mutta Fleet Manager näyttää Offline- tai Paritettava uudelleen -tilan? Tarkista dronen internet, lähtevä portti 8883, UAVcast-Pron Laivastonhallinta ja lisenssi.

UAV on paritettu, mutta Fleet Manager näyttää sen tilassa **Offline** (harmaana laivastokartalla), sen telemetria on jäätynyt tai siinä on merkki **Paritettava uudelleen**.

Fleet Manager merkitsee UAV:n offline-tilaan, kun siltä ei ole kuulunut mitään 20 sekuntiin. Drone puhuu Fleet Managerille salatun MQTT-yhteyden kautta omalla internetyhteydellään.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Offline, ja UAVcast-Pron Laivastonhallinta sanoo Yhteys katkennut | Dronella ei ole internetiä tai portti 8883 on estetty | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Paritettava uudelleen -merkki tai Tämä UAV on paritettava uudelleen | Dronella on vanha varmenne | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline heti UAVcast-Pron uudelleenasennuksen tai nollauksen jälkeen | Paritus poistettiin dronelta | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online-tilassa, mutta ei sijaintia eikä akun tilaa | Lentokontrolleria ei ole yhdistetty UAVcast-Protiin | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Tarkistus 1: Dronen yhteys Fleet Manageriin

1. Avaa dronella UAVcast-Pro ja siirry kohtaan **Laivastonhallinta**. **Fleet-yhteys** näyttää tilan **Yhdistetty** tai **Yhteys katkennut** ja kentän **Viimeksi yhdistetty**.
2. Jos tila on **Yhteys katkennut**, tarkista että dronella on internet: yleisnäkymän rivi **Matkapuhelinverkko** tai `curl -I https://fleet-manager.uavmatrix.com` laitteella. Korjaa yhteys ensin kohdan [Modeemi yhdistetty, mutta ei internetiä](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/) ohjeilla.
3. Dronen täytyy pystyä avaamaan **lähtevä TCP-yhteys porttiin 8883** (MQTT TLS:n yli). Jotkin yritysverkot, julkiset Wi-Fi-verkot ja jotkin IoT-SIM-liittymät sallivat vain verkkoportit. Kokeile toista verkkoa tai pyydä palveluntarjoajaa avaamaan 8883.
4. Tarkista laitteen päivämäärä ja kellonaika komennolla `date`. Yhteys käyttää varmenteita, jotka epäonnistuvat laitteessa, jonka kello on väärin.
5. Varmista, että lisenssi dronella on yhä aktiivinen (**Sovellus → Lisenssien hallinta**).

## Tarkistus 2: Paritettava uudelleen

Fleet Manager muutti tapaa, jolla dronet yhdistyvät, ja ennen muutosta paritut UAV:t on paritettava kerran uudelleen. Mitään ei menetetä: UAV säilyttää nimensä ja historiansa, eikä sitä tarvitse poistaa Fleet Managerista.

1. Avaa dronella UAVcast-Pro, siirry kohtaan **Laivastonhallinta** ja paina **Katkaise yhteys Fleetiin**, sitten vahvista.
2. Paina **Yhdistä Fleet Manageriin**. Näyttöön tulee 8-numeroinen **Paritukoodi** ja lähtölaskenta.
3. Siirry Fleet Managerissa kohtaan **Parvi → Parita laite**, valitse organisaatio ja syötä koodi.

## Tarkistus 3: Dronelta puuttuu paritus

Uudelleenasennus tietokannan nollauksella, **Nollaa tietokanta** tai **Katkaise yhteys Fleetiin** poistaa parituksen dronelta, joten se lakkaa raportoimasta. Parita se uudelleen kuten tarkistuksessa 2. Paritus samaan organisaatioon käyttää olemassa olevaa UAV-merkintää.

## Tarkistus 4: Verkossa, mutta ei telemetriaa

Sijainti, akku ja lentotila tulevat lentokontrollerilta. Jos UAV on verkossa mutta nämä kentät ovat tyhjiä, UAVcast-Pro ei kuule lentokontrolleria. Katso [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/).

## Vieläkö offline?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) dronelta valitulla **Kaikki lokit** ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** UAV:n nimen ja organisaation kanssa. Muita Fleet Managerin ongelmia käsitellään kohdassa [Fleet Managerin vianmääritys](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/).

Aiheeseen liittyvää: [UAVcast-Pron Fleet-paritus](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/
