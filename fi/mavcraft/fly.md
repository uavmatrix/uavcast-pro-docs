# Lennä-näkymä

> Käytä MavCraft GCS:n Lennä-näkymää: HUD ja sen asetukset, HUD-asettelun muokkausnäkymä, kartan ja kulkuneuvojen oikean painikkeen valikot sekä kartan suuntaviivat, nimikyltit ja ilmatila.

Lennä-näkymä on paikka, jossa seuraat kulkuneuvoa ja ohjaat sitä. Kartta täyttää näytön. HUD on paneelissa vasemmassa yläkulmassa, ja viestirivi kulkee alareunassa. Yläpalkki näyttää kulkuneuvon nimen, laiteohjelmiston, armaustilan, lentotilan, GPS-kiinnityksen, akun ja yhteyden.

![Lennä-näkymä, jossa kopteri on yhdistetty: HUD vasemmassa yläkulmassa, kartta, telemetriakaista vasemmassa alareunassa ja sivupaneelien välilehdet oikealla](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Vasen reuna:** vaihda Lennä, Suunnittele, Setup, Parametrit ja Työkalut välillä. Lokit, Sovellus ja Ohje ovat alareunassa.
- **Oikea reuna:** avaa kulkuneuvon asetussivupaneelit. Katso [Asetussivupaneelit](https://docs.uavmatrix.com/fi/mavcraft/settings/).
- **Telemetriakaista:** korkeus, maanopeus, nousu, suunta, etäisyys kotiin, välipiste, kaasu ja virta. Laita se pois päältä kohdasta **Kartta › Telemetriakaista**, jos haluat selkeämmän kartan.
- **Lennonohjaimet** ja **Mittari** (oikeassa yläkulmassa) lisäävät omat mittarisi. Katso [Mittarit](https://docs.uavmatrix.com/fi/mavcraft/gadgets/).
- **Kartta tai video pääsisällössä:** kaksoisnapsauta HUD- tai videopaneelia vaihtaaksesi sen pääsisällön kanssa.

## HUD

HUD on ohjaamon näyttö: keinohorisontti, nyökkäysasteikko, suuntanauha, nopeus- ja korkeusnauhat sekä tilakohdat. Vedä sitä siirtääksesi, ja vedä kulmasta muuttaaksesi kokoa. Napsauta sitä hiiren oikealla painikkeella avataksesi sen valikon.

Kiinnitä HUD yhteen kulkuneuvoon valitsemalla **Pidä HUD tässä ajoneuvossa** (kulkuneuvon oikean painikkeen valikosta), jotta toisen kulkuneuvon valitseminen ei siirrä sitä.

### HUD-asetukset

Napsauta HUD:ia (tai videota) hiiren oikealla painikkeella avataksesi sen valikon:

| Vaihtoehto | Mitä se tekee |
| --- | --- |
| **HUD-peite: Täysi, Minimaalinen, Pois** | Kuinka paljon HUD:ia piirretään videon päälle. |
| **Pääsisältö: Kartta tai Video** | Kumpi näkymä täyttää näytön. |
| **Muokkaa HUD-asettelua…** | Siirrä, muuta kokoa, piilota tai muokkaa kutakin elementtiä. Katso alla. |
| **Käyttäjän kohdat** | Lisää HUD:iin ylimääräisiä telemetria-arvoja. |
| **Taivaan ja maan väri** | Vaihda horisontin kahta väriä tai palauta ne. |
| **Akkukennon jännite** | Näytä volttia kennoa kohden: pois, automaattisesti jännitteestä tai asetettu kennomäärä. |
| **Synteettinen näkö** | Näytä maasto HUD:n takana, ja kartta on sen päällä. |
| **Näytä kuvakkeet** | Näytä tai piilota linkkipalkit sekä koti- ja välipistemerkit. |
| **Nopeus- ja korkeusnauhat** | Nopeus maasta tai ilmanopeudesta, ja korkeus kodin tai merenpinnan yläpuolella. |
| **HUD-kohteet** | Näytä tai piilota kukin kohde: suunta, nopeus, korkeus, yhteys, ristiraidevirhe, kallistus ja nyökkäys, GPS, akku, akku 2, EKF, värinä, PreArm-tila, hyökkäyskulma, tuuli, kello ja autopilotin viestit. |
| **Vaihda kartta ja video** | Vaihda näkymät (paina **V**). |
| **Koko näyttö** | Täytä ikkuna HUD:lla tai videolla. |

Valikossa on myös **Video** (valitse virta, tallenna se tai avaa se omassa ikkunassaan), **Virran tilastot** ja **Napauta kohdistaaksesi kardaanin**. Ne kerrotaan Video-välilehdessä kohdassa [Asetussivupaneelit](https://docs.uavmatrix.com/fi/mavcraft/settings/#video).

### HUD-asettelun muokkausnäkymä

Valitse **Muokkaa HUD-asettelua…** muuttaaksesi HUD:ia. Jokaisella kulkuneuvotyypillä on oma asettelu: monikopteri, helikopteri, lentokone, VTOL-lentokone, maa-ajoneuvo, vene, sukellusvene ja muu. Ensimmäinen muutoksesi antaa sille tyypille oman asettelun. Ilman kytkettyä kulkuneuvoa muokkausnäkymä näyttää esimerkkiarvoja.

- **Siirrä** elementtiä vetämällä. **Muuta kokoa** kulmasta. Pidä **Alt** pohjassa sijoittaaksesi elementin ilman ruudukkoon tarttumista.
- **Piilota** elementti painamalla **Del** tai silmäkuvaketta **Elementit**-luettelossa.
- **Kumoa** ja **Tee uudelleen** näppäimillä **Ctrl+Z** ja **Ctrl+Shift+Z**.
- Jokaiselle elementille voit asettaa värin, peittävyyden, taustan, koon, viivan paksuuden, reunan sekä tekstin koon ja paksuuden. Nyökkäysasteikolla on välin, alueen, kallistuskaaren ja viivojen asetukset.
- **Kopioi…** antaa muille kulkuneuvotyypeille tämän asettelun. **Vie** tallentaa asettelun tiedostoon ja **Tuo** lataa sellaisen.
- **Palauta oletus** palauttaa jokaisen elementin sille kulkuneuvotyypille.
- **Lisää arvo** asettaa minkä tahansa telemetria-arvon HUD:iin.

Poistu muokkausnäkymästä painamalla **Valmis**.

![HUD-asettelun muokkausnäkymä monikopterille, jossa Elementit-luettelo on oikealla](https://docs.uavmatrix.com/fi/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![HUD oikean painikkeen valikko](https://docs.uavmatrix.com/fi/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Oikea painike kartalla

Napsauta karttaa hiiren oikealla painikkeella. Valikon yläosassa näkyvät koordinaatit sekä korkeus ja suunta kulkuneuvosta. Kohteet, jotka vaativat lentävän kulkuneuvon, ovat harmaina, kunnes kulkuneuvo on yhdistetty.

| Vaihtoehto | Mitä se tekee |
| --- | --- |
| **Lennä tänne** | Lähettää kulkuneuvon tähän pisteeseen säilyttäen sen korkeuden. Esikatselu ensin. |
| **Lennä tänne korkeudelle…** | Sama, mutta valitsemallasi korkeudella. |
| **Lennä koordinaatteihin…** | Kirjoita sijainti, johon lennetään. |
| **Kiertorata täällä…** | Kierrä tätä pistettä: säde, suunta, nopeus ja korkeus. Vedä kartan kahvaa muuttaaksesi sädettä. |
| **Nouse…** | Nouse ja valitse korkeus. Esikatselu ensin. |
| **Osoita kamera tänne** | Suuntaa kulkuneuvo ja kardaani tähän pisteeseen. **Osoita kamera koordinaatteihin…** tekee saman kirjoitetulle sijainnille. |
| **Ota kuva nyt** ja **Kardaani** | Käynnistä kamera tai katso suoraan alas tai eteenpäin. **Lopeta osoittaminen** tyhjentää kohteen. |
| **Kameran jalanjälki** | Piirrä, mitä kamera näkee, ja yksi jalanjälki kuvaa päällekkäisyyden tarkistamiseksi. |
| **Aseta koti** | Aseta koti tähän, tai aseta EKF:n origo lentämistä varten ilman GPS:ää. |
| **Hyppää tehtävän kohtaan** | Jatka tehtävää jostakin sen kohdasta. |
| **Kiinnostavat pisteet** | Lisää piste tähän, poista pisteitä tai tallenna ja lataa ne tiedostona. |
| **Mittaa etäisyys tästä** | Napsauta asettaaksesi loppupisteen. Napsauta uudelleen tai paina **ESC** tyhjentääksesi. |
| **Kopioi koordinaatit** | Kopioi sijainti desimaaliasteina tai asteina, minuutteina ja sekunteina. |
| **Geoaidan etäisyys** | Piirrä rengas geoaidan säteellä kodin ympärille. |
| **Simuloi täällä** | Käynnistä ArduPilot-simulaattori, jonka koti on tässä kohdassa. |

![Kartan oikean painikkeen valikko ilman kytkettyä kulkuneuvoa](https://docs.uavmatrix.com/fi/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Oikea painike kulkuneuvossa

Napsauta kulkuneuvoa Parvi-luettelossa hiiren oikealla painikkeella avataksesi sen valikon. Sen kohteita ovat **Näytä kartalla**, **Tee aktiiviseksi**, **Kiinnitä HUD**, **Setup**, **Parametrit**, **Video**, **Nimi ja väri**, kuvakkeen tyyli ja koko, **Ilma-alusten nimikyltit** sekä ryhmittely.

## Karttapeitteet

**Kartta**-välilehti oikealla reunalla ohjaa, mitä kartalle piirretään. Katso [Asetussivupaneelit › Kartta](https://docs.uavmatrix.com/fi/mavcraft/settings/#map) koko luettelo. Eniten käytetyt peitteet ovat:

- **Suuntaviivat:** jokaisella viivalla on oma värinsä, ja se näkyy vain silloin, kun siitä on hyötyä.

  - **Suunta** (punainen): mihin nokka osoittaa.
  - **Navigointi** (vihreä, kun armattu): suunta, jonka autopilotti haluaa.
  - **Välipiste** (oranssi, kun armattu): suunta nykyiseen välipisteeseen.
  - **Kurssi** (musta, yli 1 m/s): suunta, johon kulkuneuvo todella liikkuu.
  - **Kääntö** (syaani): kaari, jonka kulkuneuvo lentää nykyisellä nopeudellaan ja kallistuksellaan.

- **Selite:** pieni avain, joka nimeää jokaisen viivan värin. Piilota se piilottamatta viivoja.

- **Tuulinuoli:** tuulen suunta ja nopeus kulkuneuvon vieressä kulkuneuvon omasta tuuliarviosta.

- **Muut kulkuneuvot:** piirrä viivat myös muille parven kulkuneuvoille: pois, valitut tai kaikki.

- **Ilma-alusten nimikyltit:** näytä kyltti jokaisen kulkuneuvon yläpuolella, jossa on nimi, tila, korkeus, nopeus, akku tai yhteys. Valitse **Pois**, **Parvi** tai **Aina**.

- **Ilmatila ja lentokentät:** näytä lentokentät ja niiden renkaat sekä tarkista tehtävät niitä vasten. Ilmatilatiedot vaativat openAIP-avaimen, ja lentokenttälista ladataan ensimmäisellä käyttökerralla.

- **Pohjakartta:** valitse palveluntarjoaja, katu- tai satelliittityyppi sekä tumma tyyli, kun palveluntarjoajalla on sellainen.

> **Kartan laatat**
>
> Pohjakartan laatat ladataan valitsemaltasi palveluntarjoajalta. Jos sinulla ei ole internetyhteyttä, lataa offline-alue kohdassa **Kartta › Offline-kartat** ennen lähtöä, tai käytä omaa laattapalvelinta.

Source: https://docs.uavmatrix.com/fi/mavcraft/fly/
