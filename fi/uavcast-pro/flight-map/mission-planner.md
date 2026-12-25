# Lentosuunnittelu-välilehti

> Suunnittele välipistelentosuunnitelma UAVcast-Pro-lentosuunnittelussa, aseta korkeuden viitekehys ja säde, tallenna se .waypoints-tiedostona ja lähetä se ArduPilot-lentokontrollerille.

Lentosuunnittelu-välilehdellä voit suunnitella yksinkertaisen välipistelentosuunnitelman selaimessa ja lähettää sen lentokontrollerille UAVcast-Pron kautta mistä tahansa, mistä verkkokäyttöliittymä on tavoitettavissa. Lentosuunnitelmat tallennetaan samassa `.waypoints`-muodossa (QGC WPL 110), jota Mission Planner ja QGroundControl käyttävät, joten voit siirtää niitä työkalujen välillä. Avaa **Lentokartta → Lentosuunnittelu**.

![Lentosuunnittelu-välilehti, jossa satelliittikartta, tyhjä välipistetaulukko ja painikkeet Tallenna, Lataa, Lähetä, Lue ja Tyhjennä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Lentokartta → Lentosuunnittelu ennen kuin yhtään välipistettä on lisätty. Lisää välipiste napsauttamalla karttaa.*

## Suunnittele lentosuunnitelma

1. Napsauta karttaa sinne, minne ensimmäisen välipisteen pitäisi tulla. Ensimmäisellä kerralla **Aseta oletusarvot** kysyy kohdat **Oletuskorkeus (metriä)**, **Välipisteen säde (metriä)** ja **Korkeuden viitekehys**. Valitse **Jatka**.
2. Lisää välipisteitä napsauttamalla karttaa. Siirrä merkkiä vetämällä sitä.
3. Säädä jokaista välipistettä taulukossa: **Kork. (m)**, **Viitekehys** ja **Säde (m)**. Poista välipiste sarakkeesta **Toiminto**.
4. Tarkista reitin kokonaisuus kentistä **Välipisteitä** ja **Etäisyys**.

| Oletus | Arvo | Vaihtoehdot |
| --- | --- | --- |
| **Oletuskorkeus (metriä)** | `100` | mikä tahansa |
| **Välipisteen säde (metriä)** | `30` | mikä tahansa |
| **Korkeuden viitekehys** | **Suhteellinen** | **Suhteellinen** (kotipisteen yläpuolella), **Absoluuttinen** (merenpinnan yläpuolella), **Maasto** (maanpinnan yläpuolella, vaatii maastotiedot lentokontrollerilla) |

Taulukossa viitekehykset lyhennetään muotoon **Suht**, **Abs** ja **Maast.**. Välipisteet lähetetään komentona `MAV_CMD_NAV_WAYPOINT`.

## Lähetys lentokontrollerille

1. Valitse kohdasta **Lentokontrolleri** **Lähetä**.
2. Vahvista **Lähetä lentosuunnitelma**. Ikkuna varoittaa, että se korvaa lentokontrollerin lentosuunnitelman.
3. Näet viestin *Lentosuunnitelma lähetetty lentokontrolleriin*.

- **Lue** lataa lentokontrollerilla olevan lentosuunnitelman suunnittelijaan.
- **Tyhjennä** poistaa välipisteet suunnittelijasta.

Lennä lentosuunnitelma käyttämällä **Käynnistä**-painiketta lentokartan välilehdellä **Toiminnot** tai vaihtamalla AUTO-tilaan lähettimestäsi tai maa-asemastasi.

## Tiedostojen tallennus ja lataus

Kohdassa **Tiedostot**:

- **Tallenna** lataa lentosuunnitelman tiedostona `mission.waypoints`.
- **Lataa** avaa tiedoston, jonka pääte on `.waypoints` tai `.txt`, QGC WPL -muodossa, esimerkiksi Mission Plannerissa tallennetun.

## Rajoitukset

Tämä suunnittelija käsittelee vain tavallisia välipisteitä. **Lataa** säilyttää kunkin rivin sijainnin, korkeuden, viitekehyksen ja säteen, mutta muuttaa jokaisen rivin tavalliseksi välipisteeksi: lentoonlähtö-, laskeutumis-, kiertämis- ja DO-komennot (kameran laukaisu, servo) eivät säily, ja komento ilman sijaintia muuttuu välipisteeksi kohtaan 0, 0. Lentoonlähdön ja laskeutumisen komennoille, DO-komennoille, kartoituskuvioille, geoaidoille ja kokoontumispisteille suunnittele ja lähetä suoraan Mission Plannerilla tai QGroundControlilla.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/mission-planner/
