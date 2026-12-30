# Liitännäiset

> Mikä MavCraft GCS:n liitännäinen on ja miten sitä käytetään: asennus rekisteristä, tunnisteet virallinen, yhteisö, tarkistettu ja vahvistamaton, mitä liitännäinen lisää (teemat, HUD-asettelut, karttatasot, tarkistuslistat, Lua-skriptit, komennot, korvatut näkymät, laiteajurit), merkki Lentää dronea ja Lentooikeus, täyden pääsyn liitännäiset, turvapalkki, allekirjoitus ja turvallinen käynnistys.

Liitännäiset lisäävät MavCraft GCS:ään mittareita, teemoja, karttadataa, komentoja, laiteajureita ja muita ominaisuuksia muuttamatta itse sovellusta. Asennat ne sivulta **Liitännäiset**. UAVmatrixin omat liitännäiset, kuten **Agent MCP** (katso [Agentinhallinta (MCP)](https://docs.uavmatrix.com/fi/mavcraft/plugins/agent-control/)), on listattu osiossa **UAVmatrixilta**.

## Liitännäisten tyypit

Liitännäisen sivu kertoo, minkä tyypin se on.

| Tyyppi | Mitä se on | Mitä suoritetaan |
| --- | --- | --- |
| **Pelkkä data** (paketti) | Väriteemoja, HUD-asetteluja, karttatasoja, lentoonlähtötarkistuslistoja ja dronen Lua-skriptejä. | Ei mitään. MavCraft käyttää dataa itsessään. |
| **Mittarit ja sivut** (käyttöliittymäliitännäinen) | Pieni web-sivu: mittareita, komentoja, sivu, joka toimii taustalla, tai sivu, joka korvaa sisäänrakennetun näkymän. | Sen koodi toimii hiekkalaatikossa. Se tavoittaa MavCraftin vain SDK:n kautta. Katso [Hiekkalaatikko](https://docs.uavmatrix.com/fi/mavcraft/plugins/#the-sandbox). |
| **Laiteajuri** | Lukee laitetta, kuten kaikumittaria tai kaasuanturia, yhdellä valitsemallasi portilla ja näyttää sen arvot. | Hiekkalaatikossa MavCraftin sisällä, rajoitetulla suorittimella ja muistilla. Se saa vain oman porttinsa. Vain työpöytä. |
| **Täyden pääsyn ohjelma** | Oma ohjelma tietokoneellasi asioihin, joihin hiekkalaatikko ei yllä, kuten valmistajan kamera- tai radio-ohjelmisto. | Erillinen ohjelma käyttäjätilisi täydellä oikeudella. Katso [Täysi pääsy tähän tietokoneeseen](https://docs.uavmatrix.com/fi/mavcraft/plugins/#full-access-to-this-computer). Vain työpöytä. |

## Asenna liitännäinen

1. Avaa **Liitännäiset** vasemmasta reunasta. Valitse siruilla, näytetäänkö vain **Paketit**, **Tarkistetut** liitännäiset, **Päivitykset** tai liitännäiset, jotka **Toimivat tämän dronen kanssa**.

2. Valitse liitännäinen. Paneeli listaa, mitä se saa tehdä, riskialtein asiat ensin.

3. Napsauta **Asenna**. Valintaikkuna pyytää hyväksymään jokaisen oikeuden, jonka liitännäinen listaa.

   - Yhteisön liitännäiset pyytävät rastittamaan riskiruudun.
   - Liitännäinen, joka voi lentää dronea, pyytää oman rastinsa. Katso [Lentää dronea](https://docs.uavmatrix.com/fi/mavcraft/plugins/#flies-the-drone).
   - Täyden pääsyn liitännäinen pyytää rastittamaan **Ymmärrän, että tämä ohjelma voi tehdä kaiken, mitä käyttäjätilini voi.** jokaisessa asennuksessa ja päivityksessä.

4. Käytä sen lisäämiä asioita sen sivulta. Katso [Mitä se lisää](https://docs.uavmatrix.com/fi/mavcraft/plugins/#what-it-adds).

Asennettuja liitännäisiä hallitset kohdasta **Sovellus › Liitännäiset**. Siellä voit kytkeä liitännäisen päälle tai pois, palauttaa päivityksen, poistaa liitännäisen tai kytkeä **Kaikki liitännäiset pois** kerralla.

Mikään ei asennu tai päivity itsestään. Päivitys, joka lisää oikeuden, kysyy sinulta uudelleen. Päivitykset odottavat, kunnes jokainen drone on disarmattu.

## Mitä se lisää

Liitännäisen sivulla on luettelo **Mitä se lisää**. Jokaisella kohdalla on painike, joka käyttää sitä, joten sinun ei tarvitse etsiä sitä sovelluksesta. Painikkeet toimivat, kun liitännäinen on päällä.

| Kohde | Painike | Mitä tapahtuu |
| --- | --- | --- |
| Mittari | **Lisää Lennä-näkymään** tai **Näytä** | Lisää mittarin Lennä-näkymään tai näyttää siellä jo olevan. |
| Väriteema | **Käytä** | Vaihtaa sovelluksen teemaan. Voit valita sen myös kohdasta **Sovellus › Ulkoasu › Liitännäisen teema**. |
| HUD-asettelu | **Käytä HUDissa** | Korvaa HUD-asettelusi kyseiselle kulkuneuvotyypille. **Palauta** HUD-asettelun muokkaimessa tuo oletus takaisin. |
| Karttataso | **Näytä** tai **Piilota** | Näyttää tason kaikilla kartoilla. Liitännäisten tasot löydät myös kohdasta **Kartta › Liitännäisen tasot**. |
| Tarkistuslista | **Lisää lentoonlähtötarkistukseen** | Lisää kohdat lentoonlähtötarkistuslistaasi. Ne tulevat omiksesi, joten ne säilyvät, vaikka poistat liitännäisen. |
| Lua-skripti | **Asenna droneen** | Kopioi skriptin lentokontrolleriin (vain ArduPilot). Vain kun jokainen drone on disarmattu, ja vahvistuksen jälkeen. |
| Komento | **Suorita** | Suorittaa Ctrl+K-komennon. Katso [Komennot](https://docs.uavmatrix.com/fi/mavcraft/plugins/#commands). |
| Korvaa näkymän | **Käytä Lennon sijaan** (tai toista näkymää) | Katso [Liitännäisen näyttämät näkymät](https://docs.uavmatrix.com/fi/mavcraft/plugins/#views-shown-by-a-plugin). |
| Arvo | (ei mitään) | Arvo laiteajurista. Katso [Laiteajurit](https://docs.uavmatrix.com/fi/mavcraft/plugins/#device-drivers). |

### Teemat

Liitännäisen teema muuttaa värit, ja se voi muuttaa myös fontit, koot ja muodot koko sovelluksessa. Se on voimassa vain, kun sen liitännäinen on päällä. Turvallisessa käynnistyksessä, kun liitännäinen on pois päältä ja **Kaikki liitännäiset pois** on painettu, sovellus palaa tavalliseen ulkoasuunsa.

Kun liitännäisen teema on päällä, ikkunan alareunassa näkyy [turvapalkki](https://docs.uavmatrix.com/fi/mavcraft/plugins/#the-safety-strip).

### Komennot

Liitännäiset voivat lisätä komentoja kolmeen paikkaan:

- **Ctrl+K**, komentopaletti;
- **jokaisen kartan oikean painikkeen valikko**, paikan kanssa, johon napsautit;
- **kulkuneuvon valikko**, kyseisen kulkuneuvon kanssa.

Jokainen komento näkyy liitännäisen nimen kanssa. Komento ei voi tehdä mitään, mitä liitännäinen ei jo voi: jokainen sen kutsu tarkistetaan sen oikeuksia vasten. Jos komento tarvitsee liitännäisen mittaria eikä sitä näy, MavCraft kertoo, että mittari täytyy näyttää ensin.

Jotkin liitännäiset ajavat sivua ilman ikkunaa, kun ne ovat päällä, joten niiden komennot toimivat ilman mittaria. Tämä on oikeus **Toimi taustalla**.

### Ehdotukset

Liitännäinen voi ehdottaa parametrimuutoksia tai lentosuunnitelman. Se ei koskaan kirjoita niitä. Saat kortin, joka kertoo, mitä liitännäinen ehdottaa:

1. Paina **Tarkista**. Muutokset menevät kohtaan **Parametrit**, tai lentosuunnitelma kohtaan **Suunnittele**, tallentamattomina muokkauksina, joissa on liitännäisen nimi.
2. Tarkista ne. Muuta tai hylkää ne haluamallasi tavalla.
3. Vain sinun **Kirjoita** lähettää mitään dronelle.

Paina **Hylkää**, jos haluat hylätä ehdotuksen.

### Liitännäisen näyttämät näkymät

Liitännäinen, jolla on oikeus **Korvaa sisäänrakennetut näkymät**, voi näyttää oman sivunsa Lennon, Suunnittele, Setup, Parametrit tai Työkalut -näkymän sijaan. Mitään ei muuteta, ennen kuin painat liitännäisen sivulla **Käytä Lennon sijaan** (tai näkymää, jonka se nimeää).

Näkymän yläreunassa on silloin palkki, jossa lukee **Näyttää** ja liitännäisen nimi, sekä painike **Käytä sisäänrakennettua näkymää**. Yhdellä napsautuksella pääset takaisin, ja MavCraft muistaa valintasi kyseiselle näkymälle. [Turvapalkki](https://docs.uavmatrix.com/fi/mavcraft/plugins/#the-safety-strip) pysyy alareunassa. Mitään ei korvata turvallisessa käynnistyksessä tai kun liitännäinen on pois päältä.

### Laiteajurit

Ajuri lukee laitetta tämän tietokoneen sarjaportista, UDP-soketista tai TCP-yhteydestä. Liitännäisen sivulla kohdassa **Laiteportti**:

1. Valitse portti (ja nopeus sarjaportille) tai kirjoita laitteen osoite.
2. Paina **Käynnistä**.

Sivulla näkyy, onko ajuri käynnissä, kuinka monta arvoa sekunnissa se lukee, sen arvot ja viimeisin virhe. Numeroarvot näkyvät myös kohdassa **Tila** kohdan **Laajennusten arvot** alla, mittarien arvovalitsimessa (Pikaarvot, mittarit ja palkit) sekä varoitussäännöissä nimettynä esimerkiksi “Distance (Line sensor)”.

Ajuri ei voi ottaa sarjaporttia, jota dronen yhteys käyttää. Jos se epäonnistuu, se yrittää uudelleen kolme kertaa ja pysyy sen jälkeen pysähtyneenä, kunnes painat **Käynnistä**. Ajurit toimivat vain työpöytätietokoneilla.

## Tunnisteet

Jokaisella liitännäisellä on yksi näistä tunnisteista.

| Tunniste | Merkitys |
| --- | --- |
| **Virallinen** | Tehnyt UAVmatrix. |
| **Yhteisö** | Tehnyt joku muu ja listattu rekisteriin vetopyynnöllä. UAVmatrix ei ole testannut sitä täysin. Sen asennusohjelma pyytää rastittamaan riskiruudun. Testaa se ensin simulaattorissa. |
| **Tarkistettu** | Yhteisön liitännäinen, jonka nykyisen version ylläpitäjä on lukenut. Se ei ole lupaus, että sen kanssa on turvallista lentää. |
| **Vahvistamaton** | Ladattu kansiosta tietokoneellasi, ei rekisteristä. Katso [Vahvistamattomat liitännäiset](https://docs.uavmatrix.com/fi/mavcraft/plugins/#unverified-plugins). |

Kaksi punaista tunnistetta kertoo, mitä liitännäinen voi tehdä:

- **Lentää dronea**: se voi lähettää lentokomentoja. Katso [Lentää dronea](https://docs.uavmatrix.com/fi/mavcraft/plugins/#flies-the-drone).
- **Täysi pääsy tähän tietokoneeseen**: se ajaa omaa ohjelmaansa. Katso [Täysi pääsy tähän tietokoneeseen](https://docs.uavmatrix.com/fi/mavcraft/plugins/#full-access-to-this-computer).

## Oikeudet

Asennusvalintaikkuna listaa jokaisen oikeuden ennen kuin hyväksyt. Päivitys, joka lisää oikeuden, kysyy uudelleen.

| Oikeus | Valintaikkunassa | Mitä se antaa liitännäiselle | Riski |
| --- | --- | --- | --- |
| `telemetry.read` | Lue telemetria | Lukea dronesi sijainnin, korkeuden, nopeuden, akun ja lentotilan sekä käynnissä olevien ajureiden arvot. | Matala |
| `gadget` | Lisää mittareita | Lisätä mittareita Lennä-näkymään ja tallentaa niiden asetukset asettelusi mukana. | Matala |
| `notify` | Näytä viestejä | Näyttää lyhyitä ponnahdusikkunoita sen nimellä, enintään 6 minuutissa. | Matala |
| `storage` | Säilytä omat asetukset | Säilyttää pientä tallennustilaa tällä tietokoneella, enintään 256 KB. | Matala |
| `net` | Yhdistä internetiin | Hakee https-osoitteita, vain niistä isännistä, jotka se listaa. Paketti käyttää tätä karttalaattoihin. | Keskitaso |
| `service` | Aja taustalla | Ajaa sivua ilman ikkunaa, kun liitännäinen on päällä. | Keskitaso |
| `params.propose` | Ehdota parametrimuutoksia | Lukea dronen parametrit ja ehdottaa uusia arvoja. Mitään ei kirjoiteta, ennen kuin painat Kirjoita. | Keskitaso |
| `mission.propose` | Ehdota lentosuunnitelmia | Lukea suunnitelman ja ehdottaa lentosuunnitelmaa. Mitään ei lähetetä, ennen kuin painat Kirjoita. | Keskitaso |
| `ui.replace` | Korvaa sisäänrakennetut näkymät | Näyttää oman sivunsa sisäänrakennetun näkymän sijaan, vain kun olet ottanut sen käyttöön. | Keskitaso |
| `local.server` | Kuuntele tätä tietokonetta | Kuuntelee osoitetta 127.0.0.1, vain tällä tietokoneella oleville ohjelmille. Agent MCP käyttää tätä. | Keskitaso |
| `device.port` | Käytä laiteporttia | Lukea ja kirjoittaa vain yhtä porttia, jonka valitset sivulla. Ei dronia, tiedostoja tai internetiä. Vain ajurit. | Korkea |
| `vehicle.scripts` | Aseta Lua-skriptejä dronelle | Tarjota Lua-skriptejä, jotka voit asentaa lentokontrolleriin, vain kun painat Asenna ja jokainen drone on disarmattu. | Korkea |
| `flight.command` | Lennä dronea | Lähettää lentokomentoja komentoportin kautta, vain sallimillesi drooneille. Näkyy punaisena merkkinä **Lentää dronea**. | Korkea |
| `system.full` | Täysi pääsy tähän tietokoneeseen | Ajaa omaa ohjelmaansa käyttäjätilisi oikeuksin. MavCraft ei voi rajoittaa sen toimintaa. | Täysi (korkeampi kuin korkea) |

Raakoille MAVLink-viesteille, armaukselle komentoportin ulkopuolella, parametrien kirjoittamiselle ilman sinua, yhteyksille tai tiedostoille ei ole oikeutta. Ajurin portti on se, jonka valitset itse, ei koskaan dronen yhteys.

## Lentää dronea

Liitännäisellä, jolla on oikeus `flight.command`, on punainen merkki **Lentää dronea** listauksessaan, asennusvalintaikkunassa ja liitännäislistassa. Sen asennusvalintaikkuna pyytää ylimääräisen rastin.

- **Vain komentoportin kautta.** Liitännäinen lähettää tyypitettyjä pyyntöjä, kuten nousu, mene pisteeseen, kiertäminen, paluu tai laskeutuminen. MavCraft tarkistaa jokaisen pyynnön dronen tyyppiä, tilaa ja rajojasi vasten, ja sen valvoja seuraa tehtävää. Liitännäinen ei koskaan lähetä komentoja suoraan dronelle.
- **Mitään ei lennetä, ennen kuin sallit.** Asentaminen ei myönnä mitään. Valitse liitännäisen sivulla kohdassa **Lentooikeus** jokaiselle dronelle: **Ei (vain näkee)**, **Kysy jokaisesta tehtävästä** (jokainen tehtävä odottaa, että hyväksyt sen yläpalkissa) tai **Kysymättä**. Valitse myös **Tämä istunto** tai **Aina**.
- **Pysäytä milloin tahansa.** **Peru** (dronekohtaisesti tai **Peru kaikki**) pysäyttää liitännäisen tehtävät heti, ja dronet pysyvät paikallaan. **Pysäytä** yläpalkissa tai turvapalkissa tekee saman. Liitännäisen pois kytkeminen, poistaminen, päivittäminen ja **Kaikki liitännäiset pois** pysäyttävät myös sen tehtävät.
- **Sinulla on aina viimeinen sana.** Jos vaihdat tilan, liikutat ohjaussauvoja tai painat Return-näppäintä, tehtävä päästää kyseisestä dronesta heti irti.
- **Vain simulaattorit.** Tässä versiossa jokainen oikea drone hylätään, mitä tahansa sallitkin. Vahvistamaton liitännäinen saa lentää vain simulaattoreita.

Rajat, joita liitännäisen on noudatettava, kuten korkein korkeus ja pisin etäisyys, ovat kohdassa **Sovellus › Liitännäiset › Rajat lentäville liitännäisille**. Ne koskevat jokaista lentävää liitännäistä, myös Agent MCP:tä. Jokainen pyyntö, hylkäys ja komento kirjoitetaan tiedostoon `plugin-flight-audit.jsonl` lokikansioon.

Agent MCP:n osalta katso [Agentinhallinta (MCP)](https://docs.uavmatrix.com/fi/mavcraft/plugins/agent-control/).

## Täysi pääsy tähän tietokoneeseen

Täyden pääsyn liitännäinen ajaa omaa ohjelmaansa tietokoneellasi käyttäjätilisi oikeuksin. Se voi lukea, muuttaa ja lähettää tiedostojasi, käyttää verkkoa ja laitteita sekä tehdä mitä tahansa, mitä sinä voit tehdä. MavCraft ei voi hiekkalaatikoida sitä. Siksi:

- sillä on suurin punainen tunniste **Täysi pääsy tähän tietokoneeseen** kortissaan, sivullaan ja kohdassa **Sovellus › Liitännäiset**;
- asennusvalintaikkuna pyytää rastittamaan **Ymmärrän, että tämä ohjelma voi tehdä kaiken, mitä käyttäjätilini voi.**, jokaisessa asennuksessa ja jokaisessa päivityksessä;
- rekisterissä sen täytyy olla **avointa lähdekoodia**, rekisteri rakentaa sen ohjelman **lähdekoodista**, ja **jokaisen version lukee ylläpitäjä**. MavCraft ei asenna versiota, jota ei ole tarkistettu;
- MavCraft tarkistaa ennen jokaista käynnistystä, että ohjelma on se, jonka rekisteri allekirjoitti. Jos sitä on muutettu, se ei käynnisty.

Sen lentokomennot kulkevat silti vain komentoportin kautta, sallimillesi drooneille.

Liitännäisen sivulla kohdassa **Ohjelma** näet, onko se käynnissä, kuinka monta kertaa se on käynnistynyt uudelleen kaatumisen jälkeen, ja sen lokin. **Pysäytä** pitää sen pysähtyneenä, kunnes painat **Käynnistä**. Jos se kaatuu kolme kertaa peräkkäin, se pysyy pysähtyneenä, kunnes painat **Käynnistä**.

Se ei koskaan käy turvallisessa käynnistyksessä. **Kaikki liitännäiset pois**, sen pois kytkeminen, poistaminen, päivittäminen tai palauttaminen, rekisterin esto ja MavCraftin sulkeminen pysäyttävät sen ja kaiken, mitä se on käynnistänyt. Täyden pääsyn liitännäiset toimivat vain työpöytätietokoneilla.

Asenna sellainen vain, jos luotat sen tekijään ja tarvitset sen toimintoja.

## Turvapalkki

Kun liitännäisen teema on päällä, liitännäinen näyttää näkymän tai lentää, MavCraft pitää ohuen palkin ikkunan alareunassa. Mikään liitännäinen ei voi peittää tai muuttaa sitä. Se näyttää:

- kuinka monta dronea on armattu;
- uusimman kriittisen hälytyksen tai failsafen;
- mikä liitännäinen lentää, ja **Pysäytä**-painikkeen;
- **Käytä sisäänrakennettua näkymää**, kun liitännäinen näyttää näkymän;
- **Kaikki liitännäiset pois**, joka pyytää vahvistuksen itse palkissa.

## Allekirjoitus ja tarkistukset

Rekisterin liitännäiset tarkistetaan ennen asennusta.

- **Allekirjoitettu luettelo.** Rekisteri julkaisee liitännäisluettelonsa (`index.json`) Ed25519-allekirjoituksella. MavCraft sisältää rekisterin julkiset avaimet. Luetteloa, jota mikään näistä avaimista ei vahvista, ei hyväksytä, eikä myöskään välimuistissa olevaa kopiota.
- **Paketin tarkistus.** Ladatun paketin täytyy vastata allekirjoitetussa luettelossa nimettyä kokoa ja SHA-256-tiivistettä. Jos ei vastaa, MavCraft ei pura sitä.
- **Tiedostojen tarkistus.** Allekirjoitettu luettelo sisältää myös jokaisen paketin tiedoston SHA-256:n. Purkamisen jälkeen mitään ei saa puuttua, muuttua tai olla ylimääräistä. Täyden pääsyn liitännäistä ei voi asentaa ilman tätä luetteloa.
- **Manifestin tarkistus.** Paketin `plugin.toml`-tiedoston täytyy vastata allekirjoitettua merkintää tarkasti, myös oikeuksiensa, isäntiensä, joihin se saa yhdistää, ja mittareidensa osalta.
- **Turvallinen purku.** Tiedostot puretaan uuteen kansioon. Polut, jotka johtaisivat kansion ulkopuolelle, sekä linkit hylätään.
- **Estolista.** Rekisteri voi estää liitännäisen. MavCraft kytkee sen silloin pois päältä: lentävä liitännäinen pysäytetään heti, muut seuraavassa disarmauksessa. Estettyä liitännäistä ei voi kytkeä uudelleen päälle.

Kansiosta ladatut liitännäiset eivät ole rekisterin allekirjoittamia, joten ne ovat aina **Vahvistamattomia**.

## Vahvistamattomat liitännäiset

Kansiosta tietokoneellasi ladattu liitännäinen toimii vain simulaattorin, demon tai lokin toiston kanssa. Jotta se toimisi oikeilla drooneilla, kytke päälle **Vahvistamattomat liitännäiset oikeilla dronilla** kohdassa **Sovellus › Liitännäiset**. Kytke se taas pois, kun et enää tarvitse sitä.

Kaksi asiaa ei muutu tuolla kytkimellä:

- Vahvistamaton liitännäinen saa lentää vain simulaattoreita.
- Vahvistamattoman täyden pääsyn liitännäisen ohjelma käynnistyy vain, kun kytket päälle **Aja vahvistamattomia täyden pääsyn liitännäisiä** kohdassa **Sovellus › Liitännäiset**, eikä koskaan, kun oikea drone on yhdistettynä. Tuo kytkin on liitännäisten kehittäjille.

## Hiekkalaatikko

Liitännäisen koodi ei aja MavCraftin päänäkymässä.

- UI-liitännäisen sivu näytetään hiekkalaatikoidussa kehyksessä. Sillä ei ole evästeitä, paikallista tallennustilaa, pääsyä sovelluksen sisäiseen toimintaan eikä pääsyä MavCraft-ikkunaan.
- Se voi ladata vain omat tiedostonsa. Se ei voi avata verkkoyhteyksiä tai kehyksiä itse.
- Jokainen kutsu MavCraftiin kulkee välittäjän kautta, joka tarkistaa sen sallimiasi oikeuksia vasten. Pois päältä oleva liitännäinen ei saa mitään.
- Verkkoyhteys kulkee vain MavCraftin kautta, vain liitännäisen listaamiin isäntiin, https-yhteydellä.
- Laiteajuri ajaa tulkkia MavCraftin sisällä, ja sen suorittimen ja muistin käyttöä on rajoitettu. Se saa vain oman porttinsa.

## Turvallinen käynnistys

Jos haluat käynnistää MavCraftin ilman liitännäisiä, käynnistä se valinnalla `--no-plugins`. Voit myös painaa **Sovellus › Liitännäiset › Kaikki liitännäiset pois** MavCraftin ollessa käynnissä. Mitään ei käynnistetä, ennen kuin kytket liitännäiset takaisin päälle: ei mittareita, teemoja, korvattuja näkymiä, ajureita, ohjelmia eikä lentotehtäviä. Liitännäiset-sivu näyttää ilmoituksen, kun MavCraft on käynnistetty turvallisessa tilassa.

## Hyviä tapoja

- Asenna vain tarvitsemasi, ja lue oikeudet ennen kuin hyväksyt.
- Valitse paketti tai tarkistettu liitännäinen, kun on valinta.
- Testaa yhteisön tai vahvistamaton liitännäinen ensin simulaattorissa tai demossa.
- Pidä **Vahvistamattomat liitännäiset oikeilla dronilla** ja **Aja vahvistamattomia täyden pääsyn liitännäisiä** pois päältä, ellei sinulla ole syytä kytkeä niitä päälle.
- Ilmoita haitallisesta liitännäisestä [liitännäisrekisterille](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Esimerkkiliitännäiset

[Liitännäisrekisterissä](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) on esimerkki jokaisesta tyypistä. Lataa yksi valitsemalla **Liitännäiset › Lataa kansiosta…** nähdäksesi, mitä se tekee.

| Esimerkki | Näyttää |
| --- | --- |
| Rain watch | Mittari sadeennusteella ja varoituksella. Katso [Rain watch](https://docs.uavmatrix.com/fi/mavcraft/plugins/rain-watch/). |
| Field pack | Teema, HUD-asettelu, karttatasot, tarkistuslista ja Lua-skripti. |
| Quick commands | Komentoja Ctrl+K:ssa sekä kartan ja kulkuneuvon valikoissa, parametri- ja lentosuunnitelmaehdotuksilla. |
| Simple cockpit | Iso numeronäyttöinen ohjaamo, jota voit käyttää Lennon sijaan. |
| Orbit here | Lentävä liitännäinen: kiertää simulaattoria sen omassa paikassa. |
| Line sensor | Laiteajuri sarjaportin etäisyysanturille. |
| Hello (full access) | Täyden pääsyn ohjelma, joka näyttää ponnahdusikkunan, kun drone nousee yli 10 metriin. |

## Tämän osion sivut

- [Agentinhallinta (MCP)](https://docs.uavmatrix.com/fi/mavcraft/plugins/agent-control/): Agent MCP -liitännäinen, jonka avulla tekoälyagentit voivat lentää simulaattoreita.
- [Rain watch](https://docs.uavmatrix.com/fi/mavcraft/plugins/rain-watch/): virallinen esimerkkiliitännäinen.
- [Rakenna liitännäinen](https://docs.uavmatrix.com/fi/mavcraft/plugins/developers/): miten kirjoitat liitännäisen kutakin tyyppiä, testaat sen ja listaat sen rekisteriin.

Source: https://docs.uavmatrix.com/fi/mavcraft/plugins/
