# Videon ja telemetrian striimaus useisiin maa-asemiin

> Lähetä telemetria ja live-video yhdeltä dronelta useille QGroundControl- ja Mission Planner -asemille. Tarkkailijat voivat seurata vain lukuoikeudella.

Yksi drone, useita näyttöjä: lentäjä Mission Plannerissa, hyötykuorman operaattori QGroundControlissa ja valvoja, joka seuraa toimistosta. UAVcast-Pro lähettää telemetrian ja videon jokaiseen lisäämääsi kohteeseen, ja kullakin kohteella on omat kytkimensä.

## Miten se toimii

Jokainen **Maa-asemat**-kohdan merkintä on yksi kohde: IPv4-osoite sekä telemetriaportti ja videoportti. UAVcast-Pro lähettää:

- MAVLink-telemetriaa UDP:llä **Telemetriaporttiin** (oletus 14550), kun **Ota telemetria käyttöön** on päällä,
- H.264-videota RTP/UDP:llä **Videoporttiin** (oletus 5600), kun **Ota video käyttöön** on päällä,
- ei mitään, kun **Ota päätepiste käyttöön** on pois päältä.

Jokaisen kohteen komennot menevät lentokontrollerille, paitsi jos kohde on **Vain luku**.

## 1. Lisää kohde jokaiselle asemalle

1. Avaa **Maa-asemat** ja paina **Lisää kohde** kerran jokaiselle asemalle.
2. Anna jokaiselle kentässä **Nimi**, jonka tunnistat, esimerkiksi *Lentäjä – Mission Planner* ja *Hyötykuorma – QGC*.
3. Syötä kunkin tietokoneen IPv4-osoite kenttään **Kohteen IP tai isäntä**. 4G:n yli käytä VPN-osoitteita.
4. Kytke päälle **Ota telemetria käyttöön** ja **Ota video käyttöön** niissä kohteissa, joissa niitä tarvitaan. Asema, joka tarvitsee vain telemetriaa, säästää kaistaa, kun video on pois päältä.

![Maa-asemat-sivu kahdella kohdekortilla ja painikkeella Lisää kohde](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Maa-asema kahdella kohdekortilla. Painike Lisää kohde lisää yhden kortin jokaiselle asemalle.*

## 2. Tee tarkkailijoista vain luku -käyttäjiä

Jos joku saa vain seurata eikä koskaan lentää, kytke hänen kohteessaan päälle **Vain luku**. Asema saa edelleen live-telemetrian, mutta se ei voi muuttaa mitään ilma-aluksessa: siltä estetään komennot, lentotilan vaihdot, armaus, parametrien kirjoitukset, tehtävän lähetykset ja RC-ohitukset. Tämä koskee UAVcast-Pro 6.5.3:sta alkaen. Vanhemmissa versioissa Vain luku ei estä parametrikirjoituksia. Maa-asemaohjelma voi näyttää tässä tilassa varoituksia, koska jotkin sen pyynnöt (kuten parametrien tai tehtävän lataaminen) jäävät vastaamatta.

> **Kaksi lentäjää, yksi drone**
>
> Ilman Vain luku -tilaa jokainen asema voi ohjata dronea. Sopikaa, kuka lentää, ja aseta kaikki muut asemat vain luku -tilaan.

## 3. Kaksi asemaa samassa tietokoneessa

Kaksi ohjelmaa samassa tietokoneessa eivät voi kuunnella samaa porttia. Lisää kaksi kohdetta samalla IP-osoitteella ja eri porteilla, esimerkiksi:

| Kohde | Telemetriaportti | Videoportti |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Aseta sitten toinen ohjelma kuuntelemaan näitä portteja (QGroundControlissa lisää UDP-viestiyhteys portille 14551 ja aseta videon UDP-portiksi 5603).

Pidä videoportit **3 portin päässä** toisistaan (5600, 5603, 5606 …). Kukin kohde käyttää videoporttiaan, sekä videoporttia + 1 toiselle kameralle [kaksoisvirrassa](https://docs.uavmatrix.com/fi/guides/dual-camera-rc-switching/) ja videoporttia + 2 [äänelle](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/). Lähempänä toisiaan olevat portit törmäävät heti, kun kaksoisvirta tai ääni otetaan käyttöön.

## 4. Huomioi ylälinkki

Jokainen videokohde on oma kopio virrasta. Kolme videokohdetta 1500 kbps:n nopeudella tarvitsevat noin 4,5 Mbit/s ylälinkkiä dronelta. 4G:n yli lähetä video vain niille asemille, jotka sitä tarvitsevat, tai laske bittinopeutta kohdassa **Kamera → Kameran asetukset**. **Yleisnäkymä → Verkkoliikenne** näyttää, mitä modeemi todella lähettää.

## 5. Tarkista, että jokainen asema saa dataa

**Yleisnäkymä**-sivun **Maa-asema**-rivillä näkyy *Lähetetään kohteeseen n · x pakettia/s*. **Lentokontrolleri → Yhteys** -sivun **Yhteyden tarkistus** listaa kunkin maa-aseman ulostulon sekä kohteet, jotka on jätetty pois, koska niiden osoite on virheellinen.

## Fleet Managerin kanssa

Fleet Managerissa yhdistät jokaisen dronen MavCraftiin sen Connect ID:llä ilman VPN:ää. QGroundControlille tai Mission Plannerille määrität dronen oman VPN:n UAVcast-Prossa ja lisäät jokaisen maa-aseman kohteeksi omilla porteillaan. Katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/
