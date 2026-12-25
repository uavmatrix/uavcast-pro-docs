# Viestit ja hälytykset

> Valitse, mitkä viestit ponnahtavat MavCraft GCS:ssä, kuinka kauan ne pysyvät näkyvissä ja mitä puhutaan. Aseta akun ja yhteyden varoitustasot sekä tee omat varoitussäännöt.

**Hälytykset**-välilehti oikeassa reunassa asettaa, miten kuulet ongelmista. Nämä asetukset koskevat tätä tietokonetta. Ne eivät muuta, mitä kulkuneuvo tekee. Sitä varten katso [Turvallisuus](https://docs.uavmatrix.com/fi/mavcraft/settings/safety/).

## Ponnahdusviestit

![Ponnahdusviestit-osio: sijainnin valitsin, tekstin koko, alin taso, josta sovellusviestit ja autopilotin tekstit ponnahtavat, kuinka kauan kukin taso pysyy näkyvissä sekä painike Näytä testiviesti](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-popups.webp)

- **Sijainti** ja **Tekstin koko:** mihin ponnahdusviestit ilmestyvät ja kuinka suuria ne ovat.
- **Sovellusviestit ponnahtavat tasolta:** alin taso, jolla MavCraftin omat viestit ponnahtavat.
- **Autopilotin tekstit ponnahtavat tasolta:** sama kulkuneuvon lähettämille teksteille.
- **Pysyy näkyvissä:** kuinka kauan kukin taso pysyy ruudulla. **Kunnes suljetaan** pitää sen siellä.
- **Näytä testiviesti** näyttää tuloksen.

Kaikki on aina luettelossa Viestit-paneelissa, myös silloin, kun se ei ponnahda. Armatun kulkuneuvon turvallisuushälytykset ponnahtavat aina.

## Viestipaneeli

![Viestipaneeli-osio: Ryhmittele toistot päällä, Yhdistä toisto, joka tulee 2 minuutin kuluessa, ja Aktiivisena nyt -sarake päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-panel.webp)

- **Ryhmittele toistot:** sama teksti uudelleen lisää laskurin eikä uutta riviä.
- **Yhdistä toisto, joka tulee tämän ajan kuluessa:** kuinka kauan odotetaan, ennen kuin toisto saa uuden rivin.
- **Aktiivisena nyt -sarake:** näyttää varoitukset ja virheet, jotka ovat yhä käynnissä.

## Hiljennetty toistaiseksi

![Hiljennetty toistaiseksi -osio, jossa on yksi viesti, GPS 1: häirintä havaittu, 15 minuuttia jäljellä, ja painike Poista hiljennys](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-silenced.webp)

Napsauta ponnahdusviestiä tai Viestit-rivin kohdalla hiiren oikealla painikkeella, jolloin se hiljennetään 1 minuutiksi tai 1 tunniksi, tai **tämän lennon** ajaksi. Se on yhä luettelossa Viesteissä, mutta se ei ponnahda eikä puhu. Hiljennetyt viestit luetellaan tässä, ja painikkeella ne saa takaisin.

Kun kulkuneuvo on armattu, turvallisuushälytyksen voi hiljentää enintään 5 minuutiksi.

## Mykistetyt tekstit

![Mykistetyt tekstit -osio, jossa on yksi teksti, EKF3 IMU0 is using GPS, painike Poista mykistys ja Palauta viestiasetukset](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-muted.webp)

Mykistetty teksti pysyy hiljaa, kunnes poistat mykistyksen. Mykistä teksti sen rivin kohdalta Viestipaneelissa. **Palauta viestiasetukset** palauttaa oletukset.

## Ääni

![Ääni-osio: Puhu hälytykset päällä, Ääni Ava (englanti), äänenvoimakkuus, puhenopeus, varoitusäänet ja painike Testaa](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-voice.webp)

- **Puhu hälytykset:** kytkee äänen päälle tai pois.
- **Ääni:** **Ava** on äänitetty englanninkielinen ääni. Hän tulee ilmaisena liitännäisenä. **Järjestelmän oletus** käyttää tietokoneesi ääntä.
- **Äänitä uudet nimet ja tekstit:** kun Ava tarvitsee uuden nimen tai tekstin ensimmäisen kerran, nuo sanat lähetetään kerran UAVmatrixille äänitettäviksi, ja äänite säilytetään tällä tietokoneella. Tekstiä ei tallenneta. Kytke tämä pois, jos et halua lähettää mitään.
- **Varoitusäänet:** yksi ääni varoitukselle, kaksi kriittiselle.
- **Testaa** soittaa esimerkin.

## Ilmoitukset

![Ilmoitukset-osio: päälle tai pois kytkettävät tilamuutokset, armaus, välipisteet, akku, yhteys, GPS, autopilotin viestit ja liikenne sekä korkeusilmoitukset](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-announce.webp)

Valitse, mitä puhutaan.

- **Puhu viestit tasolta:** kuinka vakava autopilotin viestin täytyy olla, jotta se luetaan ääneen.
- **Korkeusilmoitukset:** sanoo korkeuden joka tietyn metrimäärän välein. 0 kytkee sen pois.
- **Tilailmoitus:** sanoo korkeuden, nopeuden ja akun joka tietyn sekuntimäärän välein. 0 kytkee sen pois.

Kriittinen akkutaso ilmoitetaan aina.

## Varoitusrajat

![Varoitusrajat-osio: akku matala 30 %, akku kriittinen 15 %, jännitteet, kennojen jänniteero, radion signaali, pakettihäviö, korkeus ja etäisyys kotipisteestä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-thresholds.webp)

Tasot, joilla MavCraft varoittaa sinua HUD:ssa, yläpalkissa ja äänellä. 0 kytkee tarkistuksen pois.

- Käytä kahta **jännitetasoa**, kun akun prosenttilukemaa ei ole kalibroitu. Ne koskevat koko akkua.
- **Kennojen jänniteeron varoitus** vaatii akun, joka ilmoittaa jokaisen kennon arvon.
- **Korkeus kotipisteen yläpuolella** ja **Etäisyys kotipisteestä** vain varoittavat. Ne eivät pysäytä kulkuneuvoa. Siihen käytä [geoaitaa](https://docs.uavmatrix.com/fi/mavcraft/settings/safety/#geofence).

## Varoitussäännöt

Tee omia varoituksia mille tahansa kulkuneuvon lähettämälle arvolle.

![Avattu varoitussääntö: arvo Virta, kun yli 45 A, vähintään 3 s, sanottava teksti Korkea virta, vakavuus Varoitus, sitten Puhu, ääni ja viesti, aktiiviselle kulkuneuvolle, toistuu 30 s välein](https://docs.uavmatrix.com/fi/img/mavcraft/settings/alerts-rule-open.webp)

1. Napsauta **Lisää sääntö**.
2. Valitse **Arvo**, esimerkiksi **Virta**.
3. Kohdassa **Kun** valitse yli tai alle ja kirjoita raja. **Nyt** näyttää arvon juuri tällä hetkellä.
4. **Vähintään** on kuinka kauan sen täytyy kestää. Muutama sekunti estää turhat hälytykset.
5. Kohdassa **Sano** kirjoita, mitä haluat kuulla ja nähdä.
6. Valitse **Vakavuus** ja se, mitä pitäisi tapahtua: **Puhu**, **Ääni** tai **Viesti**.
7. Napsauta **Testaa** kokeillaksesi sitä.

Joitakin hyödyllisiä sääntöjä:

| Sääntö | Arvo | Kun | Vähintään |
| --- | --- | --- | --- |
| Korkea virta | Virta | yli 45 A | 3 s |
| Lähellä korkeusrajaa | Korkeus | yli 110 m | 1 s |
| Vähän satelliitteja | Satelliitit | alle 8 | 5 s |

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/messages-and-alerts/
