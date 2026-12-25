# Määritä organisaatio

> Kirjaudu Fleet Manageriin UAVmatrix-tilillä, luo organisaatio, johon dronesi ja tiimisi kuuluvat, ja vaihda, nimeä uudelleen tai poista se.

Kaikki Fleet Managerissa kuuluu organisaatioon: dronet, lentosuunnitelmat, VPN-verkko, striimikytkennät ja tiimin jäsenet. Luo organisaatio ennen ensimmäisen dronen parittamista.

## Kirjautuminen

Fleet Managerissa ei ole erillistä salasanaa. Kirjaudut sisään UAVmatrix-tilillä, eli samalla tilillä, jolla ostat ja hallinnoit UAVcast-Pro-lisenssejä osoitteessa [uavmatrix.com](https://uavmatrix.com/).

1. Avaa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) ja valitse **Kirjaudu sisään** (tai **Aloita**).
2. Kirjaudu sisään UAVmatrix-sivulla, jolle sinut ohjataan. Jos sinulla ei vielä ole tiliä, luo se siellä.
3. Palaat Fleet Managerin **Kojelauta**-sivulle.

> **Kirjaudu sisään samalla sähköpostilla, joka omistaa lisenssisi**
>
> Fleet Manager hyväksyy dronen vain, jos sen UAVcast-Pro-lisenssin omistaa organisaation jäsen. Jäsenyys tarkistetaan sähköpostin perusteella. Kun kirjaudut sisään sillä tilillä, jolla ostit lisenssit, säästät myöhemmältä tukipyynnöltä. Katso [Lisenssit ja laitepaikat](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).

Profiilitiedot (nimi, sähköposti, salasana) hallinnoidaan UAVmatrix-tilillä, eivät Fleet Managerissa. **Asetukset → Profiili** -sivulta on linkki sinne.

## Luo organisaatio

1. Avaa organisaatiovalitsin sivupalkin yläreunasta ja valitse **Luo organisaatio**. Jos sinulla ei ole vielä organisaatiota, sivut, kuten **Parvi** ja **Verkko**, näyttävät myös tekstin **Ei vielä organisaatiota** ja painikkeen **Luo organisaatio**.
2. Anna **Organisaation nimi** (2–50 merkkiä), esimerkiksi yrityksesi nimi tai ”Survey Operations North”. Lisää halutessasi **Kuvaus (valinnainen)**.
3. Valitse **Luo**.

![Luo organisaatio -valintaikkuna, jossa ovat kentät Organisaation nimi ja Kuvaus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Luo organisaatio -valintaikkuna, täytettynä yrityksen nimellä, kuten Nordic Aerial Survey AS.*

Sinusta tulee organisaation **Omistaja**. Fleet Manager luo samalla taustalla organisaatiolle yksityisen VPN-verkon. Se pysyy pois käytöstä, kunnes [otat VPN:n käyttöön](https://docs.uavmatrix.com/fi/fleet-manager/network/).

> **Yksi organisaatio omistajaa kohden**
>
> Jokainen käyttäjä voi luoda (omistaa) yhden organisaation. Jos yrität luoda toisen, Fleet Manager vastaa **Omistat jo organisaation**. Voit silti olla ylläpitäjä tai katselija missä tahansa muussa määrässä organisaatioita, esimerkiksi asiakkaan tai kumppanin organisaatioissa.

## Vaihda organisaatiosta toiseen

Jos kuulut useampaan kuin yhteen organisaatioon, sivupalkin yläreunan valitsin listaa ne kohdassa **Organisaatiot**. Valitsemasi organisaatio määrää, mitä **Parvi**, **Parven kartta**, **Lentosuunnitelmat**, **Verkko** ja kojelauta näyttävät. Fleet Manager muistaa valintasi tässä selaimessa.

![Sivupalkin organisaatiovalitsin auki, listaten kaksi organisaatiota](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Organisaatiovalitsin auki: listassa Nordwind Aerial Services ja Nordwind R&D Sandbox.*

## Nimeä uudelleen tai poista organisaatio

Avaa **Asetukset → Organisaatiot**. Välilehdellä ovat organisaatiot, joissa olet omistaja tai ylläpitäjä.

- **Nimeä uudelleen tai muuta kuvausta:** omistaja tai ylläpitäjä. Muokkaa kenttää **Nimi** tai **Kuvaus** ja valitse **Tallenna muutokset**.
- **Poista:** vain omistaja. Valitse **Poista organisaatio** ja vahvista. Tämä poistaa kaikki dronet, niiden telemetriahistorian, lentosuunnitelmat, striimikytkennät ja tiimijäsenyydet. Toimintoa ei voi perua.

![Asetukset-sivun Organisaatiot-välilehti, jossa ovat nimi, kuvaus ja painike Poista organisaatio](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Asetukset → Organisaatiot omistajalle: Tallenna muutokset ja Poista organisaatio.*

> **Irrota dronet ennen organisaation poistamista**
>
> Organisaation poistaminen ei kerro asiasta dronelle. Dronet yrittävät yhdistää edelleen, kunnes valitset jokaisella dronella UAVcast-Prosta **Katkaise yhteys Fleetiin**. Poista dronet ensin niiden dronen sivulta (katso [Poista tai siirrä drone](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/)), niin Fleet Manager poistaa niiden paritukset puolestasi.

Jos haluat antaa organisaation jollekulle toiselle, [siirrä omistajuus](https://docs.uavmatrix.com/fi/fleet-manager/team/#transfer-ownership).

## Seuraavat vaiheet

- [Lisää ensimmäinen drone](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/)
- [Kutsu tiimisi](https://docs.uavmatrix.com/fi/fleet-manager/team/)

Source: https://docs.uavmatrix.com/fi/fleet-manager/set-up-organization/
