# UAVcast-Pron muutosloki ja julkaisutiedot

> Mitä kussakin UAVcast-Pro v6 -julkaisussa muuttui: Rust-uudelleenkirjoituksesta v6.0.0:ssa tallennukseen, lennon tarkasteluun, ääneen, NTRIP/RTK:hon ja Fleet Manageriin.

Kaikki UAVcast-Pro v6 -julkaisut, uusin ensin. Päivitä kohdasta **Sovellus → Päivitä sovellus** tai aja asennusohjelma uudelleen.

## v6.6.7 (30. joulukuuta 2026)

**Uutta**

- **Verkkokamerat (IP)**: RTSP-lähetystä tekevä IP-kamera tai gimbal, joka on kytketty dronen Ethernet-porttiin tai kytkimen taakse, voidaan nyt lisätä kuten mikä tahansa muu kamera. Kohdassa **Kamera → Kameran asetukset** molemmat kamerapaikat tarjoavat vaihtoehdon **Verkkokamera (RTSP)…**. Ikkuna täyttää osoitteen SIYI-, ViewPro-, Hikvision-, Dahua-, Axis- ja muille kameroille, ja **Testaa yhteys** näyttää, mitä kamera lähettää, tai mikä on pielessä ja mitä kannattaa tarkistaa. Verkkokamera käyttää maa-asemalistaasi, suoraa yhteyttä, live-esikatselua, tallennusta, kaksoisvirtaa ja kameran vaihtoa RC-lähettimen kytkimellä, ja toimii USB- tai CSI-kameran rinnalla. H.264- ja H.265-video välitetään sellaisenaan, ilman koodausta dronella. Kuva-asetukset, jotka eivät silloin päde, piilotetaan, ja **Koodaa uudelleen dronella** palauttaa ne. Drone odottaa kameraa käynnistyessään ja yhdistää itsestään uudelleen, ja Kamera-sivu näyttää kunkin verkkokameran tilan ja sen, miksi kamera ei lähetä. Kameran salasana jää dronelle eikä sitä näytetä enää uudelleen. Verkkokameran ääntä ei vielä välitetä. Katso [Verkkokamerat (IP)](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/).

**Parannettu**

- **Laivastonhallinta-sivu**: sivu on rakennettu uudelleen yhden tehtävän ympärille, eli dronen yhdistämiseen Fleet Manageriin. Parituskoodi säilyy sivun uudelleenlatauksen jälkeen, kertoo milloin se on vanhentunut ja avaa Fleet Managerin niin, että koodi on jo täytetty. **Yhdistetty** tarkoittaa nyt, että Fleet Manager oikeasti kuulee dronen, ei pelkästään sitä, että drone on paritettu. Katso [Fleet Management -paritus](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/).

**Korjattu**

- Internet-katkon jälkeen drone saattoi lakata lähettämästä tietoja Fleet Managerille, kunnes se käynnistettiin uudelleen. Nyt se alkaa lähettää taas itsestään, kun internet palaa.

## v6.6.6 (25. joulukuuta 2026)

**Uutta**

- **36 kieltä**: UAVcast-Pro on nyt saatavilla 36 kielellä aiemman 10 sijaan. Uudet kielet ovat arabia, bulgaria, filipino, heprea, hindi, indonesia, japani, korea, kreikka, kroaatti, liettua, malaiji, norja, ranska, romania, ruotsi, saksa, serbia, slovakki, suomi, tanska, thai, tšekki, ukraina, unkari ja vietnam. Myös muissa kielissä vielä englanniksi olleet tekstit, kuten Laivastonhallinta-sivu, on käännetty. Päivämäärät ja numerot noudattavat valittua kieltä, ja arabia ja heprea näytetään oikealta vasemmalle. Osa dronen itsensä lähettämistä viesteistä, esimerkiksi miksi yhteys lentokontrolleriin epäonnistui, on yhä englanniksi.
- **Uusi kielivalikko**: kirjautumissivulla, käyttäjävalikossa ja Sovellus-sivulla on nyt sama valikko, jossa on lippu jokaisen kielen vieressä ja hakukenttä. Aiemmin valitsemasi kieli säilyy.

**Parannettu**

- Pitkät tekstit eivät enää työnnä painikkeita ja kenttiä pois näkyvistä kameran, lentokontrollerin, NTRIP:n, laivastonhallinnan, maa-asemien ja lentokartan sivuilla. Puhelimessa pääsee nyt käsiksi lentokartan työkaluihin, jotka jäivät näytön ulkopuolelle.
- Sovellus-sivu tarjoaa päivitystä vain, kun se on uudempi kuin käytössäsi oleva versio. Beetaversiota käyttävälle dronelle ei enää tarjota päivityksenä vanhempaa vakaata versiota.

**Korjattu**

- **Kadonnut mikrofoni mykistää vain oman kameransa**: kaksoisvirrassa toisen kameran irrottaminen vei äänen molemmilta ja katkaisi toisen kameran kuvan, ja ääni palasi vasta seuraavan uudelleenkäynnistyksen jälkeen. Nyt toinen kamera säilyttää kuvansa ja äänensä, ja kadonnut mikrofoni palaa itsestään, kun se kytketään uudelleen. Kamera-sivu näyttää äänivirheen vain sille kameralle, joka menetti mikrofoninsa.
- Kun drone ei saanut yhteyttä päivityspalvelimeen, Sovellus-sivu väitti, että käytössäsi on uusin versio. Nyt siinä lukee **Päivityksiä ei voi tarkistaa**, ja mukana on painike **Yritä uudelleen**.

