# Nykivä, viivästynyt tai harmaa video 4G:llä

> Korjaa UAVcast-Pron videon nykiminen, harmaat sotkeumat ja viive LTE:llä tai VPN:llä sovittamalla bittinopeus, resoluutio, FPS ja virran palautumisnopeus yhteyteen.

Kuva tulee perille, mutta se nykii, jäätyy, piirtää näytölle harmaita lohkoja tai jää sekunteja jälkeen. Lähes aina virta vaatii enemmän kuin yhteys kestää, tai enkooderi lähettää avainkehyksiä liian harvoin, jotta kuva toipuisi kadonneista paketeista.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Harmaita tai vihreitä sotkeumia, jotka häviävät sekunnin tai parin kuluttua | Paketteja kadonnut ja liian vähän avainkehyksiä kuvan palauttamiseen | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/#check-2) |
| Sujuva Wi-Fi:llä, nykii tai jäätyy LTE:llä | Bittinopeus on suurempi kuin mobiiliyhteyden ylälinkki kestää | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/#check-1) |
| Nykii jopa paikallisverkossa | Dronen suoritin on rajoillaan tai maa-asema ei pysy dekoodaamaan | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video on sekunteja jäljessä dronesta | Katsot selaimen esikatselua tai maa-asema puskuroi | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/#check-4) |

## Tarkistus 1: Laske bittinopeus ja resoluutio

Mobiiliyhteyden ylälinkki on paljon hitaampi kuin latausnopeus, ja se vaihtelee, kun drone liikkuu solujen välillä. Aloita matalalta ja nosta vähitellen.

1. Siirry kohtaan **Kamera → Kameran asetukset**.
2. Aseta **Resoluutio** arvoon 1280×720 tai alemmas.
3. Aseta **Valitse FPS** arvoon 15 tai 20.
4. Siirrä **Bittinopeus:**-liukusäädintä noin arvoon 1000–1500 kbps. `0` tarkoittaa automaattista.
5. Asetukset tallentuvat muutettaessa, ja kamera ottaa ne käyttöön.
6. Lennä tai aja reitti, josta välität. Jos se pitää, nosta yhtä arvoa kerrallaan.

![Kameran asetukset -kortti, jossa ovat Resoluutio, Valitse FPS, Bittinopeus ja Virran palautumisnopeus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kameran asetukset: Resoluutio, Valitse FPS, Bittinopeus ja Virran palautumisnopeus ovat arvoja, joita säädetään ylälinkille sopiviksi.*

> **Kuinka paljon yhteys kantaa?**
>
> **Yleisnäkymä → Verkkoliikenne** näyttää reaaliaikaisen TX-nopeuden liitäntäkohtaisesti. Jos modeemiliitäntä pysyy samassa katossa asetetusta bittinopeudesta riippumatta, se raja on ylälinkkisi.

## Tarkistus 2: Nopeampi virran palautumisnopeus

Harmaat sotkeumat syntyvät kadonneista paketeista. Dekooderi voi korjata kuvan vain seuraavassa avainkehyksessä. **Virran palautumisnopeus** määrää, kuinka usein avainkehyksiä lähetetään.

1. Avaa **Kamera → Kameran asetukset** ja etsi **Virran palautumisnopeus**.
2. Siirrä liukusäädintä kohdasta **Auto** kohti **Erittäin nopea**: harvemmat kuvat avainkehysten välillä korjaavat kuvan nopeammin mutta käyttävät enemmän kaistaa. Kohti **Kaistansäästö**-asentoa säästät kaistaa, mutta palautuminen on hidasta. Liukusäätimen alla oleva vihje (esimerkiksi *VPN/WiFi-ystävällinen*) kertoo, mihin kukin asento sopii.
3. Tallenna ja vertaa tuloksia. Jos yhteys on hyvin hidas, yhdistä nopeampi palautumisnopeus ja pienempi bittinopeus (tarkistus 1).

Asennossa **Auto** UAVcast-Pro lähettää yhden avainkehyksen sekunnissa (yhden joka *FPS*-kehyksen kohdalla tai joka 30. kehyksen, kun FPS on automaattisella).

## Tarkistus 3: Katso suorittimen kuorma

UAVcast-Pro koodaa H.264:n ohjelmallisesti. Raspberry Pi Zero 2 W:llä tai kun kaksi kameraa lähettää yhtä aikaa, suoritin voi ylikuormittua.

1. Avaa **Kamera → Kameran asetukset** ja katso korttia **Järjestelmän kuorma**.
2. Jos siinä lukee **Suoritin on lähellä rajaansa. Laske resoluutiota tai bittinopeutta.**, tee juuri niin.
3. Kun **Kaksoisvirta** on päällä, laske yhden virran resoluutiota tai bittinopeutta tai sammuta toinen virta.
4. Tarkista **Yleisnäkymä**, josta löytyy **Hidastettu (lämpö tai teho)** kohdasta **Virransyöttö**. Rajoitettu suoritin koodaa hitaammin. Katso [Alijännite ja suorituskyvyn rajoitus](https://docs.uavmatrix.com/fi/troubleshooting/undervoltage-and-throttling/).

## Tarkistus 4: Tiedä, mitä virtaa katsot

Selaimen **Live-esikatselu** ja **Lentokartta**-sivun videoikkuna kulkevat sisäänrakennetun mediapalvelimen kautta, mikä lisää viivettä. Ne on tarkoitettu asetusten tekemiseen, eivät lentämiseen. Virta maa-asemalle kulkee suoraan UDP:n yli ja sen viive on paljon pienempi.

Jos maa-asema itse viivästyy:

- QGroundControlissa tarkista, että matalan viiveen tila on päällä videoasetuksissa.
- GStreamer-putkissa käytä videonielussa `sync=false`-asetusta, kuten [testikomennossa](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-5).
- VPN:n yli varmista, että ZeroTier tai Tailscale yhdistää dronen suoraan eikä välityspalvelimen kautta. Tailscale näyttää käytössä olevan välittäjän kohdassa **Välittäjä** sivulla **Virtuaalinen yksityisverkko**.

## Tarkistus 5: Tarkista matkapuhelinsignaali

Avaa **Modeemi** ja katso kohdasta **Modeemin tiedot** kohtia **Signaalin laatu** ja **Tekniikka**. Heikko signaali tai paluu LTE:stä 3G:hen katkaisee ylälinkin. Siirrä modeemi kauemmas lentokontrollerista, ESC:istä ja virtajohdoista tai käytä modeemia, jossa on ulkoiset antennit.

## Vieläkö nykii?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) (**Kamerapalvelin**, viimeiset 30 minuuttia) ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Liitä mukaan kameramallisi, resoluutio, FPS, bittinopeus ja millaista yhteyttä lennät.

Aiheeseen liittyvää: [Kameran asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/camera/) · [Matkapuhelinmodeemi](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/choppy-or-delayed-video/
