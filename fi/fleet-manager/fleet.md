# Parvi

> Parvi-sivulla on kaikki organisaatiosi dronet reaaliaikaisine tiloineen, akkutietoineen ja viimeisine yhteyksineen. Sivulta parität dronet ja avaat ohjaimet.

**Parvi** (sivupalkki **Parven hallinta → Parvi**) listaa kaikki valitun organisaation dronet. Tiedot päivittyvät reaaliajassa, joten voit pitää sivua auki seinänäytöllä [Parven kartan](https://docs.uavmatrix.com/fi/fleet-manager/map/) vieressä.

![Parvi-sivu, jolla on ruudukko drone-kortteja. Kortit näyttävät tilan (ONLINE tai OFFLINE), akun varauksen ja Viimeksi nähty -ajan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Parvi-sivu, jolla on 46 dronea (Dronet (46)): ONLINE-kortit akun varauksineen ja himmennetyt OFFLINE-kortit Viimeksi nähty -ajoineen.*

## Dronekortit

Otsikossa lukee **Dronet (n)**. Jokaisessa kortissa näkyy:

- **Nimi** ja tilamerkki: **ONLINE**, **OFFLINE** tai **PARITUS**.
- **Akku** prosentteina. Se muuttuu keltaiseksi alle 50 %:n ja punaiseksi alle 20 %:n varauksella.
- **Viimeksi nähty**, suhteellisena aikana. OFFLINE-kortit ovat himmennettyjä.
- **Paritettava uudelleen**, kun drone on paritettava vielä kerran (katso [Dronen uudelleenparitus](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Drone merkitään offline-tilaan, kun UAVcast-Prosta ei ole kuulunut viestiä **20 sekuntiin**. UAVcast-Pro lähettää heartbeat-viestin 5 sekunnin välein.

Kussakin kortissa on kaksi painiketta:

- **Toiminnot** avaa [ohjauspaneelin](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/): lentotilat, arm ja disarm sekä tehtävät.
- **Tiedot** avaa [dronen sivun](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/): reaaliaikaisen telemetrian, päätteen ja lokit, järjestelmätoiminnot, nimen vaihdon ja poiston.

## Sivun painikkeet

- **Parita laite** käynnistää [paritusoppaan](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/). Vain omistajat ja ylläpitäjät.
- **Päivitä** lataa listan uudelleen.
- **Tarvitsetko lisää laitteita?** → **Näytä tilaukset** avaa UAVmatrix-kaupan, josta voit ostaa lisää UAVcast-Pro-lisenssejä. Katso [Lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).

## Uudelleenparituksen ilmoitus

Kun yksi tai useampi drone käyttää vanhempaa yhteystodistusta, sivun yläreunassa on ilmoitus **n drone(ta) on paritettava uudelleen**. Parita jokainen luetteloitu drone kerran uudelleen. Sen nimi ja historia säilyvät. Katso [Dronen uudelleenparitus](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Parvi-sivu, jolla on uudelleenparituksen ilmoitus ja kahdessa kortissa merkki Paritettava uudelleen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Parvi-sivu, jolla on ilmoitus 2 dronea on paritettava uudelleen ja merkki Paritettava uudelleen kahdessa kortissa.*

## Vinkkejä suurille parville

- **Nimeä dronet kartan mukaan.** Nimet näkyvät kartan nimilapuissa ja kytkentälistoissa. Rekisterinumero tai rooli (”Inspection-07”) on parempi kuin oletusarvoinen isäntänimi. Nimeä drone uudelleen dronen sivulta.
- **Anna jokaiselle dronelle oma väri.** Fleet Manager antaa värit automaattisesti 24 värin paletista. Aseta kiinteä väri ohjauspaneelissa (**Vaihda väriä kartalla**) dronelle, jonka tiimin pitää tunnistaa yhdellä silmäyksellä.
- **Erota asiakkaat organisaatioilla.** Drone kuuluu tasan yhteen organisaatioon. Jos toimit useille asiakkaille, jotka saavat nähdä vain omat dronensa, anna jokaiselle asiakkaalle oma organisaatio.

Source: https://docs.uavmatrix.com/fi/fleet-manager/fleet/