## v6.6.5 (22. joulukuuta 2026)

**Uutta**

- **AAC-ääni**: Kamera-sivun Ääni-osiossa on uusi asetus **Muoto**, **Opus** (oletus) tai **AAC**, kummallekin kameralle, kamera 1 ja kamera 2. Valitse AAC, kun suoratoistopalvelin tai soitin ei tue Opusta. RTMP-palvelin voi silloin ottaa dronen RTSP-kuvan ja äänen vastaan ilman uudelleenkoodausta. AAC:tä käytetään myös tallenteissa ja maa-asemille lähetettävässä äänessä, ja se lisää hieman enemmän viivettä kuin Opus. Live-esikatselussa on ääni molemmilla muodoilla. MavCraftin pitää olla ajan tasalla, jotta AAC toistuu. Katso [Valitse Opus tai AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. joulukuuta 2026)

**Uutta**

- **Kameran ääni suoralla yhteydellä**: kun kameran ääni on päällä ja **Suora yhteys** on päällä, MavCraft saa nyt äänen myös silloin, kun **Lähetä ääni maa-asemille** on pois päältä. MavCraft toistaa äänen, kun kytket videon äänen päälle. Ääni menee vain maa-asemille, jotka olet hyväksynyt videolle.
- **Ääni kameralle 2**: kaksoisvirrassa Ääni-osiossa on nyt **Ääni kamerassa 1** ja **Ääni kamerassa 2**. Kamera 2 voi käyttää omaa mikrofoniaan, mitä tahansa muuta tallennuslaitetta, testiääntä tai **Sama ääni kuin kamerassa 1** -vaihtoehtoa. Sen ääni toistuu kameran 2 esikatselussa ja menee kullekin maa-asemalle kameran 2 videoportissa + 2 (oletus 5603). Kummassakin esikatselussa näkyy oma äänitaso.
- **Peilaus ja kierto molemmille kameroille** vaihtotilassa (kaksi kameraa, joista yksi lähetetään kerrallaan): Kamera-sivu listaa molempien kameroiden asetukset, ja lähetettävässä kamerassa on merkki **LIVE**. Näin kameraa 2 voi peilata ilman, että sitä tarvitsee ensin vaihtaa.
- **Jokainen sivu omalla kielelläsi**: noin 530 tekstiä kielellä oli vielä englanniksi (kamera, yleisnäkymä, lentokontrolleri, maa-asemat, VPN sekä sovellus- ja kirjautumissivut). Ne on nyt käännetty kaikille kymmenelle kielelle, samoin lentotilojen nimet, kuvaukset ja vahvistusikkunat lentokartalla. Päivityksen jälkeen selain lataa uudet käännökset heti.

**Parannettu**

- **Päivitys ei enää jäädytä sivua**: päivitysnäkymä pysähtyi tekstiin "Stopping UAVcast services..." (14 %), kunnes asennus oli valmis, ja epäonnistunut asennus jätti verkkosivun ja lentokontrollerin yhteyden poikki. Nyt kaikki pysyy käynnissä asennuksen ajan, ja jokainen palvelu käynnistyy lopuksi kerran uudelleen uudella versiolla. Telemetria ja video keskeytyvät vain muutamaksi sekunniksi. Edistyminen tavoittaa tilanteen, jos sivu missasi osan siitä.
- **Kameraa ei ole kytketty**: kamera odottaa nyt kameraa sen sijaan, että se käynnistyisi uudelleen joka 10. sekunti. Kamera-sivu ja yleisnäkymä eivät enää vaihtele merkkien **LIVE** ja pysähtynyt välillä. Kamera-sivulla lukee **Odotetaan kameraa**, yleisnäkymässä **Kameraa ei löytynyt**, ja striimaus alkaa itsestään, kun kamera kytketään.
- **Yleisnäkymä**: ei enää vääriä merkkejä **Yhteys pysäytetty** ja **1 ongelma** ensimmäisinä sekunteina, kun sivu avataan lentokontrollerin ollessa yhdistettynä. Käyntiaika näkyy omalla kielelläsi, ja se on muodossa ”1 h 44 min” eikä muodossa ”0 days 1 hours 44 minutes”. Suorittimen nimi ei enää toista valmistajaa (”Intel Intel(R) …”).
- **Lentotilat**: ArduPlane listaa nyt tilat **Manuaalinen** ja **Harjoittelu**, ArduSub listaa tilan **Manuaalinen** ja dekakopterit saavat oman lentotilalistan.
- **Verkot**: kun **Liitännät suoratoistoon** on tyhjä, sivu kertoo syyn: NetworkManager ei hallitse yhtään liitäntää tällä kortilla, joten video ja telemetria käyttävät järjestelmän oletusreittiä.
- Lentokontrollerin sivun **Toimintolokit** eivät enää täyty tehtäväntiedoston viesteistä joka kerta, kun lentokartta avataan.
- Asennusohjelma ei enää pysähdy ensimmäiseen vaiheeseen järjestelmissä, joissa ei ole `ping`-komentoa.

**Korjattu**

