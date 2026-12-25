# Lisenssit ja laitepaikat

> Miten UAVcast-Pro-lisenssit ja laitepaikat määrittävät, mitkä dronet voit parittaa Fleet Manageriin, ja miten toisella sähköpostilla ostettuja lisenssejä käytetään.

Fleet Manager kuuluu UAVcast-Pro-lisenssiisi. Sillä ei ole omaa tilausta, laitepaikkoja eikä paketteja. Parituksen sallittavat dronet määräytyvät UAVcast-Pro-lisenssiesi perusteella, jotka ostat [UAVmatrix-kaupasta](https://uavmatrix.com/):

- **Dronet:** jokainen paritettu drone käyttää UAVcast-Prota aktivoidulla lisenssillä. Jokainen aktivointi käyttää yhden lisenssin **laitepaikoista** kaupassa (”2/5 laitepaikkaa käytössä”). Tarvitsetko lisää dronia? Osta lisää lisenssejä tai laitepaikkoja. **Parvi → Tarvitsetko lisää laitteita? → Näytä tilaukset** vie sinut kauppaan.
- **Tiimin jäsenet:** ilmaisia. Fleet Manager ei rajoita, montako ihmistä kutsut, eikä jäsenillä tarvitse olla omaa lisenssiä.

> Fleet Manager kuuluu UAVcast-Pro-lisenssiin. Jokainen parittamasi drone tarvitsee oman laitepaikkansa.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

## Mitä Fleet Manager tarkistaa paritettaessa

Kun syötät parituskoodin, Fleet Manager etsii dronessa aktivoidun lisenssin ja tarkistaa, että:

1. lisenssi on olemassa, aktiivinen, ei vanhentunut eikä hyvitetty, ja
2. sen **omistajan sähköposti** (kaupan tili, joka lisenssin osti) kuuluu **organisaation jäseneen**, johon olet parittamassa, missä tahansa roolissa.

Jos molemmat pitävät paikkansa, drone parittuu. Fleet Manager tarkistaa asian uudelleen aina, kun drone parititaan uudelleen.

| Parituksen velhon viesti | Mitä se tarkoittaa |
| --- | --- |
| **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle** | Lisenssi kuuluu kaupan tilille, jonka sähköposti ei ole tämän organisaation jäsen. |
| **Lisenssi on vanhentunut** | Lisenssin voimassaolo on päättynyt. |
| **Lisenssin maksu on hyvitetty** | Lisenssi on palautettu. |
| **Virheellinen lisenssiavain** | Kauppa ei tunne dronessa olevaa lisenssiä. Tarkista aktivointi UAVcast-Prosta. |

Lisenssi tarkistetaan jo aiemmin, kun UAVcast-Pro pyytää parituskoodia. Jos UAVcast-Pro näyttää **Virheellinen tai ei-aktiivinen lisenssi** koodin sijaan, lisenssi on vanhentunut, hyvitetty tai sitä ei ole liitetty kaupan tiliin.

Jos dronen aktivoinnissa on ongelmia, katso [Aktivoi lisenssi](https://docs.uavmatrix.com/fi/get-started/license-activation/) ja [Lisenssiä ei saa aktivoitua](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/).

## Kenen pitäisi omistaa lisenssit

Fleet Manager vertaa sähköpostiosoitteita, joten mieti etukäteen, kuka ostaa:

- **Helpoin tapa:** organisaation omistaja ostaa kaikki lisenssit sillä sähköpostilla, jolla hän kirjautuu Fleet Manageriin.
- **Useita ostajia:** minkä tahansa jäsenen lisenssit lasketaan, katselijat mukaan lukien. Ostoista vastaava kollega voi olla katselija.
- **Asiakkaan omistamat dronet:** jos asiakas osti lisenssit, kutsu asiakkaan kaupan sähköposti organisaatioosi (katselija riittää).

## Toisella sähköpostilla ostetut lisenssit

Yleinen tapaus: lisenssit on ostettu osoitteella `purchasing@company.com`, mutta lentäjä kirjautuu Fleet Manageriin osoitteella `anna@company.com`. Parittaminen epäonnistuu viestillä **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle**.

Tämän voi korjata kahdella tavalla:

1. **Kutsu ostajan sähköposti** organisaatioon. Tilin on kirjauduttava kerran sisään, jotta se voi hyväksyä kutsun.
2. **Pyydä UAVmatrix-tukea lisäämään lisenssisähköposti** tilillesi. Tuki voi lisätä Fleet Manager -käyttäjälle yhden tai useamman ylimääräisen sähköpostin. Näiden sähköpostien omistamat lisenssit lasketaan silloin käyttäjän lisensseiksi parituksessa, jokaisessa organisaatiossa, johon käyttäjä kuuluu.

Pyydä tätä avaamalla tukipyyntö tukikuplasta (luokka **Yleinen tiedustelu**) tai lähettämällä sähköpostia osoitteeseen [support@uavmatrix.com](mailto:support@uavmatrix.com) sillä osoitteella, jolla kirjaudut sisään. Luettele muut sähköpostit, joilla lisenssit on ostettu. Katso [Tuki](https://docs.uavmatrix.com/fi/fleet-manager/support/).

Hyvä tietää:

- Sähköpostit täsmäytetään isoilla ja pienillä kirjaimilla välittämättä.
- Jokainen lisäsähköposti voi kuulua vain yhdelle Fleet Manager -käyttäjälle.
- Vain UAVmatrix-tuki voi lisätä tai poistaa nämä sähköpostit. Ne eivät näy omissa asetuksissasi.
- Lisenssit pysyvät alkuperäisellä kaupan tilillä. Tämä muuttaa vain sitä, ketä Fleet Manager pitää omistajana paritettaessa.

## Lisenssien siirtäminen dronelta toiselle

Lisenssi aktivoidaan laitekohtaisesti UAVcast-Prossa, ei Fleet Managerissa. Siirtääksesi sen vapauta laitepaikka UAVcast-Prosta tai kaupasta, aktivoi lisenssi uudella dronella ja [parita uusi drone](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/). Katso [Vaihda aputietokone](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/fi/fleet-manager/licenses/
