# Sovellus, lokit ja ohje

> Vaihda MavCraft GCS:n teema, kieli ja yksiköt, hallitse liitännäisiä ja päivityksiä, etsi ja toista lentolokit sekä lähetä diagnostiikka tuelle.

Nämä sivupaneelit ovat **vasemmassa reunassa**. Ne koskevat MavCraftia itseään, eivät yhtä kulkuneuvoa.

## Ulkoasu

![Ulkoasu-osio: teema Tumma tai Vaalea, käyttöliittymän koko väliltä 80–150, kieli ja Aloitusnäkymä päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/app-appearance.webp)

- **Teema:** tumma, tai vaalea kirkkaassa päivänvalossa.
- **Käyttöliittymän koko:** tekee kaiken suuremmaksi tai pienemmäksi. **Ctrl +**, **Ctrl −** ja **Ctrl 0** tekevät saman.
- **Kieli:** MavCraft puhuu 36 kieltä. Muutos tapahtuu heti.
- **Aloitusnäkymä:** näkyy Lennä-näkymässä, kun dronea ei ole yhdistetty. Siinä ovat dronesi ja viimeksi tekemäsi asiat.

## Yksiköt

![Yksiköt-osio: järjestelmät Metrinen, Imperiaalinen ja Ilmailu sekä valinta etäisyydelle, korkeudelle, nopeudelle, nousunopeudelle ja lämpötilalle](https://docs.uavmatrix.com/fi/img/mavcraft/settings/app-units.webp)

Valitse **Järjestelmä** tai aseta kukin yksikkö itse. **Ilmailu** käyttää korkeudessa jalkoja, solmuja ja jalkoja minuutissa, mutta etäisyydessä metrejä.

Yksiköt muuttavat vain sitä, mitä näet. Kulkuneuvon parametrit säilyttävät omat yksikkönsä.

## Liitännäiset

![Liitännäiset-osio: Kaikki liitännäiset pois asetettuna Pois ja painike Avaa Liitännäiset](https://docs.uavmatrix.com/fi/img/mavcraft/settings/app-plugins.webp)

**Kaikki liitännäiset pois** pysäyttää kaikki liitännäiset kerralla. Käytä sitä, kun haluat selvittää, aiheuttaako jokin liitännäinen ongelman. **Avaa Liitännäiset** näyttää luettelon liitännäisistä, jotka voit asentaa. Katso [Liitännäiset](https://docs.uavmatrix.com/fi/mavcraft/plugins/).

### Lentävien liitännäisten rajat

![Rajat lentäville liitännäisille -osio: suurin korkeus 120 m, suurin etäisyys kotipisteestä 500 m, suurin nopeus 15 m/s, alin akkutaso 25 %, suurin kallistus 60° ja pisin tehtävä 30 minuuttia](https://docs.uavmatrix.com/fi/img/mavcraft/settings/app-limits.webp)

Mikään lentävä liitännäinen ei voi mennä näiden rajojen ulkopuolelle, myös tekoälyagentit mukaan lukien. Päätät myös kullekin dronelle ja kullekin liitännäiselle, saako se lentää lainkaan. Katso [Agentinhallinta](https://docs.uavmatrix.com/fi/mavcraft/plugins/agent-control/).

## Päivitykset

- **Tarkista päivitykset** etsii uuden version, kun sovellus käynnistyy ja muutaman tunnin välein. Mitään ei ladata tai asenneta, ennen kuin itse valitset.
- **Kanava:** **Vakaa** on kaikille. **Beta** saa uudet ominaisuudet aiemmin.
- **Tarkista nyt** etsii heti.

Päivitystä ei asenneta koskaan, kun kulkuneuvo on armattu.

## Avaa tiedostot

MavCraft avaa telemetrialokit (`.tlog`), lentolokit (`.bin`, `.ulg`) ja lentosuunnitelmat (`.plan`, `.waypoints`), kun kaksoisnapsautat niitä. Tehdäksesi siitä oletussovelluksen:

**Windows**

Napsauta lokia hiiren oikealla painikkeella ja valitse **Avaa sovelluksella › Valitse toinen sovellus**. Valitse MavCraft GCS ja rastita **Aina**.

**macOS**

Valitse loki Finderissa ja paina **⌘I**. Kohdassa **Avaa sovelluksella** valitse MavCraft GCS ja napsauta **Vaihda kaikki**.

**Linux**

Napsauta lokia hiiren oikealla painikkeella ja valitse **Avaa sovelluksella**. Valitse MavCraft GCS ja aseta se oletukseksi. Tämä vaatii `.deb`- tai `.rpm`-paketin.

## Lokit

**Lokit**-sivupaneeli tallentaa jokaisen lennon ja toistaa sen.

### Tallennus

![Tallennus-osio: telemetrialoki Aina, kansio, tallenna loki jokaisen lennon jälkeen päällä, vanhojen lokien poisto Ei koskaan ja CSV-lokin tallennus pois päältä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/logs-recording.webp)

- **Telemetrialoki:** **Aina** tallentaa kaiken heti, kun yhdistät. **Vain aseistettuna** säilyttää vain istunnot, joissa kulkuneuvo oli armattu.
- **Kansio:** missä lokit tallennetaan. Kansiokuvake avaa sen.
- **Tallenna loki jokaisen lennon jälkeen:** tekee yhden tiedoston per lento.
- **Poista vanhat lokit:** poistaa tätä vanhemmat telemetrialokit. Kulkuneuvolta ladatut lokit säilyvät.
- **Tallenna CSV-loki:** kirjoittaa myös tiedoston, jonka voi avata taulukkolaskennassa.
- **Lisää kirjanmerkki:** merkitsee tämän hetken lokiin. Paina lennon aikana **B**.

### Operaattorin loki

![Operaattorin loki -osio, vielä tyhjä: komennot, tilanvaihdot, parametrikirjoitukset ja kirjanmerkit näkyvät täällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/logs-operator.webp)

Luettelo teoistasi: komennot, tilanvaihdot, muutetut parametrit ja kirjanmerkit. Mukana ovat aika ja kulkuneuvon vastaus.

### Lokitiedostot

![Lokit-osio, jossa on painike Avaa loki toistettavaksi](https://docs.uavmatrix.com/fi/img/mavcraft/settings/logs-files.webp)

Lokisi, uusin ensin. **Toisto** toistaa lennon uudelleen kartalla ja HUD:ssa. **Vie** tallentaa lennon CSV-muodossa, KML-muodossa Google Earthille tai GPX-muodossa.

## Ohje

**Ohje**-sivupaneelissa on versionumero, linkit ja pikanäppäimet, ja se auttaa, kun jokin on vialla.

### Diagnostiikka

![Diagnostiikka-osio: Lataa diagnostiikka, Kopioi diagnostiikka, Avaa ongelmasivu, yksityiskohtainen lokitus pois päältä ja sovelluksen loki Näytä-painikkeella](https://docs.uavmatrix.com/fi/img/mavcraft/settings/help-diagnostics.webp)

Jos jokin ei toimi:

1. Kytke päälle **Yksityiskohtainen lokitus**.
2. Saa ongelma tapahtumaan uudelleen.
3. Napsauta **Lataa diagnostiikka** ja lähetä tiedosto tuelle tai liitä se GitHubin ongelmaan.

Avaimet, tunnukset ja salasanat poistetaan tiedostosta. Mitään ei lähetetä itsestään. Rastita **Sisällytä uusin lentoloki** vain, jos haluat jakaa, missä lensit.

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/app/