- ArduPilot näytti viestin ”No ap_message for mavlink id (252)” joka yhdistettäessä, ja viesti välittyi jokaiselle maa-asemalle. UAVcast-Pro ei enää pyydä virtoja, joita ArduPilotilla ei ole.
- **RTL** sukellusaluksella hylättiin aina; nyt se vaihtaa Surface-tilaan. **Kiertäminen rajatta** maa-ajoneuvossa hylättiin aina; nyt se vaihtaa Loiter-tilaan.
- HDOP- ja VDOP-arvot näytettiin 100 kertaa liian suurina (esimerkiksi 121,00 arvon 1,21 sijaan), ja karttakortti antoi HDOP-arvolle yksiköksi metrit.
- Korkeus ja nousunopeus maassa saattoivat näyttää ”-0.0”.
- Lentokoneissa HUD:n ilmanopeuslaatikko oli keskilinjan ulkopuolella, ja ”GS” piirtyi mittanauhan päälle.
- Lentokontrollerin yhteyden tarkistus näytti portin nimen kahdesti, esimerkiksi ”Hardware UART (ttyS0) (ttyS0)”.
- **Tuetut laitteet** -linkki Modeemi-sivulla ei tehnyt mitään, ja PPP-kentät olivat ahtaat.

## v6.6.3 (17. joulukuuta 2026)

**Parannettu**

- **Kaksoisvirta jatkuu, kun toinen kamera putoaa pois**: kahdella USB-kameralla toisen irrottaminen (tai lennossa tärisevä löysä liitin) pysäytti molemmat, ja ensimmäinen kamera palasi vasta, kun toinen poistettiin käsin. Nyt vain menetetty kamera pysähtyy. Toinen jatkaa striimaamista jokaiselle maa-asemalle ja omaan esikatseluunsa, eikä ääni keskeydy. Menetetty kamera palaa itsestään, kun se kytketään uudelleen, myös silloin, kun se palaa toisena `/dev/video`-laitteena. Kamera, joka puuttuu tai jota ei voi avata käynnistettäessä, ei enää estä toista kameraa käynnistymästä.
- **Kameraluettelo pysyy ajan tasalla**: Kamera-sivun kameraluettelo päivittyy, kun avaat kameravalikon, ja 15 sekunnin välein, joten myöhemmin kytketty kamera ilmestyy kohtaan **Lisää kamera**.
- **Peilaus USB-kameroille**: **Vaakasuuntainen peilaus** ja **Pystysuuntainen peilaus** ovat nyt Kamera-sivulla (ja kaksoisvirran asetuksissa) myös USB-kameroille, ei vain Raspberry Pi -kameroille. Jos kuva on peilikuva ja teksti näkyy väärinpäin, ota **Vaakasuuntainen peilaus** käyttöön.
- **Selkeämpi kierto**: **Kierto**-painikkeet kertovat nyt, miten kamera on asennettu, kun sitä katsotaan takaa: **Oikein päin**, **Kierretty oikealle**, **Ylösalaisin** tai **Kierretty vasemmalle**, pienellä kuvalla. Video käännetään takaisin oikein päin.

**Korjattu**

- Laitteistollisessa (GPU) videonkäsittelyssä kierto jäi pois, kun peilaus oli myös päällä, joten 180° ja **Vaakasuuntainen peilaus** antoivat pelkän peilauksen. Nyt sekä kierto että peilaus toimivat, samoin kuin ohjelmistollisessa käsittelyssä.

## v6.6.2 (14. joulukuuta 2026)

**Korjattu**

- **Live-esikatselu Raspberry Pi:llä**: Kamera-sivun esikatselu Raspberry Pi:llä ja muilla arm64-kortilla näytti tekstin ”could not load reader.js” eikä toistanut mitään. Se toimii taas, ja esikatselu yrittää nyt itsestään uudelleen, jos soitin ei lataudu heti. Tämä koskee myös ikkunaa, jossa oli välimuistissa vanha virhe.
- **Tasainen video USB-kameroista, kun Kuvataajuus on Auto**: Auto saattoi valita raakatilan, jolla kamera käy vain 5 fps:llä (tavallista 1080p:llä USB 2.0:n yli), joten video oli nykivää ja jäätyi useiksi sekunneiksi, kun paketti katosi. Auto käyttää nyt samankokoista MJPEG-tilaa, parhaalla nopeudella enintään 30 fps, ja lähettää avainkehyksen joka sekunti, joten kuva palautuu nopeasti.
- Kamera-sivun **Reaaliaikainen diagnostiikka** näyttää todellisen bittinopeuden ja lähetystilan kullekin maa-asemalle. Aiemmin asemissa saattoi näkyä noin 1 kbit/s ja **Ei lähetetä**, vaikka video lähti ulos.

## v6.6.1 (13. joulukuuta 2026)

**Uutta**

- **Allekirjoitetut päivitykset**: jokainen UAVcast-Pro-päivitys on nyt UAVmatrixin allekirjoittama, ja drone tarkistaa allekirjoituksen ennen kuin poistaa tai purkaa mitään. Päivitys, joka ei läpäise tarkistusta tai joka on tehty toiselle kanavalle, kortin tyypille tai versiolle, hylätään, ja drone jatkaa nykyisen versionsa ajamista. Asennuskomento tarkistaa allekirjoituksen myös.

**Parannettu**

