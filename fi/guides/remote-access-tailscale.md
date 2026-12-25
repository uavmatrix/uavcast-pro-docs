# Yhteys dronelle 4G:n yli Tailscalella

> Tavoita drone LTE:n yli Tailscalella ja UAVcast-Prolla ilman porttiohjausta. Kirjaudu URL-osoitteella tai todennusavaimella, lisää kannettava GCS:ksi ja estä avaimen vanheneminen.

Tailscale on WireGuardiin perustuva VPN. Jos tiimisi käyttää sitä jo, se on nopein tapa tavoittaa drone 4G:n yli: drone ja kannettava liittyvät samaan tailnetiin ja puhuvat keskenään `100.x.y.z`-osoitteillaan.

Eikö sinulla ole tailnetia? Lisenssiin kuuluva Fleet Managerin VPN tekee saman ilman Tailscale-tiliä. Katso [Lento näköetäisyyden ulkopuolelle 4G:llä Fleet Managerin VPN:llä](https://docs.uavmatrix.com/fi/guides/bvlos-4g/) ja [Dronelaivaston käyttöönotto Fleet Managerilla](https://docs.uavmatrix.com/fi/guides/fleet-onboarding/).

**Tarvitset:** UAVcast-Pro-ohjelmiston dronella, jolla on internetyhteys (Wi-Fi tai modeemi), Tailscale-tilin ja Tailscale-asiakasohjelman kannettavalle.

## 1. Kirjaa drone sisään Tailscaleen

1. Avaa UAVcast-Prossa **Virtuaalinen yksityisverkko**.

2. Aseta **Ota VPN käyttöön** arvoon **Kyllä** ja **Palvelut** arvoon **Tailscale**.

3. Valitse kirjautumistapa:

   - **Web-kirjautuminen**: paina **Luo kirjautumislinkki**, paina sitten **Todenna tämä laite** ja kirjaudu avautuvalla sivulla Tailscale-tilillesi.
   - **Todennusavain**: luo todennusavain Tailscalen hallintakonsolissa, liitä se kenttään **Todennusavain**, halutessasi aseta **Isäntänimi (valinnainen)** ja paina **Yhdistä todennusavaimella**. Käytä tätä, kun määrität drooneja jollekulle toiselle tai monta kerralla.

4. Odota, että tilaksi tulee **Yhdistetty**. Kirjoita ylös **IPv4-osoite** (100.x.y.z).

![Virtuaalinen yksityisverkko -sivu, jossa Ota VPN käyttöön on Kyllä, Palvelut on Tailscale ja välilehdet Fleet Manager, Web-kirjautuminen ja Todennusavain. VPN-tiedoissa lukee Ei yhdistetty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuaalinen yksityisverkko, kun Palvelut on Tailscale ja drone ei ole vielä kirjautunut (Ei yhdistetty). Kirjautumisen jälkeen VPN-tiedot näyttävät yhteyden tiedot.*

> **Estä avaimen vanheneminen dronelta**
>
> Tailscale-laitteiden avaimet vanhenevat, ja drone, jonka avain on vanhentunut, putoaa tailnetista, kunnes joku kirjaa sen taas sisään. Kenttä **Vanhenee** näyttää, milloin. Poista käytöstä avaimen vanheneminen käyttöön ottamillesi drooneille Tailscalen hallintakonsolissa.

## 2. Liitä kannettava samaan tailnetiin

Asenna Tailscale kannettavaan ja kirjaudu samalla tilillä tai samaan tailnetiin. Aja `tailscale status`: dronen pitää olla listalla. Sen jälkeen:

```bash
ping <drone tailscale ip>
```

Avaa dronen verkkokäyttöliittymä osoitteessa `http://<drone tailscale ip>/`.

## 3. Lähetä telemetria ja video kannettavalle

1. Siirry UAVcast-Prossa kohtaan **Maa-asemat** ja paina **Lisää kohde**.
2. Kohtaan **Kohteen IP tai isäntä** syötä **kannettavan** Tailscale-IPv4-osoite (aja kannettavalla `tailscale ip -4`).
3. Kytke päälle **Ota telemetria käyttöön** ja **Ota video käyttöön**.
4. Salli saapuva UDP 14550 ja 5600 kannettavan palomuurissa. Windows käsittelee Tailscale-sovittimen usein julkisena verkkona.

Avaa QGroundControl tai Mission Planner. Telemetria saapuu UDP-porttiin 14550 ja video UDP-porttiin 5600.

## 4. Tarkista yhteyden laatu

**Virtuaalinen yksityisverkko** -sivun kenttä **Välittäjä** näyttää, kulkeeko liikenne Tailscale-välittäjän kautta. Välitetty reitti toimii, mutta lisää viivettä. Jotkin matkapuhelinoperaattorit eivät salli suoria yhteyksiä, joten testaa sillä operaattorilla, jonka verkossa lennät.

## Vianmääritys

- Drone ei vastaa pingiin: [VPN on yhdistetty, mutta drone ei tavoitettavissa](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/)
- Ping toimii, mutta telemetriaa ei tule: [Ei telemetriaa QGroundControlissa tai Mission Plannerissa](https://docs.uavmatrix.com/fi/troubleshooting/no-telemetry-in-gcs/)
- Jos drone parityy myöhemmin Fleet Manageriin ja valitset **Korvaa nykyinen VPN Fleet Managerin verkolla**, se poistuu tailnetistasi ja liittyy organisaation verkkoon.

Source: https://docs.uavmatrix.com/fi/guides/remote-access-tailscale/
