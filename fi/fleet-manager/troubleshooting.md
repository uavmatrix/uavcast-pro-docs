# Fleet Managerin vianmääritys

> Korjaa yleisiä Fleet Manager -ongelmia: parituksen virheet, dronet jumissa tilassa PARITUS tai offline-tilassa, uudelleenparitus, puuttuvat striimit ja epäonnistuneet komennot.

Aloita siitä, mitä näet. Jokainen rivi vie korjaukseen, joko tämän sivun alaosaan tai yhteisille [vianmäärityssivuille](https://docs.uavmatrix.com/fi/troubleshooting/).

| Mitä näet | Todennäköinen syy | Mene kohtaan |
| --- | --- | --- |
| **Virheellinen parituskoodi**, **Tämä parituskoodi on vanhentunut**, **Tämä parituskoodi on jo käytetty** | Kirjoitusvirhe, yli 5 minuuttia vanha koodi tai koodi on jo käytetty | [Parituskoodi on virheellinen tai vanhentunut](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/) |
| **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle** | Lisenssi on ostettu sähköpostilla, joka ei ole jäsen | [Toisella sähköpostilla ostetut lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Tämä drone on jo paritettu organisaatioon** | Drone kuuluu vielä toiseen organisaatioon | [Siirrä drone toiseen organisaatioon](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro näyttää viestin **Kelvollista lisenssiä ei löytynyt** tai **Virheellinen tai ei-aktiivinen lisenssi** | Lisenssiä ei ole aktivoitu dronella, se on vanhentunut tai hyvitetty | [Lisenssiä ei saa aktivoitua](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/) |
| Ei **Parita laite** -painiketta | Olet katselija | [Roolit ja oikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/) |
| Drone on jumissa tilassa **PARITUS** | Drone ei ole vielä yhdistänyt välittäjään | [Jumissa tilassa PARITUS](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone on **OFFLINE**-tilassa | Ei internetyhteyttä, portti 8883 on estetty tai UAVcast-Pro ei ole käynnissä | [Drone on offline-tilassa Fleet Managerissa](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/) |
| **Paritettava uudelleen** | Vanha yhteysvarmenne | [Parita drone uudelleen](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **EI MAVLINKIÄ** kartalla | UAVcast-Prolla ei ole dataa lentokontrollerilta | [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/) |
| Kytkentä epäonnistuu: **Kokoonpanon lähettäminen droneen epäonnistui – se voi olla offline** | Drone on offline-tilassa tai ei vahvistanut 15 sekunnin kuluessa | [Kytkentää ei voi tallentaa](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/#binding-wont-save) |
| Kytkentä on olemassa, mutta maa-asemalla ei ole telemetriaa tai videota | Palomuuri, väärä portti tai striimi on kytketty pois päältä | [Ei striimiä maa-asemalla](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Maa-asema on liittynyt VPN:ään, mutta ei tavoita dronea | Laitetyyppi, drone ei ole VPN:ssä tai UDP on estetty | [VPN on yhdistetty, mutta drone ei ole tavoitettavissa](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/) |
| Komennot eivät toimi, **UAVcast on päivitettävä** | Drone on offline-tilassa, olet katselija tai UAVcast-Pro on vanha | [Komennot epäonnistuvat](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/#commands-fail) |
| **Pyyntö aikakatkaistiin. UAVcast ei ehkä ole tavoitettavissa.** kun avaat UAVcast-Pron etänä | Hidas yhteys välityspalvelimen kautta | [Välityspalvelin on hidas tai epätäydellinen](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Kutsusähköposti ei koskaan saapunut | Roskapostisuodatin tai väärä osoite | [Kutsua ei ole saatu](https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/#invitation-not-received) |

## Jumissa tilassa PARITUS

**PARITUS** tarkoittaa, että Fleet Manager on hyväksynyt koodin ja odottaa dronen ensimmäistä heartbeat-viestiä MQTT:n kautta.

1. Katso UAVcast-Pron sivua **Parven hallinta**. Jos siinä lukee yhä **Odotetaan, että Manager vahvistaa parituksen...**, drone ei ole hakenut varmennettaan. Tarkista, että sillä on internetyhteys.

2. Tarkista dronelta lähtevä TCP 8883:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Jos syötit saman dronen **vanhemman** koodin (esimerkiksi kun valitsit **Yhdistä Fleet Manageriin** kahdesti), UAVcast-Pro ei odota sitä. Valitse **Katkaise yhteys Fleetiin**, jos se näkyy, hae uusi koodi ja parita uudelleen samaan organisaatioon. Drone säilyttää tietueensa.

Dronella on 15 minuuttia koodin vanhenemisen jälkeen aikaa hakea varmenteensa. Sen jälkeen parita uudelleen.

## Kytkentää ei voi tallentaa

Fleet Manager tallentaa kytkennän vasta, kun drone vahvistaa sen. Tarkista, että drone näyttää merkkiä **ONLINE**, ja yritä sitten uudelleen. Jos drone on online-tilassa, mutta kytkennät epäonnistuvat yhä, drone ei ehkä ole VPN:ssä. Tarkista se kohdasta **Verkko → Yhdistetyt laitteet**, jossa sen tyypin pitää olla **UAV**, tai käytä toimintoa **Lähetä droneen**.

## Ei striimiä maa-asemalla

1. Tarkista kohdassa **Verkko → Striimikytkennät**, että **Video** ja **Telemetria** ovat päällä, ja merkitse itsellesi **Portit**.
2. Tarkista, että maa-asemaohjelma kuuntelee juuri näitä portteja. Vain kannettavan ensimmäinen drone käyttää portteja 5600 / 14550. Jokaisella muulla dronella on omat porttinsa.
3. Salli saapuva UDP näissä porteissa kannettavan palomuurissa. Windowsissa salli QGroundControl tai Mission Planner verkoissa **Yksityinen** ja **Julkinen**.
4. Aja kannettavalla `tailscale status` ja tarkista, että drone näkyy listassa.

Lisätietoja: [Ei telemetriaa maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/) ja [Ei videota maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/).

## Komennot epäonnistuvat

- Dronen on oltava **ONLINE**-tilassa.
- Vain omistajat ja ylläpitäjät voivat lähettää komentoja. Katselijat eivät näe komentopainikkeita, ja palvelin hylkää heidän komentonsa.
- Armaus, disarmaus ja lentoa edeltävä kalibrointi vaativat UAVcast-Pro 6.3.0_rc13:n tai uudemman version. [Päivitä UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/updating/).
- Lentokontrolleri voi hylätä komennon, esimerkiksi armauksen, jos esiarmaustarkistukset epäonnistuvat. Lue sen viesti kartan ponnahdusikkunasta tai välilehdeltä **Lokit**.

## Välityspalvelin on hidas tai epätäydellinen

**Avaa välityspalvelimella** välittää jokaisen sivupyynnön dronen yhteyden kautta. Kukin pyyntö saa 30 sekuntia aikaa, eikä se kuljeta reaaliaikaisia (WebSocket) toimintoja. Heikolla matkapuhelinyhteydellä odota, että sivu latautuu loppuun, tai liity VPN:ään ja käytä painiketta **Avaa VPN:llä**. Katso [Avaa UAVcast-Pro etänä](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-uavcast/).

## Kutsua ei ole saatu

Pyydä henkilöä tarkistamaan roskaposti. Kohdassa **Tiimi** tarkista sähköposti kohdasta **Odottavat kutsut**. Jos osoite on väärä, **Peruuta** kutsu ja kutsu uudelleen. Kutsut vanhenevat 7 päivän kuluttua.

## Vielä jumissa

Avaa tukipyyntö tukipainikkeesta kuvakaappauksen kanssa tai lähetä sähköpostia osoitteeseen [support@uavmatrix.com](mailto:support@uavmatrix.com). Liitä mukaan dronen nimi ja laitetunnus (dronen sivulta). Lähetä UAVcast-Pron lokipaketti (ZIP) sähköpostilla osoitteeseen [support@uavmatrix.com](mailto:support@uavmatrix.com) ja mainitse tukipyyntösi numero, koska tukipyyntöön voi liittää vain kuvan. Katso [Tuki](https://docs.uavmatrix.com/fi/fleet-manager/support/) ja [Kerää lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/troubleshooting/
