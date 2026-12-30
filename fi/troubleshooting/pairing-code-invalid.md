# Parituskoodi virheellinen tai vanhentunut

> Korjaa virheet Virheellinen parituskoodi, Tämä parituskoodi on vanhentunut ja Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle, kun UAV parita Fleet Manageriin.

Syötit UAVcast-Pron koodin Fleet Managerin **Parita laite** -ohjatussa toiminnossa, ja Fleet Manager hylkäsi sen.

Paritus toimii tähän suuntaan: **UAVcast-Pro näyttää koodin, ja sinä kirjoitat sen Fleet Manageriin**. Koodissa on 8 numeroa, ja se on voimassa 5 minuuttia.

![Fleet Managerin Parita laite -ohjattu toiminto, jossa virheilmoitus: Tämä parituskoodi on vanhentunut](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager hylkää koodin: virhe näkyy ilmoituksena Syötä parituskoodi -vaiheessa, tässä Tämä parituskoodi on vanhentunut.*

| Virhe Fleet Managerissa | Syy | Korjaus |
| --- | --- | --- |
| **Parituskoodissa on oltava 8 numeroa** / **Syötä kelvollinen 8-numeroinen koodi** | Liian vähän numeroita tai kirjaimia | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-1) |
| **Virheellinen parituskoodi** | Kirjoitusvirhe tai koodia ei ole koskaan ollut | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-1) |
| **Tämä parituskoodi on vanhentunut** | Yli 5 minuuttia on kulunut | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-2) |
| **Tämä parituskoodi on jo käytetty** | Koodi on käytetty kerran | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-2) |
| **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle** | Dronen lisenssi kuuluu tilille organisaation ulkopuolella | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-3) |
| **Virheellinen lisenssiavain** / **Lisenssi on vanhentunut** / **Lisenssin maksu on hyvitetty** | Dronen lisenssi ei ole kaupassa voimassa | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-4) |
| **Tämä drone on jo paritettu organisaatioon** | Paritettu toiseen organisaatioon | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/#check-5) |
| **Liian monta yritystä. Odota minuutti ja yritä uudelleen.** | Yrityksiä on rajoitettu toistuvien yritysten jälkeen | Odota minuutti |

## Tarkistus 1: Kirjoita nykyinen koodi

1. Avaa UAVcast-Pron **Laivastonhallinta** ja paina **Yhdistä Fleet Manageriin**.
2. Kopioi 8 numeroa, jotka näkyvät kohdassa **Paritukoodi**.
3. Siirry Fleet Managerissa kohtaan **Parvi → Parita laite**, valitse organisaatio ja syötä koodi kohtaan **Syötä parituskoodi**.

## Tarkistus 2: Hanki uusi koodi

Koodi on voimassa 5 minuuttia ja toimii kerran. Kun **Vanhenee** saavuttaa nollan, paina UAVcast-Pron **Yhdistä Fleet Manageriin** uudelleen, niin saat uuden koodin. Jos UAVcast-Pro ei saa koodia lainkaan, se näyttää viestin *Fleet Manageriin ei saada yhteyttä. Tarkista internet-yhteytesi.* Korjaa ensin dronen internet.

## Tarkistus 3: Lisenssi kuuluu organisaation ulkopuoliselle

Fleet Manager hyväksyy dronen vain, jos sen UAVcast-Pro-lisenssin on ostanut jäsen organisaatiosta, johon paritat. Vastaavuus tehdään sen kaupan tilin sähköpostiosoitteen perusteella, jonka nimissä lisenssi on.

Korjaa tilanne jollakin näistä tavoista:

- Kutsu lisenssin ostanut tili organisaatioon (**Tiimi**) ja parita uudelleen.
- Parita organisaatioon, jossa lisenssin omistaja on jäsenenä.
- Jos lisenssi ostettiin toisella omalla sähköpostiosoitteellasi, pyydä osoitetta **[support@uavmatrix.com](mailto:support@uavmatrix.com)** lisäämään tuo osoite Fleet Manager -käyttäjällesi lisenssin sähköpostiosoitteeksi.

Katso [Lisenssit Fleet Managerissa](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).

## Tarkistus 4: Lisenssi ei ole voimassa

Avaa dronella **Sovellus → Lisenssien hallinta** ja tarkista **Lisenssin tila**. Vanhentunut tai hyvitetty lisenssi täytyy uusia osoitteessa [uavmatrix.com](https://uavmatrix.com/). Jos laitteella ei ole aktiivista lisenssiä, UAVcast-Pro ei voi pyytää koodia (*Ei voimassa olevaa lisenssiä. Aktivoi lisenssi ensin.*): katso [Lisenssi ei aktivoidu](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/).

## Tarkistus 5: Jo paritettu muualle

UAV kuuluu yhteen organisaatioon. Siirtääksesi sen poista se ensin vanhasta organisaatiosta. Uudelleen paritus samaan organisaatioon on sallittu ja säilyttää UAV:n historian. Katso [Poista tai siirrä UAV](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/).

## Vieläkö hylätään?

Lähetä tarkka virheteksti, UAV:n isäntänimi ja organisaation nimi osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Aiheeseen liittyvää: [UAVcast-Pron Fleet-paritus](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/) · [Parita ensimmäinen UAV](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/
