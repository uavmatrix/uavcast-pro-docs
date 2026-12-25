# Lisensointi ja aktivointi

> Miten UAVcast-Pro-lisenssi ostetaan, aktivoidaan dronella, laitepaikat tarkistetaan, lisenssi uusitaan ja siirretään uuteen Raspberry Pi:hin tai SD-kortille rekisteröinnin poiston kautta.

UAVcast-Pro tarvitsee aktivoidun lisenssiavaimen jokaiseen droneen. Ostat lisenssin UAVmatrix-kaupasta, liität avaimen dronella kohtaan **Sovellus → Lisenssien hallinta** ja valitset **Vahvista**. Jokaisessa lisenssissä on tietty määrä laitepaikkoja. Dronen aktivointi käyttää yhden paikan, ja rekisteröinnin poisto vapauttaa paikan toiselle dronelle.

> Dronen aktivointiin tarvitset UAVcast-Pro-lisenssin. Osta se UAVmatrix-kaupasta.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

## Osta lisenssi

Lisenssejä myydään osoitteessa [uavmatrix.com/products](https://uavmatrix.com/products/). Jokaiseen lisenssiin kuuluvat päivitykset koko voimassaoloajalle ja [Fleet Manager](https://docs.uavmatrix.com/fi/fleet-manager/), mukaan lukien sen VPN, jolla drone tavoitetaan 4G-yhteyden yli.

| Paketti | Laitepaikat | Voimassa |
| --- | --- | --- |
| Basic | 1 | 1 vuosi |
| Silver | 2 | 1 vuosi |
| Gold | 4 | 2 vuotta |

Kaupan sivulla näkyvät aina ajantasaiset paketit ja hinnat. Ilmaista kokeilulisenssiä ei ole.

Maksun jälkeen saat tilausvahvistussähköpostin, jossa on **lisenssiavain**: viisi neljän merkin ryhmää.

Avain löytyy myös kauppatilisi kohdasta **Lisenssit**, laitepaikkoineen ja vanhenemispäivineen.

> **Lisenssikausi alkaa ensimmäisestä aktivoinnista**
>
> Tänään ostettu ja ensi kuussa aktivoitu lisenssi päättyy yhden kauden kuluttua aktivointipäivästä, ei ostopäivästä.

## Aktivoi lisenssi dronella

Drone tarvitsee internetyhteyden aktivoinnin aikana (Wi-Fi, Ethernet tai modeemi).

1. Avaa UAVcast-Pron verkkokäyttöliittymä. Lisensoimaton laite avautuu aina kohtaan **Sovellus**.
2. Kohdassa **Lisenssien hallinta** liitä avain kenttään **Syötä lisenssiavain**.
3. Valitse **Vahvista**. Näet viestin *Lisenssi aktivoitiin onnistuneesti*, ja sivupalkin loput valinnat avautuvat.

![UAVcast-Pron Lisenssien hallinta, jossa näkyy aktiivinen lisenssi: rekisteröity nimi, sallitut ja jäljellä olevat laitteet, vanhenemispäivä sekä aktivoitujen laitteiden taulukko](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Sovellus → Lisenssien hallinta aktivoinnin jälkeen. Nykyinen laite on merkitty tunnisteella Virta kohdassa Aktivoidut laitteet.*

**Lisenssin tiedot** näyttää:

| Kenttä | Merkitys |
| --- | --- |
| **Rekisteröity nimi** | Kauppatili, johon lisenssi kuuluu. |
| **Lisenssin tila** | **Aktiivinen**, **Ei aktiivinen** tai **Vanhentunut**. |
| **Sallitut laitteet** | Laitepaikat yhteensä. |
| **Jäljellä olevat laitteet** | Vapaat laitepaikat. |
| **Aktivointipäivä** / **Vanhenemispäivä** | Milloin lisenssikausi alkoi ja päättyy. |

**Aktivoidut laitteet** -luettelossa on kaikki tämän lisenssin dronet, joiden **Laitteen nimi**, **Isäntänimi** ja **Aktivointipäivä** näkyvät. Dronen, jolla olet, tunnisteena on **Nykyinen**. Valitse **Muokkaa** antaaksesi laitteelle tunnistettavan nimen.

### Aktivointivirheet

| Viesti | Mitä tehdä |
| --- | --- |
| *Aktivointien enimmäismäärä on saavutettu. Poista ensin toisen laitteen rekisteröinti tai päivitä lisenssi.* | Kaikki paikat ovat käytössä. [Poista laitteen rekisteröinti](https://docs.uavmatrix.com/fi/get-started/license-activation/#unregister-a-device) tai lisää paikkoja. |
| *Virheellinen lisenssiavain* | Tarkista kirjoitusvirheet ja ylimääräiset välilyönnit. Kopioi avain kauppatilistäsi. |
| *Lisenssi on jo aktivoitu tällä laitteella* | Ei tarvetta toimia. Laitteella on jo paikka (esimerkiksi uudelleenasennuksen jälkeen samalla SD-kortilla). |
| *Verkkovirhe! Lisenssin tietoja ei voitu hakea…* | Laitteella ei ole internetyhteyttä. Tarkista kohta **Verkot** ja yritä uudelleen. |

## Näin lisenssi tarkistetaan

- Drone tarkistaa lisenssin UAVmatrix-lisenssipalvelimelta **4 tunnin** välein.
- Jos palvelimeen ei saada yhteyttä, drone säilyttää viimeisimmän tunnetun tilansa. Voit lentää ilman internetyhteyttä lainkaan; mikään ei lukitu, kun yhteyttä ei ole.
- Laite tunnistetaan prosessorin sarjanumeron ja käynnistyslevyn (SD-kortin tai SSD:n) sarjanumeron perusteella. Uudelleenasennus samaan Pi:hin ja samalle kortille säilyttää tunnisteen ja paikan. Uusi SD-kortti tai SSD lasketaan **uudeksi laitteeksi**.
- Dronen lisenssitiedot on salattu tämän tunnisteen avulla. Siksi [tietokantavarmuuskopio](https://docs.uavmatrix.com/fi/uavcast-pro/application-settings/#database), joka palautetaan toiseen laitteistoon, vaatii lisenssin aktivoinnin uudelleen.

## Poista laitteen rekisteröinti

Rekisteröinnin poisto vapauttaa paikan heti. Voit poistaa rekisteröinnin **mistä tahansa** tämän lisenssin laitteesta **mistä tahansa** dronesta, jolla lisenssi on aktiivinen, ei vain siitä, jolla olet.

1. Mene kohtaan **Sovellus → Lisenssien hallinta → Aktivoidut laitteet**.
2. Etsi laite ja valitse **Poista rekisteröinti**. Näet viestin *Laitteen rekisteröinti poistettiin onnistuneesti*.

Jos poistat rekisteröinnin dronesta, jonka kanssa työskentelet, siitä tulee lisensoimaton ja verkkokäyttöliittymä lukittuu sivulle **Sovellus**, kunnes aktivoit avaimen uudelleen.

> **Rekisteröintiä ei voi poistaa kaupasta**
>
> Kauppa näyttää rekisteröidyt laitteet, mutta ei voi poistaa niitä. Poista rekisteröinti UAVcast-Prosta jollakin lisenssin laitteista. Jos kaikki lisenssin laitteet ovat kadonneet tai nollattu, lähetä sähköpostia osoitteeseen [support@uavmatrix.com](mailto:support@uavmatrix.com) ja liitä lisenssiavaimesi.

## Siirrä uuteen laitteistoon

Käytä tätä, kun vaihdat Pi:n, vaihdat SD-kortin tai siirrät testipöydältä ilma-alukseen.

1. **Vanhalla** laitteella mene kohtaan **Sovellus → Lisenssien hallinta** ja valitse sen vierestä **Poista rekisteröinti**. Tee tämä ennen kuin tyhjennät kortin.
2. Asenna UAVcast-Pro uuteen laitteistoon. Katso [Asennus](https://docs.uavmatrix.com/fi/get-started/installation/).
3. Aktivoi sama avain uudella laitteella.

Jos vanha laite on rikki, poista sen rekisteröinti toiselta saman lisenssin dronelta tai ota yhteyttä tukeen.

## Uusi tai päivitä

Avaa kauppatilistäsi lisenssi ja valitse **Päivitysvaihtoehdot**:

- **Pidennä tilausta** lisää yhden kauden. Jos lisenssi on yhä voimassa, uusi kausi lisätään nykyiseen vanhenemispäivään. Jos se on vanhentunut, kausi alkaa uusimispäivästä. Avain pysyy samana.
- **Lisää laitteita** lisää paikkoja lisenssiin. Vanhentunut lisenssi pitää uusia ensin.
- **Päivitä taso** siirtää lisenssin pakettiin, jossa on enemmän paikkoja.

Drone hakee uuden vanhenemispäivän ja paikat seuraavassa tarkistuksessa, 4 tunnin sisällä. Jos haluat päivittää heti, valitse **Lisenssien hallinta** -kohdasta **Vaihda**, syötä sama avain ja valitse **Vahvista**.

## Kun lisenssi vanhenee

> **Vanhentunut lisenssi lukitsee UAVcast-Pron**
>
> Kun lisenssi vanhenee, UAVcast-Pro ei ole enää käytettävissä millään sen dronella. Se ei jatka toimintaa asennetussa versiossa.

Kun lisenssipalvelin ilmoittaa lisenssin vanhentuneeksi, drone merkitsee itsensä lisensoimattomaksi: verkkokäyttöliittymä avaa vain **Sovellus**-sivun, ja telemetria, video, NTRIP ja dynaaminen DNS pysähtyvät seuraavassa palvelun uudelleenkäynnistyksessä. Uusi lisenssi ennen vanhenemispäivää katkoksen välttämiseksi, ja vahvista avain uudelleen dronella (tai odota seuraavaa tarkistusta, 4 tunnin sisällä), jotta se avautuu.

## Lisenssit ja Fleet Manager

Fleet Manager kuuluu UAVcast-Pro-lisenssiisi ja käyttää samaa lisenssiä. Drone voidaan parita organisaatioon vain, jos sen lisenssi kuuluu jonkin organisaation jäsenelle. Jos ostit lisenssin eri sähköpostiosoitteella kuin millä kirjaudut Fleet Manageriin, lisää tämä sähköpostiosoite Fleet Managerissa (katso [Lisenssit Fleet Managerissa](https://docs.uavmatrix.com/fi/fleet-manager/licenses/)). Katso [Parita drone Fleet Manageriin](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/).

Aktivointiongelmat: katso [Lisenssin aktivointi epäonnistui](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/fi/get-started/license-activation/
