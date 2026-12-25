# Lentosuunnitelmat

> Piirrä välipistelentosuunnitelmia kartalle, valitse MAVLink-komennot ja korkeuskoordinaatistot, tallenna lentosuunnitelmat koko organisaatiolle ja lähetä ne online-dronelle.

**Lentosuunnitelmat** (sivupalkissa **Parven hallinta → Lentosuunnitelmat**) on välipistesuunnittelija selaimessa. Lentosuunnitelmat tallennetaan organisaatiolle, joten kuka tahansa tiimistä voi ladata niitä. Omistaja tai ylläpitäjä voi lähettää lentosuunnitelman mille tahansa online-tilassa olevalle dronelle.

![Mission Planner satelliittikartalla, jolla on piirretty välipisteiden tutkimusruudukko](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Mission Planner satelliittityylisellä kartalla: 18 välipisteen tutkimusruudukko, Takeoff ja Return to Launch sekä otsikossa 18 välipistettä ja kokonaismatka.*

Katselijat voivat avata ja katsoa tallennettuja lentosuunnitelmia. Tallentaminen, lähettäminen ja poistaminen vaativat omistajan tai ylläpitäjän roolin.

## Suunnittele lentosuunnitelma

1. Valitse **Luo uusi** (tai **Lentosuunnitelmat → Uusi lentosuunnitelma**).
2. Lisää välipisteitä napsauttamalla karttaa. Siirrä välipistettä vetämällä sitä. Kun asetat pisteitä, **Seuraava WP** näyttää etäisyyden edelliseen välipisteeseen (**Edel.**) ja kotipisteeseen (**Koti**).
3. Avaa välipistelaatikko (**n välipistettä**), niin voit muokata jokaista riviä: **Komento**, **Parametrit**, **Kork.**, **Koordinaatisto** ja **Säde**. Järjestä rivit vetämällä. Rivi **H** on kotipiste.
4. Aseta **Oletukset** laatikon yläosassa uusille välipisteille: **Kork.** (oletus 50 m) ja **WP-säde** (oletus 30 m).

![Välipistelaatikko, jossa on sarakkeet komennolle, parametreille, koordinaateille, korkeudelle, koordinaatistolle, säteelle ja etäisyydelle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Välipistelaatikko: Takeoff, useita Waypoint-rivejä, Change Speed ja Return to Launch. Koordinaatisto on asetettu arvoon Suhteellinen.*

### Korkeuskoordinaatistot

| Koordinaatisto | Korkeus mitataan |
| --- | --- |
| **Suhteellinen** (oletus) | Kotipisteestä |
| **Absoluuttinen** | Merenpinnasta |
| **Maasto** | Maanpinnasta välipisteen alapuolella (vaatii maastotiedot lentokontrollerilla) |

### Komennot

**Komento**-valikosta voi hakea. Se listaa ArduPilotin ymmärtämät MAVLink-lentosuunnitelman komennot ryhmiteltyinä:

- **Navigointi:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay ja muut.
- **Ehdot:** Delay, Change Alt, Distance, Yaw.
- **Do-komennot:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition ja muut.

Komennoilla, joilla on parametreja (esimerkiksi viiveaika, kierrosmäärä, nopeus tai servon PWM), on muokattavat kentät kohdassa **Parametrit**.

Rajat: korkeus 0–10 000 m, säde 1–1 000 m ja vähintään yksi välipiste.

## Tallenna

Valitse **Tallenna**, anna **Nimi** (enintään 100 merkkiä) ja halutessasi **Kuvaus**, ja vahvista **Tallenna lentosuunnitelma**. Otsikossa lukee **Tallentamaton**, kun muutoksia on tehty. **Päivitä lentosuunnitelma** tallentaa ne. Avaa tallennetut lentosuunnitelmat kohdasta **Lentosuunnitelmat → Tallennetut lentosuunnitelmat**.

## Lähetä dronelle

1. Tallenna lentosuunnitelma. Tallentamatonta lentosuunnitelmaa ei voi lähettää (**Lentosuunnitelmaa ei ole tallennettu**).
2. Valitse **Lähetä droneen**, valitse drone kohdasta **Valitse drone** ja vahvista.
3. Odota vahvistusta. Jos drone ei vastaa, lähetys aikakatkaistaan 30 sekunnin kuluttua.

![Lähetä lentosuunnitelma droneen -dialogi, jossa on luettelo online-dronista](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Lähetä lentosuunnitelma droneen -dialogi, jossa näkyvät valittavissa olevat online-dronet.*

Lennättääksesi sen valitse lentosuunnitelma dronen [ohjauspaneelista](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-control/#mission) ja valitse **Käynnistä**. Jos dronella oleva lentosuunnitelma eroaa valitsemastasi, paneeli tarjoaa painiketta **Lähetä ja käynnistä**.

## Lue lentosuunnitelma dronelta

Valitse kohdasta **Lentosuunnitelmat → Lue dronesta** online-tilassa oleva drone. Sen nykyinen lentosuunnitelma latautuu suunnittelijaan nimellä **Lentosuunnitelma: *nimi***. Tallenna se, jos haluat säilyttää kopion, esimerkiksi ennen kuin ylikirjoitat sen.

> **Tarkista lentosuunnitelma maa-asemalla ennen lentoa**
>
> Fleet Manager lähettää täsmälleen sen, minkä olet suunnitellut. Tarkista ennen automaattista lentoa lentosuunnitelma ja kulkuneuvon failsafet QGroundControlissa tai Mission Plannerissa, kuten teet minkä tahansa muun suunnitteluohjelman kanssa.

Source: https://docs.uavmatrix.com/fi/fleet-manager/missions/
