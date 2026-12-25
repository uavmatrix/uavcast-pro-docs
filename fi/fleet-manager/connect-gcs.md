# Yhdistä maa-asema

> Liitä QGroundControl- tai Mission Planner -kannettava organisaatiosi VPN-verkkoon yhdellä Tailscale-komennolla ja aloita dronen videon ja telemetrian vastaanotto.

Maa-asema (GCS) on kannettava tietokone tai PC, jolla lentäjä ajaa QGroundControlia, Mission Plannerria tai vastaavaa ohjelmaa. Jotta maa-asema saa dronen videon ja telemetrian Fleet Managerin kautta, se liittyy organisaatiosi yksityiseen VPN-verkkoon. Sen jälkeen päätät [striimikytkennöillä](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/), mitkä dronet lähettävät sille striimin.

Tämä vie noin viisi minuuttia maa-asemaa kohden.

## Ennen aloittamista

- **Omistajan tai ylläpitäjän rooli.** Katselijat näkevät sivun **Verkko**, mutta eivät todennusavainta eivätkä yhdistämiskomentoa. He eivät myöskään voi ottaa VPN:ää käyttöön tai määrittää laitteita. He näkevät tekstin *Pyydä tämän organisaation omistajaa tai ylläpitäjää yhdistämään uusi laite VPN:ään.*
- **VPN on käytössä** organisaatiossa. Jos kohdassa **Verkko** lukee **Ota VPN-verkko käyttöön**, valitse se ensin. Katso [Verkko ja VPN](https://docs.uavmatrix.com/fi/fleet-manager/network/).
- **Ylläpitäjän oikeudet maa-aseman tietokoneella**, jotta voit asentaa Tailscalen ja suorittaa yhden komennon.
- Vähintään yksi drone, joka on [parittu](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/) ja liitetty VPN-verkkoon.

> **Fleet Manager käyttää omaa VPN-palvelinta**
>
> Organisaation verkko käyttää Tailscale-asiakasohjelmaa, mutta yhteyttä hallinnoi Fleet Managerin oma ohjauspalvelin, ei tailscale.com-tili. Tailscaleen ei tarvitse rekisteröityä. Jos tietokone on jo toisessa Tailscale-verkossa, alla oleva komento siirtää sen organisaatiosi verkkoon.

## Liitä maa-asema VPN-verkkoon

1. **Asenna Tailscale** maa-asemalle osoitteesta [tailscale.com/download](https://tailscale.com/download) (Windows, macOS tai Linux).

2. **Kopioi yhdistämiskomento.** Avaa Fleet Managerissa **Verkko**, pysy välilehdellä **Laitteet** ja etsi kohta **Yhdistä laite**. Kopioi kohdasta **GCS:n yhdistämiskomento** komento. Se näyttää tältä:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Yhdistä laite -kortti, jossa on GCS-tietokoneelle tarkoitettu varoitus ja tailscale up -komento](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Verkko → Laitteet → Yhdistä laite, jossa näkyvät GCS-tietokoneelle tarkoitettu varoitus sekä kopiointipainike komennon vieressä (todennusavain sumennettu).*

   > **Vain maa-asemalle**
   >
   > Älä liitä tätä komentoa UAVcast-Proon äläkä aja sitä dronella. Dronet liittyvät VPN-verkkoon paritettaessa tai samalla sivulla olevalla painikkeella **Lähetä droneen**.

3. **Suorita komento järjestelmänvalvojana.**

   - Windows: avaa **Terminal** tai **PowerShell** ja valitse **Suorita järjestelmänvalvojana**. Liitä sitten komento.
   - macOS ja Linux: liitä komento päätteeseen ja lisää eteen `sudo`.

   Kun komento palautuu ilman virheitä, tietokone on verkossa. `tailscale status` listaa dronet ja muut laitteet, jotka se näkee.

4. **Etsi tietokone kohdasta Yhdistetyt laitteet.** Palaa Fleet Manageriin. Tietokone näkyy kohdassa **Yhdistetyt laitteet** isäntänimensä ja osoitteensa `100.x.y.z` kanssa. Valitse **Synkronoi**, jos se ei ilmesty muutamassa sekunnissa. Uuden laitteen tyyppi on **Tuntematon**, ja banneri kertoo, montako laitetta tarvitsee määrityksen.

5. **Merkitse se maa-asemaksi.** Valitse sarakkeessa **Tyyppi** kohta **Määritä**. Valitse **Maa-asema (GCS)**, valitse **Jatka** ja sen jälkeen **Viimeistele määritys**.

   ![Laitteen määritysvelho kysyy, minkätyyppinen laite tämä on, ja valittuna on Maa-asema (GCS)](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Määritä-valintaikkuna: Minkätyyppinen laite tämä on? Valittuna Maa-asema (GCS) kannettavalle tietokoneelle nimeltä ops-laptop-03.*

Tietokoneessa on nyt **GCS**-merkki. Se näkyy listassa **Maa-asema**, kun lisäät striimikytkennän.

> **Nimeä maa-asemat henkilön tai tehtävän mukaan**
>
> Käytä laitteen toimintovalikon (painike **⋯**) kohtaa **Nimeä uudelleen** ja anna nimi, kuten ”Kenttäkannettava – Tiimi Pohjoinen”. Kytkentälistat ovat paljon helpompia lukea suuressa parvessa.

## Aloita dronen vastaanotto

1. Avaa **Verkko → Striimikytkennät** ja valitse **Lisää kytkentä**.

2. Valitse **Drone** ja **Maa-asema** ja valitse sitten **Luo kytkentä**. Dronen on oltava online-tilassa.

3. Lue portit sarakkeesta **Portit**, esimerkiksi `5600 / 14550`.

4. Kuuntele näitä portteja maa-asemaohjelmassasi:

   - **QGroundControl:** telemetria portissa UDP 14550 yhdistyy automaattisesti. Videota varten avaa **Application Settings → Video** (vanhemmissa versioissa kohdassa **General**), aseta **Source** arvoon **UDP h.264 Video Stream** ja UDP-portiksi kytkennän videoportti (uusissa versioissa **UDP URL** `0.0.0.0:<port>`). Lisää muille dronille UDP-linkki kunkin kytkennän telemetriaporttiin kohdassa **Application Settings → Comm Links**.
   - **Mission Planner:** valitse yhteysvalikosta **UDP**, valitse **Connect** ja anna telemetriaportti.

Lisätietoja, myös useasta dronesta samaan maa-asemaan: [Striimikytkennät](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/) ja [Striimaus useille maa-asemille](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/).

## Todennusavain

Komento sisältää uudelleenkäytettävän avaimen organisaatiosi verkkoon. Avain on voimassa 90 päivää, ja sitä voi käyttää millä tahansa määrällä maa-asemia. Omistajat ja ylläpitäjät voivat luoda uuden avaimen valitsemalla kohdassa **Yhdistä laite** virkistyspainikkeen. Maa-asemat, jotka ovat jo liittyneet, pysyvät yhteydessä. Jos kortissa lukee: **Kelvollista todennusavainta ei ole saatavilla. Yhdistä laitteita luomalla uusi avain.** Silloin avain on vanhentunut. Luo uusi.

## Poista maa-asema

Avaa **Verkko → Laitteet**, avaa laitteen toimintovalikko ja valitse **Poista laite**. Tämä poistaa laitteen VPN-verkosta ja poistaa sen striimikytkennät. Jos haluat yhdistää sen myöhemmin uudelleen, aja yhdistämiskomento uudelleen.

## Vianmääritys

- **Komento epäonnistuu tai aikakatkaistaan:** tarkista, että tietokone tavoittaa osoitteen `https://vpn-connect.uavmatrix.com` ja että avain ei ole vanhentunut.
- **Maa-asema on yhdistetty, mutta telemetriaa tai videota ei tule:** tarkista, että kytkentä on olemassa, että **Video** ja **Telemetria** ovat päällä ja että maa-asemaohjelma kuuntelee kytkennän portteja. Windowsin palomuuri estää usein uuden sovelluksen saapuvan UDP-liikenteen. Katso [Ei telemetriaa maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/) ja [Ei videota maa-asemalla](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/).
- **Dronea ei tavoiteta VPN:n yli:** katso [VPN on yhdistetty, mutta drone ei ole tavoitettavissa](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/
