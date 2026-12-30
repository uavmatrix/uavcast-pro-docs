# Lentoanalytiikka

> Piirrä MAVLink-telemetriaa live tai tallennetusta .tlog-tiedostosta UAVcast-Pro-lentoanalytiikassa. Valitse enintään 10 parametria, vertaa niitä ajassa ja tarkastele lentoa dronella.

Lentoanalytiikka piirtää MAVLink-arvot ajan funktiona joko suoraan lentokontrollerilta tai tallennetusta `.tlog`-tiedostosta. Sillä voi tarkistaa esimerkiksi tärinän, akun jännitteen laskun, korkeuden pidon tai signaaliarvot kopioimatta lokeja tietokoneelle. Avaa **Lentokartta → Lentoanalytiikka**.

![Lentoanalytiikka-välilehti, jossa lukee Lokitiedostoa ei ole ladattu, Avaa lokitiedosto -painike, Live-kytkin ja Parametrit-paneeli](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Lentoanalytiikka ennen lokin lataamista. Avaa lokitiedosto lataa .tlog-tiedoston.*

## Piirrä live-telemetriaa

1. Valitse **Live**. Parametriluettelo täyttyy, kun viestit saapuvat. Jos näkyviin jää *Odotetaan MAVLink-dataa*, yhdistä ensin lentokontrolleri.
2. Hae **Parametrit**-listalta ja rastita piirrettävät arvot. Voit piirtää kerralla enintään **10**.
3. Ota **Kerää data** käyttöön, jos haluat tallentaa jokaisen pisteen (*Tallennetaan kaikki datapisteet*). Kun se on pois päältä, kaavio näyttää liukuvan ikkunan (*Viimeiset … pistettä*).

## Analysoi tallennettu loki

1. Valitse **Avaa lokitiedosto**.
2. Valitse kohdasta **Valitse lokitiedosto** tallennettu `.tlog`. Telemetrialokit tulevat [Tallenteista](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/) (oletuksena yksi jokaista armattua lentoa kohden).
3. Rastita piirrettävät parametrit. Ylhäällä näkyvät tiedoston **Kesto** ja **Parametrit**-määrä.

**Tyhjennä kaikki** poistaa kaikki piirretyt parametrit.

## Mistä lokit tulevat

Telemetria tallentuu dronella asetuksen **Tallenna telemetria** mukaan, joka löytyy kohdasta **Kamera → Tallenteet → Asetukset**: **Kun drone on Armattu** (oletus), **Aina yhdistettynä** tai **Pois**. Samat `.tlog`-tiedostot aukeavat Mission Plannerissa, MAVExplorerissa ja UAV Log Viewerissa.

Lentokartan sivuvälilehti **Tallenteet** listaa samat telemetrialokit tiedoilla **Viestit**, **Maks. korkeus** ja **Etäisyys** ja antaa mahdollisuuden ladata lokin (**Lataa .tlog**), poistaa sen (**Poista**) tai toistaa sen (**Toista**). Toisto syöttää tallennetun telemetrian kartalle ikään kuin drone lentäisi.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/flight-analytics/
