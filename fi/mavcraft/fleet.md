# Parvi

> Käytä MavCraft GCS:n Lennä-näkymän Parvi-paneelia: valitse, komenna ja lennätä useita droonia, johda muodostelmaa ja lähetä yksi suunnitelma koko parvelle.

MavCraft GCS on alfavaiheessa. Odota virheitä ja testaa huolellisesti jokainen uusi työnkulku ennen kuin luotat siihen.

**Parvi**-paneeli listaa jokaisen kulkuneuvon, jonka olet paritettu MavCraft GCS:n kanssa. Valitse siitä yksi tai useampi kulkuneuvo ja lähetä niille komentoja, lennätä niitä muodostelmassa tai anna niille sama suunnitelma.

## Parvi-paneeli

![Parvi-paneeli Lennä-näkymässä, jossa on neljä kulkuneuvoa: Copter 1 on aktiivinen ja armattu 42 metrin korkeudessa 76 %:n akulla; Copter 2 on myös armattu ja valittu; Copter 3 on disarmattu LOITERissa akkuvaroituksella; Copter 4 on armattu ja sen yhteys on vanhentunut. Komentopalkki on paneelin alareunassa](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Jokainen rivi näyttää yhden kulkuneuvon:

- Sen nimi, ja aktiivisella kulkuneuvolla **Aktiivinen** sekä kruunu.
- Sen lentotila, korkeus kodin yläpuolella ja etäisyys kotiin, tai varoitus, kuten *Akku 31 %:ssa*.
- **Armattu** tai **Disarmattu**, sen akun varaus ja piste yhteydelle: vihreä, kun tiedot ovat ajantasaiset, keltainen, kun ne ovat vanhentuneet, ja punainen, kun yhteys on menetetty.

Paneelin otsikossa näkyy, montako kulkuneuvoa on valittu kaikista.

## Valitse ja tee kulkuneuvo aktiiviseksi

- Napsauta riviä valitaksesi kulkuneuvon. Shift-napsautus tai Ctrl-napsautus lisää kulkuneuvon valintaan.
- Kaksoisnapsauta riviä tai paina sillä Enter, jotta kulkuneuvo tulee **aktiiviseksi**. HUD, Setup ja Parametrit seuraavat aktiivista kulkuneuvoa, ellet pidä HUD:ia yhdessä kulkuneuvossa valitsemalla **Pidä HUD tässä ajoneuvossa**.
- **Valitse kaikki** valitsee jokaisen kulkuneuvon. **Tyhjennä** tyhjentää valinnan.
- Kun kaksi tai useampi kulkuneuvo on valittu, **Tallenna ryhmänä** nimeää valinnan. Tallennetut ryhmät näkyvät siruina rivien yllä: napsauta sirua valitaksesi sen jäsenet, ja poista ryhmä sen poistopainikkeella.
- Napsauta riviä hiiren oikealla painikkeella avataksesi sen valikon.

![Copter 2:n valikko hiiren oikealla painikkeella Parvi-paneelissa: Näytä kartalla, Tee aktiiviseksi, Pidä HUD tässä ajoneuvossa, Seuraa minua, Johda muodostelmaa, Setup, Parametrit, Video, Nimi ja väri, Ilma-aluksen kuvake, Ilma-alusten nimikyltit, Ryhmät, Tila, Paluu lähtöpaikkaan, Laskeudu, Pysäytä ja pidä, Katkaise yhteys ja Poista yhdistys](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Valikossa on nämä toiminnot yhdelle kulkuneuvolle:

- **Näytä kartalla** keskittää kartan kulkuneuvoon ja seuraa sitä.
- **Tee aktiiviseksi**, **Pidä HUD tässä ajoneuvossa**, **Setup**, **Parametrit** ja **Video**.
- **Seuraa minua…** ja **Johda muodostelmaa**.
- **Nimi ja väri**, **Ilma-aluksen kuvake**, **Ilma-alusten nimikyltit** ja **Ryhmät**.
- **Tila**, **Paluu lähtöpaikkaan**, **Laskeudu** ja **Pysäytä ja pidä**, jotka koskevat vain tätä kulkuneuvoa.
- **Katkaise yhteys** lopettaa kulkuneuvon kuuntelun, mutta se pysyy paritettuna. **Poista yhdistys** poistaa kulkuneuvon parvesta.

## Komenna valinta

Komentopalkki paneelin alareunassa lähettää komennot valituille kulkuneuvoille. Kun mitään ei ole valittu, komento menee koko parvelle, ja nimike kertoo sen (*Komento, kaikki 4 kulkuneuvoa*).

![Parvi-komentopalkki kahdelle valitulle kulkuneuvolle: Arm, Nousu, Tehtävä, Tila, RTL, Laskeudu ja Disarm -painikkeet rivissä; niiden alla Muodostelma-painike ja punainen Pidä pohjassa pysäyttääksesi kaikki -palkki](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Painikkeet ovat **Arm**, **Nousu**, **Tehtävä**, **Tila**, **RTL**, **Laskeudu** ja **Disarm**. **Tila** listaa lentotilat, jotka kaikilla kohteilla on yhteisesti, ja sen jälkeen ne, jotka vain osalla on.

Jokainen komento avaa esikatselun ennen kuin mitään lähetetään. Esikatselu kertoo, mitä kullekin kulkuneuvolle tapahtuu, esimerkiksi *Laskeutuu tästä 40 metristä*. Se listaa myös kulkuneuvot, jotka ohitetaan, ja miksi, kuten *Jo lukittu*. Voit porrastaa korkeuksia, jolloin jokainen kulkuneuvo nousee yhden askeleen korkeammalle kuin edellinen, ja asettaa aloitusvälin sekunteina, jolloin kulkuneuvot lähtevät yksi kerrallaan. Lähetä liu'uttamalla.

**Pidä pohjassa pysäyttääksesi kaikki** pysäyttää jokaisen armatun kulkuneuvon siihen, missä se on. Paina ja pidä pohjassa yhden sekunnin ajan.

## Muodostelmalento

Muodostelmassa on yksi johtaja ja siipimiehet. Johtaja lentää kuten tavallisesti, ja siipimiehet pysyvät paikoillaan sen ympärillä.

![Muodostelmalennon valintaikkuna: Copter 1 johtajana, V-muoto valittuna, väli 15 m ja korkeuskerrokset 5 m. Copter 2 on valittu siipimieheksi kerroksella 1, 5 m korkeammalla; Copter 3 on valittu mutta ei lennossa; Copter 4 ei ole valittu. Liukusäädin alareunassa: Liu'uta aloittaaksesi, 1 siipimiehellä](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Muodostelman aloittaminen:

1. Valitse kaksi tai useampi kulkuneuvo ja valitse komentopalkista **Muodostelma**. Tai napsauta kulkuneuvoa hiiren oikealla painikkeella ja valitse **Johda muodostelmaa**.
2. Valitse **Johtaja**. Aktiivinen kulkuneuvo valitaan ensin.
3. Valitse muoto: V-muoto, Rinnakkain, Kolonna, Vinosti oikealle, Vinosti vasemmalle, Timantti, Laatikko tai Ympyrä.
4. Aseta **Väli**, 5–200 m naapuripaikkojen välillä, ja **Korkeuskerrokset**, 0–20 m, jotta yksikään siipimies ei lennä samalla korkeudella.
5. Rastita siipimiehet. Siipimiehen on oltava armattu ja lennossa, ja sillä on oltava sijainti, jotta se voi liittyä. Kulkuneuvo, joka ei ole valmis, kertoo syyn, kuten *Ei lennossa*.
6. Liu'uta aloittaaksesi.

Tästä eteenpäin siipimiehet vaihtavat tilaan Guided ja seuraavat johtajan sijaintia ja suuntaa. Lennä tänne, Tehtävä, Pito, korkeus ja nopeus, jotka lähetetään ryhmälle, menevät johtajalle, ja siipimiehet seuraavat sitä. Paluu lähtöpaikkaan, Laskeudu ja tilanvaihdot menevät jokaiselle kulkuneuvolle. Siipimies poistuu muodostelmasta, kun sen tila vaihtuu tai kun lähetät sille oman komennon. Lentokoneet lentävät paikkansa edessä olevassa pisteessä ja kiihdyttävät tai hidastavat pitääkseen siitä kiinni.

**Pysäytä** muodostelmapalkissa Parvi-paneelissa lopettaa muodostelman, ja siipimiehet pitävät paikkansa, kunnes lähetät niille komennon. Jos johtaja menetetään tai se disarmataan, jokainen siipimies pitää paikkansa.

## Lähetä yksi suunnitelma parvelle

Suunnittele-näkymän työkalupalkin **Laivastolle**-painike lähettää yhden suunnitelman useille kulkuneuvoille, kullekin omalla reitillään. Se vaatii kaksi tai useampia kulkuneuvoja parvessa.

![Suunnittele-näkymän työkalupalkki: välilehdet Tehtävä, Geoaita ja Kokoontumispisteet, painikkeet Lue ja Kirjoita, Laivastolle-painike ryhmäkuvakkeella sekä osittain näkyvä Lennä-painike](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Jokainen kulkuneuvo saa oman kopionsa suunnitelmasta. Valitset, miten reitit jaetaan:

- **Rinnakkain** antaa jokaiselle kulkuneuvolle koko suunnitelman, siirrettynä sivulle seuraavasta, ja reittien väliin jää väli.
- **Jaa linjat** jakaa välipisteet, jolloin jokainen kulkuneuvo lentää oman osansa kartoituslinjoista.

Voit myös asettaa korkeusportaan kulkuneuvojen välille, aloitusvälin sekunteina ja etäisyyden, jolla reittien on pysyttävä erillään. Ennen kuin mitään lähetetään, MavCraft tarkistaa reitit toisiinsa nähden ajan yli ja varoittaa, jos kaksi kulkuneuvoa tulee lähemmäs kuin erillään pysymisen etäisyys.

## Lisää drooni

![Parvi-paneelin otsikko: Parvi-otsikko, laskuri 2/4 valittu, Tyhjennä- ja Valitse kaikki -linkit, + Lisää -painike sekä pienennä- ja avaa omassa ikkunassaan -kuvakkeet](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Napsauta **+ Lisää** Parvi-paneelin otsikossa yhdistääksesi yhden kulkuneuvon lisää jo yhdistettyjen rinnalle. Anna sen Connect ID, UDP-portti, TCP-osoite tai USB-portti. Sama lomake aukeaa Yhteydet-sivupaneelin kohdasta **Lisää kulkuneuvo**.

Kulkuneuvot, joita MavCraft kuulee linkillä mutta jotka eivät kuulu parveen, näkyvät kohdassa **Uusi kulkuneuvo havaittu**. Vain lisäämäsi kulkuneuvot saavat komentoja. Kulkuneuvo, joka jakaa järjestelmätunnuksen toisen kulkuneuvon kanssa, pyytää sinua antamaan sille uuden tunnuksen.

## Pienennä ja irrota

Parvi-paneelin otsikossa on myös kaksi painiketta:

- **Pienennä** siirtää parven navigointiin.
- **Avaa parvi omassa ikkunassaan** näyttää paneelin erillisessä ikkunassa. Valinta ja seurantaasetukset pysyvät samoina pääikkunan ja Parvi-ikkunan välillä.

Lennonaikaisista ohjaimista, jotka toimivat valittuihin kulkuneuvoihin, katso [Lennonohjaimet](https://docs.uavmatrix.com/fi/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/fi/mavcraft/fleet/
