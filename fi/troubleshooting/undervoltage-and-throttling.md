# Alijännite ja suorittimen rajoitus

> UAVcast-Pro varoittaa Jännite liian matala tai Hidastettu? Mitoita virtalähde Pi:lle, modeemille ja kameralle, korjaa ohuet kaapelit ja jäähdytys sekä estä uudelleenkäynnistykset.

Yleisnäkymän rivi **Virransyöttö** näyttää varoituksen, modeemi pudottaa yhteyden, lentokontrollerin yhteys nollautuu tai Pi käynnistyy uudelleen lennon aikana. Dronessa liian pieni virtalähde aiheuttaa enemmän outoja vikoja kuin mikään ohjelmiston asetus.

![Yleisnäkymän tilakortti, jonka Virransyöttö-rivi on Järjestelmä-osiossa ja lukee Vakaa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Yleisnäkymä → tilakortti. Virransyöttö-rivi on Järjestelmä-osiossa; tässä se lukee Vakaa. Varoitukset korvaavat tekstin alla luetellulla tavalla.*

| Virransyöttö-rivi | Merkitys |
| --- | --- |
| **Vakaa** | Ei alijännitettä eikä rajoitusta käynnistyksen jälkeen |
| **Jännite liian matala – käytä tehokkaampaa virtalähdettä** | Virransyötön jännite on alle sen, mitä Pi tarvitsee juuri nyt |
| **Jännite laski käynnistyksen jälkeen** | Se tapahtui aiemmin, esimerkiksi kun modeemi yhdistyi tai moottorit käynnistyivät |
| **Hidastettu (lämpö tai teho)** | Suoritin toimii hitaammin suojautuakseen kuumuudelta tai matalalta jännitteeltä |

Lukemat tulevat Raspberry Pi:n laiteohjelmistosta, joten ne ovat saatavilla vain Raspberry Pi:llä.

## Tarkistus 1: Mitoita virta kaikelle siihen kytketylle

Pi syöttää virtaa modeemille ja USB-kameralle USB-porttiensa kautta. 4G-modeemi vetää huippuvirtansa yhdistyessään ja heikolla signaalilla.

1. Käytä 5 V BEC:iä tai säädintä, jonka nimellisteho on selvästi suurempi kuin Pi:n, modeemin, kameran ja kaikkien muiden samassa piirissä olevien laitteiden yhteisvirta. Raspberry Pi:n virallisissa teknisissä tiedoissa on lueteltu, mitä kukin malli tarvitsee.
2. Älä koskaan syötä Pi:tä lentokontrollerin TELEM- tai USB-portista.
3. Jos modeemi vetää enemmän kuin Pi välittää, syötä modeemi suoraan säätimestä, virtalähteellisen USB-keskittimen kautta tai USB-kaapelilla, jossa on erillinen virransyöttö.

## Tarkistus 2: Kaapelit ja liittimet

Ohuet tai pitkät kaapelit menettävät jännitettä kuormituksessa. Käytä lyhyitä, paksuja virtajohtoja ja hyvää USB-kaapelia modeemille. Kaapeli, joka sopii puhelimen laturiin, voi silti aiheuttaa alijännitteen huippuvirralla.

## Tarkistus 3: Lämpö

Kohta **Lämpötila** osiossa **Järjestelmän tiedot** näyttää suorittimen lämpötilan. Pi, joka koodaa videota suljetussa rungossa auringossa, kuumenee. Lisää jäähdytyslevy tai pieni tuuletin ja anna kotelolle ilmavirtaus. Pi 5 tarvitsee aktiivisen jäähdytyksen jatkuvaan koodaukseen.

## Tarkistus 4: Tarkista korjauksen jälkeen

**Jännite laski käynnistyksen jälkeen** pysyy näkyvissä seuraavaan käynnistykseen asti. Käynnistä laite uudelleen, aja penkillä tavallinen tehtävä (modeemi yhdistettynä, kamera lähettää videota) ja varmista, että rivi pysyy tilassa **Vakaa**.

## Vieläkö varoituksia?

Lokilataus sisältää virta- ja USB-tapahtumat ytimestä tiedostossa `diagnostics.txt`. [Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kuva virtajohdotuksestasi mukanaan.

Aiheeseen liittyvää: [Laitteistovaatimukset](https://docs.uavmatrix.com/fi/get-started/hardware-requirements/) · [Yleisnäkymä](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/undervoltage-and-throttling/
