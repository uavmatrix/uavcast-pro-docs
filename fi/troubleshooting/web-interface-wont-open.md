# Verkkokäyttöliittymä ei avaudu

> Eikö UAVcast-Pron verkkokäyttöliittymä aukea laitteen IP-osoitteessa asennuksen jälkeen? Tarkista oikea osoite, uavcast-web-palvelu, palvelinportti ja portti 80.

Asennusohjelma valmistui, mutta `http://<device-ip>/` aikakatkaistaan, yhteys hylätään tai näkyviin tulee toisen ohjelman sivu.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Aikakatkaisu tai sivu ei lataudu koskaan | Väärä osoite tai tietokone on toisessa verkossa | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/#check-1) |
| Yhteys hylättiin | Verkkopalvelu ei ole käynnissä | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/#check-2) |
| Jokin muu verkkosivu, esimerkiksi nginx tai Apache | Joku muu käyttää porttia 80 | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/#check-3) |
| Toimi ennen, lakkasi asetusmuutoksen jälkeen | Palvelinportti on vaihdettu | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/#check-4) |
| Aukeaa, mutta jokainen sivu hyppää kohtaan Sovellus | Lisenssiä ei ole vielä aktivoitu | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/#check-5) |

## Tarkistus 1: Käytä oikeaa osoitetta

Verkkokäyttöliittymä toimii oletuksena **portissa 80**, joten osoite on pelkkä `http://<device-ip>/`.

1. Etsi laitteen IP-osoite. Asennusohjelma tulostaa sen lopussa. Laitteella voit myös ajaa `hostname -I`.
2. Raspberry Pi:llä oletusnimellä kokeile osoitetta `http://raspberrypi.local/`.
3. Käytä `http://`, ei `https://`. Verkkokäyttöliittymä ei tarjoa HTTPS:ää.
4. Varmista, että tietokoneesi on samassa verkossa kuin laite tai samassa VPN:ssä. 4G:llä täytyy käyttää dronen VPN-osoitetta.

## Tarkistus 2: Onko verkkopalvelu käynnissä?

Aja laitteella:

```bash
sudo systemctl status uavcast-web
```

Sen pitäisi sanoa **active (running)**. Jos ei, käynnistä se ja lue, miksi se pysähtyi:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Verkkokäyttöliittymä tarvitsee myös taustapalvelut. Tarkista ne samalla tavalla: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` ja `redis-server`. Koko luettelo on kohdassa [Palvelut ja tiedostot](https://docs.uavmatrix.com/fi/reference/services-and-files/).

## Tarkistus 3: Portti 80 on jo käytössä

Jos laitteelle on asennettu toinen verkkopalvelin, se voi pitää porttia 80 hallussaan. Selvitä, kuka kuuntelee:

```bash
sudo ss -ltnp | grep ':80 '
```

Pysäytä ja poista toinen palvelin käytöstä (esimerkiksi `sudo systemctl disable --now nginx`) ja käynnistä sitten `uavcast-web` uudelleen.

## Tarkistus 4: Palvelinporttia on vaihdettu

**Sovellus → Asetukset → Palvelimen portti** siirtää verkkokäyttöliittymän toiseen porttiin, ja osoite on silloin `http://<device-ip>:<port>/`. Jos et muista porttia, lue se laitteelta:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Tarkistus 5: Jokainen sivu menee kohtaan Sovellus

Näin on odotettua, kunnes laitteella on aktiivinen lisenssi. Aktivoi se kohdassa **Sovellus → Lisenssien hallinta**. Jos se epäonnistuu, katso [Lisenssi ei aktivoidu](https://docs.uavmatrix.com/fi/troubleshooting/license-activation-failed/).

## Tarkistus 6: Asennus ei valmistunut

Jos `uavcast-web`-palvelua ei ole (`Unit uavcast-web.service could not be found`), asennus pysähtyi aikaisin. Katso [Asennus epäonnistuu](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/).

## Vieläkö ei onnistu?

Lähetä osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** komentojen `systemctl status uavcast-web` ja `journalctl -u uavcast-web --since yesterday` tulosteet sekä tiedosto `/opt/uavcast-pro/installer.log`.

Aiheeseen liittyvää: [Asenna UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/installation/) · [Sovelluksen asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/
