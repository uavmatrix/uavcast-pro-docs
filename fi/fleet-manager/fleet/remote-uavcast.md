# UAVcast-Pron avaaminen etänä

> Avaa dronen UAVcast-Pro-asetukset mistä tahansa Fleet Managerin kautta joko sisäänrakennetun välityspalvelimen kautta ilman VPN:ää tai suoraan organisaatiosi VPN:n yli.

Voit muuttaa dronen UAVcast-Pro-asetuksia (kamera, modeemi, maa-asemat ja muut) olematta samassa verkossa dronen kanssa. [Dronen sivulla](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/) kortissa **UAVcast-sovellus** on kaksi painiketta:

| Painike | Miten yhteys muodostuu | Käyttötarkoitus |
| --- | --- | --- |
| **Avaa välityspalvelimella** | Fleet Managerin salatun yhteyden kautta dronelle. Toimii jokaisella online-tilassa olevalla dronella, ei tarvitse VPN:ää. | Asetusten muuttaminen ja perushallinta. |
| **Avaa VPN:llä** | Avaa suoraan osoitteen `http://<drone VPN address>`. Näkyy vain silloin, kun drone on organisaatiosi VPN:ssä, ja myös tietokoneen on oltava samassa VPN:ssä. | Kaikki, myös reaaliaikainen lentokartta ja telemetria. |

Välityspalvelin on omistajille ja ylläpitäjille. Fleet Manager estää sen katselijoilta viestillä **Pääsy estetty. Vain ylläpitäjät voivat käyttää UAVcastia etänä.**

## Avaa välityspalvelimella

1. Valitse dronen sivulta **Avaa välityspalvelimella**.
2. Lue **UAVcastin etäkäyttö välityspalvelimen kautta** -ikkuna ja valitse **Jatka**.
3. UAVcast-Pro avautuu uudelle välilehdelle **Sovellus**-sivulle. Kirjaudu sisään dronen UAVcast-Pro-käyttäjällä, sillä välityspalvelin ei välitä Fleet Manager -kirjautumistasi. (Drone, jolla ei ole vielä UAVcast-Pro-käyttäjiä, avautuu ilman kirjautumista.)

![Ikkuna UAVcastin etäkäyttö välityspalvelimen kautta, jossa luetellaan ominaisuudet, jotka eivät ole käytettävissä](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Ikkuna UAVcastin etäkäyttö välityspalvelimen kautta. Siinä luetellaan kohta WebSocket-ominaisuudet eivät ole käytettävissä: reaaliaikainen telemetria, MAVLink-yhteyden tila ja lentokartta.*

Välityspalvelin välittää tavallisia sivupyyntöjä, ei reaaliaikaisia yhteyksiä. **WebSocket-ominaisuudet eivät ole käytettävissä** tarkoittaa, että nämä eivät toimi sen kautta:

- reaaliaikainen telemetria ja reaaliaikaiset päivitykset
- MAVLink-yhteyden tila
- lentokartta

Jokaisella pyynnöllä on 30 sekuntia aikaa. Hitaalla yhteydellä suuret sivut voivat aikakatkaistua, ja silloin näkyy viesti **Pyyntö aikakatkaistiin. UAVcast ei ehkä ole tavoitettavissa.** Jos drone on offline-tilassa, saat viestin **Drone on offline-tilassa. UAVcast-käyttöliittymä ei ole saatavilla.**

> **Ole varovainen verkkoasetusten kanssa välityspalvelimen kautta**
>
> Välityspalvelin kulkee dronen oman internet-yhteyden kautta. Jos muutat modeemin, verkon prioriteetin tai VPN-asetuksia ja drone menettää internet-yhteyden, välityspalvelinkin katkeaa, ja korjaamiseen tarvitset paikallisen pääsyn.

## Avaa VPN:llä

Liitä tietokoneesi organisaatiosi VPN:ään samalla tavalla kuin maa-aseman (katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/)). Sen jälkeen **Avaa VPN:llä** avaa dronen käyttöliittymän suoraan kaikilla reaaliaikaisilla ominaisuuksilla. Se on parempi valinta kaikkeen muuhun kuin pelkän asetuksen muuttamiseen.

Source: https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-uavcast/
