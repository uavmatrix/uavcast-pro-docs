# Karttapeitot

> Näytä ilmatila, lentokentät, sadetutka, tuuli ja ilmaliikenne MavCraft GCS:n kartalla, hae ilmainen openAIP-avain ja valitse tunnisteet, suuntaviivat sekä suunnittelun oletukset.

Nämä **Kartta**-välilehden osiot valitsevat, mitä kartan päälle piirretään. Itse kartasta katso [Kartta](https://docs.uavmatrix.com/fi/mavcraft/settings/map/).

## Ilmatila ja lentokentät

![Ilmatila ja lentokentät -osio: Ilmatila päällä, tyypit Kielletty, Rajoitettu, Vaara, Valvottu ja Muu, Piilota yläpuolella 1500 m, täyttö, Tehtävätarkistus ja kenttä openAIP-avaimelle](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-airspace.webp)

Ilmatila tarvitsee ilmaisen avaimen openAIP:stä:

1. Luo tili osoitteessa [openaip.net](https://www.openaip.net/) ja kirjaudu sisään.
2. Avaa profiilisi ja mene kohtaan **API clients**.
3. Luo asiakas ja kopioi sen **API key**.
4. Liitä se kenttään **openAIP-avain** ja napsauta **Tallenna**.

Valitse sitten, mitkä tyypit näytetään, ja piilota ilmatila, joka alkaa kaukana yläpuolellasi, kohdasta **Piilota yläpuolella**. **Tehtävätarkistus** varoittaa Suunnittelussa, kun reitti ylittää ilmatilan tai tulee lentokentän lähelle.

- **Hae kartan liikkuessa** lataa ilmatilan näkyvien maiden alueilta ja säilyttää sen lentämistä varten ilman verkkoa.
- **OpenAir-tiedostot** tuo tiedoston viranomaiselta tai kerholtasi. Se ei tarvitse avainta.
- **Lentokentät**, **Helikopterikentät** ja **Rengas lentokenttien ympärillä** eivät tarvitse avainta. Napsauta **Päivitä** kerran ladataksesi lentokenttäluettelon.

> **varoitus**
>
> Tämä on vain suunnittelua varten. Tarkista aina viralliset kartat ja NOTAMit ennen lentoa.

## Sää

![Sään ensimmäinen osa: sadetutka lähteineen, peittävyys ja animaatio, sekä tuuli korkeudella, tyylillä, tiheydellä, sääpalkilla ja ennusteella](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-weather-radar.webp)

- **Näytä sadetutka:** viimeisen kahden tunnin sade liikkuvana kuvana. **Tutkan lähde** voi olla myös NEXRAD Yhdysvalloille tai oma osoitteesi.
- **Näytä tuuli:** tuuli liikkuvina viivoina tai nuolina. **Korkeus: Auto** seuraa kulkuneuvoasi.
- **Sääpalkki kartalla:** liukusäätimet ajalle ja korkeudelle suoraan kartalla.
- **Ennuste:** tuuli jopa 12 tuntia eteenpäin.

![Sään toinen osa: lähtöpaikan briiffauksen kohde, Avaa briiffaus, Lisää sää-mittari ja Omat rajat tuulelle, puuskalle, sateelle, ukkoselle, lämpötilalle ja Kp-indeksille](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-weather-limits.webp)

**Avaa briiffaus** näyttää sään lähtöpaikallasi tunti tunnilta ja sanoo **Go**, **Varoitus** tai **No-go** vertaamalla sitä kohtaan **Omat rajat**. Aseta rajat dronesi käyttöohjeen mukaan.

Tuulikartat ovat ilmaisia ei-kaupalliseen käyttöön. Kaupalliset käyttäjät lisäävät oman [Open-Meteo](https://open-meteo.com/en/pricing)-avaimensa osion alareunassa.

## Liitännäisen tasot

Liitännäiset voivat lisätä omia karttatasojaan, kuten NOTAMit tai laivaliikenteen. Kun olet asentanut liitännäisen, sen tasot luetellaan tässä, kukin omalla kytkimellään. Katso [Liitännäiset](https://docs.uavmatrix.com/fi/mavcraft/plugins/).

## Telemetriakaista

![Telemetriakaista-osio: Näytä Lennä-näkymässä päällä, tekstin koko Normaali ja valintaruutu jokaiselle arvolle](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-tele-strip.webp)

Pieni kortti Lennä-näkymässä, jossa ovat tärkeimmät luvut. Valitse tekstin koko ja rastita haluamasi arvot.

## Suuntaviivat

![Suuntaviivat-osio: kytkimet suunta-, navigointi-, välipiste-, kurssi- ja käännösviivoille väreineen, viivan pituus, tuulinuoli, läheisyys, tiedot hiiren päällä sekä kulkuneuvon kuvake ja sen koko](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-lines.webp)

Värilliset viivat näyttävät, mihin kulkuneuvo osoittaa ja minne se on menossa. **Selite kartalla** lisää viivojen nimet kartalle.

Tässä osiossa on myös **Tuulinuoli**, esteet **Läheisyys**-antureista, tiedot, jotka näet viedessäsi hiiren kulkuneuvon päälle, sekä kulkuneuvon kuvakkeen koko ja ulkoasu.

| Viiva | Väri | Näyttää |
| --- | --- | --- |
| Suunta | Punainen | Minne nokka osoittaa |
| Navigointi | Vihreä | Suunta, jonka autopilotti haluaa |
| Välipiste | Oranssi | Suunta nykyiseen välipisteeseen |
| Kurssi | Musta | Minne kulkuneuvo todella liikkuu |
| Käännös | Syaani | Kaari, jota se lentää juuri nyt |

## Kulkuneuvon tunnisteet

![Kulkuneuvon tunnisteet -osio: Näytä asetettuna Parvi, ja valittuina Nimi, Tila, Korkeus ja Akku %](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-vehicle-label.webp)

Tunniste jokaisen kulkuneuvon yläpuolella. **Parvi** näyttää tunnisteet, kun kulkuneuvoja on enemmän kuin yksi. Napsauta tunnisteeseen haluamasi arvot. Myös omien Lua-skriptiesi arvot näkyvät täällä:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-liikenne

![ADS-B-liikenne-osio: Näytä liikenne päällä, Näytä demoliikenne, kutsutunnus ja korkeus sekä Liikenteen lähde Vain kulkuneuvo](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-adsb.webp)

Näyttää lähellä olevat miehitetyt ilma-alukset. **Liikenteen lähde** kertoo, mistä ne tulevat:

- **Vain kulkuneuvo:** dronessa oleva ADS-B-vastaanotin.
- **Paikallinen vastaanotin (SBS):** dump1090, readsb tai PiAware verkossasi. Kirjoita sen osoite ja portti, yleensä `30003`.
- **Internet:** ilmainen, mutta muutaman sekunnin myöhässä ja aukkoinen. Älä koskaan käytä sitä törmäyksen välttämiseen.

**Näytä demoliikenne** näyttää keksittyjä ilma-aluksia, jotta näet, miltä se näyttää.

### Purjelentokoneet ja läheisyysvaroitukset

![Purjelentokoneet (OGN) -osio: Näytä purjelentokoneet ja riippuliitimet pois, sekä läheisyysvaroituksen etäisyydet: varoitus 1000 m etäisyydellä ja 150 m korkeudella, tiedote 3000 m etäisyydellä ja 300 m korkeudella](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-ogn.webp)

- **Näytä purjelentokoneet ja riippuliitimet:** lisää FLARM-, FANET- ja OGN-seurantalaitteet Open Glider Network -palvelusta internetin kautta.
- **Varoitus etäisyydellä** ja **Tiedote etäisyydellä:** kuinka lähellä ilma-aluksen täytyy olla, sivusuunnassa ja korkeudessa, ennen kuin saat varoituksen. Saat varoituksen myös, jos sen kurssi tuo sen yhtä lähelle 30 sekunnin kuluessa.

## Suunnittelu

![Suunnittelu-osio: oletuskorkeus 30 m, nousukorkeus 10 m, korkeuskehys Suhteellinen, tarkista korkeus pois, välipisteen tyyppi Suora, pito, hyväksymissäde ja risteilynopeus](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-planning.webp)

Uusien välipisteiden aloitusarvot kohdassa [Suunnittele](https://docs.uavmatrix.com/fi/mavcraft/plan/). Jo olemassa olevat välipisteet eivät muutu.

- **Korkeuden viitekehys:** mistä korkeus mitataan: kotipisteestä, merenpinnasta tai alla olevasta maasta.
- **Tarkista korkeus:** pitää uudet välipisteet samalla korkeudella maanpinnasta, myös mäissä.
- **Välipisteen tyyppi:** **Suora** lentää pisteestä toiseen. **Spline** lentää sujuvaa kaarta (ArduCopter ja Rover).
- **Hyväksymissäde:** 0 käyttää kulkuneuvon omaa asetusta.
- **Risteilynopeus (ajoille):** käytetään vain lentoajan laskemiseen.

## Osoittimen tiedot

![Osoittimen tiedot -osio: Osoittimen tiedot -ruutu päällä, sijainti Osoitin ja Koordinaatit Desimaali](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-cursor-info.webp)

Pieni ruutu Suunnittele-kartalla, jossa ovat hiiren alla olevan kohdan sijainti ja maanpinnan korkeus sekä etäisyys viimeisestä välipisteestä ja kotipisteestä. Se voi seurata hiirtä tai pysyä nurkassa. **Koordinaatit** voivat olla desimaaleina, asteina, minuutteina ja sekunteina tai MGRS-muodossa.

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/map-overlays/