- Kun päivitys epäonnistuu, Sovellus-sivu kertoo nyt syyn: lataus epäonnistui, paketti ei läpäissyt allekirjoitustarkistusta tai asennus pysähtyi kesken.

## v6.6.0 (11. joulukuuta 2026)

**Uutta**

- **Suora yhteys**: lennä MavCraftilla 4G/5G:n yli mistä tahansa ilman VPN-asetuksia. Ota se käyttöön kohdassa **Maa-asemat → Suora yhteys**, liitä dronen **Connect ID** MavCraftiin ja hyväksy maa-asema kirjoittamalla sen näyttämä kuusinumeroinen koodi. Yhteys on salattu päästä päähän (postkvanttisella avainvaihdolla) ja kulkee suoraan laitteiden välillä. UAVmatrix-palvelin vain esittelee kaksi päätä toisilleen ja välittää liikenteen, kun suora reitti on estetty. Sen käyttöönotto vaatii ylläpitäjätilin, eikä yhteys ole päällä dronessa ilman sitä.
- **Maa-asemat** uudistettiin: IP-kohteet ovat yhdessä taulukossa, ja jokaisella rivillä on päälle-/pois-kytkin. Sivupaneelista voi lisätä tai muokata kohdetta, ja siinä on valmiit esiasetukset Mission Planner-, QGroundControl- ja MavCraft-ohjelmille. **Kumpaa tarvitsen?** avaa animoidun kaavion, joka selittää IP-kohteet ja suoran yhteyden.
- **Yleisnäkymä** uudistettiin reaaliaikaiseksi yhteysreitiksi: lentokontrolleri ja kamera, tämä laite, kukin verkko (matkapuhelinverkko, Ethernet, Wi-Fi, VPN), sitten maa-asemat ja RTK. Jokaisen tila ja niiden välillä kulkeva data näkyvät. Verkkoliikenne liitännöittäin, muisti ja tallennustila ovat sen alla.
- **Liitännät suoratoistoon** Verkot-sivulla: valitse Ethernetin, Wi-Fi:n ja matkapuhelinverkon järjestys, kytke liitäntä pois päältä ja käytä **Automaattinen varavaihto** -toimintoa ohittamaan liitäntä, jossa ei ole internetiä. Ilman tallennettua järjestystä Ethernet ja modeemi tulevat nyt Wi-Fi:n edelle, joten striimi ei enää jää kotiverkon Wi-Fi:hin, kun modeemi kytketään.
- **VPN**:llä on oma sivunsa kohdassa **Verkot → VPN**. Sivulla on ZeroTierin tai Tailscalen 1-2-3-asennus sekä dronen VPN-osoite kopiointipainikkeineen.
- **Kamera**-sivu uudistettiin: kaikki asetukset ovat yhdessä listassa, ja oikealla ovat kiinnitettynä live-esikatselu, striimin tila ja se, minne video menee.
- **Laitteistollinen videokoodaus**: kamera koodaa H.264:n kortin GPU:lla tai videokoodaimella, jos sellainen on (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4:n USB-kamerat ja muut V4L2-koodaimet). Tämä kuluttaa paljon vähemmän suoritinta. UAVcast-Pro tarkistaa, että koodain pysyy kuvataajuuden mukana, ja muuten siirtyy ohjelmistokoodaukseen. Valitse koodain uudella asetuksella **Enkooderi**. Kamera-sivu kertoo, mitä koodainta käytetään ja miksi.
- **Reaaliaikainen diagnostiikka** Kamera-sivulla: kameran suorittimen kuorma, kuvataajuus ja bittinopeus suhteessa asetuksiin, mitä kamera lähettää, pudonneet kuvat, käytössä oleva enkooderi sekä kunkin maa-aseman lähetystila.
- **Live-esikatselun** soitin, jonka viive on pienempi: se näyttää nykyisen viiveen ja saa itse kiinni, kun jää jälkeen.
- **Piirilevyn nimi**: nimeä jokainen drone kohdassa **Sovellus → Piirilevyn nimi**. Nimi näkyy yläpalkissa ja selainvälilehdessä, ja se lähetetään Fleet Managerille ja MavCraftille.
- **Sovellus**-sivu uudistettiin, ja siinä on selkeät lisenssiviestit: jokainen ongelma (tuntematon avain, kaikki laitepaikat käytössä, vanhentunut, ei internetiä) kertoo, mitä tapahtui, ja antaa painikkeen, joka korjaa sen. **Vaihda avain** lähtee liikkeelle nykyisestä täydestä avaimesta (vain ylläpitäjät).
- Uusi **kirjautumissivu**: Tab-näppäin siirtää käyttäjätunnuksesta suoraan salasanaan, **Alt+F8** näyttää tai piilottaa salasanan, ja uusi asennus pyytää luomaan ylläpitäjätilin.
- **Lentokartta**: jokaisella ilma-aluksella on runkotyyppinsä kuvake (nelikopteri, heksakopteri, oktokopteri, helikopteri, lentokone, VTOL, maa-ajoneuvo, vene, sukellusalus ja muut), ja ilma-alus, joka menettää yhteytensä, harmaantuu viimeiseen sijaintiinsa ja saa merkin **Ei yhteyttä**.

**Parannettu**

