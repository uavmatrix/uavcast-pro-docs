# Roolit ja käyttöoikeudet

> Fleet Managerin omistajan, ylläpitäjän ja katselijan täydellinen oikeusmatriisi: paritus, lentokomennot, pääte, tehtävät, VPN ja tiimi.

Fleet Managerissa on kolme roolia, jotka asetetaan organisaatiokohtaisesti. Henkilö voi olla ylläpitäjä yhdessä organisaatiossa ja katselija toisessa.

| Rooli | Lyhyesti |
| --- | --- |
| **Omistaja** | Kaikki, mitä ylläpitäjä voi tehdä, sekä organisaation poistaminen ja omistajuuden siirtäminen. Organisaatiossa on täsmälleen yksi omistaja: sen perustaja tai henkilö, jolle omistajuus on siirretty. |
| **Ylläpitäjä** | Hallinnoi parvea: parittaa ja poistaa dronet, lähettää komentoja, avaa päätteen, suunnittelee tehtäviä ja lähettää niitä droneille, hallinnoi VPN:ää ja striimikytkentöjä sekä hallinnoi tiimiä. |
| **Katselija** | Vain lukuoikeus. Näkee kojelaudan, parven, elävän kartan, lentohistorian, tehtävät, verkon ja tiimin, mutta ei voi muuttaa tai komentaa mitään. |

Uudet jäsenet kutsutaan ylläpitäjiksi tai katselijoiksi. Omistajuus vaihtuu vain kohdan [Siirrä omistajuus](https://docs.uavmatrix.com/fi/fleet-manager/team/#transfer-ownership) kautta.

## Oikeusmatriisi

Matriisi perustuu oikeussääntöihin, joita Fleet Manager noudattaa palvelimella. Piilotettu painike ei koskaan ole ainoa este.

| Toiminto | Omistaja | Ylläpitäjä | Katselija |
| --- | --- | --- | --- |
| **Parvi ja dronet** |  |  |  |
| Näkee kojelaudan, parvilistan, dronesivut ja elävän kartan | ✓ | ✓ | ✓ |
| Katsoo lentohistorian toiston | ✓ | ✓ | ✓ |
| Tallentaa, nimeää uudelleen ja poistaa nimettyjä lentoja | ✓ | ✓ | – |
| Parittaa dronen (**Parita laite**) | ✓ | ✓ | – |
| Nimeää dronen uudelleen, vaihtaa sen värin kartalla | ✓ | ✓ | – |
| Poistaa dronen | ✓ | ✓ | – |
| **Komennot** |  |  |  |
| Vaihtaa lentotilaa, RTL, Loiter, Circle | ✓ | ✓ | – |
| Armaa, disarmaa, pakottaa armauksen | ✓ | ✓ | – |
| Lentoa edeltävä kalibrointi | ✓ | ✓ | – |
| Käynnistää, lopettaa ja lukea tehtäviä dronella | ✓ | ✓ | – |
| Käynnistää uudelleen tai sammuttaa aputietokoneen | ✓ | ✓ | – |
| SSH-**Pääte** dronen sivulla | ✓ | ✓ | – |
| **Avaa välityspalvelimella** (UAVcast-Pron selainkäyttöliittymä Fleet Managerin kautta) | ✓ | ✓ | – |
| **Lentosuunnitelmat** |  |  |  |
| Näkee tallennetut tehtävät | ✓ | ✓ | ✓ |
| Luo, muokkaa ja poistaa tehtäviä | ✓ | ✓ | – |
| **Lähetä droneen** | ✓ | ✓ | – |
| **Verkko ja VPN** |  |  |  |
| Näkee Verkko-sivun, laitteet ja striimikytkennät | ✓ | ✓ | ✓ |
| Näkee VPN:n todennusavaimen ja **GCS:n yhdistämiskomennon** | ✓ | ✓ | – |
| Ottaa VPN:n käyttöön, luo todennusavaimia, **Lähetä droneen** | ✓ | ✓ | – |
| Nimeää uudelleen, vaihtaa tyypin tai poistaa VPN-laitteita | ✓ | ✓ | – |
| Lisää, keskeyttää tai poistaa striimikytkentöjä | ✓ | ✓ | – |
| Poistaa VPN-verkon | ✓ | ✓ | – |
| **Tiimi** |  |  |  |
| Näkee jäsenet ja roolit | ✓ | ✓ | ✓ |
| Kutsuu jäseniä (ylläpitäjiksi tai katselijoiksi) | ✓ | ✓ | – |
| Vaihtaa jäsenen roolin (paitsi omistajan) | ✓ | ✓ | – |
| Poistaa jäseniä (paitsi omistajan), peruu kutsuja | ✓ | ✓ | – |
| Siirtää omistajuuden | ✓ | – | – |
| **Organisaatio ja asetukset** |  |  |  |
| Nimeää organisaation uudelleen, muokkaa sen kuvausta | ✓ | ✓ | – |
| Muuttaa telemetrian säilytysaikaa, siivota tai poistaa historiaa | ✓ | ✓ | – |
| Poistaa organisaation | ✓ | – | – |
| **Kaikki** |  |  |  |
| Käyttää FleetBotia, luo ja sulkee omia tukitikettejä | ✓ | ✓ | ✓ |
| Muokkaa omaa profiilia (UAVmatrix-tilillä) | ✓ | ✓ | ✓ |

> **Ylläpitäjät voivat hallita muita ylläpitäjiä**
>
> Ylläpitäjä voi kutsua uusia ylläpitäjiä, alentaa toisen ylläpitäjän katselijaksi ja poistaa muita ylläpitäjiä. Anna ylläpitäjän rooli vain henkilöille, joihin luottaisit koko parven suhteen. Omistaja on ainoa jäsen, jota ylläpitäjä ei voi muuttaa.

> **Mitä katselijat näkevät**
>
> Katselijat näkevät samat sivut ilman ohjaimia. Dronen ohjauspaneeli näyttää katselijalle reaaliaikaisen tilan ja lokit, mutta ei lentotilan, tehtävän tai armauksen painikkeita eikä Pääte-välilehteä. Kohdassa **Verkko** katselijat eivät näe VPN:n todennusavainta: *Vain omistajat ja ylläpitäjät näkevät VPN:n todennusavaimen.* Fleet Manager tarkistaa jokaisen komennon myös palvelimella, joten katselija ei voi lähettää komentoa muuta kautta.

## Roolien valinta yrityksen parvelle

| Henkilö | Suositeltu rooli |
| --- | --- |
| Parven tai toiminnan johtaja | Omistaja (yksi henkilö) |
| Lentäjät, teknikot ja henkilö, joka parittaa uudet rungot | Ylläpitäjä |
| Asiakkaat, jotka seuraavat työtään reaaliajassa, johto ja tarkastajat | Katselija |
| Urakoitsijat, jotka tarvitsevat lentää dronejasi | Ylläpitäjä, poistetaan työn päättyessä |

## Ei rooli: pääylläpitäjä

UAVmatrixin henkilökunnalla on erillinen tukirooli kaikissa organisaatioissa. Sitä käytetään tukitehtäviin, kuten [lisäämään ylimääräisiä lisenssisähköposteja](https://docs.uavmatrix.com/fi/fleet-manager/licenses/#licenses-bought-with-another-email) tilille. Se ei kuulu sinun organisaatioosi, eikä sitä voi antaa.

Source: https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/
