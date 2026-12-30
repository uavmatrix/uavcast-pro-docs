# Datavirrat

> Luo UAVcast-Pron Datavirrat-kojelautoja kaavioilla, mittareilla ja ruuduilla mille tahansa MAVLink-kentälle tai NAMED_VALUE_FLOAT-anturiarvolle, raja-arvoilla, historialla sekä JSON-tuonnilla ja -viennillä.

Datavirrat-toiminnolla voit rakentaa omia live-telemetriakojelautoja. Lisää numeerisia ruutuja, viivakaavioita, mittareita, palkkeja ja tilavaloja ja liitä jokainen lentokontrollerin lähettämään MAVLink-arvoon tai anturin tai [injektorin](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/) mihin tahansa `NAMED_VALUE_FLOAT`-signaaliin. Kojelaudat tallennetaan dronelle, joten jokainen verkkokäyttöliittymän avaava näkee samat kojelaudat. Avaa **Datavirrat** sivupalkista.

Tyypillisiä käyttötapoja: hyötykuorman operaattorin näyttö anturilukemilla, LTE-yhteyspaneeli RSRP- ja SINR-arvoilla tai akun ja virransyötön kojelauta pitkiin lentoihin.

![Datavirrat-sivu, jossa ei vielä ole näkymiä ja painike Luo näkymä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Datavirrat ennen ensimmäistä näkymää: painike Luo näkymä aloittaa sellaisen.*

## Kojelaudan luominen

1. Valitse **Luo näkymä** (tai **Uusi näkymä**, jos sinulla on jo yksi), anna sille **Nimi** ja valitse **Luo**.
2. Valitse **Muokkaa** siirtyäksesi muokkaustilaan, valitse sitten **Lisää paneeli** ja valitse tyyppi.
3. Välilehdellä **Lähde** etsi signaali ja valitse se. Vihreä piste tarkoittaa, että näytteitä saapuu.
4. Aseta otsikko, yksiköt ja desimaalit välilehdellä **Näyttö**, rajat ja värikynnysarvot välilehdellä **Alue** ja kaavion asetukset välilehdellä **Kaavio**. Valitse **Tallenna**.
5. Vedä ja muuta paneelien kokoa, valitse sitten **Valmis**.

Vain ylläpitäjät voivat luoda ja muokata kojelautoja. Vain luku -käyttäjät voivat katsella niitä.

## Paneelityypit

| Tyyppi | Näyttää |
| --- | --- |
| **Numeerinen ruutu** | Nykyinen arvo suurena, valinnaisilla etu- ja jälkiliitteillä. |
| **Minikaavio** | Pieni trendiviiva arvon alla. |
| **Viivakaavio** | Yksi tai useampi signaali aikaikkunalla. |
| **Mittari** | Arvo pyöreällä asteikolla värillisin kynnysarvoin. |
| **Palkkimittari** | Arvo palkkina minimin ja maksimin välillä. |
| **Tila** | Värillinen tila kynnysarvojen mukaan, esimerkiksi OK / varoitus / hälytys. |
| **Nimettyjen arvojen taulukko** | Jokainen `NAMED_VALUE_FLOAT`-signaali sarakkeina **Arvo**, **Ikä** ja **Lähde**. **Suodatin** hyväksyy osajonon tai `*.glob`-kuvion. |

Paneelissa näkyy **Vanhentunut**, kun näytettä ei ole tullut 5 sekuntiin, ja *Ei vielä näytteitä*, kun signaalia ei ole koskaan nähty.

## Signaalit

- **MAVLink-kentät**: jokainen lentokontrollerin lähettämä numeerinen kenttä (asento, VFR HUD, akku, GPS, kotipiste, RTK, failsafe, heartbeat ja tila-arvot) ilmestyy automaattisesti, ja niille on selkeät nimet ja yksiköt, kun ne tunnetaan.
- **Nimetyt arvot**: `NAMED_VALUE_FLOAT`-signaalit, jotka näkyvät muodossa `NAME@sysid:compid`, esimerkiksi `LTE_RSRP@1:194`.

Voit kirjoittaa signaalin, joka ei vielä lähetä, ja lisätä sen painamalla Enter-näppäintä. Näin voit rakentaa kojelaudan ennen kuin kytket anturin. Anna valitulle lähteelle näyttönimi kynäkuvakkeesta.

## Kaavion asetukset

| Vaihtoehto | Arvot |
| --- | --- |
| **Aikaikkuna** | **1 min**, **5 min**, **15 min**, **1 tunti** tai **Mukautettu (sekuntia)** |
| **Käyrä** | **Suora**, **Tasainen (monotoninen)**, **Porras**, **Porras ennen**, **Porras jälkeen**, **Peruskäyrä (spline)** |
| Muut | **Näytä selite**, **Näytä ruudukko**, **Viivan paksuus**, **Alueen täyttö**, **Näytä datapisteet**, **Raja-arvojen viitelinjat**, **Y-akselin teksti** |

## Historia

UAVcast-Pro säilyttää lyhyen historian jokaisesta signaalista dronella (enintään 3600 näytettä signaalia kohden, noin tunti 1 Hz:n taajuudella), joten kaaviot täyttyvät heti, kun avaat kojelaudan, myös sivun päivityksen jälkeen.

## Kojelaudat jaettavaksi

- **Vie JSON** kopioi kojelaudan leikepöydälle.
- **Tuo JSON** luo kojelaudan liitetystä JSON:sta. Käytä sitä kojelaudan kopioimiseen toiselle dronelle.
- **Kahdenna** ja **Nimeä uudelleen** ovat työkalurivillä, **Poista** poistaa kojelaudan ja sen paneelit.
- **Koko näyttö** piilottaa muun käyttöliittymän, jotta voit käyttää sitä erillisellä näytöllä.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/data-streams/