- **Kamera käynnistyy itsestään** uudelleenkäynnistyksen tai päivityksen jälkeen. **Pysäytä**-tila muistetaan, kunnes painat **Käynnistä**, ja kameran asetusten muutokset otetaan käyttöön ilman käsin tehtävää uudelleenkäynnistystä.
- Yksi hidas maa-asema ei enää pidätä videota muille maa-asemille tai live-esikatselulle.
- **USB-kamerat**: tilat, jotka kamera tarjoaa vain MJPEG:nä, toimivat nyt, ja 5, 10 ja 15 fps voidaan valita.
- **Lentokontrollerit USB-sarjakaapeleilla** (FTDI, CP210x, CH340, PL2303) toimivat luotettavammin: asennusohjelma estää modeemin hallinnan ja pistekirjoitusnäytön ajurit ottamasta niitä haltuun ja asettaa FTDI:n viiveen pienemmäksi. x86-tietokoneissa **Sarja: automaattinen** yrittää ensin USB-sarjakaapeleita, eikä tyhjiä sarjaportteja enää tarjota.
- UAVcast-Pro toimii nyt **kokonaan Rustilla** dronella (ei Node.js:ää, Redisiä eikä Pythonia), ja lataus on 25 MB pienempi.
- Asennusohjelman uusi ulkoasu päätteessä: vaiheluettelo edistymisen kanssa, yhteenveto verkkosoitteen kera lopussa ja selkeä virhekortti, jos jokin epäonnistuu.
- Vanhempaan versioon palaaminen Sovellus-sivulta tai asennusohjelmalla toimii taas.
- **Kopioi**-painikkeet toimivat, kun UAVcast-Pro avataan tavallisella `http://`-yhteydellä. Jos selain estää kopioinnin, teksti valitaan puolestasi.
- **Kieli**-asetus ei enää jää tyhjäksi uudessa asennuksessa, kun selaimen kieli ei ole yksi kymmenestä tuetusta.
- Diagnostiikkatiedosto lokilatauksissa sisältää nyt enemmän järjestelmä-, USB-, videolaite- ja SSH-tietoja tukea varten.
- Uudistetuilla sivuilla on sivupalkissa merkki **Uusi**, kunnes avaat ne.
- Opastettu esittelykierros on poistettu.

## v6.5.3 (4. joulukuuta 2026)

**Uutta**

- **RTSP-virta**-kytkin Kamera-sivulla, valinnaisella käyttäjätunnuksella ja salasanalla. Muut laitteet voivat hakea videon RTSP:llä (portti 8554) vain, kun kytkin on päällä, ja jos käyttäjätunnus on asetettu, niiden on kirjauduttava. Selaimen live-esikatselu ei muutu. **RTSP on pois päältä päivityksen jälkeen**: jos tallennuskone, videosoitin tai maa-asema hakee videon RTSP:llä, ota **RTSP-virta** käyttöön.
- **Failsafe-hälytys Fleet Managerissa**: kun lentokontrolleri laukaisee failsafen, drone ilmoittaa siitä ja Fleet Manager näyttää **Failsafe aktiivinen** ja syyn, esimerkiksi *Radion failsafe*. Hälytys poistuu, kun lentokontrolleri poistaa failsafen.
- **Ilmanopeus lentokoneille ja VTOL-koneille**: ohjaamonäkymä ja lennon tarkastelusoitin näyttävät ensin ilmanopeuden, ja maanopeus on sen alla. Maanopeus merkitään epäluotettavaksi ilman 3D GPS -kiinnitystä.

**Parannettu**

- **Vain luku** -maa-asemat eivät voi enää muuttaa mitään ilma-aluksessa: niiltä estetään parametrikirjoitukset, tehtävän lähetykset, komennot ja RC-ohitus. Aiemmin Vain luku ei estänyt parametrikirjoituksia.
- Asennusohjelma toimii nyt millä tahansa **arm64-kortilla** (Jetson, Orange Pi, Banana Pi ja muut), ei vain Raspberry Pi:llä. Raspberry Pi -kameropaketit ja sarjaportin asetukset otetaan käyttöön vain Pi:llä.
- Sovellus-sivun mukautettu **Palvelimen portti** säilyy päivityksessä (aiemmat versiot palauttivat sen arvoon 80). Hyväksytään vain kokonaisluvut 80–65535.
- **Asennuksen poisto** toimii taas. Se pyytää vahvistuksen ja säilyttää lennon tallenteet, ellei lisää `--delete-recordings`-valitsinta.
- **RTK**: suuret korjausviestit (kuten MSM7 monella satelliitilla) välitetään nyt GPS:lle eikä niitä enää pudoteta.
- Kun kirjautumisesi on vanhentunut, UAVcast-Pro kertoo nyt **olet kirjautunut ulos** ja avaa kirjautumissivun, ja palauttaa sinut sitten sivulle, jolla olit. Aiemmin tämä näytti muita, asiaankuulumattomia virheitä, kuten *Insufficient permissions*.
- Käsin asetettu kameran 2 videoportti säilyy, kun Fleet Manager päivittää maa-aseman kohteet.
- Dokumentaation linkit korjattu.

## v6.5.2 (21. marraskuuta 2026)

- Korjattu: kameran käyttöönotto saattoi näyttää **”Insufficient permissions”**.
- Korjattu: kamera pysähtyi, kun **live-esikatselu** kytkettiin pois päältä tallennuksen ollessa päällä. Video maa-asemalle jatkuu nyt, ja esikatselu sekä tallennus palaavat itsestään, kun videopalvelin on taas käytettävissä.
- Korjattu: kameran palvelu saattoi jäädä jumiin automaattisen videon uudelleenkäynnistyksen jälkeen, kunnes palvelu käynnistettiin uudelleen.

