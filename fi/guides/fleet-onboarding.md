# Dronelaivaston käyttöönotto Fleet Managerilla

> Suunnittele lisenssit ja nimeä, paritä ja yhdistä yli 20 UAVcast-Pro-dronea UAVmatrix Fleet Manageriin. Mukana tiimin roolit, organisaation VPN ja striimikytkennät.

Tämä opas käy läpi, miten noin 20 dronen laivasto tuodaan kerralla [UAVmatrix Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/): lisenssit, nimeäminen, paritus, organisaation VPN ja maa-asemien yhdistäminen droneihin. Oletamme, että jokaisessa dronessa on jo UAVcast-Pro, lentokontrolleri kytkettynä ja internetyhteys.

## 1. Suunnittele lisenssit

Kaksi sääntöä ratkaisee, voiko drone parittaa:

- **Jokaisella dronella on oltava aktiivinen UAVcast-Pro-lisenssi** laitteella. Yksi lisenssi voi kattaa useita drooneja: sen **Sallitut laitteet** -määrä on laitepaikkojen lukumäärä. 20 dronelle tarvitset yhteensä 20 laitepaikkaa, yhdestä tai useammasta lisenssistä.
- **Lisenssin on kuuluttava organisaation jäsenelle**, johon parität. Fleet Manager vertaa UAVmatrix-kaupan tilin sähköpostiosoitetta, jolla lisenssi ostettiin, jäsenten sähköpostiosoitteisiin. Jos lisenssit ostettiin toisella tilillä, kutsu se organisaatioon tai pyydä tukea lisäämään ostajan sähköpostiosoite sinun käyttäjätilillesi.

Tarkista tämä ennen paritusta: drone, jonka lisenssi kuuluu ulkopuoliselle, hylätään viestillä **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle**.

## 2. Määritä organisaatio ja tiimi

