# Paritus Fleet Managerin kanssa

> Yhdistä UAVcast-Prolla varustettu drone UAVmatrix Fleet Manageriin: hae parituskoodi dronelta, syötä se Fleet Manageriin, tarkista yhteys ja nimeä drone uudelleen tai pura paritus.

Paritus yhdistää UAVcast-Prolla varustetun dronen organisaatioosi [UAVmatrix Fleet Managerissa](https://docs.uavmatrix.com/fi/fleet-manager/), joka on laivastosi pilvikojelauta. Parituksen jälkeen drone pitää yllä varmenteella todennettua, salattua yhteyttä Fleet Manageriin ja yhdistää itsensä uudelleen, kun laite käynnistyy uudelleen tai verkko vaihtuu. Aloitat parituksen dronella ja viimeistelet sen Fleet Managerissa. Se vie noin kaksi minuuttia.

## Ennen aloittamista

- UAVcast-Pro, jonka dronessa on **aktivoitu lisenssi**. Paritus hylätään ilman sitä (*Voimassa olevaa lisenssiä ei löytynyt. Aktivoi ensin lisenssisi.*).
- UAVcast-Pron **ylläpitäjä**-käyttäjä. **Laivastonhallinta** on piilotettu vain luku -käyttäjiltä.
- Fleet Manager -tili, jolla on organisaatiossa rooli **Omistaja** tai **Ylläpitäjä**. Dronen lisenssin on oltava organisaation jäsenen nimissä.
- Dronella on internet-yhteys, ja lähtevä TCP **8883** (MQTT TLS:n yli) sekä HTTPS (443) ovat sallittuja.

## Dronen parittaminen

1. Avaa dronen verkkokäyttöliittymässä **Hallinta → Laivastonhallinta**.
2. Valitse **Yhdistä Fleet Manageriin**. Drone pyytää Fleet Managerilta koodia ja näyttää **Paritukoodin** sekä laskurin **Vanhenee**, minkä jälkeen näkyy *Odotetaan, että Manager vahvistaa parituksen...*.
3. Kirjaudu toisessa välilehdessä osoitteeseen [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) ja avaa **Parvi → Parita laite**.
4. Syötä dronen koodi ja varmista, että laitetiedot (isäntänimi, arkkitehtuuri, UAVcast-Pron versio) täsmäävät edessäsi olevaan droneen.
5. Viimeistele vaiheet Fleet Managerissa (VPN-valinta ja nimi).
6. Palaa dronelle: sivu vaihtuu kortiksi **Fleet-yhteys** ja tilaksi **Yhdistetty**.

![Yhdistä Fleet Manageriin -kortti ja painike Yhdistä Fleet Manageriin](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Hallinta → Laivastonhallinta dronella, jota ei ole vielä paritettu. Kun valitset Yhdistä Fleet Manageriin, tämä kortti korvautuu 8-numeroisella Paritukoodilla ja laskurilla Vanhenee.*

> **Koodi on voimassa 5 minuuttia**
>
> Jos se vanhenee ennen kuin syötät sen, valitse uuden koodin saamiseksi uudelleen **Yhdistä Fleet Manageriin**.

Fleet Managerin puoli, mukaan lukien organisaatiot, VPN ja se, mitä dronelle tehdään, kun se on laivastossa, on kuvattu sivulla [Lisää ensimmäinen drone Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).

## Parituksen jälkeen

**Fleet-yhteys**-kortissa näkyy:

| Kenttä | Merkitys |
| --- | --- |
| **Yhdistetty** / **Yhteys katkennut** | Onko drone juuri nyt yhteydessä Fleet Manageriin. |
| **Laitteen nimi** | Nimi, joka näkyy Fleet Managerissa. Muokkaa sitä täällä tai Fleet Managerissa. *Fleet Managerin hallinnassa* tarkoittaa, että nimi on asetettu siellä. |
| **Isäntänimi**, **Laitetunnus** | Miten Fleet Manager tunnistaa tämän dronen. |
| **Managerin osoite** | Fleet Manager -instanssi, johon drone on paritettu. |
| **Viimeksi yhdistetty** | Milloin drone viimeksi tavoitti Fleet Managerin. |

Fleet Manager saa dronelta live-telemetrian (sijainti, akku, GPS, lennon tila), UAVcast-Pron järjestelmän tilan ja etäpalvelunohjauksen. Maa-asemakohteet, jotka Fleet Manager luo virtasidonnan kautta, näkyvät [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)-sivulla pilvikuvakkeen kanssa.

Jos haluat liittää dronen organisaatiosi VPN:ään myöhemmin, käytä [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/)-sivun välilehteä **Fleet Manager**.

## Parituksen purkaminen

1. Avaa **Hallinta → Laivastonhallinta**.
2. Valitse **Katkaise yhteys Fleetiin** ja vahvista.

Tämä poistaa parituksen ja dronen varmenteet. Jos haluat käyttää dronea Fleet Managerissa uudelleen, paritat sen uudella koodilla. Poista drone myös laivastostasi Fleet Managerissa, ettei se jää luetteloon offline-tilassa.

## Vianmääritys

| Oire | Tarkista |
| --- | --- |
| *Voimassa olevaa lisenssiä ei löytynyt. Aktivoi ensin lisenssisi.* | Aktivoi lisenssi kohdassa **Sovellus**. Katso [Lisenssin aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/). |
| Fleet Manager ilmoittaa, ettei lisenssi kuulu organisaation jäsenelle | Lisenssi ostettiin sähköpostilla, joka ei ole jäsen. Lisää se sähköposti Fleet Managerissa (katso [Lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/)) tai kutsu kyseinen tili organisaatioon. |
| Koodi vanhentui | Valitse uudelleen **Yhdistä Fleet Manageriin**. |
| Paritettu, mutta tila pysyy **Yhteys katkennut** | Drone ei tavoita Fleet Manageria portissa TCP 8883. Jotkin verkot estävät sen. Tarkista dronen internet-yhteys ja palomuuri. |

Lisäohjeita: [Parituskoodi on virheellinen](https://docs.uavmatrix.com/fi/troubleshooting/pairing-code-invalid/) ja [Drone on offline-tilassa Fleet Managerissa](https://docs.uavmatrix.com/fi/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/