## v6.5.1 (16. marraskuuta 2026)

**Uutta**

- **Kameran tallennus**: tallenna kamera 1 ja kamera 2 yhdellä napsautuksella lentokartalta tai automaattisesti, kun drone on armattu. Tallennus käyttää jo koodattua virtaa, joten se ei kuormita suoritinta lisää eikä keskeytä live-videota maa-asemalle.
- **Tallennustilan hallinta**: tallenna sisäiselle levylle tai USB-muistille tai SSD:lle, pidä vapaa tila varattuna ja poista vanhimmat tallenteet automaattisesti ennen kuin levy täyttyy (tai pysäytä tallennus sen sijaan).
- **Kamera → Tallenteet** -sivu: jokainen lento videoineen ja telemetrioineen, pikkukuvat, käynnissä olevan tallennuksen merkki, MP4-lataukset sekä poisto (vain video tai video ja telemetria).
- **Lennon tarkastelusoitin**: lennon video yhdessä karttareitin, ohjaamonäkymän ja lentotietojen kanssa yhdellä aikajanalla, armaus- ja disarmausmerkinnät ja lentotilamerkinnät, 0,5×–4× nopeus ja kahden kameran asettelut.
- **Tallenna telemetria** -asetus: kun drone on Armattu (oletus), aina yhdistettynä tai pois.
- **ARM / DISARM**-painike lentokartalla, joka vaatii aina vahvistuksen. Lentokontrollerin omat turvatarkistukset ratkaisevat edelleen.
- **Viestit**-luettelo lentokartalla: jokainen lentokontrollerin viesti, ja ajankohtaiset ennen armausta havaitut ongelmat näkyvät erikseen. Viestit, jotka tulevat purskeina, eivät enää katoa.
- **Automaattinen APN**: jätä APN tyhjäksi, ja UAVcast-Pro löytää SIM-kortille sopivan APN:n ja muistaa sen.

**Parannettu**

- **Tyhjennä lentosuunnitelma** poistaa nyt tehtävän lentokontrolleilta ja odottaa vahvistusta. Aiemmin se vain piilotti tehtävän kartalta.
- **AGL**-korkeus näyttää nyt korkeuden lähtöpisteestä (aiemmin se näytti merenpinnan yläpuolisen korkeuden).
- **Ohjaamonäkymä** uudistettiin, joten teksti ei mene päällekkäin millään paneelin koolla. Sivupaneelissa on näkyvä kahva koon muuttamiseen.
- **Kameraikkuna** uudistettiin: se säilyttää kameran oman muodon (ei mustia reunoja), ja säätimet näkyvät, kun osoitin viedään ikkunan päälle.
- **Pienempi videoviive Raspberry Pi 5:llä**: noin puolet suorittimen kuormasta, ei kehyspuskurointia ja täysi kuvataajuus CSI-kameroilla.
- Live-esikatselu palautuu itsestään, jos videopalvelin käynnistyy uudelleen.
- **Vain luku** -käyttäjät voivat katsoa kaiken, mutta eivät enää ohjata dronea tai tallenteita.
- Modeemin automaattinen yhdistäminen korjattu Ubuntulla ja muilla netplan-järjestelmillä. Kytketty modeemi yhdistyy nyt oletuksena automaattisesti.
- Modeemiyhteydet kestävät paremmin, myös modeemit, jotka yhdistyivät ilman internet-osoitetta.
- Modeemisivu näyttää tietonsa heti avautuessaan.
- Asennettu versio näkyy sivupalkissa.

## v6.5.0 (9. marraskuuta 2026)

- Uusi **kameran ääni**: ääni USB-mikrofonista tai USB-kameran sisäisestä mikrofonista, koodattuna Opusiksi. Kameran oma mikrofoni valitaan automaattisesti, jos sellainen on.
- Ääni kulkee **live-esikatselussa** (poista soittimen mykistys kuullaksesi sen), ja sen voi lähettää jokaiselle maa-asemalle erillisenä RTP/Opus-virtana **Videoportti + 2** -portissa GStreamer- tai VLC-vastaanottimille.
- Uusi **äänen ilmaisin** Kamera-sivulla: reaaliaikainen tasomittari, käytössä oleva laite ja selkokielinen syy, jos ääni ei voinut käynnistyä. Vikaantuva mikrofoni ei keskeytä videota koskaan.
- Kameran valinta, joka ei pysty antamaan asetettua resoluutiota, ei enää pysäytä videota: virta siirtyy suurimpaan tuettuun kokoon, ja loki kertoo, mikä resoluutio kannattaa valita.
- Vakava videovirhe käynnistää videoputken automaattisesti uudelleen.
- **Nopeampi NTRIP/RTK-palautuminen**: lyhyen internet-katkon jälkeen korjaukset jatkuvat muutamassa sekunnissa, eikä jopa noin 18 minuutin kuluttua. Hiljainen palvelinyhteys havaitaan 15 s:n sisällä ja yhdistetään uudelleen.
- **Telemetrian kytkin hallitsee nyt pääsyä täysin**: telemetriareititin ei enää hyväksy TCP-yhteyksiä portissa 5760, joten maa-asema, jonka telemetria on pois päältä, ei saa dataa. Jos yhdistit TCP 5760:n kautta, lisää tietokoneesi maa-asemaksi ja yhdistä UDP:llä.
- Kun maa-aseman **Ota päätepiste käyttöön** kytketään pois, sen video ja ääni pysähtyvät nyt myös, eivät vain telemetria.
- Lentokartan Light- ja Dark-tasot eivät enää näytä ”API key required”.
- Korkeusnimet vaihdettiin ilmailutermeiksi: **Suht → AGL** ja **MSL → AMSL**.
- Korjattu: palvelutoiminnot (live-esikatselun kytkentä, kameran käynnistys ja pysäytys) epäonnistuivat kehitysasennuksissa.

