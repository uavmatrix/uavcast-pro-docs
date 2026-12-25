# Lisää ensimmäinen drone

> Parita UAVcast-Pro-drone Fleet Managerin organisaatioosi 8-numeroisella parituskoodilla, valitse VPN-yhteys ja näe drone elävällä parvikartalla.

Paritus liittää yhden UAVcast-Prolla toimivan dronen organisaatioosi. Parituksen jälkeen drone pitää yllä varmenteella tunnistettua yhteyttä Fleet Manageriin, ja se yhdistyy itse uudelleen, kun se käynnistyy uudelleen tai verkko vaihtuu. Jokainen drone parititaan kerran, ja se vie noin kaksi minuuttia.

Työskentelet kahdessa selainvälilehdessä: dronen UAVcast-Pron verkkokäyttöliittymässä ja Fleet Managerissa. Pidä molemmat auki.

## Ennen aloittamista

- **UAVcast-Pro asennettuna ja lisenssi aktivoituna.** UAVcast-Pro ei aloita paritusta ilman lisenssiä. Se näyttää viestin **Kelvollista lisenssiä ei löytynyt. Aktivoi lisenssi ensin.** Katso [Aktivoi lisenssi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
- **Lisenssin omistaa organisaatiosi jäsen.** Fleet Manager vertaa UAVmatrix-kaupan lisenssin omistajan sähköpostia jäsentesi sähköposteihin. Katso [Lisenssit ja laitepaikat](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).
- **Omistajan tai ylläpitäjän rooli** organisaatiossa. Katselijat eivät näe painiketta **Parita laite**. Katso [Roolit ja oikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/).
- **Dronella on internetyhteys** Ethernetin, Wi-Fi:n tai matkapuhelinmodeemin kautta. Lähtevä HTTPS (TCP 443) ja TCP **8883** ovat auki. Portti 8883 kuljettaa salatun MQTT-yhteyden Fleet Manageriin.
- **Ajantasainen UAVcast-Pro 6 -julkaisu.** Paritus alkaa kohdasta **Hallinta → Parven hallinta** UAVcast-Prossa. Armaus, disarmaus ja lentoa edeltävä kalibrointi Fleet Managerista vaativat UAVcast-Pro 6.3.0_rc13:n tai uudemman version. Fleet Manager merkitsee vanhemmat dronet versiomerkillä.

## Parita drone

1. **Hae parituskoodi UAVcast-Prosta.** Avaa dronen verkkokäyttöliittymä. Valitse sivupalkista kohdasta **Hallinta** kohta **Parven hallinta** ja sen jälkeen **Yhdistä Fleet Manageriin**. UAVcast-Pro näyttää 8-numeroisen **Parituskoodin**, laskurin **Vanhenee** ja tekstin **Odotetaan, että Manager vahvistaa parituksen...**

   ![UAVcast-Pron Yhdistä Fleet Manageriin -kortti ja painike Yhdistä Fleet Manageriin](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Parven hallinta ennen paritusta. Kun valitset Yhdistä Fleet Manageriin, näkyviin tulee 8-numeroinen koodi, laskuri Vanhenee ja teksti Odotetaan, että Manager vahvistaa parituksen...*

   > **Koodi on voimassa 5 minuuttia**
   >
   > Jos laskuri ehtii loppua ennen kuin syötät koodin, valitse **Yhdistä Fleet Manageriin** uudelleen. Kirjoita aina näytöllä oleva koodi. UAVcast-Pro odottaa vain uusinta koodiaan.

2. **Avaa Parita laite Fleet Managerissa.** Avaa **Parvi** ja valitse **Parita laite**. Parita drone -velho avautuu.

3. **Valitse organisaatio.** Valitse vaiheessa **Organisaatio** organisaatio, johon drone kuuluu, ja valitse **Jatka**. Listassa näkyvät vain organisaatiot, joissa olet omistaja tai ylläpitäjä. Jos sinulla on vain yksi, Fleet Manager valitsee sen ja ohittaa tämän vaiheen.

4. **Syötä koodi.** Vaiheessa **Parituskoodi** kirjoita 8 numeroa ja valitse **Jatka**. Fleet Manager tarkistaa koodin ja siirtyy vaiheeseen **Vahvista laite**.

   ![Parita drone -velho Parituskoodi-vaiheessa, jossa on syötetty 8-numeroinen koodi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Parita laite -velho, Parituskoodi-vaihe. Edistymispalkissa näkyy, että Organisaatio on valmis.*

5. **Vahvista laite.** Tarkista UAVcast-Pron lähettämät tiedot: **Nimi**, **Isäntänimi**, **Käyttöjärjestelmä**, **Arkkitehtuuri** ja **UAVcast-versio**. Varmista, että ne vastaavat edessäsi olevaa dronea, ja valitse sitten **Viimeistele paritus**. Jos organisaatiossasi on VPN käytössä, painike on **Jatka** ja seuraava vaihe on VPN.

   ![Vahvista laite -vaihe, jossa luetellaan nimi, isäntänimi, käyttöjärjestelmä, arkkitehtuuri ja UAVcast-versio](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Vahvista laite -vaihe: tarkista, että nimi, isäntänimi, käyttöjärjestelmä, arkkitehtuuri ja UAVcast Version vastaavat edessäsi olevaa dronea.*

6. **Valitse VPN-käyttö (vain, jos VPN on käytössä).** Vaihe **VPN-yhteys** tulee näkyviin, kun organisaatiossa on [VPN käytössä](https://docs.uavmatrix.com/fi/fleet-manager/network/). Kun VPN on päällä, organisaatiosi verkon maa-asemat saavat tämän dronen videon ja telemetrian suoraan 4G:n, Wi-Fi:n tai satelliitin kautta ilman porttiohjausta.

   - **Ota VPN käyttöön tälle dronelle** on oletuksena valittuna. UAVcast-Pro liittyy organisaatiosi VPN:ään heti parituksen jälkeen.
   - Jos drone on jo Tailscale-verkossa, Fleet Manager näyttää kohdan **Olemassa oleva VPN-yhteys havaittu** sen verkon palvelimen ja IP-osoitteen kanssa. Valintaruudun teksti vaihtuu muotoon **Korvaa nykyinen VPN Fleet Managerin verkolla**, eikä ruutu ole valittuna. Valitse se vain, jos haluat dronen poistuvan nykyisestä verkostaan.

   Valitse **Viimeistele paritus**.

   ![VPN-yhteys-vaihe, jossa Ota VPN käyttöön tälle dronelle -ruutu on valittuna](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *VPN-yhteys-vaihe: kolme etua listattuna ja Ota VPN käyttöön tälle dronelle valittuna.*

   > **VPN:n korvaaminen voi katkaista SSH-istuntosi**
   >
   > Jos korvaat olemassa olevan Tailscale-yhteyden ja nykyinen SSH- tai selainistuntosi dronelle kulkee sen kautta, istunto katkeaa. Yhdistä dronelle paikallisen verkon kautta ennen kuin jatkat, tai käytä sen uutta VPN-osoitetta myöhemmin.

7. **Anna dronelle nimi.** **Paritus valmis!** -teksti tulee näkyviin, ja sen alla on kenttä **Dronen nimi**. Kirjoita nimi, jonka tiimisi tunnistaa kartalta, kuten rungon rekisterinumero tai ”Survey-14”, ja valitse **Tallenna**. Nimi siirtyy UAVcast-Proon, kun drone on online-tilassa. Avaa dronen sivu valitsemalla **Näytä drone**.

   ![Paritus valmis -näyttö, jossa on Dronen nimi -kenttä ja Näytä drone -painike](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Paritus valmis! Dronen nimi -kentässä on muokattu rekisterinumero.*

Sillä välin UAVcast-Pro, joka tarkistaa tilanteen 5 sekunnin välein, saa dronen varmenteen ja yhteysasetukset (sekä VPN-avaimen, jos valitsit VPN:n). Sen Parven hallinta -sivu vaihtuu tilaan **Yhdistetty**.

## Tarkista yhteys

Drone näkyy kohdissa **Parvi** ja **Parven kartta** muutaman sekunnin kuluessa. Sen merkki näyttää:

| Merkki | Mitä se tarkoittaa |
| --- | --- |
| **PARITUS** | Fleet Manager on antanut varmenteen ja odottaa dronen ensimmäistä heartbeat-viestiä. |
| **ONLINE** | Drone on yhteydessä. UAVcast-Pro lähettää heartbeat-viestin 5 sekunnin välein. |
| **OFFLINE** | Mitään ei ole kuulunut 20 sekuntiin. Kortissa näkyy, milloin drone nähtiin viimeksi. |

Jos merkki pysyy tilassa **PARITUS** tai muuttuu tilaan **OFFLINE**, tarkista dronelta, että se tavoittaa Fleet Managerin portissa 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Rivi, joka päättyy tekstiin `succeeded!`, tarkoittaa, että portti on auki. Mikä tahansa muu tulos viittaa palomuuriin tai operaattoriin, joka estää portin. Katso [Drone on offline-tilassa Fleet Managerissa](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/).

## Lähetä video ja telemetria maa-asemalle

Paritus ei käynnistä striimejä. Jotta voit lentää QGroundControlilla tai Mission Plannerilla, [yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/) VPN:ään ja lisää [striimikytkentä](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/). Fleet Manager antaa jokaiselle kytkennälle oman porttilohkonsa (video, tila kameralle 2 ja ääni sekä telemetria), joten useampi drone voi striimata samaan maa-asemaan yhtä aikaa. Ensimmäinen drone käyttää oletusportteja 5600 ja 14550. Muiden dronien portit löydät kytkennän sarakkeesta **Portit**.

## Jos paritus epäonnistuu

| Viesti | Syy ja korjaus |
| --- | --- |
| **Virheellinen parituskoodi** | Koodia ei ole olemassa. Tarkista numerot tai hae uusi koodi UAVcast-Prosta. |
| **Tämä parituskoodi on vanhentunut** | Yli 5 minuuttia on kulunut. Valitse UAVcast-Prosta uudelleen **Yhdistä Fleet Manageriin**. |
| **Tämä parituskoodi on jo käytetty** | Koodin on jo käyttänyt joko sinä tai kollegasi. Tarkista **Parvi**-sivulta, onko drone siellä, ennen kuin parität uudelleen. |
| **Lisenssi ei kuulu kenellekään tämän organisaation jäsenelle** | Dronen lisenssi kuuluu sähköpostille, joka ei ole jäsen. Kutsu henkilö organisaatioon tai pyydä tukea lisäämään sähköposti tilillesi. Katso [Lisenssit ja laitepaikat](https://docs.uavmatrix.com/fi/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Lisenssi on vanhentunut** / **Lisenssin maksu on hyvitetty** | Dronen lisenssi ei ole enää aktiivinen. Uusi se tai aktivoi toinen lisenssi UAVcast-Prosta. |
| **Tämä drone on jo paritettu organisaatioon** | Drone kuuluu toiseen organisaatioon. Se on ensin poistettava sieltä. Katso [Poista tai siirrä drone](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/). |
| **Liian monta yritystä. Odota minuutti ja yritä uudelleen.** | Minuutissa on tehty yli 10 koodin tarkistusta tai 5 parituspyyntöä. Odota minuutti. |

Lisää syitä ja tarkistuksia: [Parituskoodi on virheellinen tai vanhentunut](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/).

## Parita sama drone uudelleen

Kun parit dronen uudelleen **samaan** organisaatioon, sen nimi, telemetriahistoria ja striimikytkennät säilyvät, ja vain varmenne uusitaan. Tätä tarvitset, kun olet valinnut UAVcast-Prosta **Katkaise yhteys Fleetiin** tai kun Fleet Manager näyttää **Paritettava uudelleen**. Katso [Parita drone uudelleen](https://docs.uavmatrix.com/fi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/
