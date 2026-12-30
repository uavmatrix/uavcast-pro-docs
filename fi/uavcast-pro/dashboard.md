# Yleisnäkymä

> Lue UAVcast-Pron yleisnäkymästä lentokontrollerin, GPS:n, akun, maa-asemayhteyden, modeemin, VPN:n, RTK:n ja videon tila sekä Raspberry Pi:n virransyöttö, lämpötila ja kuristus.

Yleisnäkymä on aputietokoneen lentoa edeltävä tarkistuslista. Yksi tilakortti kertoo, ovatko lentokontrollerin, GPS:n, akun, maa-asemayhteyden, modeemin, VPN:n, RTK:n, videon ja virransyötön tila kunnossa. Tilakortin tiivistelmä on esimerkiksi *Kaikki järjestelmät normaalit* tai *2 ongelmaa*. Sen alla näet järjestelmätiedot, verkkoliikenteen, muistin ja tallennustilan. Avaa **Yleisnäkymä** sivupalkista.

![UAVcast-Pron yleisnäkymä: tilakortissa 2 ongelmaa, järjestelmätiedot lämpötilalla ja verkkoliikenteen kaavio](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Yleisnäkymä testipöydän laitteella: kaksi ongelmaa (ei GPS-kiinnitystä, VPN ei ole yhdistetty), järjestelmätiedot ja verkkoliikenne.*

## Tilakortti

Kortissa on kolme ryhmää. Jokaisella rivillä on värillinen piste: vihreä on kunnossa, keltainen on varoitus ja punainen on ongelma.

| Rivi | Esimerkkiarvot | Mitä tehdä, jos se ei ole vihreä |
| --- | --- | --- |
| **Lentokontrolleri** | *Armattu*, *Disarmattu*, *Yhteys pysäytetty*, *Yhdistetään…* | Katso [Lentokontrolleri](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/). |
| **GPS** | *3D-kiinnitys · 14 satelliittia*, *RTK fixed*, *Ei kiinnitystä*, *Ei GPS:ää* | Odota kiinnitystä ulkona tai tarkista GPS:n kytkennät. |
| **Akku** | jännite ja prosentti | Lataa akku tai tarkista lentokontrollerin akkuvalvonnan asetukset. |
| **Maa-asema** | *Lähetetään kohteeseen 2 · 16 pakettia/s*, *Ei lähetetä*, *1 määritetty · odotetaan lentokontrolleria*, *Ei määritettyjä* | Katso [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/). |
| **Matkapuhelinverkko** | operaattori ja signaali, *Modeemia ei havaittu* | Katso [Mobiilimodeemi](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Yhdistetty*, *Ei yhdistetty*, *Pois päältä* | Katso [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/). |
| **RTK-korjaukset** | *Yhdistetään…*, *Virhe – tarkista asetukset*, *Pois päältä* | Katso [NTRIP / RTK](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Käynnissä*, *Pysäytetty*, *Pois päältä* | Katso [Kamera](https://docs.uavmatrix.com/fi/uavcast-pro/camera/). |
| **Dynaaminen DNS** | *Käynnissä*, *Pois päältä* | Katso [Dynaaminen DNS](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/dynamic-dns/). |
| **Virransyöttö** | *Vakaa*, *Jännite liian matala – käytä tehokkaampaa virtalähdettä*, *Hidastettu (lämpö tai teho)*, *Jännite laski käynnistyksen jälkeen* | Katso [Teho ja lämpötila](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/#power-and-temperature). |

*Palvelu epäonnistui – käynnistetään uudelleen* millä tahansa rivillä tarkoittaa, että palvelu kaatui ja käynnistetään automaattisesti uudelleen. Jos teksti jää näkyviin, lataa lokit kohdasta **Sovellus → Lokitus**.

## Teho ja lämpötila

Raspberry Pi:llä **Järjestelmän tiedot** näyttää kohdat **Teho**, **CPU:n kuristus** ja **Lämpötila**:

- **Jännite liian matala – käytä tehokkaampaa virtalähdettä**: Pi:n jännite on juuri nyt liian alhainen. Tämä aiheuttaa USB-nollauksia, joten modeemi tai lentokontrolleri voi pudota pois. Korjaa virransyöttö ennen lentoa.
- **Jännite laski käynnistyksen jälkeen**: tapahtui jossain vaiheessa käynnistyksen jälkeen. Usein syynä ovat modeemin lähetyspiikit.
- **Hidastettu (lämpö tai teho)**: suoritinta kuristetaan. Videokoodaus kärsii ensimmäisenä. Lisää jäähdytyselementti tai ilmavirtaus tai korjaa virransyöttö.

Lämpötilapalkki muuttuu punaiseksi, kun Pi lähestyy kuristusrajaansa.

## Muut kortit

| Kortti | Näyttää |
| --- | --- |
| **Järjestelmän tiedot** | **Käyttöjärjestelmä**, **Laitteisto** (suoritin ja ytimet), **Käyttöaika**, teho ja **Lämpötila**. |
| **Verkkoliikenne** | Vastaanotetut ja lähetetyt summat sekä nopeudet liitännöittäin. Valitse näytemääräksi **Viimeiset 50** – **Viimeiset 1000**. Hyödyllinen, kun haluat tarkistaa, kuinka paljon video kuluttaa modeemilla. |
| **Muistin käyttö** | **Yhteensä**, **Käytetty** ja **Vapaa**. Tiedot kerätään 10 sekunnin välein. |
| **Tallennustila** | **Yhteensä**, **Käytetty** ja **Vapaa** osiokohtaisesti. |

Kaaviot tarvitsevat muutaman minuutin tietoja käynnistyksen jälkeen, ennen kuin ne näyttävät mitään.

## Opastettu kierros

Kun avaat verkkokäyttöliittymän ensimmäisen kerran, kierros tarjoutuu opastamaan pääsivujen läpi. Voit valita **Ohita kierros** tai **Älä näytä enää**. Käynnistä se uudelleen kohdasta **Sovellus → Asetukset → Tee esittelykierros**.

Virtaongelmat tarkemmin: [Alijännite ja kuristus](https://docs.uavmatrix.com/fi/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/
