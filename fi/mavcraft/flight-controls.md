# Lennonohjaimet

> Käytä MavCraft GCS:n Lennä-näkymän Lennonohjaimet-mittaria: keskeytä tai jatka kulkuneuvoa, muuta korkeutta tai nopeutta, keskeytä lasku ja jatka pysähtynyttä tehtävää.

MavCraft GCS on alfavaiheessa. Odota virheitä ja testaa lennonaikaiset komennot huolellisesti, ennen kuin luotat niihin.

**Lennonohjaimet**-mittari on pieni rivi lennonaikaisia painikkeita Lennä-näkymässä. Se toimii [Parvi](https://docs.uavmatrix.com/fi/mavcraft/fleet/)-paneelissa valituille kulkuneuvoille tai aktiiviselle kulkuneuvolle, kun mitään ei ole valittu.

## Lennonohjaimet-mittari

![Lennonohjaimet-rivi: oranssi Tauko-painike, korkeuspainike, jossa on 42 m ja ylös-alas-nuoli, sekä nopeuspainike, jossa on 6,5 m/s ja mittari. Rivin tausta on tumma ja pyöristetty](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Rivi on mittari Lennä-näkymässä. Se sijaitsee oikeassa yläkulmassa, juuri **+ Mittari** -painikkeen vasemmalla puolella, ja Lennä-näkymä alkaa siitä kerran. Sen painikkeet näyttävät reaaliaikaisia arvoja: ohjattavan kulkuneuvon korkeuden ja nopeuden.

- Poista se kuten mikä tahansa mittari. Lisää se takaisin valitsemalla **Mittari** ja sitten **Lennonohjaimet**. Lennä-näkymää kohti on yksi rivi.
- Siirrä, muokkaa tai lukitse se kuten mitä tahansa muuta mittaria. Rivi ottaa leveytensä painikkeistaan, eikä sitä voi muuttaa kokoa.
- Napsauta riviä hiiren oikealla painikkeella ja valitse **Muokkaa lennonohjaimia** lisätäksesi, poistaaksesi tai raahataksesi painikkeita. Voit lisätä myös omia toimintopainikkeita, joita painetaan samalla vahvistuksella kuin ohjauspaneelia.
- Jokaisella kulkuneuvotyypillä on oma lista: kopterit, lentokoneet, VTOL-lentokoneet, maa-ajoneuvot ja veneet, sukellusveneet sekä muut kulkuneuvot. **Palauta ...** palauttaa yhden listan oletuksiin.

Rivi näyttää alla olevat sisäänrakennetut painikkeet. Painike ilmestyy vain silloin, kun valitut kulkuneuvot voivat käyttää sitä.

| Painike | Näkyy, kun | Toimii, kun |
| --- | --- | --- |
| Tauko, sitten Jatka | Kulkuneuvossa on Pito-tila | Tauko: kulkuneuvo on armattu eikä keskeytetty. Jatka: kulkuneuvo on keskeytetty |
| Korkeus | Kulkuneuvo voi muuttaa korkeutta | Se on armattu ja lennossa |
| Nopeus | Kulkuneuvo voi muuttaa nopeutta | Se on armattu |
| Säde | Kulkuneuvo on lentokone | Aina |
| Keskeytä lasku | Aktiivinen kulkuneuvo lentää laskua tehtävässä | Aina |

## Tauko ja Jatka

![Lennonohjaimet-rivi keskeytetyn kulkuneuvon kanssa: Tauko-painike on vaihtunut oranssiksi Jatka-painikkeeksi, jossa on toistokuvake, ja sen jälkeen korkeuspainike 42 m ja nopeuspainike 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Tauko** pysäyttää valitut kulkuneuvot siihen, missä ne ovat. Tehtävässä **Jatka** jatkaa tehtävää. Kun kulkuneuvo on keskeytetty, sen Tauko-painike muuttuu **Jatka**-painikkeeksi, ja painike pysyy korostettuna.

Jos kulkuneuvon lentotila voi pysähtyä paikalleen, Tauko pitää sen samassa tilassa. Muissa tiloissa Tauko vaihtaa kulkuneuvon Pito-tilaan. Jatka pyytää esikatselun ja liu'utuksen, kuten muutkin kulkuneuvolle lähetettävät komennot.

Tauko pyytää oletuksena toista napsautusta. Voit muuttaa sitä kohdassa **Muokkaa lennonohjaimia**.

## Muuta korkeutta

![Muuta korkeutta -paneeli: Nyt 42 m -lukema, miinuspainike, kenttä, jossa on 42 ja yksikkö m, plusspainike, rivi Kodin yläpuolella ja oranssi painike, jossa lukee Mene 42 metriin](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Napsauta korkeuspainiketta avataksesi **Muuta korkeutta**. Paneeli näyttää nykyisen korkeuden kohdassa **Nyt** ja kohteen kodin yläpuolella käyttämässäsi yksikössä. Aseta se painikkeilla **−** ja **+** tai kirjoita arvo, ja paina sitten **Mene** uuteen korkeuteen. Kun kohde on nykyinen korkeus, paneeli kertoo sen ja painike on pois käytöstä.

Kun useita kulkuneuvoja on valittu, paneeli alkaa korkeimmasta. Komento kulkee samasta esikatselusta kuin muut parvikomennot, joten voit tarkistaa jokaisen kulkuneuvon ennen kuin liu'utat lähettääksesi.

Korkeuden voi myös asettaa etenemään kiinteällä määrällä joka napsautuksella paneelin avaamisen sijaan. Valitse siihen **Askeleet** kohdasta **Muokkaa lennonohjaimia**.

## Muuta nopeutta

![Maanopeus-paneeli: Nyt 6,5 m/s -lukema, miinuspainike, kenttä, jossa on 7 ja yksikkö m/s, plusspainike sekä oranssi painike, jossa lukee Aseta 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Napsauta nopeuspainiketta avataksesi nopeuspaneelin. Se on nimeltään **Maanopeus** useimmille kulkuneuvoille tai **Ilmanopeus** lentokoneille, ja se näyttää nykyisen arvon kohdassa **Nyt**. Aseta kohde painikkeilla **−** ja **+** tai kirjoita arvo ja paina sitten **Aseta**-painiketta uudella nopeudella.

Nopeuden muutos hyväksytään vain tiloissa Auto tai Guided. Missä tahansa muussa tilassa esikatselu varoittaa, että sitä *ei oteta huomioon tilassa ...*, joten vaihda ensin tila.

## Säde (lentokoneet)

**Säde**-painike näkyy vain lentokoneille. Se asettaa ympyrän säteen, jolla lentokoneet kiertävät, kun ne kiertävät tiloissa LOITER ja Guided, RTL-tilassa ja tehtävän kiertopisteissä. Aseta se jo ennen nousua.

## Kiertorata täällä

**Kiertorata täällä** ei ole rivillä. Napsauta karttapistettä hiiren oikealla painikkeella ja valitse **Kiertorata täällä…**. Kortti kysyy säteen, suunnan, nopeuden ja korkeuden, ja kartalla oleva ympyrä näyttää kiertoradan, jonka voi vetää kokoa muuttaaksesi.

Vain kulkuneuvot, jotka voivat kiertää pisteen, tarjoavat sitä. Kopterilla kaasutikku nousee ja laskee edelleen ympyrätilassa, joten pidä se keskellä, kun kulkuneuvo kiertää. Esikatselu kertoo, kun kulkuneuvo lentää ensin Guidedissa keskustaan ja sitten ulos ympyrälle.

## Keskeytä lasku

**Keskeytä lasku** näkyy vain silloin, kun aktiivinen kulkuneuvo lentää tehtävän laskuosuutta. Se on ohilento: kulkuneuvo nousee laskun keskeytyskorkeuteen ja lentää laskun uudelleen. Oletuksena se pyytää toista napsautusta.

Painike näkyy vain kulkuneuvoille, jotka voivat tehdä ohilennon, kuten ArduPlane ja QuadPlane.

## Jatka tehtävää

**Jatka tehtävää** on kortti Lennä-näkymässä. Se ilmestyy, kun tehtävä on pysähtynyt, esimerkiksi paluun, laskun tai disarmauksen jälkeen, ja se seuraa, mihin kohtaan kulkuneuvo pysähtyi:

- Kun kulkuneuvo on yhä armattu, kortti tarjoaa **Jatka tehtävää välipisteestä WP** ja välipisteen numeron.
- Kun kulkuneuvo on disarmattu, valitset **Jatka kohdasta** välipisteen nuolilla (stepper). Kortti voi sitten **Lataa tehtävä kohdasta WP** ja sanoa *Armaa ajoneuvo ja aloita sitten tehtävä*.
- Kun kulkuneuvo on laskeutunut viimeisen välipisteen jälkeen, kortti kertoo *Laskeutui viimeisen välipisteen jälkeen* ja kysyy, poistetaanko tehtävä kulkuneuvolta. **Säilytä** jättää sen sinne.

Jatkaminen ohittaa jo lennetyt välipisteet ja säilyttää suunnitelman nousun, nopeuden ja kameran asetukset.

Source: https://docs.uavmatrix.com/fi/mavcraft/flight-controls/
