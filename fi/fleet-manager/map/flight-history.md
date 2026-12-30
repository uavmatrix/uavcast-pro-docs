# Lentohistoria

> Toista dronen tallennettu lento Parven kartalla, lue kesto, enimmäiskorkeus ja -nopeus, tallenna nimetyt lennot ja aseta telemetrian säilytysaika.

Fleet Manager tallentaa jokaisen dronen telemetrian kerran sekunnissa, kun drone on yhteydessä: sijainnin, korkeuden, nopeuden, suunnan, akun, lentotilan, armauksen tilan ja GPS:n. **Lentohistoria** toistaa tallenteen kartalla.

## Dronen historian avaaminen

Valitse **Parven kartalla** dronen merkki ja sitten ponnahdusikkunasta **Historia**. Kartan alareunaan avautuu paneeli ***nimi* - Lentohistoria**.

![Lentohistorian paneeli kartan alla: lentovalitsin, toiston säätimet, tilastot ja toistettu lentoreitti](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Lentohistoria tarkastusdronelle: tallennettu lento Turbine blade inspection valittuna, toisto 4x-nopeudella sekä Kesto, Maks. korkeus, Maks. nopeus ja Akku keskim.*

## Lennon valinta

Valintalistassa **Valitse lento** näkyy:

1. Ensin **tallennetut lennot** (kirjanmerkkikuvakkeella), joille tiimisi on antanut nimen.
2. Sen jälkeen yksi merkintä per **päivä**, jolta on telemetriaa, viimeisten 30 päivän ajalta.

Yksi päivä kokoaa kaiken sen päivän telemetrian, joten useat saman päivän lennot näkyvät yhtenä istuntona. Tallenna tärkeä osuus nimettynä lentona, niin löydät sen nopeasti uudelleen.

## Toisto

- Toista ja keskeytä, siirry taaksepäin tai eteenpäin 5 %:n askelin istunnosta tai hyppää alkuun tai loppuun. Vedä aikajanaa selataksesi.
- Nopeudet: **0,5x**, **1x** (reaaliaika), **2x**, **4x**, **8x**, **10x** ja **20x**.
- Näppäimistö: **Välilyönti** toisto ja tauko, **←** / **→** askel, **Esc** sulkee.

Kartalla vihreä **Alku**- ja punainen **Loppu**-merkki rajaavat lennon. Jo toistettu osa piirtyy syaaninsinisenä, loppuosa harmaana katkoviivana, ja dronen kuvake, jossa on korkeus, liikkuu reittiä pitkin.

Tilastopaneelissa näkyvät **Kesto**, **Maks. korkeus**, **Maks. nopeus** ja **Akku keskim.**, ja **Nykyinen sijainti** näyttää toistokohdassa arvot **Kork.**, **Nopeus**, **Suunta** ja **Tila**.

## Lentojen tallentaminen, nimeäminen ja poisto

Omistajat ja ylläpitäjät voivat tallentaa, nimetä uudelleen ja poistaa nimettyjä lentoja. Katselijat voivat toistaa ne.

- **Tallenna ja nimeä tämä lento** tallentaa nykyisen aikavälin nimellä (enintään 100 merkkiä), esimerkiksi ”Kartoitus pellolla A”. Kaksi tallennettua lentoa ei voi mennä päällekkäin: **Tälle aikavälille on jo tallennettu istunto**.
- **Nimeä lento uudelleen** vaihtaa nimen.
- **Poista tallennettu lento** poistaa vain nimen. Ikkuna **Poistetaanko tallennettu lento?** kertoo, ettei itse telemetriaa poisteta.

## Kuinka kauan historia säilyy

Omistajat ja ylläpitäjät asettavat säilytysajan organisaatiokohtaisesti kohdassa **Asetukset → Historia** (**Telemetriahistoria**):

- **Säilytysaika:** 7, 14, 30, 60 tai 90 päivää, **6 kuukautta** tai **1 vuosi**. Oletus ja enimmäisaika on 1 vuosi.
- **Poista nyt** poistaa heti tiedot, jotka ovat vanhempia kuin 7, 14, 30, 60 tai 90 päivää (oletus 30 päivää), **Siivoa vanha historia** -vahvistuksen jälkeen.
- **Poista dronen historia** (roskakorikuvake kunkin dronen kohdalla) tai **Valitse kaikki** → **Poista valitut (n)** tyhjentää valittujen dronejen historian.
- Kortit näyttävät kohdat **Käytetty tallennustila**, **Tietueita yhteensä** ja **Säilytysaika**.

Fleet Manager poistaa säilytysajan ylittävän datan kerran päivässä. Vanhempi data pakataan 7 päivän jälkeen, joten vuoden historia suuresta parvesta pysyy käytännöllisenä.

![Asetukset-välilehden Historia-välilehti: säilytysajan valinta, siivousvaihtoehdot ja dronekohtainen historialista](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Asetukset → Historia organisaatiolle, jolla on 46 dronea: Käytetty tallennustila, Tietueita yhteensä, Säilytysaika 90 päivää ja dronekohtainen lista Poista-painikkeineen.*

> **Lokeja ei voi viedä**
>
> Fleet Manager ei vie lentohistoriaa tiedostona, eikä se tallenna videota tai lentokontrollerin lokeja (`.tlog`, DataFlash). Säilytä ne maa-asemaohjelmistosta tai lentokontrollerin SD-kortilta. Dronen videotallenteista katso [Tallenteet ja lennon tarkastelu](https://docs.uavmatrix.com/fi/guides/recording-flight-review/).

Dronen poisto tuhoaa koko historian, tallennetut lennot mukaan lukien. Katso [Dronen poisto tai siirto](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/map/flight-history/
