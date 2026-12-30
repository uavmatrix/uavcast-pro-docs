# Suunnittele-näkymä

> Rakenna tehtävä MavCraft GCS:n Suunnittele-näkymässä, kirjoita se kulkuneuvoon, käynnistä tai jatka sitä, tarkista tilastot, lisää kartoitus ja geoaidat sekä tallenna kartta offline-lentoa varten.

Suunnittele-näkymässä rakennat tehtävän: välipisteet sekä nousun, laskun ja paluun kohteet, joita kulkuneuvo lentää. Avaa se vasemman reunan **Suunnittele**-painikkeesta.

> **Alfavaiheen ohjelmisto**
>
> MavCraft GCS on alfavaiheessa. Tarkista jokainen tehtävä kartalta ja luettelosta ennen kuin kirjoitat sen, ja testaa se ensin simulaattorissa.

## Yleiskuva

![Suunnittele-näkymä: kartta ylhäällä, jossa tehtävä, kuusi kohtaa, on piirretty satelliittikuvan päälle Mestia, Georgia, ja tehtäväluettelo paneelissa alhaalla. Työkalupalkissa ovat Kirjoita-painike sekä Tehtävä-, Geoaita- ja Kokoontumispiste-välilehdet](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Kartta täyttää näytön yläosan. **Tehtäväluettelo** kulkee alareunassa: yksi rivi jokaiselle kohdalle, ja siinä ovat komento, sen parametrit, sijainti, korkeus ja korkeusviite sekä etäisyys, kaltevuus, suunta ja arvioitu aika edellisestä kohdasta. Ensimmäinen rivi, **Koti**, on aina paikallaan.

Voit suunnitella ilman kulkuneuvoa. Lisää, siirrä ja tallenna välipisteitä, kun mitään ei ole yhdistettynä. **Lue** ja **Kirjoita** tarvitsevat kulkuneuvon, jonka MavCraft näkee, joten ne ovat harmaina, kunnes kulkuneuvo yhdistyy. Muutettu suunnitelma näyttää merkin **Tallentamaton**.

## Luo tehtävä

- **Lisää välipiste:** napsauta karttaa. Välipiste tulee tehtävän loppuun, työkalupalkin oletuskorkeudella ja oletusviitteellä.
- **Lisää muut kohteet:** käytä työkalupalkin **+Nousu**, **+Välipiste**, **+Laskeudu** tai **+RTL**-painikkeita, tai käytä rivin **+**-painiketta lisätäksesi kohteen sen jälkeen.
- **Muokkaa riviä:** vaihda sen komento luettelosta tai kirjoita sen arvot riville.
- **Järjestele uudelleen:** raahaa riviä sen kahvasta uuteen paikkaan luettelossa. Voit myös valita rivin ja käyttää nuolia **Siirrä ylös** ja **Siirrä alas**.
- **Poista:** valitse rivi ja paina **Poista**-näppäintä, tai käytä rivin poistopainiketta.

Koti pysyy aina ensimmäisenä. Välipiste kohdassa 0° 0° ei ole sijainti: MavCraft merkitsee sen sellaiseksi, koska ArduPilot lentäisi sen kohtaan ”missä kulkuneuvo on nyt”. Napsauta rivin merkkiä ja vedä se haluamaasi paikkaan.

## Kirjoita tehtävä kulkuneuvoon

![Lähikuva tehtäväluettelon riveistä: merkki Kirjoitettu kulkuneuvoon 1, Lue- ja Kirjoita-painikkeet niiden yläpuolella sekä sarakkeet Komento, P1–P4, Lat, Lon ja Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Paina työkalupalkin **Kirjoita**-painiketta lähettääksesi tehtävän yhdistettyyn kulkuneuvoon. **Lue** tekee päinvastoin: se lataa kulkuneuvon tehtävän kartalle.

![Suunnittele-työkalupalkki: Tehtävä-, Geoaita- ja Kokoontumispiste-välilehdet, vihreä merkki Kirjoitettu kulkuneuvoon 1, 6 kohdetta, klo 19.16, sekä Lue- ja Kirjoita-painikkeet](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Painikkeiden vieressä oleva merkki kertoo, mitä kulkuneuvolla on:

- **Kirjoitetaan kulkuneuvoon, edistymispalkki:** kohteet siirtyvät. Merkki laskee ne niiden lähetyksen mukaan.
- **Kirjoitettu kulkuneuvoon, kohteiden määrä ja aika:** kulkuneuvolla on tämä suunnitelma.
- **Ei vielä kulkuneuvossa:** näytöllä oleva suunnitelma on muuttunut kirjoittamisen tai lukemisen jälkeen. Paina **Kirjoita** lähettääksesi sen.
- **Toinen suunnitelma:** kulkuneuvon suunnitelma korvattiin toisesta maa-asemasta tai skriptistä. Lue se tai kirjoita tämä.
- **Ei kirjoitettu, syy:** kulkuneuvo hylkäsi kohteen. Syy nimeää, mikä on vialla, esimerkiksi ”invalid item” tai ”its altitude frame is not supported”. Napsauta viestiä valitaksesi kohteen, johon se liittyy, muuta sitä ja kirjoita uudelleen.

## Aloita tehtävä

Aloita kirjoitettu tehtävä Lennä-näkymän **Kulkuneuvo**-sivupaneelin **Toiminnot**-osiosta. Aloita tehtävä pyytää vahvistuksen ennen kuin se käynnistyy. **Armaa ja aloita tehtävä** armaa kulkuneuvon ensin, jos se ei ole armattu.

- **Jatka tehtävää:** jos kulkuneuvo pysähtyi kesken, esimerkiksi RTL:n tai laskun jälkeen, Lennä-näkymän **Jatka tehtävää** -kortti tarjoaa jatkamista valitsemastasi välipisteestä. Siirrä välipistettä nuolilla ja jatka sitten. Jos välipistettä ei ole vielä saavutettu, kortti kertoo tehtävän alkavan alusta.
- **Keskeytä lasku:** kun kulkuneuvo on armattu, AUTO-tilassa ja lentää laskukohtaa, näkyy **Keskeytä lasku**. Se saa kulkuneuvon nousemaan laskun keskeytyskorkeuteen ja lentämään laskun uudelleen. Se on tarkoitettu vain ArduPlanelle ja QuadPlanelle.
- **Vaihda nopeutta:** Lennä-näkymästä voi muuttaa risteilynopeutta lennon aikana. ArduPlane ottaa sen vastaan tiloissa AUTO, GUIDED tai AVOID_ADSB. Copter ottaa sen vastaan tiloissa AUTO, GUIDED, RTL, FOLLOW tai AVOID_ADSB. Nopeuden nousu 5 m/s tai enemmän pyytää vahvistuksen.
- **Kiertorata täällä:** napsauta karttapistettä hiiren oikealla painikkeella ja valitse **Kiertorata täällä…** asettaaksesi säteen, suunnan, nopeuden ja korkeuden. Se vaatii lentävän kulkuneuvon, joka voi kiertää.

## Tehtävän tilastot

Kohteiden määrä työkalupalkin lopussa avaa tehtävän tilastopaneelin (sen ohjeteksti on ”Näytä tehtävän tilastot”). Se laskee, mitä tehtävä vie ennen kuin lennät sen.

![Lentoaika-ryhmä tehtävän tilastopaneelissa: yhteensä 12:23, risteily 11:18, nousu 0:12, lasku 0:53, pitoajat ja viiveet 0:00 sekä paluu kotiin 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Lentoaika:** kokonaisaika sekä se, kuinka suuri osa siitä on risteilyä, nousua, laskua, pitoja ja viiveitä, sekä paluu kotiin.
- **Reitti:** matka, kuinka suuri osa siitä lennetään kotiin, kauimmainen piste kodista sekä korkeus kodin ja maan yläpuolella.
- **Akku:** käytetty varaus ja jäljellä oleva varaus laskeutuessa. Tämä vaatii akun kapasiteetin asetettuna kohdassa **Setup › Akku**. Keskimääräinen virta tulee tämän kulkuneuvon lennoista, jotka ovat vähintään minuutin pitkiä, tai voit kirjoittaa oman arvon.
- **Muu:** kuvakohtien määrä, tavan jolla tehtävä päättyy sekä nousu- ja laskunopeudet.

Korkeudet maanpinnan yläpuolella tarvitsevat maaston korkeustiedon, joka asetetaan kohdassa **Kartan asetukset**. Ilman sitä MavCraft laskee maaston korkeudet kodin yläpuolella oleviksi korkeuksiksi.

## Kartoitus, geoaita ja kokoontumispiste

- **+Kartoitus:** lisää kartoituskuvion. **Ruudukko** lentää linjoja edestakaisin alueen yli. **Käytävä** lentää linjoja tien, joen tai voimajohdon varrella. **Rakenne** lentää renkaita rakennuksen tai tornin ympärillä kerros kerrokselta. Kulkuneuvotyyppi, joka ei voi lentää kartoitustehtäviä, näyttää nämä vaihtoehdot ei-saatavilla.
- **Geoaita:** **Geoaita**-välilehti piirtää pysyttäytymisalueita, poissulkualueita ja ympyröitä. Pysyttäytymisalueet ovat paikkoja, joilla kulkuneuvon on pysyttävä. Poissulkualueet ovat paikkoja, joihin sen ei saa mennä. Aseta, mitä kulkuneuvo tekee geoaidalla, **Turvallisuus**-sivupaneelissa. Katso [Asetussivupaneelit](https://docs.uavmatrix.com/fi/mavcraft/settings/).
- **Kokoontumispiste:** **Kokoontumispisteet**-välilehti lisää kokoontumispisteitä. Napsauta karttaa asettaaksesi jokaisen.

![Geoaita-välilehti Suunnittele-työkalupalkissa: Lue- ja Kirjoita-painikkeet, neljä painiketta Pysyttäytymisalue, Pysyttäytymisympyrä, Poissulkualue ja Poissulkuympyrä sekä viesti, että vyöhykkeitä ei ole vielä asetettu](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Geoaita- ja Kokoontumispiste-välilehdillä on omat painikkeensa **Lue**, **Kirjoita**, **Lataa** ja **Tallenna**.

## Tallenna tämä tehtävä offline-käyttöön

**Tallenna tämä tehtävä** (pilvikuvake työkalupalkissa) lataa tehtävän ympärillä olevat karttalaatat ja maastotiedot, jotta voit lentää sen ilman internetiä. Painikkeen pisteen väri näyttää, onko alue tallennettu (vihreä) vai vain osittain (keltainen). Offline-tarkistus kohdassa **Suunnittele › Tallenna tämä tehtävä** listaa, mitä puuttuu.

Source: https://docs.uavmatrix.com/fi/mavcraft/plan/
