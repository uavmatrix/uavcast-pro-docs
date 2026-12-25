# Verkko ja VPN

> Ota organisaatiosi yksityinen WireGuard-VPN käyttöön Fleet Managerissa, yhdistä dronet ja maa-aseman kannettavat tietokoneet ja hallitse laitteiden taulukkoa.

Jokaisella organisaatiolla voi olla oma yksityinen VPN: WireGuard-verkko, joka yhdistää dronet ja maa-asemat ja jota Fleet Manager hallinnoi. Verkossa jokainen laite saa kiinteän `100.x.y.z`-osoitteen ja tavoittaa muut suoraan, olivatpa ne 4G-, Wi-Fi- tai satelliittiyhteydellä, ilman porttiohjausta tai julkisia IP-osoitteita.

Fleet Manager käyttää tätä verkkoa [striimikytkentöjen](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/) reitittämiseen: video ja MAVLink kulkevat dronelta niille kannettaville, joilla lentäjät käyttävät QGroundControlia tai Mission Planneria.

Kaikki tämä on kohdassa **Verkko** (sivupalkki **Parven hallinta → Verkko**).

## Milloin tarvitsen VPN:n?

VPN on **valinnainen**: Fleet Manager näyttää, kartoittaa ja ohjaa dronet ilman sitä dronen oman salatun yhteyden kautta. Ota VPN käyttöön, kun haluat striimien kulkevan maa-asemille.

| VPN suositeltava | VPN ei tarvita |
| --- | --- |
| Drone ja maa-asema eri verkoissa (4G, etäkohteet) | Drone ja maa-asema samassa paikallisessa Wi-Fi-verkossa |
| Haluat suoran video- ja telemetriastriimin | Käytät suoraa USB- tai sarjatelemetrialinkkiä |
| Tarvitset salatut yhteydet kohteiden välille | Testaat hallitussa ympäristössä |
| Toimit useilla paikkakunnilla |  |

## VPN:n käyttöönotto

Vain omistajat ja ylläpitäjät.

1. Avaa **Verkko**. Jos VPN on pois käytöstä, sivulla näkyy **Ota VPN-verkko käyttöön** ja sen tarjoamat edut: turvalliset WireGuard-pohjaiset yhteydet, matalan viiveen video- ja telemetriastriimit sekä toimivuus missä tahansa verkossa.
2. Valitse **Ota VPN-verkko käyttöön**.

