# Dronen tiedot

> Dronen sivulla Fleet Managerissa näkyvät reaaliaikainen telemetria ja aputietokoneen kunto, SSH-pääte ja MAVLink-loki sekä uudelleenkäynnistys ja poisto.

Jokaisella dronella on oma sivunsa. Avaa se [Parvi](https://docs.uavmatrix.com/fi/fleet-manager/fleet/)-kortin painikkeesta **Tiedot**, kojelaudalta tai parituksen lopussa olevasta painikkeesta **Näytä drone**.

Otsikossa näkyvät nimi, reaaliaikainen tilamerkki, tarvittaessa **Paritettava uudelleen**, organisaatio, laitteen **ID** ja **Viimeksi nähty**. Omistajat ja ylläpitäjät näkevät lisäksi painikkeet **Nimeä uudelleen** ja **Poista**.

Sivulla on neljä välilehteä: **Yleiskatsaus**, **Pääte**, **Lokit** ja **Toiminnot**.

## Yleiskatsaus

Reaaliaikaiset tiedot, jotka siirtyvät selaimeen heti kun ne saapuvat.

![Dronen tiedot, Yleiskatsaus-välilehti: UAVcast-sovelluksen kortti ja MAVLink / lentokontrolleri -kortti](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Yleiskatsaus-välilehti armatulle VTOL-koneelle AUTO-tilassa: UAVcast-sovelluksen kortti, jossa CPU-lämpö, CPU, Muisti ja Levy, sekä MAVLink / lentokontrolleri -kortti, jossa akku, GPS, korkeus ja suunta.*

**UAVcast-sovellus** kuvaa aputietokonetta: yhteyden tilan (**Yhdistetty**, **Odotetaan tietoja...** tai **Yhdistetään...**), **Isäntänimi**, **Käyttöaika**, **CPU-lämpö**, **CPU**, muistin ja levyn käyttöasteet (**Muisti** ja **Levy**), UAVcast-Pro-palvelut ja niiden tilan sekä dronen verkko-osoitteet (LAN ja VPN). Siinä on myös painikkeet, joilla voi [avata UAVcast-Pron etänä](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remote-uavcast/): **Avaa välityspalvelimella** ja, kun drone on VPN:ssä, **Avaa VPN:llä**.

**MAVLink / lentokontrolleri** näyttää, mitä lentokontrolleri ilmoittaa: **ARMATTU** tai **DISARMATTU**, liput **FAILSAFE** ja **GCS-failsafe**, **Akku**, **GPS** (satelliitit ja paikannus), **Korkeus** ja **Suunta**.

> **Seuraa CPU-lämpöä kuumina päivinä**
>
> Kuuma Raspberry Pi hidastuu, ja video kärsii ensimmäisenä. Jos **CPU-lämpö** nousee lennon aikana, katso [Alijännite ja kuristus](https://docs.uavmatrix.com/fi/troubleshooting/undervoltage-and-throttling/).

### Yhdistetyt maa-asemat

Korttien alla **Yhdistetyt maa-asemat** luettelee maa-asemat, jotka vastaanottavat dronen striimit. Mukana ovat kytkimet **Video** ja **Telemetria** sekä painikkeet **Tauko** / **Jatka**. **Lisää GCS** (omistajat ja ylläpitäjät) kytkee dronelle toisen maa-aseman. Se luo saman striimikytkennän kuin **Verkko → Striimikytkennät**, käyttäen kyseisen maa-aseman seuraavia vapaita portteja, ja lähettää uuden kohteen dronelle. Katso [Striimikytkennät](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/).

## Pääte

SSH-istunto aputietokoneeseen selaimessa Fleet Managerin salatun yhteyden kautta. Ei tarvitse porttiohjausta eikä VPN:ää. Vain omistajat ja ylläpitäjät. Dronen on oltava online-tilassa.

Avaa komentotulkki valitsemalla **Yhdistä**. Pikakomentopainikkeet suorittavat yleisiä tarkistuksia puolestasi: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` ja `ps aux`. **Katkaise** sulkee istunnon.

![Pääte-välilehti SSH-istunnolla, jossa näkyy df -h -tulos ja pikakomentopainikkeet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Pääte-välilehti yhdistettynä kenttädroneen df -h -pikakomennon ajamisen jälkeen.*

> **Tämä on live-komentotulkki ilma-aluksella**
>
> Pääte on oikea komentotulkki aputietokoneella. Palvelujen tai verkon uudelleenkäynnistys lennon aikana voi katkaista telemetrian ja videon. Käytä sitä maassa, ellet tiedä, mitä komento tekee.

## Lokit

Reaaliaikainen näkymä telemetria- ja heartbeat-viesteistä, jotka drone lähettää Fleet Managerille. Mukana ovat suodattimet **Telemetria** ja **Heartbeat**, **Automaattinen vieritys**, **Tauko** sekä tyhjennys. **Lataa lokit** tallentaa näytöllä näkyvän sisällön tekstitiedostoksi (`mavlink-log-<id>-<time>.txt`). Sen voi lähettää tukeen sähköpostilla tiketin numeron kanssa, sillä tikettiin voi liittää vain kuvia.

Tämä on reaaliaikainen loki, ei lentolokiarkisto. Fleet Manager tallentaa telemetriaa [lentohistoriaan](https://docs.uavmatrix.com/fi/fleet-manager/map/flight-history/), mutta se ei tallenna eikä vie DataFlash- tai `.tlog`-tiedostoja. Ne pysyvät lentokontrollerilla ja maa-asemaohjelmistossasi.

![Lokit-välilehti, jossa vierii telemetria- ja heartbeat-merkintöjä, sekä kytkimet Telemetria, Heartbeat ja Automaattinen vieritys](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Lokit-välilehti näyttää TELEMETRY- ja HEARTBEAT-merkintöjä. Kytkimet Telemetria, Heartbeat ja Automaattinen vieritys ovat päällä.*

## Toiminnot

**Järjestelmätoiminnot** sisältää painikkeet **Käynnistä uudelleen** (käynnistää aputietokoneen uudelleen) ja **Sammuta** (sammuttaa aputietokoneen). Molemmat vaativat, että drone on online-tilassa. Vahvistukseksi kirjoitat toiminnon nimen.

Nämä toiminnot kohdistuvat vain aputietokoneeseen, eivät lentokontrolleriin. Sammutusta ei voi peruuttaa etänä: joku joutuu katkaisemaan dronen virrat ja kytkemään ne uudelleen päälle.

![Toiminnot-välilehti, jossa on Järjestelmätoiminnot-kortti ja painikkeet Käynnistä uudelleen ja Sammuta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Toiminnot-välilehti, jolla on avoinna vahvistusikkuna, joka pyytää kirjoittamaan toiminnon nimen vahvistukseksi.*

## Nimeä uudelleen

Valitse **Nimeä uudelleen**, kirjoita uusi nimi kohtaan **Muokkaa dronea** ja tallenna. Nimi synkronoituu UAVcast-Proon, kun drone on online-tilassa.

## Poista

**Poista** poistaa dronen organisaatiosta ja purkaa sen paritukset. Katso [Dronen poisto tai siirto](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/fleet/uav-details/
