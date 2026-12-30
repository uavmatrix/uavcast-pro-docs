# VPN on yhdistetty, mutta drone ei tavoitettavissa

> Tailscale tai ZeroTier kertoo yhdistetyksi, mutta pingi dronelle ei mene läpi? Tarkista valtuutus, verkko tai tailnet, dronen internet ja maa-aseman IP.

Sekä drone että kannettavasi kertovat olevansa VPN:ssä, mutta `ping` dronen VPN-osoitteeseen aikakatkaistaan, verkkokäyttöliittymä ei avaudu VPN:n yli, tai telemetria ja video eivät saavu.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| ZeroTier-verkko näyttää Pääsy estetty, tai IP-osoitetta ei ole | Dronea ei ole hyväksytty verkkoon | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drone on kunnossa, mutta kannettava ei saa osoitetta tai saa väärän | Kannettava liittyi toiseen verkkoon tai tailnetiin | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale toimi viikkoja, mutta lakkasi | Laitteen avain vanheni | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/#check-3) |
| Dronen VPN ei koskaan yhdisty kentällä | Dronella ei ole internetiä modeemin kautta | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping toimii, mutta ei telemetriaa eikä videota | Maa-aseman kohde käyttää väärää IP:tä | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Tarkistus 1: Valtuuta drone verkossa

**ZeroTier:**

1. Avaa UAVcast-Pron **Virtuaalinen yksityisverkko**. Tarkista, että **Ota VPN käyttöön** on **Kyllä**, **Palvelut** on **ZeroTier** ja **Verkkotunnus** on sama kuin ZeroTier-ohjaimessasi.
2. Katso verkkoasi kohdassa **Yhdistetyt verkot**. Jos sen tilamerkki on **Pääsy estetty**, drone liittyi, mutta sitä ei ole hyväksytty.
3. Avaa ZeroTier-hallintapaneelissa verkko ja hyväksy jäsen dronen solmutunnuksella.
4. Palaa UAVcast-Pron asetuksiin ja odota, kunnes verkko näyttää tilan `OK` ja IP-osoitteen. Se on osoite, jota käytät kannettavalta.

Yksityisessä ZeroTier-verkossa jokainen liittyvä laite (drone, kannettava, tabletti) on hyväksyttävä ohjaimessa kerran, ennen kuin se saa osoitteen. (UAVnet-verkot ovat myös yksityisiä; UAVnet poistetaan käytöstä, joten siirry omaan Tailscale- tai ZeroTier-verkkoosi.)

**Tailscale:** drone näyttää tilan **Yhdistetty** ja **IPv4-osoite** (100.x.y.z), kun se on mukana. Jos siinä lukee **Ei yhdistetty**, käytä kohtaa **Web-kirjautuminen → Luo kirjautumislinkki** tai välilehteä **Todennusavain** ja Tailscale-hallintakonsolistasi saamaasi avainta.

## Tarkistus 2: Aseta kannettava samaan verkkoon

Molempien päiden on oltava samassa ZeroTier-verkossa tai samassa tailnetissä.

- **ZeroTier**: liity kannettavalla samaan verkkotunnukseen ja hyväksy kannettava myös ohjaimessa. Windowsissa tarkista ZeroTierin ilmaisinalueen kuvake, Linuxissa aja `sudo zerotier-cli listnetworks`. Tilan on oltava `OK`.
- **Tailscale**: Tailscale-asiakas on kerrallaan yhdessä tailnetissä. Aja kannettavalla `tailscale status`. Dronen on oltava listalla. Jos ei ole, kannettava on kirjautunut toiselle tilille tai tailnetiin.

> **Lennätkö paritulla dronella maa-asemalta?**
>
> Fleet Manager ei enää pyöritä omaa VPN:ää. Jos haluat tavoittaa paritun dronen MavCraftilla, QGroundControlilla tai Mission Plannerilla, katso [Yhdistä maa-asema Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

## Tarkistus 3: Vanhentunut Tailscale-avain

Tailscale-laiteavaimet vanhenevat. Kun dronen avain vanhenee, drone putoaa tailnetistä, kunnes kirjautuu uudelleen. Sivun **Virtuaalinen yksityisverkko** kenttä **Vanhenee** näyttää päivämäärän. Tailscale-hallintakonsolissa voit poistaa dronen avaimen vanhenemisen käytöstä, jotta drone ei putoa kesken projektin.

## Tarkistus 4: Drone tarvitsee ensin internetin

VPN kulkee dronen oman internet-yhteyden kautta. Jos modeemilla ei ole internetiä, VPN näyttää yhteyden katkenneeksi tai ei saa koskaan osoitetta. Korjaa yhteys ensin: [Modeemi yhdistetty, mutta ei internetiä](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/).

## Tarkistus 5: Tavoitettavissa, mutta ei dataa

Jos `ping <drone-vpn-ip>` toimii:

- **Verkkokäyttöliittymä**: avaa `http://<drone-vpn-ip>/`. Live-esikatselu tarvitsee lisäksi portin 8889 tavoitettavaksi VPN:n yli.
- **Telemetria ja video**: ne lähetetään *dronelta* *kohteeseen* osoitteeseen kohdassa **Maa-asemat → Kohteen IP tai isäntä**. Sen on oltava kannettavan VPN-osoite, ei dronen eikä kannettavan Wi-Fi-osoite. Katso sitten [Ei telemetriaa](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/) tai [Ei videota](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/).
- **Hidas, mutta toimiva**: Tailscale näyttää käytössä olevan **Välittäjän**. Välitetty yhteys toimii, mutta lisää viivettä. Jotkin matkapuhelinverkot eivät salli suoria yhteyksiä, joten välittäjä voi olla paras, mitä kyseisellä operaattorilla saa.

## Vieläkö tavoittamattomissa?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **VPN-hallinta** ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Liitä mukaan komennon `zerotier-cli listnetworks` tai `tailscale status` tulos sekä dronelta että kannettavalta.

Aiheeseen liittyvää: [VPN-asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/) · [Yhdistä maa-asema Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/
