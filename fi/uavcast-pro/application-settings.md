# Sovelluksen asetukset, lokit ja varmuuskopiot

> Vaihda UAVcast-Pron verkkokäyttöliittymän portti ja kieli, lataa lokit tukea varten vianetsintätilassa ja varmuuskopioi, palauta tai nollaa asetustietokanta Sovellus-sivulta.

**Sovellus**-sivulla on kaikki UAVcast-Pron omat asetukset: lisenssi, päivitykset, käyttöliittymän asetukset, lokien lataus ja asetustietokanta. Sivu näkyy vain ylläpitäjille, ja se on ainoa sivu, joka toimii ennen kuin laite on lisensoitu. Avaa **Hallinta → Sovellus**.

![Sovellus-sivu. Vasemmalla Lisenssien hallinta ja Päivitä sovellus, oikealla kortit Asetukset, Lokitus ja Tietokanta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Hallinta → Sovellus.*

| Kortti | Katso lisää |
| --- | --- |
| **Lisenssien hallinta** | [Lisenssin aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/) |
| **Päivitä sovellus** | [Päivitä UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/updating/) |
| **Asetukset**, **Lokitus**, **Tietokanta** | Tämä sivu |

## Asetukset

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Tee esittelykierros** |  |  | Käynnistää käyttöliittymän opastetun kierroksen uudelleen. |
| **Tumma teema** | Päällä | Päällä, pois | Tallennetaan selaimittain. Sama kytkin on myös yläpalkin teemanvaihtajassa. |
| **Palvelimen portti** | `80` | 1–65535 | Verkkokäyttöliittymän portti. Katso alla. |
| **Kieli** | Selaimen kieli, muuten englanti | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Myös sivupalkin alareunan käyttäjävalikossa. |

### Verkkokäyttöliittymän portin vaihtaminen

1. Kirjoita uusi portti kenttään **Palvelimen portti**.
2. Valitse **Lähetä ja käynnistä palvelin uudelleen**. Ikkunassa näkyy **Uusi URL-osoite**, esimerkiksi `http://192.168.1.50:8080`.
3. Odota muutama sekunti ja avaa uusi URL-osoite.

Vanhan osoitteen kirjanmerkit ja linkit lakkaavat toimimasta. Muutetusta portista näytetään varoitus *Palvelimen portti on vaihdettu oletusportista 80.* UAVcast-Pro 6.5.3 -versiosta alkaen portti säilyy päivityksessä, aiemmat versiot palauttavat sen arvoon 80.

## Lokitus

UAVcast-Pro kirjaa jokaisen palvelun lokin erikseen. Lataa lokit, kun jokin menee pieleen, ja lähetä ne tukeen.

1. Kytke **Vianetsintätila** päälle, jotta näet enemmän tietoa. Toista ongelma.
2. Kohdassa **Valitse ladattavat lokit** pidä **Kaikki lokit** valittuna tai valitse yksi palvelu.
3. Kohdassa **Valitse aikaväli** valitse aikaikkuna, joka kattaa ongelman (**Viimeiset 10 minuuttia** ja **Kaikki aika** välillä).
4. Valitse **Lataa**. Saat zip-tiedoston.
5. Lähetä se sähköpostilla osoitteeseen [support@uavmatrix.com](mailto:support@uavmatrix.com) ja kerro lyhyesti, mitä tapahtui. Kytke **Vianetsintätila** sen jälkeen pois päältä.

Lataukseen kuuluu `diagnostics.txt`-tiedosto, johon on tallennettu tilannekuva (asetukset, sarjaportit, virransyöttö ja USB-tapahtumat). Se nopeuttaa tukea.

| Loki | Kattaa |
| --- | --- |
| **Mavlink-hallinta**, **Mavlink-julkaisija** | Lentokontrolleriyhteys, reititys maa-asemille |
| **Kamerapalvelin**, **Kameran tunnistus** | Videoputki, kameran tunnistus |
| **Modeemin hallinta**, **Modeemin tunnistus** | Modeemiyhteys, APN-yritykset |
| **VPN-hallinta** | ZeroTier ja Tailscale |
| **NTRIP-asiakas** | RTK-korjaukset |
| **DNS-hallinta** | Dynaamisen DNS:n päivitykset |
| **Lisenssien hallinta** | Aktivointi ja 4 tunnin välein tehtävä lisenssitarkistus |
| **Sovelluspäivitin**, **Sovelluksen asennusohjelma** | Päivitykset ja asennukset |
| **Taustapalvelimen API-palvelin** | Sisäinen API |

**Poista kaikki lokit** poistaa kaikki lokitiedostot. Poistoa ei voi perua, joten tee se ennen ongelman toistamista, jos haluat puhtaan lokin. Dronella lokit ovat kansiossa `/opt/uavcast-pro/logs`.

Jokaisella sivulla on myös **Toimintolokit**-konsoli, joka näyttää sivun palvelun lokin reaaliajassa.

## Tietokanta

Kaikki asetukset (maa-asemat, lentokontrolleri, kamera, modeemi, VPN, NTRIP, käyttäjät, kojelaudat, injektorit ja lisenssitiedot) ovat yhdessä SQLite-tietokannassa, `/opt/uavcast-pro/uavcast.db`.

| Toiminto | Mitä se tekee |
| --- | --- |
| **Varmuuskopioi tietokanta** | Lataa tietokannan tiedostona `uavcast_backup.db`. |
| **Palauta tietokanta** | Lähettää `.db`-varmuuskopion ja korvaa nykyiset asetukset, käyttäjät mukaan lukien. |
| **Nollaa tietokanta** | Palauttaa maa-asemien, lentokontrollerin, kameran, VPN:n ja dynaamisen DNS:n asetukset oletusarvoihin. Käyttäjät, lisenssi, modeemi, NTRIP, tallennusasetukset, kojelaudat, injektorit ja Fleet Managerin paritus säilyvät. Toimintoa ei voi perua. |

Ota varmuuskopio ennen muutoksia, jotta toimiva asetus säilyy, tai käytä sitä, kun haluat ottaa saman asetuksen käyttöön toisessa dronessa. Käynnistä laite palautuksen jälkeen uudelleen, jotta jokainen palvelu käynnistyy palautetuilla asetuksilla.

> **Palautus toiseen laitteistoon**
>
> Tietokannan lisenssitiedot on sidottu laitteeseen, josta ne ovat peräisin. Kun palautat varmuuskopion toiseen Pi-laitteeseen tai SD-kortille, aktivoi lisenssi uudessa laitteessa. Palautus tuo mukanaan myös varmuuskopion käyttäjät ja salasanat.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/application-settings/
