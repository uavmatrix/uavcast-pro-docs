# Dronen uudelleenparitus, poisto tai siirto

> Parita drone uudelleen, kun Fleet Manager pyytää sitä, poista se organisaatiostasi, siirrä toiseen organisaatioon tai vaihda sen aputietokone.

Drone kuuluu kerrallaan yhteen organisaatioon. Tämä sivu käsittelee kolmea toimenpidettä, joita teet olemassa olevalle dronelle: parit sen uudelleen, poistat sen ja siirrät muualle.

## Dronen uudelleenparitus

Uudelleenparitus uusii dronen yhteystodistuksen. Drone säilyttää tietonsa Fleet Managerissa: nimi, telemetriahistoria, tallennetut lennot ja striimikytkennät pysyvät ennallaan.

Tarvitset sitä, kun:

- Fleet Manager näyttää dronella merkin **Paritettava uudelleen**, tai sivulla on ilmoitus **Tämä drone on paritettava uudelleen**. Fleet Manager on siirtynyt uudempaan ja tiukempaan todistukseen, ja tällä dronella on yhä vanha.
- Joku on valinnut UAVcast-Prosta **Katkaise yhteys Fleetiin**.

![Dronen sivu, jolla on ilmoitus Tämä drone on paritettava uudelleen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Dronen sivu, jolla on ilmoitus Tämä drone on paritettava uudelleen. Ilmoitus selittää vaiheet Katkaise yhteys Fleetiin ja Yhdistä Fleet Manageriin.*

1. Avaa dronen UAVcast-Pro-käyttöliittymästä **Parven hallinta** ja valitse **Katkaise yhteys Fleetiin**. Vahvista **Katkaistaanko yhteys Fleetiin?**. Jos sivulla näkyy jo **Yhdistä Fleet Manageriin**, ohita tämä vaihe.
2. Valitse **Yhdistä Fleet Manageriin**, niin saat uuden 8-numeroisen koodin.
3. Siirry Fleet Managerissa kohtaan **Parvi → Parita laite**, valitse **sama organisaatio** ja syötä koodi. Seuraa oppaan vaiheita kuten kohdassa [Lisää ensimmäinen drone](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).

Älä poista dronea ensin Fleet Managerista. Poisto tuhoaa sen historian, kun taas uudelleenparitus säilyttää sen.

## Dronen poisto

Käytä tätä, kun drone poistetaan käytöstä, myydään tai siirtyy toiseen organisaatioon. Vain omistajat ja ylläpitäjät.

1. Avaa [dronen sivu](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/) ja valitse **Poista**.
2. Vahvista **Poista drone**.

Jos drone on online-tilassa, Fleet Manager pyytää ensin UAVcast-Prota purkamaan paritukset ja odottaa vastausta enintään 5 sekuntia. Sen jälkeen UAVcast-Pro näyttää taas **Yhdistä Fleet Manageriin** ja poistuu organisaation VPN:stä.

Jos drone on offline-tilassa tai ei vastaa, **UAVcast ei vastaa** kysyy, jatketaanko. **Poista silti** poistaa sen vain Fleet Managerista. Valitse sitten seuraavalla kerralla, kun pääset dronelle, UAVcast-Prosta itse **Katkaise yhteys Fleetiin**. Siihen asti drone luulee yhä olevansa paritettu.

![Poista drone -vahvistusikkuna, jossa varoitetaan, että telemetria ja komentohistoria poistetaan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Poista drone -ikkuna käytöstä poistetulle rungolle. Ikkuna varoittaa, että kaikki telemetriatiedot ja komentohistoria poistetaan pysyvästi.*

### Mitä poisto tuhoaa

| Poistetaan | Säilyy |
| --- | --- |
| Dronen tietue ja sen nimi | Merkinnät kohdassa **Viimeaikaiset tapahtumat** |
| Kaikki tallennettu telemetria ja lentohistoria, tallennetut lennot mukaan lukien | Tallennetut tehtävät (ne kuuluvat organisaatiolle) |
| Komentohistoria ja striimikytkennät | UAVcast-Pro-lisenssi, joka pysyy aktivoituna dronella |
| Dronen VPN-laite |  |

> **Tätä ei voi peruuttaa**
>
> Lentohistoriaa ei voi viedä ulos ennen dronen poistamista. Jos tarvitset tietoja, toista tai tallenna tarvitsemasi lennot ensin [Lentohistoriasta](https://docs.uavmatrix.com/fi/fleet-manager/map/flight-history/).

## Dronen siirto toiseen organisaatioon

Fleet Managerissa ei ole siirtopainiketta yksittäiselle dronelle, koska historia pysyy organisaatiolla, joka sen tallensi. Dronen siirtämiseksi:

1. Poista [drone](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#remove-a-drone) nykyisessä organisaatiossa. Sen historia siellä poistetaan.
2. Varmista, että dronen UAVcast-Pro-lisenssin omistaa uuden organisaation jäsen. Katso [Lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).
3. Parita drone uudessa organisaatiossa [ohjeen mukaan](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).

Jos yrität parittaa dronen, joka kuuluu vielä toiseen organisaatioon, Fleet Manager pysähtyy viestiin **Tämä drone on jo paritettu organisaatioon**. Vain kyseisen organisaation omistaja tai ylläpitäjä voi vapauttaa sen.

Jos haluat luovuttaa **koko parven** historioineen (esimerkiksi kun yritys myydään), pidä organisaatio ja [siirrä omistajuus](https://docs.uavmatrix.com/fi/fleet-manager/team/#transfer-ownership) uudelle omistajalle.

## Aputietokoneen vaihto

Fleet Manager tunnistaa dronen laitetunnuksen perusteella, jonka UAVcast-Pro laskee aputietokoneen prosessorin sarjanumerosta ja käynnistyslevystä (SD-kortti tai SSD). Uusi aputietokone tai uusi SD-kortti tai SSD samaan koneeseen näkyy **uutena** dronena. UAVcast-Pron uudelleenasentaminen samalle piirilevylle ja levylle säilyttää saman laitetunnuksen.

1. Poista vanha drone Fleet Managerissa (tai säilytä se, kunnes et enää tarvitse sen historiaa).
2. Asenna UAVcast-Pro uudelle tietokoneelle ja aktivoi lisenssi. Katso [Lisenssin aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
3. Parita se uutena dronena ja luo striimikytkennät uudelleen.

Source: https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/
