# UAVcast-Pron lisenssi ei aktivoidu

> Korjaa virheet Virheellinen lisenssiavain, Aktivointien enimmäismäärä on täynnä ja Lisenssin aktivointi epäonnistui: tarkista avain, internet, vapaat laitepaikat ja vaihdetut laitteet.

Syötät avaimen kohdassa **Sovellus → Lisenssien hallinta**, painat **Vahvista** ja saat virheen kohdan **Lisenssi aktivoitiin onnistuneesti** sijasta. Ennen kuin laitteella on aktiivinen lisenssi, jokainen sivu palauttaa sinut kohtaan **Sovellus**.

> Dronen aktivointiin tarvitset UAVcast-Pro-lisenssin. Osta se UAVmatrix-kaupasta.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

![Sovellus-sivun Lisenssien hallinta -kortti, jossa on lisenssiavaimen kenttä, Lisenssin tiedot ja Aktivoidut laitteet -taulukko](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Sovellus → Lisenssien hallinta aktivoidulla laitteella: Lisenssin tiedot ja Aktivoidut laitteet -taulukko, jossa tämä laite on merkitty nykyiseksi.*

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Virheellinen lisenssiavain tai Virheellinen lisenssiavaimen muoto | Kirjoitusvirhe, ylimääräisiä välilyöntejä tai avain toiselle tuotteelle | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/#check-1) |
| Aktivointien enimmäismäärä on täynnä | Kaikki avaimen laitepaikat ovat käytössä | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/#check-2) |
| Toimi ennen, mutta pyytää uudelleen uuden SD-kortin tai uuden kortin jälkeen | Laite lasketaan uudeksi laitteeksi | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/#check-3) |
| Lisenssin aktivointi epäonnistui tai ei tapahdu mitään | Ei internetiä tai väärä kellonaika laitteella | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/#check-4) |
| Lisenssipalveluun ei saada yhteyttä | UAVcast-Pron taustapalvelu ei ole käynnissä | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/#check-5) |
| Lisenssin tila: Vanhentunut | Määräaikainen lisenssi loppui | [Tarkistus 6](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/#check-6) |

## Tarkistus 1: Itse avain

1. Kopioi avain tilausviestistäsi tai tililtäsi osoitteessa [uavmatrix.com](https://uavmatrix.com/) ja liitä se kenttään **Lisenssiavain**. Avaimen kirjoittaminen käsin on yleisin virheen lähde.
2. Varmista, ettei avaimen edessä tai perässä ole välilyöntejä.
3. Paina **Vahvista**.

## Tarkistus 2: Vapauta laitepaikka

Jokainen lisenssi sallii tietyn määrän laitteita (**Sallitut laitteet**). Kun **Jäljellä olevat laitteet** on 0, aktivointi epäonnistuu viestillä **Aktivointien enimmäismäärä on täynnä. Poista ensin toinen laite käytöstä tai päivitä lisenssisi.**

1. Avaa millä tahansa laitteella, jolla lisenssi on aktiivinen, kohta **Sovellus → Lisenssien hallinta → Aktivoidut laitteet**.
2. Etsi laite, jota et enää käytä, ja paina **Poista rekisteröinti**. Paikka vapautuu heti.
3. Aktivoi uusi laite.

Jos et pääse yhteenkään aktivoituun laitteeseen, ota yhteyttä osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** ja kerro lisenssiavain, niin he voivat vapauttaa paikan. Lisää paikkoja ostamalla lisälaitteita lisenssillesi osoitteessa [uavmatrix.com](https://uavmatrix.com/).

## Tarkistus 3: Vaihdoit SD-kortin tai kortin

Lisenssi on sidottu laitteistoon, tallennuslaite mukaan lukien. Uusi SD-kortti, uusi SSD-levy tai uusi kortti lasketaan uudeksi laitteeksi, ja se vie uuden paikan. Poista vanha merkintä kohdassa **Aktivoidut laitteet** joko ennen siirtoa tai sen jälkeen, kuten tarkistuksessa 2. **Lisenssi on jo aktivoitu tällä laitteella** ei ole virhe: avain oli jo aktiivinen tässä laitteessa.

## Tarkistus 4: Internet ja kellonaika

Aktivointi ottaa yhteyden UAVmatrixin lisenssipalvelimeen HTTPS:n kautta (portti 443), joten laitteella on oltava toimiva internet juuri silloin.

1. Aja laitteella `curl -I https://uavmatrix.com`. Sinun pitäisi saada HTTP-vastaus eikä aikakatkaisua.
2. Jos käytät matkapuhelinmodeemia, tarkista että siinä on oikeasti internet: [Modeemi yhdistetty, mutta ei internetiä](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/).
3. Tarkista päivämäärä komennolla `date`. Laite, jonka kello on väärin, ei voi avata HTTPS-yhteyksiä. Kortit ilman reaaliaikakelloa asettavat ajan internetistä käynnistyksen jälkeen, joten odota minuutti käynnistyksen jälkeen ja yritä uudelleen.

## Tarkistus 5: Lisenssipalveluun ei saada yhteyttä

Tämä viesti tarkoittaa, että verkkokäyttöliittymä ei tavoita UAVcast-Pron omaa taustapalvelua, ei internetiä. Käynnistä se uudelleen ja yritä uudestaan:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Jos se ei pysy tilassa **active (running)**, [kerää lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **Lisenssien hallinta**.

## Tarkistus 6: Vanhentunut lisenssi

Lisenssin tiedoissa näkyvät **Lisenssin tila:** ja **Vanhenemispäivä:**. Vanhentunut lisenssi täytyy uusia osoitteessa [uavmatrix.com](https://uavmatrix.com/).

> **64-bittinen käyttöjärjestelmä**
>
> UAVcast-Pro v6 toimii vain 64-bittisellä käyttöjärjestelmällä. Jos olet päässyt tänne asti, käyttöjärjestelmä on kunnossa. 32-bittisellä käyttöjärjestelmällä asennusohjelma pysähtyy jo viestiin *No installation candidate*.

## Vieläkö epäonnistuu?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **Lisenssien hallinta**. Ne sisältävät lisenssipalvelimen vastauskoodin, esimerkiksi `code 550`, kun vapaita paikkoja ei ole. Lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** yhdessä avaimesi ensimmäisten ja viimeisten neljän merkin kanssa.

Käytätkö Fleet Manageria? Lisenssi, joka aktivoituu hyvin, voidaan silti hylätä paritettaessa. Katso [Parituskoodi virheellinen tai vanhentunut](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/).

Aiheeseen liittyvää: [Aktivoi lisenssi](https://docs.uavmatrix.com/fi/get-started/license-activation/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/
