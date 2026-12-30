# Jakolinkki ja tietosuoja

> Miten MavCraft GCS:n jakolinkki toimii: päästä päähän -salaus tietokoneellasi, UAVmatrixin välityspalvelin osoitteessa view.uavmatrix.com, joka ei voi lukea tietojasi, vain katseluoikeus, linkin vanheneminen ja tarkka lista tallennetusta tiedosta (GDPR).

**Jaa**-sivupaneeli luo yksityisen verkkolinkin karttaasi ja valitsemiisi kulkuneuvoihin. Jokainen, jolle lähetät linkin, voi seurata sitä suorana selaimessa, puhelimella tai tietokoneella ilman asennuksia. Katsojat eivät voi ohjata mitään.

Tämä sivu selittää, miten linkki toimii, kuka ylläpitää palvelinta, jonka kautta se kulkee, ja tarkalleen, mitä tallennetaan ja mitä ei.

## Tee linkki

Avaa Lennä-näkymän oikean reunan **Jaa**-välilehti ja valitse:

- **Otsikko:** näkyy sivun yläreunassa.
- **Kulkuneuvot:** kaikki kulkuneuvot, myös myöhemmin yhdistettävät, tai vain valitsemasi.
- **Mitä jaetaan:** sijainti ja reitti, korkeus ja nopeus, tila, tehtävä ja geoaita, video sekä kodin sijainti. Koti on oletuksena pois päältä. Kaikki, minkä jätät pois, jää lähettämättä.
- **Videon laatu:** Auto, Matala, Keskitaso tai Korkea.
- **Linkki päättyy:** 1, 4, 8 tai 24 tunnin kuluttua. Voit lisätä tunnin jakamisen aikana, enintään 24 tuntiin yhteensä.
- **Samanaikaiset katsojat:** oletuksena 25, enintään 100.
- **Jatka jakamista MavCraftin uudelleenkäynnistyksen jälkeen:** linkki tallennetaan tietokoneesi avainnippuun ja palaa, kun MavCraft käynnistyy uudelleen. Ilman sitä linkki päättyy noin 10 minuuttia MavCraftin sulkemisen jälkeen. Sen kanssa noin tunnin kuluttua.

Paina **Aloita jakaminen**, ja kopioi sitten linkki tai näytä sen QR-koodi. **Lopeta jakaminen** päättää linkin heti kaikilta.

## Miten se toimii

