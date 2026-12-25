# Striimikytkennät

> Ohjaa video ja MAVLink mistä tahansa dronesta mihin tahansa maa-asemaan VPN:n yli sekä miten Fleet Manager antaa UDP-portit ja QGC- ja Mission Planner -asetukset.

Striimikytkentä kertoo dronelle, että sen video ja telemetria lähetetään yhdelle maa-asemalle organisaatiosi VPN:n yli. Yksi drone voi striimata useille maa-asemille, ja yksi maa-asema voi vastaanottaa useita dronejä. Fleet Manager valitsee portit niin, että striimit eivät koskaan mene päällekkäin.

## Ennen aloitusta

- [VPN käytössä](https://docs.uavmatrix.com/fi/fleet-manager/network/#enable-vpn) ja drone VPN:ssä (tyyppi **UAV** kohdassa **Yhdistetyt laitteet**).
- Maa-asema on [yhdistetty ja määritetty tyyppiin **GCS**](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).
- Rooli **omistaja** tai **ylläpitäjä**.
- Dronen on oltava **online**-tilassa. Fleet Manager lähettää uudet kohteet heti UAVcast-Prolle ja odottaa sen vahvistusta.

## Kytkennän lisääminen

1. Siirry kohtaan **Verkko → Striimikytkennät** ja valitse **Lisää kytkentä**.
2. Valitse ikkunassa **Lisää striimikytkentä** **Drone** ja **Maa-asema**.
3. Valitse **Luo kytkentä**.

![Lisää striimikytkentä -ikkuna, jossa on dronen ja maa-aseman valitsimet sekä huomautus automaattisista porteista](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Lisää striimikytkentä -ikkuna, jossa on valittuna drone ja maa-asema. Huomautus kertoo, että portit annetaan automaattisesti.*

Kytkentä näkyy taulukossa, jossa **Video** ja **Telemetria** ovat päällä, ja sen **Portit** (video / telemetria). UAVcast-Pro alkaa lähettää muutamassa sekunnissa.

Jos drone ei vahvista 15 sekunnin kuluessa, Fleet Manager peruu kytkennän viestillä **Failed to send configuration to drone - it may be offline**. Tarkista, että drone on online-tilassa, ja yritä uudelleen.

## Porttien jako

Portit lasketaan **maa-asemakohtaisesti**. Jokainen kytkentä saa oman lohkon UDP-portteja kyseiseltä maa-asemalta, joten dronet eivät koskaan mene päällekkäin:

- **videoportti** kameralle 1, minkä jälkeen on tilaa **kameralle 2** (kaksoisstriimi) ja **äänelle**, jotka UAVcast-Pro lähettää videoportin jälkeisille porteille;
- **telemetriaportti** MAVLinkille.

Maa-aseman ensimmäinen kytkentä käyttää oletuksia: video **5600** ja telemetria **14550**. Myöhemmät kytkennät saavat seuraavan vapaan lohkon.

Muutama seuraus on hyvä tietää:

- **Jokainen maa-asema alkaa oletusporteista.** Sama drone voi saada eri portit kahdella kannettavalla, riippuen siitä, mitä muuta kukin kannettava vastaanottaa.
- **Vapautetut portit käytetään uudelleen.** Kytkennän poistaminen vapauttaa sen lohkon seuraavalle uudelle kytkennälle kyseiseen kannettavaan.
- **Portit eivät seuraa dronea.** Kytkennän poistaminen ja uudelleen lisääminen voi antaa sille eri portit. Lue aina sarake **Portit** ennen maa-asemaohjelmiston määrittämistä.
- Fleet Manager antaa portit, eikä niitä voi muokata sovelluksessa.
- Kun Fleet Manager päivittää kohteet, dronella käsin asetettu **Videoportti (kamera 2)** säilyy vain UAVcast-Pro 6.5.3 -versiosta alkaen. Vanhemmissa versioissa seuraava päivitys tyhjentää sen.

## Maa-asemaohjelmiston määrittäminen

Käytä kytkennän sarakkeen **Portit** portteja. Striimi saapuu dronen VPN-osoitteesta.

**QGroundControl**

- **Telemetria:** QGroundControl kuuntelee oletuksena UDP 14550 -porttia, joten ensimmäinen drone yhdistyy itsestään. Useampia dronejä varten avaa **Application Settings → Comm Links**, lisää yhteys tyyppiä **UDP** kytkennän telemetriaportilla ja yhdistä se.
- **Video:** kohdassa **Application Settings → Video** (vanhemmissa versioissa kohdassa **General**) aseta **Source** arvoon **UDP h.264 Video Stream** ja UDP-portti kytkennän videoportiksi (**UDP URL** `0.0.0.0:<port>` nykyisissä versioissa). QGroundControl näyttää kerrallaan yhden videon. Useiden dronejen katsomiseen käynnistä toinen instanssi tai käytä muille videosoitinta.

**Mission Planner**

- **Telemetria:** valitse oikeassa yläreunassa olevasta yhteysvalikosta **UDP**, valitse **Connect** ja syötä kytkennän telemetriaportti. Useamman dronen kohdalla yhdistä jokaiselle portille erikseen. Mission Planner luettelee jokaisen ajoneuvon järjestelmätunnuksen (system ID) mukaan.
- **Video:** napsauta HUDia hiiren oikealla painikkeella, valitse **Video → Set GStreamer Source** ja syötä putki, joka kuuntelee kytkennän videoporttia. Tarkan putken löydät kohdasta [Mission Planner](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/).

> **Anna jokaiselle dronelle oma MAVLink-järjestelmätunnus**
>
> Kun yksi maa-asema vastaanottaa useita dronejä, jokaisella lentokontrollerilla on oltava yksilöllinen `SYSID_THISMAV` (ArduPilot) tai `MAV_SYS_ID` (PX4). Muuten maa-asema sekoittaa ne keskenään.

Lisää useiden ajoneuvojen ajamisesta yhdeltä asemalta: [Striimaus useille maa-asemille](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/).

## Kytkennän keskeyttäminen tai poistaminen

- Kytke **Video** tai **Telemetria** pois päältä taulukossa, jolloin striimi pysähtyy menettämättä kytkentää tai sen portteja. Tee tämä, kun drone on online-tilassa, jotta se saa muutoksen.
- Valitse roskakorikuvake poistaaksesi kytkennän. Portit vapautuvat seuraavaa kytkentää varten kyseiselle maa-asemalle.

Etsi kytkentöjä suuresta parvesta hakukentällä ja suodattimella **Videon tila** (**Kaikki videot**, **Video päällä**, **Video pois**).

![Striimikytkennät-taulukko, jossa on dronet, maa-asemat, video- ja telemetriakytkimet sekä portit](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Striimikytkennät-välilehti: jokaisessa kytkennässä näkyvät drone, maa-asema, Video- ja Telemetria-kytkimet sekä portit.*

## Kytkennät dronen sivulla

Jokaisen dronen [sivulla](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/#connected-ground-stations) luetellaan sen maa-asemat kohdassa **Yhdistetyt maa-asemat**, samoine kytkimineen ja painikkeineen **Tauko** / **Jatka**. **Lisää GCS** luo siellä kytkennän samalla tavalla kuin **Lisää kytkentä** täällä, käyttäen kyseisen maa-aseman seuraavia vapaita portteja.

## Striimi ei tule perille?

Katso [Maa-asemalla ei telemetriaa](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/) ja [Maa-asemalla ei videota](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/). Yleisimmät syyt ovat kannettavan palomuuri, joka estää saapuvan UDP-liikenteen, maa-asemaohjelmisto, joka kuuntelee väärää porttia, tai striimi, joka on kytketty kytkennässä pois päältä.

Source: https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/
