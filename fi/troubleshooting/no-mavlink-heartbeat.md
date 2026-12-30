# Lentokontrollerilta ei tule MAVLink-heartbeatia

> UAVcast-Pro näyttää Ei sydämenlyöntiä tai Odotetaan laitetta? Tarkista USB-kaapeli, TELEM-kytkennät, SERIAL-protokolla ja siirtonopeus, ja käytä Tunnista automaattisesti -toimintoa.

Sivu **Lentokontrolleri → Yhteys** näyttää tilan **Ei sydämenlyöntiä**, **Odotetaan laitetta**, **Tunnistetaan siirtonopeutta** tai **Etsitään**, eikä yleisnäkymän rivi **Lentokontrolleri** muutu koskaan vihreäksi. UAVcast-Pro ei kuule lentokontrolleria vielä.

Sivulla on reaaliaikainen **Yhteyden tarkistus**, joka testaa jokaisen vaiheen kerran sekunnissa ja selittää ensimmäisen löytämänsä ongelman. Lue se ensin: se on yleensä nopeampi kuin tämä sivu.

![Yhteyden tarkistus -kortti, jossa on neljä riviä: lentokontrolleri kytketty, luettava lentokontrollerin data, lentokontrolleri vastaa ja lähettää maa-asemalle](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Yhteyden tarkistus toimivalla yhteydellä: kaikki neljä vaihetta ovat kunnossa. Kun yhteys epäonnistuu, ensimmäinen epäonnistunut vaihe on merkitty ja selitetty.*

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Odotetaan laitetta tai Lentokontrolleri kytketty: Ei havaittu | Ei datakaapelia tai kortti ei saa virtaa | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signaali johdossa, mutta ei luettavaa dataa | Väärä siirtonopeus, RX ja TX vaihdettu tai porttia ei ole asetettu MAVLinkille | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Luettava lentokontrollerin data näyttää korkean % vaurioituneena | Löysä tai pitkä johto, puuttuva maadoitus tai sähköinen häiriö | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Portti näkyy käytössä toisella ohjelmalla | Toinen ohjelma varaa sarjaportin | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Tila on Pois päältä tai Yhteys pysäytetty | Yhteys on kytketty pois päältä | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Tarkistus 1: Näkyykö lentokontrolleri lainkaan?

**USB:n kautta:**

1. Varmista, että lentokontrolleri saa virtaa ja sen USB-kaapeli on kytketty aputietokoneeseen.
2. Kokeile toista kaapelia. Monet USB-kaapelit vain lataavat eivätkä välitä dataa. Jos kortti syttyy mutta **Lentokontrolleri kytketty** näyttää **Ei havaittu**, kaapeli on yleensä syy.
3. Kohdassa **Yhteystyyppi** valitse **USB** ja jätä **Portti** asentoon **Automaattinen**. Automaattinen löytää lentokontrollerin ja seuraa sitä, jos laitenumero vaihtuu.

**TELEM-portin kautta (UART / sarja):**

1. Kohdassa **Yhteystyyppi** valitse **UART / sarja**.
2. Tarkista kytkennät: lentokontrollerin **TX → RX** aputietokoneeseen, **RX → TX** ja **GND → GND**. Puuttuva maadoitusjohto on yleinen syy.
3. Älä koskaan syötä Raspberry Pi:tä TELEM-portista. Syötä se erikseen.

> **Raspberry Pi:n sarjaportti**
>
> Asennusohjelma ottaa Pi:n UART:n käyttöön ja poistaa sarjakonsolin tiedostosta `cmdline.txt`. Pi 3:lla, 4:llä tai Zero 2 W:llä se myös poistaa Bluetoothin käytöstä, jotta koko UART on vapaa. Jos asensit käyttöjärjestelmän uudelleen UAVcast-Pron jälkeen, aja asennusohjelma uudelleen.

## Tarkistus 2: Sovita portin asetukset lentokontrollerissa

TELEM-portissa lentokontrollerin on puhuttava MAVLinkiä sillä nopeudella, jolla UAVcast-Pro kuuntelee. USB-yhteydet eivät käytä siirtonopeutta.

1. Yhdistä lentokontrolleri USB:llä Mission Plannerille tai QGroundControlille.
2. Avaa koko parametriluettelo ja etsi sarjaportti, johon kytkit johdot: `SERIAL1` TELEM1:lle, `SERIAL2` TELEM2:lle.
3. Aseta `SERIALx_PROTOCOL` arvoon `2` (MAVLink2). Kirjoita parametrit ja käynnistä lentokontrolleri uudelleen.
4. Huomaa `SERIALx_BAUD`. UAVcast-Pro:ssa jätä **Siirtonopeus** asentoon **Automaattinen** tai valitse sama arvo.

Asetuksella **Automaattinen** UAVcast-Pro kokeilee nopeuksia 57600, 115200, 921600, 1500000, 460800, 230400 ja 500000 baudia ja muistaa toimivan nopeuden. Haun aikana tila näyttää *Kokeillaan … baudia (n / 7)*.

> **Anna UAVcast-Pron etsiä puolestasi**
>
> Paina **Tunnista automaattisesti**. Se keskeyttää yhteyden, kuuntelee jokaista porttia ja siirtonopeutta ja tallentaa löytämänsä. Tähän voi kulua jopa minuutti. Jos se ilmoittaa **Lentokontrolleria ei löytynyt**, avaa **Näytä kokeillut** nähdäksesi jokaisen testatun portin ja nopeuden.

## Tarkistus 3: Vaurioitunut data

Jos **Luettava lentokontrollerin data** näyttää prosenttiosuuden *vaurioitunut*, tavuja tulee perille, mutta ne ovat vioittuneita. Tämä tarkoittaa yleensä löysää tai pitkää johtoa, puuttuvaa maadoitusjohtoa tai moottoreiden ja virtajohtojen häiriötä.

- Kiinnitä liittimet uudelleen ja lyhennä kaapelia.
- Vie signaalijohdot pois ESC:istä ja akkujohdoista.
- Kokeile pienempää `SERIALx_BAUD`-arvoa, esimerkiksi 57600 tai 115200.

## Tarkistus 4: Portti käytössä

Kohdan **Portti** luettelossa merkitään portit, joita toinen ohjelma pitää hallussaan (*käytössä: …*). Pysäytä se ohjelma, esimerkiksi MAVProxy tai toinen itse käynnistämäsi reititin, tai valitse toinen portti.

## Tarkistus 5: Onko yhteys kytketty päälle?

Sivun yläreunassa **Yhteys käytössä** on oltava päällä. Jos tila on **Yhteys pysäytetty**, paina **Yhdistä**. Asetukset tulevat voimaan heti ilman uudelleenkäynnistystä.

## Vieläkö ei heartbeatia?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **Mavlink-hallinta**. Mukana oleva `diagnostics.txt` luettelee sarjalaitteet, niitä pitävät prosessit sekä ytimen USB- ja virtatapahtumat, ja juuri niitä tuki tarvitsee yhteysongelmissa.

Kun lentokontrolleri näyttää **Yhdistetty**, mutta maa-asema odottaa yhä, siirry kohtaan [Ei telemetriaa maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/).

Aiheeseen liittyvää: [Lentokontrollerin yhteys](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/) · [Laitteistovaatimukset](https://docs.uavmatrix.com/fi/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/
