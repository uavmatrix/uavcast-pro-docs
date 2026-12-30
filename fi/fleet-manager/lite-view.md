# Kevyt näkymä

> Kevyt näkymä on Fleet Managerin puhelimen kokoinen ohjausnäkymä: parvilista, akku, GPS ja korkeus reaaliajassa, lentotilat sekä lentosuunnitelman käynnistys, tauko ja RTL.

**Kevyt ohjaus** on puhelimelle sopiva Fleet Managerin versio kentällä käytettäväksi: isot painikkeet, vain olennainen ja reaaliaikaiset päivitykset puhelimen mobiilidatan kautta.

## Avaa kevyt näkymä

Kirjaudu puhelimellasi Fleet Manageriin. Avaa valikko ja valitse **Parvi → Kevyt näkymä**. Pääset suoraan myös osoitteeseen `https://fleet-manager.uavmatrix.com/lite`. Lisää osoite aloitusnäytölle, niin pääset siihen yhdellä napautuksella.

## Parvilista

Luettelossa näkyy jokainen drone sen tilan ja akun kanssa (oranssi alle 40 %, punainen alle 20 %). Lisäksi näkyvät merkki **Live-päivitykset käytössä** ja laskuri **n online / n yhteensä**. Napauta dronea, niin avautuu sen ohjausnäkymä.

![Kevyen näkymän parvilista puhelimella: useita dronia, niiden tila ja akku](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Kevyt näkymä 390 × 844 puhelimella: parvilista, jossa 33 online / 46 yhteensä, sekä lentotila ja akku kullekin dronelle.*

## Dronen näkymä

- Bannerit **Kulkuneuvo armattu** ja **Failsafe aktiivinen**.
- Kortit **Akku**, **GPS**, **Korkeus** ja **Nopeus**.
- **Laitteen tunnus**, **Organisaatio**, **Sijainti** ja **Näytä kaikki tiedot** (avaa koko dronen sivun).

![Kevyen näkymän dronen näkymä: armattu-banneri, tilakortit ja ohjauspainikkeet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Kevyt näkymä armatusta dronesta tilassa AUTO: banneri Kulkuneuvo armattu, kortit Akku, GPS, Korkeus ja Nopeus sekä tila- ja lentosuunnitelmapainikkeet.*

### Turvallisuustila

Kevyt näkymä näyttää joko **ARMATTU** (*Moottorit aktiivisia – ole varovainen*) tai **DISARMATTU** (*Turvallista lähestyä*). Siinä ei ole armaus- eikä disarmauspainiketta: **Turvallisuussyistä Arm ja Disarm tulee tehdä maa-asemalla (QGC, Mission Planner).**

### Lentotila (omistaja ja ylläpitäjä)

**Pikavalinnat** näyttää kulkuneuvotyypillesi yleisimmät tilat, **Kaikki tilat** koko listan. Turvalliset tilat vaihtuvat yksinkertaisen vahvistuksen jälkeen. Navigointi- ja vaaralliset tilat kysyvät **Vaihdetaanko tilaan *MODE*?** ja vaativat tiukemman tarkistuksen, kuten [ohjauspaneelissa](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/#flight-mode).

### Lentosuunnitelman ohjaus (omistaja ja ylläpitäjä)

Dronella jo olevalle lentosuunnitelmalle:

- **Käynnistä** / **Jatka**, **Tauko**, **RTL** ja **Lopeta**, kukin vahvistuksella. Roverit käyttävät keskeyttämiseen ja pysäyttämiseen HOLD-tilaa LOITERin sijaan.
- **Hyppää välipisteeseen**: valitse numero painikkeilla − ja +, ja valitse sitten **Hyppää WP n:ään**. **Tällä hetkellä välipisteessä n** näyttää edistymisen.
- **Päivitä suunnitelman tiedot** lataa lentosuunnitelman dronelta uudelleen.

Jos dronella ei ole lentosuunnitelmaa, näet tekstin **Lentosuunnitelmaa ei ole ladattu**. Lähetä siihen ensin lentosuunnitelma tietokoneella ([Lentosuunnitelmat](https://docs.uavmatrix.com/fi/fleet-manager/missions/)).

Source: https://docs.uavmatrix.com/fi/fleet-manager/lite-view/
