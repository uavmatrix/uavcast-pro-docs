# Fleet Manager UKK

> Vastauksia yleisiin Fleet Manager -kysymyksiin: dronien määrä, lisenssit, VPN, maa-asemat, ArduPilot ja PX4, tietojen säilytys ja dronen siirtäminen.

### Mitä Fleet Managerin käyttö vaatii?

UAVmatrix-tili sekä dronet, joissa on UAVcast-Pro ja aktivoitu lisenssi. Jokaisen dronen lisenssin on omistettava organisaatiosi jäsen. Katso [Lisenssit ja laitepaikat](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).

### Maksaako Fleet Manager lisää?

Ei. Fleet Manager kuuluu UAVcast-Pro-lisenssiin. Erillistä tilausta ei ole, eikä tiimin jäsenistä peritä maksua.

### Montako dronea voin hallita?

Fleet Manager itse ei aseta rajaa. Jokainen drone tarvitsee oman UAVcast-Pro-lisenssiaktivointinsa, joten dronien määrä riippuu lisensseistäsi ja laitepaikoistasi.

### Tarvitseeko tiimin jäsen lisenssin?

Ei. Kutsu niin monta ylläpitäjää ja katselijaa kuin tarvitset. Katso [Kutsu tiimisi](https://docs.uavmatrix.com/fi/fleet-manager/team/).

### Mitkä roolit ovat käytössä?

**Omistaja**, **Ylläpitäjä** ja **Katselija**. Roolia ”Jäsen” ei ole. Katso [Roolit ja oikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/).

### Mistä parituskoodi tulee?

Dronelta. Avaa UAVcast-Prossa **Parven hallinta → Yhdistä Fleet Manageriin**. Siinä näkyy 8-numeroinen koodi, joka on voimassa 5 minuuttia. Kirjoita koodi Fleet Manageriin kohtaan **Parvi → Parita laite**. Katso [Lisää ensimmäinen drone](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).

### Toimiiko Fleet Manager 4G/LTE-verkossa?

Kyllä. Drone yhdistää Fleet Manageriin ulospäin TCP-portissa 8883, joten se toimii operaattorin NAT-verkon takana ilman julkista IP-osoitetta. Operaattori ei saa estää porttia 8883.

### Tarvitsenko VPN:ää?

Ei. Fleet Manager ei enää pyöritä omaa VPN:ää. Se näyttää dronen kartalla, seuraa sen telemetriaa ja ohjaa sitä dronen omaa salattua yhteyttä pitkin, eikä mitään tarvitse määrittää. Lentääksesi MavCraftilla yhdistät dronen suoran yhteyden kautta, joka ei myöskään tarvitse VPN:ää. Vain QGroundControl ja Mission Planner tarvitsevat verkkoyhteyden dronelle, ja siihen käytät dronen omaa Tailscale- tai ZeroTier-VPN:ää. Katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

### Voiko yksi maa-asema vastaanottaa useita dronia?

Kyllä. MavCraftissa yhdistät jokaisen dronen sen Connect ID:llä. QGroundControlille tai Mission Plannerille oman VPN:si yli lisäät UAVcast-Prossa kohteen jokaiselle dronelle, ja kullakin on omat portit. Katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

### Voinko käyttää omaa ZeroTier- tai Tailscale-verkkoa?

Kyllä. Ota Tailscale tai ZeroTier käyttöön UAVcast-Prossa, eikä Fleet Manager koske siihen. Paritukseen ei enää kuulu VPN-vaihetta, eikä Fleet Manager pyöritä omaa VPN:ää, joten oma verkkosi on se tapa, jolla QGroundControl tai Mission Planner tavoittaa dronen.

### Toimiiko se ArduPilotin ja PX4:n kanssa?

Fleet Manager toimii kaikkien MAVLink-lentokontrollerien kanssa, joihin UAVcast-Pro puhuu, ArduPilotin tai PX4:n. Elävä kartta, telemetria, tila ja pääte ovat samat. Lentotilojen säätimet käyttävät Copterin, Planen, Roverin ja Subin ArduPilot-tiloja, ja lentosuunnitelmien komentolista noudattaa ArduPilotin nimityksiä. Siksi PX4:llä vaihdat tilat ja suunnittelet lentosuunnitelmat maa-aseman kautta.

### Voinko lentää dronea pelkällä Fleet Managerilla?

Fleet Manager voi vaihtaa lentotiloja, armata dronen sekä käynnistää, keskeyttää ja lopettaa lentosuunnitelmia. Sitä ei ole tehty manuaaliseen tikkuohjaukseen. Pidä lentäjä aina hallinnassa maa-aseman tai kaukosäätimen kanssa ja noudata paikallisia määräyksiä.

### Kuinka kauan lentohistoria säilytetään?

Oletuksena enintään 1 vuosi. Omistajat ja ylläpitäjät voivat lyhentää sen 7, 14, 30, 60 tai 90 päivään tai 6 kuukauteen. Katso [Lentohistoria](https://docs.uavmatrix.com/fi/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Voinko viedä lentolokit?

Ei tällä hetkellä. Fleet Manager toistaa lennot kartalla, mutta se ei vie tiedostoja eikä tallenna `.tlog`-tiedostoja, DataFlash-lokeja tai videota.

### Lähettääkö Fleet Manager hälytyksiä sähköpostilla?

Ei vielä. Tila näkyy reaaliajassa kartalla, parvilistassa ja dronien sivuilla. Katso [Tilamerkit ja ilmoitukset](https://docs.uavmatrix.com/fi/fleet-manager/alerts-and-status/).

### Mitä tapahtuu, kun drone menettää yhteytensä?

20 sekunnin datattomuuden jälkeen drone näkyy **OFFLINE**-tilassa, ja se yhdistyy uudelleen itsestään, kun yhteys palaa. Lentokontrollerin omat failsafet päättävät, mitä kone tekee. Fleet Manager ei anna yhteyden katketessa mitään komentoja.

### Miten siirrän dronen toiseen organisaatioon?

Poista drone nykyisestä organisaatiosta (tämä poistaa sen historian siellä) ja parita se sitten uuteen organisaatioon. Katso [Poista tai siirrä drone](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/).

### Ostin lisenssit toisella sähköpostilla. Mitä nyt?

Kutsu se sähköposti organisaatioon, tai pyydä tukea lisäämään se tilillesi ylimääräiseksi lisenssisähköpostiksi. Katso [Toisella sähköpostilla ostetut lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/#licenses-bought-with-another-email).

### Onko mobiilisovellusta?

Selaimessa on puhelimelle sopiva [kevyt näkymä](https://docs.uavmatrix.com/fi/fleet-manager/lite-view/).

### Ovatko tietoni turvassa?

Jokaisella dronella on oma TLS-asiakasvarmenteensa, se yhdistää Fleet Manageriin omaa salattua yhteyttään pitkin, ja roolit valvotaan palvelimella. Katso [Tietoturva ja yksityisyys](https://docs.uavmatrix.com/fi/fleet-manager/security/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/faq/
