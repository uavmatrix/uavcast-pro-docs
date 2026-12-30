# Tietoturva ja yksityisyys

> Miten Fleet Manager suojaa dronet dronekohtaisilla TLS-varmenteilla, valvoo rooleja organisaatiokohtaisesti ja tallentaa tietoja.

Tämä sivu on tarkoitettu henkilöille, jotka hyväksyvät Fleet Managerin käyttöönoton: tietoturvavastaaville sekä IT- ja operatiivisille johtajille.

## Yhteys dronelle

- **Dronekohtaiset asiakasvarmenteet.** Parituksessa Fleet Manager antaa jokaiselle dronelle oman TLS-asiakasvarmenteen. Drone käyttää sitä yhdistäessään Fleet Managerin MQTT-välittäjään portissa **8883**, joka on välittäjän ainoa julkinen kuuntelija. Jaettua salasanaa ei ole.
- **Drone käyttää vain omia aiheitaan.** Varmenteen tunniste on dronen laitetunnus, ja välittäjä sallii dronen julkaista ja tilata vain omissa aiheissaan. Yksi vaarantunut drone ei voi lukea eikä ohjata toista.
- **Vain lähtevä yhteys.** Dronet yhdistävät Fleet Manageriin ulospäin. Dronelle tai sen verkkoon ei tarvitse avata saapuvia portteja.
- **Lyhyt parituksen aikaikkuna.** Parituskoodit ovat 8 satunnaista numeroa. Ne ovat voimassa 5 minuuttia ja ne voi käyttää kerran. Koodien tarkistukset on rajoitettu (käyttäjää kohden minuutissa 10 tarkistusta ja 5 parituspyyntöä). Dronen varmenne jaetaan vain, kunnes drone yhdistää ensimmäisen kerran, ja viimeistään 15 minuuttia koodin vanhenemisen jälkeen.
- **Varmenteiden päivitykset.** Kun Fleet Manager tiukentaa varmennejärjestelmää, vanhemmat dronet merkitään tilaan **Paritettava uudelleen**. Niihin ei luoteta hiljaa.

## Yhteys maa-asemalta droneen

- Fleet Manager ei enää pyöritä omaa VPN:ää. Maa-asema tavoittaa dronen suoran yhteyden tai dronen oman VPN:n kautta. Katso [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).
- Suora yhteys hyväksytään dronekohtaisesti itse dronella UAVcast-Prossa, joten yhden organisaation maa-asema ei tavoita toisen organisaation dronea.

## Käyttöoikeudet

- Kirjautuminen tapahtuu UAVmatrix-tilisi kautta. Fleet Manager ei tallenna salasanoja.
- Organisaatiolla on kolme roolia (omistaja, ylläpitäjä, katselija), ja palvelin valvoo niitä jokaisessa toiminnossa. Katso [Roolit ja oikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/).
- SSH-pääte ja etäyhteys UAVcast-Proon ovat rajattu omistajille ja ylläpitäjille.
- Kutsulinkit ovat salattuja, ne voi käyttää kerran ja ne vanhenevat 7 päivän kuluttua.
- UAVmatrix voi jäädyttää tilit tai organisaatiot, jotka rikkovat käyttöehtoja. Jäädytetyt käyttäjät näkevät viestin **Tili jäädytetty** tai **Organisaatio jäädytetty** sekä syyn ja tukiyhteystiedot.

## Tiedot, jotka Fleet Manager tallentaa

| Tieto | Säilytetään |
| --- | --- |
| Telemetria (sijainti, korkeus, nopeus, suunta, akku, tila, armaustila, GPS ja palvelun tila), kerran sekunnissa | Organisaation säilytysasetuksen mukaan: 7 päivää–1 vuosi (oletus 1 vuosi). Pakataan 7 päivän jälkeen. Poistetaan, kun drone poistetaan. |
| Tallennetut lentojen nimet ja aikavälit | Kunnes ne poistetaan tai drone poistetaan |
| Dronille lähetetyt komennot ja se, kuka ne lähetti | Kunnes drone poistetaan |
| Tapahtumaloki (kuka paritti, poisti, kutsui tai muutti rooleja) | Säilyy, kun dronet tai jäsenet poistetaan |
| Lentosuunnitelmat | Kunnes ne poistetaan tai organisaatio poistetaan |
| Tukipyynnöt ja niiden kuvakaappaukset | Säilytetään tukea varten |

Fleet Manager ei tallenna videota. Video ja MAVLink maa-asemille kulkevat suoraan laitteiden välillä dronen suoran yhteyden tai oman VPN:n kautta, eikä Fleet Manager tallenna niitä.

Pääte ja UAVcast-Pron etäkäytön välityspalvelin kulkevat Fleet Managerin salatun yhteyden kautta dronelle. Niiden sisältöä ei tallenneta.

## Kolmannet osapuolet

- **Kartat:** karttalaatat tulevat Esristä, ja ilmatilakerros tulee OpenAIP:ltä Fleet Managerin kautta.
- **FleetBot:** chat-viestit lähetetään Anthropicille vastausten tuottamista varten. Organisaatiostasi ei lähetetä muuta. Katso [Tuki ja FleetBot](https://docs.uavmatrix.com/fi/fleet-manager/support/#ask-fleetbot).
- **Tuotteen käyttöanalytiikka ja virheraportit:** Fleet Manager käyttää PostHogia käyttöanalytiikkaan, kuten siihen, mitkä sivut avataan ja mitä painikkeita käytetään, sekä sovelluksen virheiden raportointiin.

Source: https://docs.uavmatrix.com/fi/fleet-manager/security/
