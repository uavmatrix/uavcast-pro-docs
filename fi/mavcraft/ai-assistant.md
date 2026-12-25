# Tekoälyavustaja

> Miten valinnainen MavCraft GCS -tekoälyavustaja toimii: ohjeet linkkeinä oikealle sivulle, armausongelmien ja törmäysten selvitys lentolokeista, parametrit, lentotilat ja tehtäväluonnokset, oma API-avain ja miksi se ei koskaan lähetä mitään lentokontrolleriin.

Tekoälyavustaja vastaa kysymyksiin MavCraft GCS:stä ja kulkuneuvostasi selkokielellä. Kysy vaikka ”miten joystick-painikkeella vaihdetaan lentotila?”, ”aseta serial0:n baud-nopeudeksi 57600”, ”miksi se ei armaudu?”, ”miksi se törmäsi viime lennolla?” tai ”kartoita pelto kartalla 60 metrin korkeudessa”. Avustaja etsii vastauksen, lukee kulkuneuvon kunnon ja lentolokit, ohjaa oikealle sivulle painikkeen kautta, ehdottaa muutoksen tai luonnostelee tehtävän.

Avustaja on **oletuksena pois päältä**. Otat sen käyttöön, valitset tekoälypalvelun ja syötät oman API-avaimesi. Kun avustaja on pois päältä, mitään ei lähetetä palveluntarjoajalle.

> **Se ei lähetä koskaan komentoja lentokontrolleriin**
>
> Avustaja voi vain lukea ja ehdottaa. Ehdotettu parametrin muutos menee Parametrit-sivulle tallentamattomana muokkauksena, ja se päätyy kulkuneuvoon vasta, kun **sinä** painat siellä **Kirjoita**-painiketta, aivan kuten itse kirjoittamasi muutos. Luonnosteltu tehtävä menee Suunnittele-näkymään tallentamattomina muokkauksina, ja se lähtee kulkuneuvoon vasta, kun **sinä** painat siellä **Kirjoita**-painiketta. Avustaja ei voi armata, vaihtaa tiloja, kirjoittaa parametreja, lähettää tehtäviä eikä lähettää muitakaan komentoja.