![Verkko-sivu kortilla Ota VPN-verkko käyttöön organisaatiolle, jolla ei ole VPN:ää](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Verkko-sivu ennen VPN:n käyttöönottoa: kolme etua ja painike Ota VPN-verkko käyttöön.*

Kun VPN on käytössä, sivulla näkyvät neljä laskuria (**Laitteita yhteensä**, **Online**, **Dronet**, **Maa-asemat**) ja kolme välilehteä: **Laitteet**, **Striimikytkennät** ja **Asetukset**.

![Verkko-sivun Laitteet-välilehti tilalaskureineen ja yhdistettyjen laitteiden taulukko](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Verkko → Laitteet suurelle operaattorille: Laitteita yhteensä 51, Online 39, Dronet 44, Maa-asemat 7 ja taulukko Yhdistetyt laitteet.*

## Dronien liittäminen VPN:ään

Dronet eivät koskaan tarvitse manuaalista komentoa. Liittämiseen on kaksi tapaa:

- **Parituksen yhteydessä.** Jos VPN on otettu käyttöön ennen paritusta, ohjatun toiminnon vaihe **VPN-yhteys** liittää dronen. Katso [Lisää ensimmäinen drone](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).
- **Lähetä droneen.** Dronet, jotka on paritettu ennen VPN:n käyttöönottoa, luettelee välilehden **Laitteet** kortti **Lähetä droneen**: se listaa jokaisen dronen, joka ei ole verkossasi. Valitse dronen kohdalla **Yhdistä**, niin VPN-asetukset lähetetään sille. Dronen on oltava online-tilassa.

Jos drone on jo toisessa Tailscale-verkossa, siinä on merkki **Nykyinen VPN**. **Yhdistä** pyytää sen jälkeen vahvistuksen (**Olemassa oleva VPN-yhteys havaittu**), ja **Korvaa ja yhdistä** siirtää dronen organisaatiosi verkkoon.

Drone näkyy taulukossa **Yhdistetyt laitteet** tyypillä **UAV** ja VPN-osoitteellaan, ja dronen sivulle ilmestyy painike **Avaa VPN:llä**.

## Maa-asemien liittäminen VPN:ään

Maa-asemat liittyvät yhdellä Tailscale-komennolla kohdasta **Yhdistä laite**. Seuraa ohjetta [Yhdistä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

## Yhdistetyt laitteet

Taulukko luettelee kaikki verkon laitteet:

| Sarake | Näyttää |
| --- | --- |
| **Tila** | Online tai offline VPN:ssä |
| **Laite** | Nimen ja isäntänimen |
| **Tyyppi** | **UAV**, **GCS** tai **Tuntematon**. Tuntemattomilla laitteilla on painike **Määritä**. |
| **IP-osoite** | Laitteen VPN-osoite (`100.x.y.z`) |
| **Viimeisin yhteys** | Milloin laite nähtiin viimeksi verkossa |

Päivitä lista VPN-palvelimelta valitsemalla **Synkronoi**. Kunkin rivin toimintovalikossa on:

- **Nimeä uudelleen**: selkeä nimi, esimerkiksi ”Kenttäkannettava – Tiimi Pohjoinen”.
- **Vaihda tyyppi**: vaihda tyyppien **UAV**, **GCS** ja **Tuntematon** välillä. UAV-laitteelle valitse, mikä paritettu drone se on.
- **Poista laite**: poistaa laitteen verkosta. Dronen kohdalla Fleet Manager pyytää sitä poistumaan VPN:stä, ja sen striimikytkennät poistetaan.

### Tuntemattoman laitteen määrittäminen

Uudet maa-asemat näkyvät tyypillä **Tuntematon**, ja ilmoitus laskee laitteet, jotka pitää määrittää. Valitse **Määritä** ja vastaa kysymykseen **Minkä tyyppinen laite tämä on?**

- **Maa-asema (GCS):** tietokone, jolla on QGroundControl, Mission Planner tai vastaava. Se **vastaanottaa** videon ja telemetrian, ja siitä tulee käytettävissä striimikytkennöille.
- **Drone / UAV:** drone, jossa on UAVcast-Pro. Valitse, mikä paritettu drone se on, jotta voit hallita sen striimausta.

Valitse **Jatka** ja sitten **Viimeistele määritys**.

## Asetukset-välilehti

**Vaaravyöhyke → Poista verkko** poistaa pysyvästi VPN-verkon, kaikki yhdistetyt laitteet, kaikki todennusavaimet ja kaikki striimikytkennät. Laitteet putoavat verkosta, ja jokainen maa-asema ja drone pitäisi yhdistää uudelleen.

Verkon poisto kytkee myös VPN:n organisaatiolta pois päältä, ja online-tilassa olevia dronejä pyydetään poistumaan VPN:stä. Verkko-sivulla näkyy sen jälkeen taas **Ota VPN-verkko käyttöön**, ja sen valitseminen luo uuden, tyhjän verkon. Erillistä kytkintä VPN:n sammuttamiseen ei ole: sen tekee **Poista verkko**.

## Verkon vaatimukset

| Laite | Tarvitsee lähtevän yhteyden |
| --- | --- |
| Drone (Fleet Manager -yhteys) | HTTPS (TCP 443) osoitteeseen `fleet-manager.uavmatrix.com`, TCP 8883 MQTT:lle TLS:n yli |
| Drone ja maa-asema (VPN) | HTTPS (TCP 443) osoitteeseen `vpn-connect.uavmatrix.com` sekä UDP WireGuardille. Tailscale käyttää oletuksena UDP 41641 -porttia. |

Useimmat mobiiliverkot ja toimistoverkot sallivat tämän. Jos laitteet liittyvät VPN:ään mutta eivät tavoita toisiaan, katso [VPN on yhdistetty, mutta dronelle ei saa yhteyttä](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/).

Kun kaksi laitetta ei tavoita toisiaan suoraan UDP:n yli, niiden liikenne kulkee Tailscalen julkisten DERP-releepalvelimien kautta HTTPS:llä (TCP 443). Liikenne pysyy päästä päähän salattuna, mutta releepalvelin lisää viivettä, joten salli lähtevä UDP aina kun voit.

Source: https://docs.uavmatrix.com/fi/fleet-manager/network/
