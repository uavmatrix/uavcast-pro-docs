# Fleet Manager

> UAVmatrix Fleet Manager seuraa jokaista UAVcast-Pro-dronea yhdeltä elävältä kartalta. Mukana etäohjaus, lentosuunnitelmat, maa-asemayhteydet ja tiimiroolit.

UAVmatrix Fleet Manager on verkkosovellus osoitteessa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Sillä hallitset monta dronea yhdestä paikasta. Jokainen drone, jossa on UAVcast-Pro, voidaan parittaa organisaatioosi. Sen jälkeen näet dronen elävällä kartalla, avaat sen päätteen, lähetät komentoja ja lentosuunnitelmia ja ohjaat videon ja telemetrian lentäjien käyttämiin maa-asemiin.

![Fleet Managerin kojelauta tilastokorteilla, dronien tilaluettelolla ja viimeaikaisilla tapahtumilla](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Kojelauta: tilastokortit, dronien tilaluettelo ja tiimin viimeaikaiset tapahtumat useilta tiimin jäseniltä.*

## Mitä Fleet Managerilla voi tehdä

[Lisää ensimmäinen droneParita UAVcast-Pro-drone 8-numeroisella koodilla noin kahdessa minuutissa.](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/)[Seuraa parvea reaaliajassaKaikki dronet yhdellä kartalla: tilarenkaat, 5 minuutin jälki ja seurantatila.](https://docs.uavmatrix.com/fi/fleet-manager/map/)[Ohjaa drooneja etänäLentotilat, armaus ja disarmaus, lentosuunnitelmat ja lentoa edeltävä kalibrointi selaimesta.](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/)[Yhdistä maa-asemaLennä MavCraftilla dronen suoran yhteyden kautta tai QGroundControlilla tai Mission Plannerilla omaa VPN:ää käyttäen.](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/)[Kutsu tiimisiOmistaja, ylläpitäjä ja katselija -roolit kussakin organisaatiossa.](https://docs.uavmatrix.com/fi/fleet-manager/team/)[Suunnittele lentosuunnitelmiaPiirrä välipisteitä, tallenna lentosuunnitelmat organisaatiolle ja lähetä ne mihin tahansa droneen.](https://docs.uavmatrix.com/fi/fleet-manager/missions/)

## Näin osat liittyvät toisiinsa

Fleet Manager ei koskaan puhu suoraan lentokontrollerille. Sen tekee UAVcast-Pro dronen aputietokoneella, ja se pitää yllä yhtä salattua yhteyttä Fleet Manageriin:

1. **Paritus.** UAVcast-Pro pyytää Fleet Managerilta parituskoodin. Kirjoitat koodin Fleet Manageriin. Sen jälkeen Fleet Manager antaa dronelle oman asiakasvarmenteen.
2. **Ohjausyhteys.** Drone yhdistää Fleet Managerin MQTT-välittäjään TLS-salauksella portissa **8883** ja tunnistautuu tällä varmenteella. Telemetria, heartbeat-viestit, komennot, päätteet ja etäyhteys UAVcast-Pron verkkokäyttöliittymään kulkevat kaikki tämän yhteyden kautta. Yhteys toimii NAT-verkoissa ja matkapuhelinverkoissa, koska drone muodostaa yhteyden aina itse ulospäin.
3. **Maa-ohjelmisto (valinnainen).** Voit lentää dronea myös oman tietokoneesi ohjelmistolla: MavCraft yhdistää dronen suoran yhteyden kautta, ja QGroundControl tai Mission Planner dronen oman VPN:n kautta. Fleet Manager ei tarvitse näistä mitään dronen näyttämiseen ja ohjaamiseen. Katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

## Keskeiset käsitteet

| Termi | Mitä se tarkoittaa Fleet Managerissa |
| --- | --- |
| **Organisaatio** | Yrityksesi tai tiimisi. Dronet, lentosuunnitelmat ja jäsenet kuuluvat yhteen organisaatioon. Jokainen käyttäjä voi omistaa yhden organisaation ja olla jäsenenä missä tahansa määrässä muita. |
| **UAV** | Drone (tai ajoneuvo, esimerkiksi maa-ajoneuvo tai vene), jossa on UAVcast-Pro. Se kuuluu kerrallaan yhteen organisaatioon. Fleet Manager tunnistaa dronen laitetunnuksella, jonka UAVcast-Pro muodostaa aputietokoneen suorittimen sarjanumerosta ja käynnistyslevystä. Tunnus säilyy uudelleenkäynnistysten ja verkon vaihtumisen yli. |
| **Paritus** | Dronen liittäminen organisaatioon 8-numeroisella koodilla, jonka UAVcast-Pro näyttää. Koodi on voimassa 5 minuuttia. |
| **Maa-asema (GCS)** | Kannettava tietokone tai PC, jossa on MavCraft, QGroundControl, Mission Planner tai vastaava ohjelma ja joka vastaanottaa dronen videon ja telemetrian. Katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/). |
| **Connect ID** | Koodi, joka tunnistaa dronen suoran yhteyden. Liitä se MavCraftiin lentääksesi dronella ilman VPN:ää. |
| **Roolit** | **Omistaja**, **Ylläpitäjä** tai **Katselija**, asetetaan organisaatiokohtaisesti. Katselija voi seurata. Ylläpitäjä ja omistaja voivat parittaa, ohjata ja määrittää. Katso [Roolit ja oikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/). |
| **Lisenssit ja laitepaikat** | Jokaisen paritetun dronen on käytettävä aktiivista UAVcast-Pro-lisenssiä, jonka omistaa organisaation jäsen. Tiimin jäsenet eivät käytä laitepaikkoja. Katso [Lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/). |
| **Tila ja hälytykset** | Online-, offline-, MAVLink- ja GPS-varoitukset kartalla ja parvilistassa sekä järjestelmäilmoitukset. Katso [Tilamerkit ja ilmoitukset](https://docs.uavmatrix.com/fi/fleet-manager/alerts-and-status/). |

## Mitä tarvitset

Fleet Manager kuuluu mukaan UAVcast-Pro-lisenssiin. Erillistä tilausta tai lisäpaikkoja ei tarvita.

> Fleet Manager kuuluu UAVcast-Pro-lisenssiin. Jokainen parittamasi drone tarvitsee oman laitepaikkansa.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

- UAVmatrix-tili. Se on sama, jolla ostat lisenssejä osoitteessa [uavmatrix.com](https://uavmatrix.com/).
- Vähintään yksi aputietokone, johon UAVcast-Pro on asennettu ja jonka lisenssi on aktivoitu. Katso [Asennus](https://docs.uavmatrix.com/fi/get-started/installation/) ja [Aktivoi lisenssi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
- Dronella on internetyhteys. Lähtevä HTTPS (443) ja TCP **8883** ovat auki.

## Aloita tästä

1. [Määritä organisaatiosi](https://docs.uavmatrix.com/fi/fleet-manager/set-up-organization/)
2. [Lisää ensimmäinen drone](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/)
3. [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/)
4. [Kutsu tiimisi](https://docs.uavmatrix.com/fi/fleet-manager/team/)

Source: https://docs.uavmatrix.com/fi/fleet-manager/
