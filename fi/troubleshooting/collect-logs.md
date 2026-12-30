# Kerää lokit tukea varten

> Lataa UAVcast-Pron lokiarkisto diagnostics.txt-tiedostoineen kohdasta Sovellus → Tallennus tai SSH:n kautta ja lähetä se UAVmatrix-tuelle oikeilla tiedoilla.

Yksi lokilataus vastaa useimpiin kysymyksiin, joita tuki muuten kysyisi. Jokainen arkisto sisältää valitsemasi palvelulokit ja `diagnostics.txt`-tilannekuvan: versio, käyttöjärjestelmä ja kortti, asetukset, luotu telemetriareitittimen määritys, sarjalaitteet ja se, kuka niitä käyttää, sekä virta- ja USB-tapahtumat ytimestä. Salasanoja, avaimia ja tunnuksia ei koskaan sisällytetä.

## Lataa verkkokäyttöliittymästä

1. Siirry kohtaan **Sovellus** ja vieritä kohtaan **Tallennus**.
2. Pidä ensimmäisessä listassa **Kaikki lokit** tai valitse palvelu, joka vastaa ongelmaa (katso taulukko).
3. Valitse toisesta listasta aikaväli, joka kattaa ongelman. Oletus on **Viimeiset 2 tuntia**.
4. Paina **Lataa**. Selaimesi tallentaa `.zip`-tiedoston.

![Sovellus-sivun Tallennus-kortti: lokilistassa Kaikki lokit, aikavälinä Viimeiset 2 tuntia ja Lataa-painike](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Sovellus → Tallennus, jossa on valittuna Kaikki lokit ja Viimeiset 2 tuntia.*

| Ongelma | Valitse lokilistasta |
| --- | --- |
| Lentokontrollerin yhteys, ei heartbeatia, ei telemetriaa | **Mavlink-hallinta** |
| Kamera, video, esikatselu | **Kamerapalvelin** |
| Modeemi, matkapuhelinverkko | **Modeemin hallinta** |
| ZeroTier, Tailscale | **VPN-hallinta** |
| RTK, NTRIP | **NTRIP-asiakas** |
| Lisenssi | **Lisenssien hallinta** |
| Dynaaminen DNS | **DNS-hallinta** |
| Asennus | **Sovelluksen asennusohjelma** |
| En ole varma | **Kaikki lokit** |

Vain ylläpitäjät voivat ladata lokit. **Poista kaikki lokit** poistaa jokaisen lokitiedoston, eikä sitä voi peruuttaa, joten lataa ne ensin.

## Komentoriviltä

Jos verkkokäyttöliittymä ei avaudu, kerää lokit SSH:n kautta:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopioi molemmat tiedostot tietokoneellesi, esimerkiksi `scp`-komennolla.

## Lähetä tuelle

Lähetä sähköpostia osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** ja liitä mukaan:

- lokiarkisto,
- UAVcast-Pron versio (näkyy sivupalkin alareunassa),
- käyttämäsi kortti, käyttöjärjestelmä, lentokontrolleri, kamera ja modeemi,
- mitä odotit, mitä tapahtui ja mitä olet jo kokeillut näiden sivujen ohjeilla.

Voit kysyä myös [UAVmatrix Discordissa](https://discord.gg/xwqMTXh). Älä julkaise lokitiedostoja julkisesti, sillä ne sisältävät IP-osoitteita ja laitteiden nimiä.

Aiheeseen liittyvää: [Sovelluksen asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/