1. Kirjaudu sisään osoitteeseen [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) uavmatrix.com-tililläsi ja luo organisaatio. Katso [Määritä Fleet Managerin organisaatio](https://docs.uavmatrix.com/fi/fleet-manager/set-up-organization/).
2. Kutsu tiimin jäsenet kohtaan **Tiimi**. Omistajat ja ylläpitäjät voivat parittaa, ohjata ja poistaa drooneja. Katselijat voivat vain seurata. Katso [Roolit ja käyttöoikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/).
3. Jaa paritustyö kahden tai kolmen ylläpitäjän kesken, jos drooneja on paljon. Jokainen käyttäjä voi tehdä 5 paritusta minuutissa. Raja estää koodien arvaamisen kokeilemalla ja hidastaa myös sitä, että yksi ihminen parittaa 20 dronea peräkkäin.

## 3. Nimeä jokainen drone ennen paritusta

Dronen nimi UAVcast-Prossa tulee sen nimeksi Fleet Managerissa. Sopikaa nimeämiskäytäntö, esimerkiksi `SURVEY-01` … `SURVEY-20`, ja merkitse rungot vastaavasti.

Avaa jokaisessa dronessa UAVcast-Pro → **Laivastonhallinta** ja täytä kenttä **Laitteen nimi**. Ilman nimeä drone näkyy isäntänimellään. Voit nimetä sen myöhemmin uudelleen Fleet Managerissa.

## 4. Paritä jokainen drone

Toista jokaiselle dronelle. Kun kaksi selainikkunaa on vierekkäin (dronen UAVcast-Pro ja Fleet Manager), yksi paritus vie noin minuutin.

1. Avaa UAVcast-Prossa **Laivastonhallinta** ja paina **Yhdistä Fleet Manageriin**. Näkyviin tulee 8-numeroinen **Paritukoodi**. Se vanhenee 5 minuutin kuluttua.
2. Siirry Fleet Managerissa kohtaan **Parvi → Parita laite**.
3. Valitse **Valitse organisaatio** ja sitten **Syötä parituskoodi**.
4. **Vahvista laite**: tarkista nimi, isäntänimi, arkkitehtuuri ja UAVcast-versio, jotta parität juuri sen dronen, jonka luulet parittavasi.
5. **VPN-yhteys**: rastita **Ota VPN käyttöön tälle dronelle**, jos maa-asemien pitää tavoittaa drone organisaation VPN:n kautta. Jos drone käyttää jo Tailscalea, **Korvaa nykyinen VPN Fleet Managerin verkolla** siirtää sen organisaation verkkoon.
6. **Viimeistele paritus**. UAVcast-Prossa **Fleet-yhteys** muuttuu tilaan **Yhdistetty**.

![Fleet Managerin paritusvelho Vahvista laite -vaiheessa. Siinä näkyvät UAV:n nimi, isäntänimi, arkkitehtuuri ja UAVcast-versio](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Parvi → Parita laite, vaihe Vahvista laite.*

Virheet ja niiden merkitys: [Fleet Managerin parituskoodi virheellinen tai vanhentunut](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/). Koko velho on kuvattu sivulla [Lisää ensimmäinen drone Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).

## 5. Tarkista laivasto

Avaa **Parvi**. Jokaisen dronen pitäisi näkyä listalla online-tilassa. Kohdassa **Parven kartta** jokainen drone näkyy GPS-sijainnissaan heti, kun sen lentokontrollerilla on kiinnitys. Drone, joka näyttää tilaa **Offline**, ei ole raportoinut 20 sekuntiin. Katso [Drone näkyy Offline-tilassa Fleet Managerissa](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/).

## 6. Yhdistä maa-asemat

1. Siirry kohtaan **Verkko** ja paina **Ota VPN-verkko käyttöön**, jos organisaation VPN ei ole vielä päällä.
2. Paina **Yhdistä laite**, valitse **Maa-asema (GCS)** ja kopioi **GCS:n yhdistämiskomento**. Aja se päätteessä **maa-aseman kannettavalla**, johon Tailscale on asennettu. Älä liitä sitä UAVcast-Proon.
3. Kannettava ilmestyy kohtaan **Maa-asemat**, kun se on yhdistetty.
4. Paina kohdassa **Striimikytkennät** painiketta **Lisää striimikytkentä** ja yhdistä jokainen drone maa-asemaan, joka sen vastaanottaa. Dronen pitää olla online-tilassa, koska Fleet Manager lähettää sille kohteen.
5. Jokainen kytkentä saa oman porttilohkonsa siinä maa-asemassa: ensimmäinen drone käyttää oletuksia, 5600 (video) ja 14550 (telemetria), ja jokainen seuraava drone saa seuraavan vapaan lohkon. Määritä maa-asemaohjelmisto kunkin kytkennän näyttämillä porteilla.

![Fleet Managerin Verkko-sivu, jossa striimikytkennät yhdistävät useita drooneja yhteen maa-asemaan automaattisesti määritettyine portteineen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Verkko → Striimikytkennät: jokainen kytkentä näyttää maa-aseman sekä sen video- ja telemetriaportit.*

Lisätiedot: [Yhdistä maa-asema Fleet Managerin VPN-verkkoon](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/) ja [Striimikytkennät](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/).

> **Kaksoisvirta ja ääni**
>
> Jokainen kytkentä saa maa-asemalta oman porttilohkonsa. Lohkoon mahtuu dronen toisen kameran ja äänen portit videoportin jälkeen, joten useat drooneet voivat jakaa saman maa-aseman.

## 7. Päivittäinen käyttö

- **Paritettava uudelleen**: kun Fleet Manager näyttää tämän merkin, parita drone kerran uudelleen UAVcast-Prosta. Se säilyttää nimensä ja historiansa. Katso [Poista tai siirrä UAV](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/).
- **Dronen SD-kortin tai piirilevyn vaihto** ei yksin vapauta laitepaikkaa. Poista vanhan laitteen rekisteröinti kohdasta **Sovellus → Lisenssien hallinta → Aktivoidut laitteet** millä tahansa dronella, joka käyttää samaa lisenssiä, ja parita sitten uusi.
- **Etäkäyttö dronella**: Fleet Managerin UAV-tietosivulla on pääte, lokit ja toimintoja, kuten uudelleenkäynnistys. Katso [UAV-tiedot](https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/fi/guides/fleet-onboarding/