## v6.4.3 (2. lokakuuta 2026)

- **Lentokontrollerin yhteys rakennettiin uudelleen luotettavuuden vuoksi**: yhteys yhdistyy itsestään uudelleen lentokontrollerin uudelleenkäynnistyksen, USB-häiriön tai myöhäisen virrankytkennän jälkeen.
- Uusi **automaattinen portti ja siirtonopeus** (oletus myös päivityksen jälkeen): UAVcast-Pro löytää lentokontrollerin, muistaa, mikä toimi, ja seuraa sitä, jos laitteen nimi muuttuu.
- Uusi **Tunnista automaattisesti** -painike ja reaaliaikainen **Yhteyden tarkistus** Lentokontrolleri-sivulla. Se näyttää vaihe vaiheelta, onko laite löytynyt, saako se dataa ja tavoittaako telemetria kunkin maa-aseman. Ensimmäiseen löytyneeseen ongelmaan on selkokielinen korjausohje.
- Telemetria ja video **käynnistyvät virran kytkennässä odottamatta internetiä** ja alkavat striimata heti, kun yhteys on valmis, riippumatta siitä, kuinka kauan modeemilla kestää.
- Uudistettu **yleisnäkymän tilakortti**, jossa on yleinen terveysyhteenveto, GPS-kiinnityksen tyyppi, akku, matkapuhelinverkon signaali, maa-aseman liikenne ja virransyötön (alijännitteen) varoitus.
- **Lokilataukset** sisältävät nyt `diagnostics.txt`-tilannekuvan (asetukset, sarjaportit, virta- ja USB-tapahtumat).
- Ohjaintyypin valinta poistettiin (vain ArduPilot); yhteysasetukset otetaan käyttöön heti ilman uudelleenkäynnistystä.

## v6.4.2 (26. heinäkuuta 2026)

- Luotettavammat asennukset vähätehoisilla korteilla (Pi Zero 2 W), ja aikaarvio on realistisempi.
- Täydellinen, pysyvä lokitus kaikissa palveluissa, pakattuna ladattavaan lokiarkistoon, ja selkeämpi lentokontrollerin yhteyslokitus.
- Korjattu: puuttuva tai virheellinen kohteen IP-osoite saattoi rikkoa lentokontrollerin yhteyden. Tällaiset osoitteet hylätään nyt käyttöliittymässä, ja telemetriareititin ohittaa ne.

## v6.4.1 (9. heinäkuuta 2026)

- Uusi **kahden kameran striimaus**: striimaa kaksi kameraa samaan aikaan, kummallakin oma resoluutio, FPS ja bittinopeus.
- Uusi **suorittimen kuorman ilmaisin** Kamera-sivulla, joka varoittaa, kun ohjelmistokoodaus H.264:llä lähestyy rajaa.
- **Lentokartta** näyttää videoikkunan jokaiselle aktiiviselle virralle, ja ne voi piilottaa välilehtinä kartan alareunassa.
- Asennusohjelma ratkaisee uudelleennimetyt kamerapaketit (`rpicam-apps` → `rpicam-apps-core`) ja GStreamer-liitännäiset, ja korjaa asennukset uudemmilla Raspberry Pi OS:llä ja Debianilla.
- CSI-striimaus siirtyy GStreamer x264 -putkeen, kun rpicam-apps ei tue H.264:ää (Raspberry Pi OS Lite / Debian trixie Pi 5:llä).
- Monikameran ja kaksoisvirran käynnistys onnistuu luotettavasti jokaisella tuetulla käyttöjärjestelmällä, ja virta palautuu automaattisesti, jos se pysähtyy.
- Tukemattomat resoluutiot eivät enää estä kameran käynnistymistä (mukaan lukien **Käytä kameran 1 resoluutiota**): kaappaus siirtyy varatilaan ja tulos skaalataan.

## v6.4.0 (20. toukokuuta 2026)

