# Mittarit

> Lisää mittareita MavCraft GCS:n Lennä-näkymään, käytä pikaarvoja, muuta mittarin ulkoasua ja rakenna ohjauspaneeli omilla toimintopainikkeillasi.

Mittarit ovat välineitä, jotka sijoitat Lennä-näkymään: mittari, numero, palkki, kuvaaja, joukko pikaarvoja tai ohjauspaneeli omilla painikkeillasi. Voit siirtää, muuttaa kokoa, lukita ja irrottaa minkä tahansa mittarin.

## Lisää mittari

![Mittari-valikko: valmiit paneelit, kuten Ohjauspaneeli ja Akku, Tallennetut paneelit ja Ohjaamot, Ehdotetut-luettelo arvoista lajeineen sekä Mukautettu-lomake lajeilla Mittari, Numero, Palkki ja Kuvaaja](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Napsauta **Mittari** Lennä-näkymän oikeassa yläkulmassa.

2. Valitse valikosta:

   - **Ohjauspaneeli**, **Lennonohjaimet**, **Hyötykuorman ohjaus**, **Läheisyys** ja **Akku** ovat valmiita paneeleja.
   - **Tallennetut paneelit** ja **Ohjaamot** sisältävät paneeleja ja ohjaamoja, jotka olet tallentanut aiemmin.
   - **Ehdotetut** luettelee yleisiä arvoja, kuten ilmanopeuden, maanopeuden, korkeuden, nousunopeuden ja akun jännitteen. Valitse yksi lisätäksesi sen.
   - **Mukautettu** lisää minkä tahansa arvon. Hae sitä, esimerkiksi `servo3` tai `ekf vel`, valitse laji: **Mittari**, **Numero**, **Palkki** tai **Kuvaaja**, ja valitse **Lisää mittari**.

Napsauta mittaria hiiren oikealla painikkeella avataksesi sen valikon:

- **Muokkaa…** muuttaa sitä, mitä se näyttää, sen aluetta ja varoitustasoja.
- **Tyyli** ja **Ulkoasu…** muuttavat sen ulkonäköä (katso alla).
- **Kahdenna**, **Lukitse sijainti**, **Avaa omassa ikkunassaan** ja **Poista**.

Vedä mittaria siirtääksesi sitä. Lukittua mittaria ei voi siirtää, ennen kuin avaat sen lukituksen.

## Pikaarvot

**Pikaarvot** on pieni luettelo arvoista, yksi riviltä, jotka valitset itse. Käytä sitä, kun haluat seurata muutamaa tärkeintä lukua.

- Lisää arvo kohdasta **Lisää arvo…**, tai merkitse yksi tähdellä **Tila**-valikossa. Tähditty arvo ilmestyy tähän.
- Poista arvo kohdasta **Poista arvo**, ja poista koko mittari kohdasta **Poista mittari**.
- Tyhjä mittari sanoo *Lisää arvo tai merkitse yksi tähdellä Tila-valikossa*.

## Ulkoasu

Napsauta mittaria hiiren oikealla painikkeella ja valitse **Ulkoasu…** muuttaaksesi sen ilmettä. Paneelissa on nämä asetukset:

![Ulkoasu-paneeli mittarille, jossa ovat Tausta-, Teksti-, Väri- ja Asteikko-asetukset sekä Palauta- ja Käytä kaikkiin mittareihin -painikkeet alareunassa](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Tausta:** peittävyys, sumennus, reunus ja varjo.
- **Teksti:** näytä nimi, tekstin ääriviiva, nimen kirkkaus, arvon kirkkaus ja arvon koko.
- **Väri:** korostusväri, yhdestä paneelin kymmenestä väristä (oranssi on teemaväri).
- **Asteikko:** asteikkonumerot, akselitekstin kirkkaus ja koko sekä ura.

Napsauta **Palauta** palataksesi vakioulkoasuun. Napsauta **Käytä kaikkiin mittareihin** antaaksesi kaikille mittareille, myös uusille, tämän ulkoasun.

## Ohjauspaneeli

![Ohjauspaneeli-mittari oletuspainikkeineen: Paluu, Laskeudu, Pito, Aloita tehtävä, Arm ja Disarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Ohjauspaneeli on joukko painikkeita, jotka lähettävät komentoja kulkuneuvolle. Käytä sitä toistuviin toimintoihin: paluuseen, laskuun, pitoon, tehtävän aloittamiseen, armaukseen, tilan vaihtoon tai ulostulon asettamiseen.

### Lisää ja muokkaa painikkeita

Napsauta paneelia hiiren oikealla painikkeella ja valitse **Lisää painike**. Napsauta painiketta hiiren oikealla painikkeella muokataksesi sitä, kopioidaksesi, siirtääksesi tai poistaaksesi sen. Jokaisella painikkeella on:

- **Toiminto:** paluu, lasku, pito, tehtävän aloitus, nousu, armaus, disarmaus, lentotila, aseta servo, rele, aputoiminto, ota kuva tai muuta nopeutta.
- **Nimi, kuvake ja väri** sekä paneelin otsikko.
- **Vahvistus:** miten painike kysyy ennen lähettämistä. Valitse **Heti**, **Kaksi napsautusta** (napsauta, sitten napsauta uudelleen 3 sekunnin sisällä), **Pidä painettuna** (paina ja pidä, kunnes painike täyttyy) tai **Liu'uta** (liu'uta lähettääksesi).

Jotkin toiminnot vaativat aina vahvistuksen. Kun kulkuneuvo on armattu, painike voi kysyä enemmän.

Jokainen painike kertoo, miksi se on pois käytöstä, kun sitä ei voi käyttää, esimerkiksi *Kulkuneuvo ei ole yhdistettynä*, *Kulkuneuvo ei ole lukitsematon* tai *Tällä kulkuneuvolla ei ole tällaista komentoa*.

### Painikkeet ja kulkuneuvon vaihdot

Painike on asetettu kulkuneuvolle, jota varten se tehtiin. Jos valitset toisen kulkuneuvotyypin, painike näyttää **Asetettu ..., ei tälle ...** ja odottaa. Napsauta sitä määrittääksesi sen uudelleen, tarkista asetukset ja paina sitten **Valmis**, jotta käytät sitä tällä kulkuneuvolla.

Tekemäsi paneelit säilyvät kohdassa **Tallennetut paneelit**, joten voit lisätä ne uudelleen sulkemisen jälkeen.

## Lennonohjaimet

**Lennonohjaimet** on valmis paneeli, jossa ovat tavalliset lentopainikkeet: Tauko, Korkeus, Nopeus ja omat painikkeesi. Se on hyvä lähtökohta ennen oman ohjauspaneelin rakentamista.

Source: https://docs.uavmatrix.com/fi/mavcraft/gadgets/
