# Usein kysytyt kysymykset

> Lyhyet vastaukset UAVcast-Pron laitteistoon, LTE-modeemeihin, maa-asemiin, portteihin, käyttöön ilman internetiä, lisensointiin, päivityksiin, tallennukseen ja Fleet Managerin paritukseen.

## Laitteisto ja asennus

### Tarvitsenko LTE-modeemin?

Ei. UAVcast-Pro toimii millä tahansa IP-yhteydellä: 4G/LTE:llä, Wi-Fi:llä tai Ethernetillä. Modeemi mahdollistaa lentämisen Wi-Fi-kantaman ulkopuolella. Monet käyttäjät testaavat Wi-Fi:llä ja vaihtavat ennen lentoa modeemiin valitsemalla **Verkot → Verkon prioriteetti → Modeemi ensisijainen (ulkotila)**.

### Mitkä tietokoneet voivat ajaa UAVcast-Pron?

Mikä tahansa 64-bittinen Linux-kortti tai tietokone arm64- tai amd64-arkkitehtuurilla, jossa on Raspberry Pi OS, Debian tai Ubuntu: Raspberry Pi Zero 2 W, 3, 4 ja 5, NVIDIA Jetson, Orange Pi ja x86-minitietokoneet. Videoon sopii hyvin Raspberry Pi 4 tai 5. Katso [Tuetut laitteistot](https://docs.uavmatrix.com/fi/reference/supported-hardware/).

### Mitkä lentokontrollerit ovat tuettuja?

Mikä tahansa lentokontrolleri, joka puhuu MAVLinkiä USB:n tai TELEM-portin kautta: ArduPilot (Copter, Plane, Rover, VTOL ja muut kulkuneuvotyypit) ja PX4 Pixhawk- ja Cube-perheen korteilla, Matekilla ja vastaavilla. Telemetria, video ja reititys maa-asemille toimivat kaikilla. Lentokartan ja Fleet Managerin lentotilapainikkeet käyttävät ArduPilotin tilojen nimiä. PX4:llä vaihda tilat maa-asemalta.

### Voinko yhdistää lentokontrollerin USB-portin kautta?

Kyllä, ja se on helpoin tapa: kytke kaapeli ja jätä **Portti** asentoon **Automaattinen**. Käytä lyhyttä kaapelia, joka välittää dataa. Jos laitetta ei löydy, katso [Ei MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/).

## Maa-asemat ja verkko

### Mitkä maa-asemat toimivat?

Mikä tahansa ohjelma, joka ottaa vastaan MAVLinkiä UDP:n yli, mukaan lukien QGroundControl, Mission Planner ja MAVProxy. Video on H.264:ää RTP/UDP:n yli, jonka QGroundControl ja Mission Planner toistavat suoraan. Myös GStreamer ja VLC toimivat: katso [Maa-asemat ja video](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/).

### Voivatko useat maa-asemat seurata samanaikaisesti?

Kyllä. Lisää yksi kohde jokaiselle tietokoneelle kohtaan **Maa-asemat**. Jokaisella on omat kytkimensä videolle ja telemetrialle. Käytä **Vain luku** -asetusta asemille, joiden pitää vain seurata. Katso [Lähetys useille maa-asemille](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/).

### Mitä portteja UAVcast-Pro käyttää?

Oletuksena telemetria menee UDP-porttiin **14550** ja video UDP-porttiin **5600** kussakin maa-asemassa. Toinen kamera käyttää videoporttia + 1 ja ääni videoporttia + 2. Verkkokäyttöliittymä on portissa **80**. Koko luettelo on kohdassa [Portit ja protokollat](https://docs.uavmatrix.com/fi/reference/ports-and-protocols/).

### Tarvitsenko porttiohjauksen reitittimeen?

Ei. 4G:n yli laita drone ja maa-asema samaan VPN:ään: Fleet Managerin VPN (sisältyy lisenssiisi) tai oma Tailscale- tai ZeroTier-verkko. Drone lähettää telemetrian ja videon maa-aseman VPN-osoitteeseen. Katso [Lento näköetäisyyden ulkopuolella 4G:n avulla](https://docs.uavmatrix.com/fi/guides/bvlos-4g/).

### Voinko yhä yhdistää TCP-porttiin 5760?

Ei. Versiosta 6.5.0 lähtien TCP 5760 on suljettu, joten dataa saavat vain lisäämäsi maa-asemat. Lisää tietokoneesi kohteeksi ja käytä UDP:tä.

### Toimiiko se ilman internetiä?

Kyllä. Lentokontrollerin yhteys, telemetria ja video käynnistyvät virran kytkemisen jälkeen ilman, että ne odottavat internetiä, joten paikallinen Wi-Fi-verkko tai radioyhteys toimii. Lisenssin aktivointi vaatii internetiä kerran. Sen jälkeen epäonnistunut lisenssitarkistus yhteyden katkettua ei poista laitetta käytöstä.

## Lisenssi ja tili

> Dronen aktivointiin tarvitset UAVcast-Pro-lisenssin. Osta se UAVmatrix-kaupasta.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

### Lisenssi ei aktivoidu. Mitä nyt?

Katso [Lisenssiä ei voi aktivoida](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/). Yleisimmät syyt ovat väärin kirjoitettu avain, ei vapaata laitepaikkaa tai ei internetiä laitteella.

### Mitä tapahtuu, kun lisenssi vanhenee?

UAVcast-Pro lukittuu: verkkokäyttöliittymässä avautuu vain **Sovellus**, ja telemetria, video ja muut palvelut pysähtyvät, kunnes uusit lisenssin. Uusi se kaupassa ennen vanhenemispäivää ja vahvista avain sitten dronella. Katso [Kun lisenssi vanhenee](https://docs.uavmatrix.com/fi/get-started/license-activation/#when-a-license-expires).

### Sisältyykö Fleet Manager lisenssiini?

Kyllä. Fleet Manager ja sen VPN sisältyvät UAVcast-Pro-lisenssiisi ilman lisämaksua.

### Vaihdoin SD-kortin. Tarvitsenko uuden lisenssin?

Et, mutta laite lasketaan uudeksi ja se vie paikan. Poista vanha merkintä kohdasta **Sovellus → Lisenssien hallinta → Aktivoidut laitteet**.

### Onko Fleet Manager erillinen tuote?

Fleet Manager on UAVmatrixin verkkokojelauta, jolla hallitaan useita droneja osoitteessa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Se sisältyy UAVcast-Pro-lisenssiisi. Kirjaudut sisään uavmatrix.com-tililläsi, ja jokainen paritettava drone tarvitsee aktiivisen UAVcast-Pro-lisenssin, jonka omistaa organisaatiosi jäsen. Katso [Fleet Manager](https://docs.uavmatrix.com/fi/fleet-manager/).

### Miten paritan dronen Fleet Managerin kanssa?

Avaa UAVcast-Pron **Laivastonhallinta** ja paina **Yhdistä Fleet Manageriin**. Syötä 8-numeroinen koodi Fleet Managerissa kohdassa **Parvi → Parita laite** viiden minuutin kuluessa. Katso [Parita ensimmäinen UAV](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/) ja jos paritus epäonnistuu, [Parituskoodi virheellinen tai vanhentunut](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/).

## Päivitykset ja tiedot

### Miten päivitän UAVcast-Pron?

Siirry kohtaan **Sovellus → Päivitä sovellus**, valitse versio kohdassa **Valitse päivitettävä versio** ja paina **Päivitä nyt**. Jos kortissa lukee **Uudelleenkäynnistys odottaa**, paina **Käynnistä uudelleen nyt**. Voit myös ajaa asennusohjelman uudelleen.

### Voinko tuoda asetukset versiosta 4 tai 5?

Et. Versio 6 käyttää uutta tietokantaa, joten määritä se uudelleen puhtaan asennuksen jälkeen. Versiossa 6 voit siirtää asetukset asennusten välillä käyttämällä kohtia **Sovellus → Tietokanta → Varmuuskopioi tietokanta** ja **Palauta tietokanta**.

### Voiko UAVcast-Pro tallentaa videota?

Kyllä, versiosta 6.5.1 alkaen. Se tallentaa kamerat 1 ja 2 lentokartalta tai automaattisesti, kun drone on armattu, ja tallentaa samalla telemetrialokin. Katso [Tallenna lennot ja tarkastele niitä](https://docs.uavmatrix.com/fi/guides/recording-flight-review/).

### Mihin UAVcast-Pro tallentaa tiedostonsa?

Kansiossa `/opt/uavcast-pro`: tietokanta `uavcast.db`, `logs/`, `recordings/` ja `missions/`. Katso [Palvelut ja tiedostot](https://docs.uavmatrix.com/fi/reference/services-and-files/).

### Unohdin ylläpitäjän salasanan.

Verkkokäyttöliittymässä ei ole salasanan palautusta. Toinen ylläpitäjä voi poistaa käyttäjäsi kohdasta **Käyttäjät** ja luoda sen uudelleen. Jos olit ainoa ylläpitäjä, palautus ei onnistu itsepalveluna. Ota yhteyttä osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** ja anna tiedot, jotka on lueteltu kohdassa [Unohdin ylläpitäjän salasanan](https://docs.uavmatrix.com/fi/uavcast-pro/users/#forgot-the-admin-password).

### Mistä saan apua?

Kerää lokit ohjeen mukaan kohdassa [Kerää lokit tukea varten](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) ja lähetä ne sähköpostilla osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tai kysy [UAVmatrix Discordissa](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/fi/troubleshooting/faq/