![Lennä-näkymässä avustajan sivupaneeli ehdottaa uutta SERIAL0_BAUD-arvoa](https://docs.uavmatrix.com/fi/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Ota avustaja käyttöön

1. Avaa **Avustaja**-sivupaneeli: se on Lennä-näkymän oikean reunan alaosassa oleva tähtikuvakkeen välilehti. Ennen kuin avain on tallennettu, sivupaneeli aukeaa **Asetukset**-välilehdelle. (**Sovellus** › **Tekoälyavustaja** -kohdassa on myös painike, joka vie sinne.)

2. Valitse **Palveluntarjoaja**:

   - **Anthropic** Claude-malleille. Luo avain osoitteessa [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** GPT-malleille. Luo avain osoitteessa [platform.openai.com](https://platform.openai.com/api-keys).
   - **Oma palvelin** mille tahansa OpenAI-yhteensopivalle palvelimelle, kuten Ollama, LM Studio tai vLLM, omalla tietokoneellasi tai verkossasi.

3. Tarkista **Malli**. MavCraft täyttää jokaiselle palveluntarjoajalle oletusmallin. **Testaa yhteys** lataa mallit, jotka avaimesi voi ottaa käyttöön, joten voit valita listalta toisen.

4. Liitä **API-avain** ja paina **Tallenna avain**. Avaimen tallentaminen kytkee **Avustaja**-asetuksen päälle. Paikallinen palvelin ei usein tarvitse avainta: aseta silloin **Avustaja** itse tilaan **Päällä**.

5. Valitessasi **Oma palvelin** anna **Palvelimen osoite**, esimerkiksi Ollamalle `http://localhost:11434/v1`.

6. Paina **Testaa yhteys** tarkistaaksesi, että avain ja osoite toimivat.

Kun avain on tallennettu, sivupaneeli vaihtaa **Keskustelu**-välilehdelle ja voit alkaa kysyä. Vaihda välilehtien **Keskustelu** ja **Asetukset** välillä sivupaneelin yläreunasta milloin tahansa. Avaa avustaja mistä tahansa painamalla **Ctrl+K** (macOS:ssa **Cmd+K**) ja kirjoittamalla ”avustaja” tai ”api-avain”.

![Sivupaneelin Asetukset-välilehti, jonka yläreunassa on turvallisuushuomautus](https://docs.uavmatrix.com/fi/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Oma API-avain

Avain on sinun, ja palveluntarjoaja laskuttaa sinua kysymistesi mukaan. MavCraft tallentaa avaimen järjestelmäsi avainnippuun: Windowsin Credential Manageriin, macOS:n avainnippuun tai Linuxin Secret Serviceen. Jos avainnippua ei ole käytettävissä, avain säilyy vain siihen asti, kun suljet MavCraftin, ja asetuksissa kerrotaan se. Poista avain painamalla **Poista avain** (sen vieressä oleva **×**).

Avain lähetetään vain valitsemallesi palveluntarjoajalle, ja vain silloin kun kysyt jotakin.

## Kysy avustajalta

Kirjoita sivupaneelin alareunan kenttään ja paina **Enter**. **Shift+Enter** lisää uuden rivin. Tyhjän keskustelun alla olevat esimerkit ovat hyvä alku.

Kun avustaja työskentelee, se etsii tietoa MavCraftista: jokaisen sivun, sivupaneelin, mittarin ja Suunnittele-työkalun sekä niiden käytön, kulkuneuvosi omat lentotilat, parametrien nimet ja dokumentaation, sarjaportit, viimeisimmät kulkuneuvon viestit ja sen, missä kukin asetus on. Jokaisen vastauksen alla **Katsottu** listaa, mitä se tarkisti. Peruuta painamalla **Pysäytä** ja aloita alusta painamalla **Uusi keskustelu**.

Avustaja vastaa sillä kielellä, jolla kirjoitat. Se tuntee ArduPilotin ja PX4:n parametrinimet, myös ArduPilot 4.7:ssä uudelleen nimetyt, sekä parametrit, jotka MavCraft tuntee ACFLY-lentokontrollereille.

### Miten teen...?

Kysy, missä jokin asia on tai miten se tehdään, niin vastaus kertoo polun ja vaiheet. Esimerkiksi **Setup › Radio › Ohjain** ja se, miten painikkeelle annetaan **Tila**-toiminto. Vastauksen alla oleva painike, kuten **Avaa Setup › Radio › Ohjain**, vie sinne suoraan.

### Lentotilat

Tilat eroavat autopiloteittain: ArduPilotissa on **LOITER** ja tasoilla **CRUISE**, kun taas PX4:ssä ja ACFLY:ssä on **POSCTL**. Avustaja lukee kulkuneuvosi oman lentotilalistan. Jos pyydät tilaa, jota kulkuneuvossasi ei ole, kuten CRUISEa monikopterissa, se kertoo siitä ja nimeää lähimmän oman tilansa.

## Ehdotetut muutokset

Kun vastaus on muutos, avustaja näyttää sen kortissa, jossa lukee **Ehdotettu muutos · ei lähetetty**:

- parametri, sen nykyinen arvo ja ehdotettu arvo sekä kunkin arvon merkitys
- yksikkö ja **Uudelleenkäynnistys vaaditaan**, kun kulkuneuvo ottaa uuden arvon käyttöön vasta uudelleenkäynnistyksen jälkeen
- miksi muutos ehdotetaan
- varoitukset, kun ne ovat tärkeitä: kulkuneuvo on armattu, arvo on kalibrointitulos, portti on USB-portti tai muutos sammuttaisi MAVLinkin siinä portissa, jonka kautta olet yhteydessä

MavCraft tarkistaa jokaisen ehdotuksen ennen kortin näyttämistä. Parametrin on oltava kulkuneuvossasi, sitä ei saa olla vain lukuoikeudella, ja arvon on oltava sallitulla alueella ja yksi sallituista vaihtoehdoista. Esimerkiksi ArduPilotissa ei ole 57000 baudin nopeutta, joten avustaja ehdottaa arvoa 57600 (tallennettuna `57`) ja kertoo syyn.

### Tarkista ja kirjoita

Paina kortissa **Tarkista Parametrit-näkymässä**. MavCraft avaa Parametrit-sivun suodatettuna kyseiselle parametrille, ja ehdotettu arvo on tallentamaton muokkaus, jonka merkkinä on **avustajalta**.

![Parametrit-sivu, jolla ehdotettu arvo on tallentamattomana muokkauksena merkittynä avustajalta, sekä Kirjoita-painike](https://docs.uavmatrix.com/fi/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Tarkista arvo ja paina sitten **Kirjoita** lähettääksesi sen kulkuneuvoon. Poista arvo painamalla arvossa olevaa **×**-merkkiä. Mitään ei kirjoiteta ennen kuin painat **Kirjoita**-painiketta. **Sulje** kortissa jättää ehdotuksen huomiotta.

### MavCraftin asetukset

Jotkin pyynnöt koskevat MavCraftia itseään, eivät kulkuneuvoa: ”siirrä hälytykset ikkunan yläreunaan”, ”näytä korkeus jalkoina”, ”satelliittikartta”, ”tee teksti suuremmaksi”. Avustaja tuntee MavCraftin omat asetukset, niiden nykyiset arvot ja jokaisen valinnan sovelluksen näyttämällä nimellä, ja se muuttaa niitä puolestasi tällä tietokoneella:

- Tavalliset asetukset (ponnahdusikkunan sijainti ja tekstin koko, yksiköt, teema, kieli, käyttöliittymän koko, kartta, video, suunnittelun oletukset ja muut) muuttuvat heti. Kortissa lukee **Muutettu**, ja **Kumoa** palauttaa asetuksen. **Näytä** avaa sivupaneelin kyseisen asetuksen kohdalle.
- Asetukset, jotka päättävät, näetkö tai kuuletko varoituksen (puhehälytykset, varoitusäänet, mitkä ponnahdusikkunat näkyvät ja akun sekä yhteyden varoitustasot), odottavat sinua. Kortissa lukee **Käytä**, eikä mikään muutu ennen kuin painat sitä. **Kumoa** toimii sielläkin.

Asetukset, joita se ei voi muuttaa, kuten karttavaimet tai yhteysosoitteet, saavat painikkeen, joka avaa sivupaneelin siihen kohtaan, missä asetus on, ja osoittaa sen. Mikään näistä asetuksista ei mene kulkuneuvoon.

## Vikojen selvittäminen

Kysy avustajalta, mikä meni pieleen, esimerkiksi:

- ”Miksi se ei armaudu?”
- ”Miksi se törmäsi viime lennolla?”
- ”Miksi se siirtyi RTL-tilaan?”
- ”Onko värinä liian suuri viimeisellä lennollani?”
- ”Se kiertää LOITERissa ympyrää, mitä minun pitäisi tarkistaa?”

Avustaja vastaa todisteiden perusteella, ei arvauksilla. Se nimeää löytämänsä ajat, arvot ja viestit, kertoo mitä ne tarkoittavat ja ehdottaa seuraavaa askelta painikkeella oikealle sivulle. Kun todisteet eivät riitä, se sanoo sen ja kertoo, mitä sinun kannattaa tarkistaa.

### Mitä se tarkistaa

- **Kulkuneuvon kunto:** samat armaus- ja anturitarkistukset kuin esilennon tarkistuslistassa ja yläpalkissa, sekä viimeisimmät PreArm-viestit jokaiselta yhdistetyltä kulkuneuvolta.
- **Lentolokit:** `.bin`- ja `.ulg`-lokit **Lokit**-sivulla sekä loki, joka on avoinna **Lokin tarkastelu** -näkymässä. Se lukee ensin lennon yhteenvedon (tilat, virheet, failsafe-tilanteet, tapahtumat, värinä, akku, GPS, EKF, moottoriulostulot ja lennon päättyminen) ja tarkastelee sitten tarkemmin ratkaisevaa hetkeä, esimerkiksi sekunteja ennen törmäystä. `.tlog`-telemetrialoki sisältää vain sen, mitä yhteyden kautta lähetettiin, joten siitä löytyy vähemmän.
- **Sovelluksen loki:** MavCraftin oma viimeisin loki linkki-, video- ja yhteysongelmia varten.
- **Muutetut parametrit:** parametrit, jotka poikkeavat oletusarvoistaan, kalibrointiarvot erillään.
- **Vianmääritysopas** yleisille ongelmille (armaus, kompassi, GPS, EKF, värinä, törmäykset, failsafe-tilanteet, akku, virransyöttö, moottorit, viritys, radio, yhteys, video ja tehtävät), ja siinä parametrit ja sivut, joilla ongelmat korjataan.

Lennon lokia, joka on yhä kulkuneuvolla, avustaja voi lukea vasta, kun lataat sen ensin: avaa **Lokit**, valitse **Ajoneuvolla** ja lataa lento. Avustaja lukee lokeja vain tällä tietokoneella.

Lokien sijainteja (leveys- ja pituusastetta) ei lähetetä koskaan palveluntarjoajalle. Se saa tapahtumat, virheet ja lukemat, kuten korkeuden, nopeuden, asennon, värinän ja akun.

## Luonnostele tehtävä

Pyydä välipisteitä tai kartoitusta, esimerkiksi:

- ”Kartoita kenttä kartalla 60 metrin korkeudessa”
- ”Lisää 6 välipistettä 40 metrin ympyrään kodin ympärille”
- ”Lennä käytävä tätä tietä pitkin, 50 metriä leveänä”

Avustaja ei näe karttaa. Se sijoittaa tehtävän siihen kohtaan, johon Suunnittele-kartta on keskitetty (tai kodin ympärille, tai antamiisi koordinaatteihin), ja rakentaa kartoitukset samalla kartoitustyökalulla kuin Suunnittele-näkymä. Kortissa, jossa lukee **Luonnosteltu tehtävä · ei lähetetty**, näkyvät rivien määrä, matka, lentoaika, korkeus ja kuvat. Lisäksi kortti varoittaa reitin lentotilasta ja läheisistä lentokentistä samasta tarkistuksesta kuin Suunnittele-työkalupalkki.

Paina **Lisää suunnitelmaan**. Rivit ilmestyvät Suunnittele-näkymään tallentamattomina muokkauksina. Kartoitus pysyy muokattavana: vedä sen kulmat oikealle kentälle ja paina kartoitusruudun **Päivitä**-painiketta. Tarkista tehtävä ja lähetä se kulkuneuvoon painamalla **Kirjoita**.

## Mitä se saa lukea

Avustajan **Asetukset**-välilehdellä kohdan **Mitä se saa lukea** alla valitset, mitä MavCraft saa jakaa palveluntarjoajalle:

| Kohde | Oletus | Mitä jaetaan |
| --- | --- | --- |
| Kulkuneuvon tyyppi, laiteohjelmisto ja parametrit | Päällä | Parametrien nimet, arvot ja dokumentaatio, sarjaportit |
| MavCraft GCS -asetukset | Päällä | Kartta, video, yksiköt, ponnahdusikkunat, hälytykset ja muut sovelluksen asetukset nykyisine arvoineen sekä se, missä sivupaneelissa kukin on. Pois päältä estää myös asetusten muuttamisen |
| Kulkuneuvon viestit, PreArm-syyt ja kunto | Päällä | Viimeisimmät tilatekstit sekä armaus- ja anturitarkistukset, jotta se voi selittää PreArm-virheen |
| Lentolokit ja sovelluksen loki | Päällä | Tapahtumat, virheet ja lukemat lentolokeista tällä tietokoneella (ei koskaan sijainteja) sekä MavCraftin viimeisin sovelluksen loki |
| Muokattava tehtävä ja kartta-alue | Päällä | Välipisteet, koti ja kartan keskipiste, jotta se voi luonnostella tehtäviä |
| Live-telemetria ja sijainti | Pois | Tila, asento, nopeudet, korkeus, sijainti, GPS, akku ja yhteyden laatu |

Avustaja näkee vain ruksatut kohdat. Se saa kopion arvoista, kun kysyt, eikä sillä ole jatkuvaa yhteyttä kulkuneuvoon. Kysymyksesi ja jaetut arvot menevät valitsemallesi palveluntarjoajalle sen tietosuojaehtojen mukaisesti. **Oma palvelin** -valinnalla mikään ei poistu verkostasi.

## Miten MavCraft estää sitä lentämästä droonia

Sääntö, jonka mukaan avustaja ei koskaan lähetä mitään lentokontrolleriin, on rakennettu MavCraftiin eikä jätetty tekoälymallin varaan:

- Avustajalla on kahdenlaisia työkaluja: työkaluja, jotka **lukevat** kopion MavCraftin tilasta, ja työkaluja, jotka **ehdottavat** muutosta kortin muodossa. Ainoa asia, jonka se voi itse muuttaa, on MavCraftin omat asetukset tällä tietokoneella. Ne on listattu yksi kerrallaan, ja jokaisen voi kumota. Ei ole työkalua, joka kirjoittaisi parametrin, lähettäisi tehtävän tai lähettäisi komennon.
- Osa MavCraftia, joka puhuu tekoälypalvelun kanssa, ei pääse käsiksi kulkuneuvoyhteyteen.
- Ehdotettu parametri muuttuu Parametrit-sivulla tallentamattomaksi muokkaukseksi vasta, kun painat **Tarkista Parametrit-näkymässä**. Sen kirjoittaminen vaatii silti **Kirjoita**-painikkeen painamisen samoine tarkistuksineen kuin mikä tahansa muu parametrimuutos. Luonnosteltu tehtävä toimii samoin Suunnittele-näkymässä.
- Automaattiset testit tarkistavat jokaisella julkaisulla, ettei avustajan koodi pääse niihin MavCraftin osiin, jotka lähettävät kulkuneuvolle.

Silti tekoälyn vastaukset voivat olla vääriä. Lue jokainen ehdotus ennen kuin kirjoitat sen, erityisesti failsafe-, sarjaporttien ja kalibrointiarvojen kohdalla, ja testaa muutokset maassa.

## Vianmääritys

- **Avainta ei ole tallennettu:** liitä avaimesi avustajan **Asetukset**-välilehdelle ja paina **Tallenna avain**.
- **Avain hylättiin:** tarkista, että kopioit koko avaimen ja että se kuuluu valitsemallesi palveluntarjoajalle.
- **Mallia ei löydy:** paina **Testaa yhteys** ja valitse malli listalta.
- **Pyyntöraja tai krediitti loppu:** odota hetki tai tarkista palveluntarjoajasi laskutussivu.
- **Se ei löydä lokiani:** lataa lento kulkuneuvolta kohdasta **Lokit** › **Ajoneuvolla**, tai avaa se **Lokin tarkastelu** -näkymässä, ja kysy uudelleen.
- **Oma palvelin ei vastaa:** tarkista palvelimen osoite, myös loppuun kuuluva `/v1`, ja että palvelin on käynnissä ja tavoitettavissa tältä tietokoneelta.

Source: https://docs.uavmatrix.com/fi/mavcraft/ai-assistant/