- Uusi **Datavirrat**-sivu: mukautettuja telemetriakojelautoja kaavioineen, mittareineen, sparkline-kaavioineen ja numeerisine ruutuineen, sidottuina mihin tahansa MAVLink-arvoon tai `NAMED_VALUE_FLOAT`-signaaliin. Useita kojelautoja, asettelu vedetään ja muutetaan kokoa, ja historia säilyy sivun latausten välillä.
- Uudet **telemetriainjektorit** (Lentokontrolleri → Injektorit): syötä ulkoisen anturin data MAVLink-virtaan HTTP:n, UDP:n tai sarjaportin kautta muodossa `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Kuuntelijat käynnistyvät käynnistyksessä ilman, että verkkokäyttöliittymä on auki.
- Uusi **NTRIP / RTK** -välilehti: yhdistä NTRIP-palvelimeen, selaa sen liityntäpisteitä ja striimaa RTCM-korjaukset lentokontrollerille, myös TLS-palvelimilta.
- Kiitos Bobby Russellille ominaisuustoivomuksesta ja palautteesta hänen korkean ilmapallolentonsa kokemuksista, jotka innoittivat datavirtoja ja injektoreita.

## v6.3.2 (13. huhtikuuta 2026)

- Riippuvuuksien päivityksiä turvallisuuden ja suorituskyvyn vuoksi (Vite, Axios, taustajärjestelmän ja käyttöliittymän kirjastot, Rust-paketit).

## v6.3.1 (20. maaliskuuta 2026)

- Asennusohjelma korjattu Raspberry Pi Compute Module -moduulilla.
- Lisää siirtonopeusvaihtoehtoja sarjatelemetrialle.
- Parempi virheenkäsittely ja palaute.
- Riippuvuuksien päivityksiä.

## v6.3.0 (19. helmikuuta 2026)

- Uusi **Laivastonhallinta**: yhdistä UAVcast-Pro-laitteet Fleet Manageriin, jotta koko laivastoa voi valvoa ja hallita yhdestä paikasta.
- Yhtenäinen ulkoasu UAVcast-Prossa, Fleet Managerissa ja kaupassa.
- Live-esikatselu mukautetuille putkille RTSP-virroilla Kamera-sivulla.

## v6.2.3 (12. tammikuuta 2026)

- Useat CSI-kamerat näkyvät kukin omana laitteenaan (esimerkiksi ”Raspberry Pi Camera 0 - imx219” ja ”Raspberry Pi Camera 1 - imx708”).
- CSI-kameroiden resoluutiot ja enimmäis-FPS tunnistetaan kytketystä anturista.

## v6.2.2 (5. tammikuuta 2026)

- Sivupalkin kategoriat.
- Korjattu sovelluksen palautus tietokantavarmuuskopiosta.
- Parannetut lentokartan kuvakkeet.
- Linkki muutolokiin päivityskortissa.
- Korjattu tallenteiden tallentuminen väärään kansioon.
- Asennusohjelma lisää `rpicam-apps`-paketin Ubuntulle ja Debianille Raspberry Pi:llä CSI-kameroita varten ja nostaa CMA-muistia (128 MB → 512 MB) tiedostossa `config.txt` monikamera-asetuksia varten.
- Korjattu kameran manuaalinen vaihto RC-kanavan vaihdon poistamisen jälkeen.
- Korjattu MAVLink-datan lataus Radio- ja Tarkastelija-välilehdillä ilman sivun uudelleenlatausta.

## v6.2.1 (29. joulukuuta 2025)

- Kiinan kieli (perinteinen).
- Parannettu lisenssin vahvistus. Osa käyttäjistä ei voinut poistaa vanhojen laitteiden rekisteröintiä.

## v6.2.0 (20. joulukuuta 2025)

- **arm64- ja amd64-tuki**: UAVcast-Pro ei ole enää rajattu Raspberry Pi:hin, ja se toimii NVIDIA Jetsonilla, x86/x64-tietokoneilla ja muilla arm64/amd64-laitteilla.

## v6.1.0 (7. joulukuuta 2025)

- **Kahden kameran tuki** ja välitön vaihto käyttöliittymästä tai RC-kanavasta (kanavat 1–18).

## v6.0.5

- Korjattu telemetriaportin tallentuminen, kun se poikkesi arvosta 14550.
- Korjattu päätepisteiden nimiristiriidat, kun useilla kohteilla on sama IP ja eri portit.

## v6.0.4

- Tuki kaikille ArduPilot-ilma-alustyypeille, VTOL mukaan lukien.
- Vakaampi MAVLink-yhteyden käsittely.

## v6.0.3

- Uusi **Lentoanalytiikka**-sivu, jolla MAVLink-data näkyy kaavioina.
- MAVLink-tallennus tiedostoon analysointia varten.
- Tiukemmat käyttöoikeudet vain luku -käyttäjille.

## v6.0.2

- MAVLink-järjestelmän tunnus ja MAVLink-versio tunnistetaan lentokontrollerilta.

## v6.0.1

- Luotettavampi asennusohjelma vähäresurssisilla laitteilla, kuten Raspberry Pi Zero 2 W:llä.
- Parannettu UART-asetus Pi Zero 2 W:llä.

## v6.0.0

- Suuri julkaisu: taustajärjestelmä kirjoitettiin uudelleen Rustilla suorituskyvyn ja pienemmän resurssien käytön vuoksi, ja paketti on noin 70 % pienempi.
- Uudet sivut **Lentokartta**, **Lentosuunnittelu**, **MAVLink-tarkastelija** ja **Radio**.
- Uusi **verkon prioriteetti** -asetus, jolla valitaan Wi-Fi ja modeemi.
- Uusi **Käyttäjienhallinta** rooleineen.
- Uusi kamerankäsittely ja live-esikatselu MediaMTX:n pohjalta.
- v6 käyttää uutta tietokantaa: v4:n ja v5:n asetuksia ei voi tuoda.

Source: https://docs.uavmatrix.com/fi/reference/changelog/