![MavCraft salaa näkymän tietokoneellasi ja lähettää lukitun tiedon UAVmatrixin välityspalvelimelle osoitteessa view.uavmatrix.com. Välityspalvelin välittää sen selaimille, jotka avaavat linkin. Avain kulkee vain linkissä, jonka lähetät itse.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft luo salaisuuden** tietokoneellasi: 22 satunnaista merkkiä. Siitä MavCraft johtaa kaksi asiaa: **kanavatunnuksen**, joka kertoo välityspalvelimelle, mikä linkki tämä on, ja **AES-256-GCM-avaimen**, joka lukitsee tiedot.
2. **MavCraft salaa kaiken tietokoneellasi**: kulkuneuvot, tehtävän, geoaidat ja videon, ennen kuin mikään poistuu siitä.
3. **Lukittu tieto menee UAVmatrixin välityspalvelimelle** osoitteessa `view.uavmatrix.com`, joka välittää sen kaikille, jotka katsovat tätä linkkiä. Välityspalvelimella on vain kanavatunnus. Siinä ei ole koskaan avainta, joten se ei voi lukea sijainteja, nimiä, videota eikä mitään muuta, mitä jaat.
4. **Lähetät linkin itse**, chatilla, sähköpostilla tai QR-koodilla. Se näyttää tältä: `https://view.uavmatrix.com/#…`. Avain on osassa `#`:n jälkeen. Selaimet eivät lähetä tätä osaa palvelimelle, joten avain ei koskaan päädy välityspalvelimelle, Cloudflarelle tai kenellekään väliin jääneelle.
5. **Selain avaa tiedot** linkin avaimella ja näyttää kartan, kulkuneuvot ja videon.

### Vain katselu

Katsojan selain voi lähettää takaisin vain yhden asian: elossapitopingin. Jakolinkin kautta ei ole mahdollista lähettää komentoja, muuttaa asetuksia eikä päästä kulkuneuvoon. MavCraft itse kuulee vain, kuinka moni katsoo ja milloin linkki päättyy.

### Linkin päättyminen

Linkki päättyy, kun painat **Lopeta jakaminen**, kun sen aika on loppu (enintään 24 tuntia) tai kun MavCraft on ollut poissa 10 minuuttia (tunti, kun **Jatka jakamista MavCraftin uudelleenkäynnistyksen jälkeen** on päällä). Sen jälkeen sivu kertoo, että linkki on päättynyt. Päättynyttä linkkiä ei voi avata eikä kukaan voi palauttaa sitä, joten tee uusi linkki, jos haluat jakaa uudelleen.

### Kuka ylläpitää välityspalvelinta

Välityspalvelinta ylläpitää **UAVmatrix**, jota ylläpitää **Kodea Solutions Egeland ENK** (Norja, y-tunnus 911 782 162). Se toimii palvelimella, joka on vuokrattu yritykseltä **Hetzner Online GmbH**, ja sen edessä on **Cloudflare** suojaamassa hyökkäyksiltä. Cloudflare ja Hetzner näkevät vain salattua jakotietoa, samoin kuin välityspalvelin.

Välityspalvelin on osa UAVmatrix-palvelua. MavCraft itse on ilmainen ja avoimen lähdekoodin ohjelma, ja salauskoodi on julkisessa [MavCraft-arkistossa](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Tietosuoja ja GDPR

Rakensimme jakolinkin niin, että emme **näe, mitä jaat**. Emme säilytä henkilötietoja jakajasta emmekä katsojista. Palvelun ylläpitämiseksi ja suojaamiseksi väärinkäytöltä välityspalvelin käsittelee kuitenkin pienen määrän teknistä tietoa, joka on luetteloitu tässä kokonaan.

### Mitä välityspalvelin ei näe

- Kulkuneuvojen sijainnit, reitit, korkeudet, nimet, tehtävät, geoaidat, kodin sijainti tai video. Ne on salattu avaimella, jota emme koskaan saa.
- Linkin avain tai koko linkki.
- Jaon otsikko.

### Mitä välityspalvelin säilyttää, kun linkki on auki

- **Kanavatunnus** jokaiselle avoimelle linkille, MavCraftin sen hallintaan käyttämän salaisen tunnuksen tiiviste, luontiaika, päättymisaika ja katsojarajoitus. Tämä tallennetaan palvelimen levylle (`shares.json`) vain siksi, että avoimet linkit toimivat edelleen, jos välityspalvelin käynnistyy uudelleen. Siinä ei ole avainta eikä mitään sinusta. Se poistetaan, kun linkki päättyy.
- **Päättyneen linkin tunnus** enintään 25 tuntia päättymisen jälkeen, ettei kukaan voi luoda uutta linkkiä samalla tunnuksella. Sitten se poistetaan.
- **Uusin salattu kehys** jokaisesta tyypistä (kulkuneuvot, tehtävä, reitit) vain muistissa, jotta linkin avaava näkee kartan heti. Se on yhä salattu, ja se katoaa, kun linkki päättyy.
- **IP-osoitteet, vain muistissa,** rajoittamaan, kuinka monta linkkiä yksi osoite voi tehdä tunnissa ja kuinka monta katselua yhdellä osoitteella voi olla auki. Niitä ei kirjoiteta koskaan levylle tai lokeihin, ja ne unohtuvat, kun katselu suljetaan tai tunnin kuluttua.

### Anonyymit käyttölaskurit

Välityspalvelin pitää **päivittäisiä laskureita**, joissa ei ole mitään, mikä tunnistaa henkilön, linkin tai IP-osoitteen. Ne auttavat meitä näkemään, käytetäänkö ominaisuutta ja toimiiko se hyvin:

- Tehdyt linkit, katsotut linkit, kertaa, jolloin linkkiin on avattu yhteys, eniten samanaikaisia katsojia ja kuinka kauan linkit kestivät.
- Miten linkit päättyivät (pysäytettiin, vanheni tai MavCraft oli poissa).
- Jakajan MavCraft-versio ja käyttöjärjestelmä (esimerkiksi `0.2.30`, `windows`).
- **Maa** jakajalle ja jokaiselle katsojalle kahdella kirjaimella (esimerkiksi `NO`). Tieto tulee Cloudflaren maaotsikosta. IP-osoitetta itseään ei tallenneta.
- Katsojan **laitetyyppi** (puhelin, tabletti tai tietokone) ja **selain** (Chrome, Edge, Safari, Firefox tai muu), luettuna selaimen User-Agent-tiedosta. User-Agentia itseään ei tallenneta.
- Oliko video jaettu ja katsottu, ja kuinka paljon salattua dataa välitettiin.

Näitä laskureita säilytetään **400 päivää**, minkä jälkeen ne poistetaan. Koska ne ovat vain päivän kokonaismääriä, niitä ei voi jäljittää sinuun tai linkkiin.

### Mitä ei tallenneta

- **Ei käyttölokeja.** Verkkopalvelimen käyttölokitus on pois päältä osoitteelle `view.uavmatrix.com`.
- **Ei evästeitä eikä seurantaskriptejä** katsojan sivulla. Se muistaa vain valintasi vaalean tai tumman kartan omassa selaimessasi (paikallinen tallennus).
- **Ei tiliä.** Et kirjaudu sisään jakaaksesi tai katsoaksesi.

### Muut mukana olevat palvelut

- **Cloudflare** hoitaa yhteyden osoitteeseen `view.uavmatrix.com` ja näkee katsojan IP-osoitteen, kuten kaikki Cloudflaren takana olevat sivustot. Se näkee vain salattua jakotietoa. Katso [Cloudflaren tietosuojakäytäntö](https://www.cloudflare.com/privacypolicy/).
- **Kartan laatat** katsojan sivulla ladataan palvelusta [OpenFreeMap](https://openfreemap.org/) suoraan katsojan selaimesta. Kuten mikä tahansa karttapalvelu, se näkee katsojan IP-osoitteen ja sen, mikä karttaalue näytetään.

### Oikeutesi

Teknisten tietojen oikeusperuste on oikeutettu etumme ylläpitää toimivaa ja turvallista palvelua (GDPR:n 6 artiklan 1 kohdan f alakohta). Koska emme säilytä henkilötietoja jakajista tai katsojista, meillä ei yleensä ole mitään, mitä voisimme hakea, korjata tai poistaa sinusta. Jos sinulla on kysyttävää, ota meihin yhteyttä osoitteessa [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) tai lue [UAVmatrixin tietosuojakäytäntö](https://uavmatrix.com/privacy-policy).

### Pidä linkkisi yksityisenä

Kuka tahansa, jolla on linkki, voi katsoa sitä, kunnes se päättyy, joten jaa se vain luotettaville ihmisille. Jos linkki päätyy väärälle henkilölle, paina **Lopeta jakaminen** ja tee uusi.

Source: https://docs.uavmatrix.com/fi/mavcraft/share/
