# Asetusviite

> Jokainen UAVcast-Pron asetus yhdellä sivulla tarkalla nimellään, oletusarvollaan ja arvoalueellaan: lentokontrolleri, NTRIP, maa-asemat, kamera, tallennus, modeemi ja VPN.

Jokainen UAVcast-Pron verkkokäyttöliittymän asetus sivuittain ryhmiteltynä. Nimi on täsmälleen sama kuin sovelluksessa, ja oletusarvo on tuoreessa asennuksessa. Sivut, joilla asetukset muutetaan heti, ottavat ne käyttöön välittömästi, ellei toisin mainita. Ominaisuussivut selittävät kunkin alueen perusteellisesti; tämä sivu on tiedon etsimistä varten.

## Lentokontrolleri → Yhteys

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Yhteys käytössä** | Päällä | Kytkee lentokontrollerin yhteyden päälle tai pois. |
| **Yhteystyyppi** | **USB** | **USB** (lentokontrollerin oma USB-portti) tai **UART / sarja** (TELEM-portti GPIO-nastoissa tai USB-sarjakaapelilla). |
| **Portti** | **Automaattinen** | Automaattinen löytää lentokontrollerin ja seuraa sitä, jos laitenumero vaihtuu. **Oma polku…** ottaa laitteen, kuten `/dev/ttyAMA0`. |
| **Siirtonopeus** | **Automaattinen** | Täsmättävä lentokontrollerin `SERIALx_BAUD`-arvoon. Automaattinen kokeilee nopeuksia 57600, 115200, 921600, 1500000, 460800, 230400 ja 500000. Ei käytetä USB-yhteydessä. |

Painikkeet: **Tunnista automaattisesti** (tutki kaikki portit ja nopeudet ja tallenna tulos), **Yhdistä**, **Käynnistä yhteys uudelleen**, **Pysäytä**. Muutokset tulevat voimaan heti, ilman uudelleenkäynnistystä.

## Lentokontrolleri → NTRIP / RTK

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Ota NTRIP-asiakas käyttöön** | Pois |  |
| **Palvelimen osoite** | tyhjä | NTRIP-palvelimen isäntänimi. |
| **Portti** | `2101` | Jotkin TLS-palvelimet käyttävät porttia 2102 tai 443. |
| **Liityntäpiste** | tyhjä | Valitse kohdasta **Selaa liityntäpisteitä**. |
| **Käytä TLS:ää (HTTPS)** | Pois | Palvelimille, jotka vaativat TLS:n. |
| **Käyttäjätunnus** / **Salasana** | tyhjä | rtk2go.com: sähköpostiosoite käyttäjätunnukseksi, ei salasanaa. |
| **Lähetä GGA ylävirtaan** | Päällä | Tarvitaan VRS- ja lähimmän liityntäpisteen palvelimille. |
| **Lähetysväli (sekuntia)** | `10` |  |
| **Sijaintilähde** | **Reaaliaikainen sijainti lentokontrollerilta** | Tai **Kiinteä manuaalinen sijainti** (**Leveysaste**, **Pituusaste**, **Korkeus (m)**), jota käytetään myös varasijaintina ennen ensimmäistä GPS-kiinnitystä. |

## Lentokontrolleri → Injektorit

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Syötetyyppi** |  | **HTTP**, **UDP** tai **Sarja**. Ei voi muuttaa luomisen jälkeen. |
| **MAVLink sysid** | `1` | Sama kuin lentokontrollerilla. |
| **MAVLink compid** | `194` | Käyttäjän hyötykuorma. |
| **Nimen etuliite** | tyhjä | Enintään 8 ASCII-merkkiä, lisätään jokaisen signaalin nimen eteen. |
| **Nopeusraja (Hz / signaali)** |  | Suurin näytemäärä sekunnissa signaalinimeä kohti. |
| **Protokolla** (UDP, sarja) |  | **Key=Value (rivipohjainen)** tai **JSON** (`{name, value}`). |
| **Portti** / **Sidontaosoite** (UDP) |  | Valitse vapaa portti, esimerkiksi 14600. `0.0.0.0` = kaikki liitännät, `127.0.0.1` = vain paikallinen. |
| **Laitepolku** / **Siirtonopeus** (sarja) |  | Esimerkiksi `/dev/ttyUSB0`; siirtonopeuden täytyy täsmätä lähettäjään. |

## Maa-asemat

Yksi kortti kohdetta kohti.

| Asetus | Oletus uudelle kohteelle | Arvot ja huomiot |
| --- | --- | --- |
| **Nimi** | tyhjä | Enintään 50 merkkiä. |
| **Kohteen IP tai isäntä** | tyhjä | IPv4-osoite. Vaaditaan, ennen kuin video tai telemetria voidaan kytkeä päälle. |
| **Telemetriaportti** | `14550` | 1–65535. |
| **Videoportti** | `5600` | 1–65535. |
| **Videoportti (kamera 2)** | tyhjä (= Videoportti + 1) | Näkyy vain, kun **Kaksoisvirta** on päällä. |
| **Ota päätepiste käyttöön** | Päällä | Pois päältä pysäyttää kaiken tähän kohteeseen: telemetrian, videon ja äänen. |
| **Ota video käyttöön** | **Pois** |  |
| **Ota telemetria käyttöön** | **Pois** |  |
| **Vain luku** | Pois | Maa-asema vastaanottaa telemetriaa mutta ei voi muuttaa mitään ajoneuvossa. Tämä koskee UAVcast-Pro 6.5.3:a ja uudempia; aiemmissa versioissa **Vain luku** ei estä parametrien kirjoituksia. |

## Kamera → Kameran asetukset

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Otetaanko kamera käyttöön?** | Kyllä |  |
| **Valitse kamera** | Raspberry Pi camera | Tunnistetut CSI- ja USB-kamerat. |
| **Resoluutio** | 640×480 | Tarjotaan vain kameran tukemat koot. |
| **Valitse FPS** | **Auto** | Kamera neuvottelee arvon. |
| **Bittinopeus:** | `0` (auto) | 0–10000 kbps. |
| **Virran palautumisnopeus** | **Auto** | Avainkehysten väli. Auto = yksi avainkehys sekunnissa. Nopeammat tasot palautuvat pakettihäviöstä nopeammin, mutta käyttävät enemmän kaistaa. |
| **Kierto:** / **Peilausasetukset** | 0°, ei peilausta | **Vaakasuuntainen peilaus**, **Pystysuuntainen peilaus**. |
| **Otetaanko live-esikatselu käyttöön?** | Kyllä | Esikatselu tällä sivulla ja Lentokartassa. |
| **Mukautettu putki** | testiputki | Ohittaa Maa-asemat-kohteet. Jätä etuliite `gst-launch-1.0` pois. |
| **Ota käyttöön kameranvaihto RC-kanavalla** | Pois |  |
| **RC-kanava** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Käytä kameran 1 resoluutiota** | Pois | Kamera 2 kuvaa kameran 1 resoluutiolla. |
| **Kaksoisvirta** | Pois | Striimaa molemmat kamerat yhtä aikaa. |
| **Ääni** | Pois | Ääni mikrofonista esikatselussa. |
| **Äänilaite** | **Auto (kameran mikrofoni, jos on)** | Tai äänikaappauslaite, tai **Testiääni (ei tarvitse mikrofonia)**. |
| **Muoto** (ääni) | **Opus** | Tai [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac), striimauspalvelimille ja soittimille, joissa ei ole Opus-tukea. Vaatii version 6.6.5 tai uudemman. |
| **Bittinopeus** (ääni) | 64 kbps |  |
| **Lähetä ääni maa-asemille** | Pois | RTP (Opus tai AAC) jokaiseen videokohteeseen Videoportti + 2 -portissa. |

## Kamera → Tallenteet → Asetukset

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Tallennussijainti** | **Sisäinen tallennustila** | USB-levy tai SSD, tai **Tai toinen kansio**. |
| **Pidä vapaana** | 2 GB | 0,5–1000 GB. |
| **Poista vanhimmat tallenteet, kun tila loppuu** | Päällä | Pois = tallennus pysähtyy, kun levy on täynnä. |
| **Poista tallenteet, jotka ovat vanhempia kuin** | 0 päivää | 0 säilyttää ne, kunnes tilaa tarvitaan. |
| **Tallenna automaattisesti, kun drone on Armattu** | Päällä |  |
| **Tallenna kamera 1** / **Tallenna kamera 2** | Päällä / Päällä | Kamera 2 vain kaksoisvirralla. |
| **Tiedoston pituus** | 1 min | 1–30 minuuttia tiedostoa kohti. |
| **Tallenna telemetria** | **Kun drone on Armattu** | **Aina yhdistettynä** tai **Pois**. |

## Modeemi

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Otetaanko matkapuhelinmodeemi käyttöön?** | Kyllä |  |
| **Modeemin tyyppi** | **Perinteinen (PPP)** | Tai **HiLink**. |
| **Yhteyspisteen nimi (APN, valinnainen)** | tyhjä (**Automaattinen**) | Jätä tyhjäksi, jolloin se tunnistetaan automaattisesti. |
| **Käyttäjätunnus (valinnainen)** / **Salasana (valinnainen)** | tyhjä | Useimmat operaattorit eivät vaadi kumpaakaan. |
| **PIN-koodi (valinnainen)** | tyhjä | SIM-kortin PIN-koodi, ellei PIN-koodia ole poistettu käytöstä. |

## Virtuaalinen yksityisverkko

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Ota VPN käyttöön** | Ei |  |
| **Palvelut** | **ZeroTier** | **ZeroTier** tai **Tailscale**. |
| **Verkkotunnus** (ZeroTier) | tyhjä | Omasta ZeroTier-kontrollerista. |
| **Todennusavain** / **Isäntänimi (valinnainen)** (Tailscale) | tyhjä | Tai kirjaudu kohdalla **Web-kirjautuminen**, tai paritusen jälkeen välilehdeltä **Fleet Manager**. |

## Dynaaminen DNS

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Otetaanko dynaaminen DNS käyttöön?** | Ei |  |
| **DNS-järjestelmä** | `noip` | `generic` (**DNS-osoitteen** kanssa), `noip`, `dyndns`, `duck`. |
| Käyttäjätunnus, **Salasana**, **Alias** | tyhjä | DNS-palveluntarjoajaltasi. |

## Verkot

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Verkon prioriteetti** | järjestelmän reititys | **WiFi ensisijainen (sisätila)**, **Modeemi ensisijainen (ulkotila)** tai **Auto (järjestelmän oletus)**. |

## Laivastonhallinta

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Laitteen nimi** | tyhjä | Näkyy Fleet Managerissa. Ilman sitä käytetään isäntänimeä. |

## Käyttäjät

| Asetus | Arvot ja huomiot |
| --- | --- |
| **Rooli** | **Ylläpitäjä – täydet oikeudet** tai **Vain luku – vain katselu**. Ensimmäisen käyttäjän täytyy olla ylläpitäjä. |

## Sovellus

| Asetus | Oletus | Arvot ja huomiot |
| --- | --- | --- |
| **Palvelimen portti** | `80` | 80 tai suurempi. **Lähetä ja käynnistä palvelin uudelleen** ottaa sen käyttöön; osoitteeksi tulee `http://<device>:<port>/`. |
| **Kieli** | Selaimen kieli | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tumma teema** |  |  |
| **Lokitus**: lokiluettelo / aikaväli | **Kaikki lokit** / **Viimeiset 2 tuntia** | Katso [Kerää lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/). |

**Tietokanta** tarjoaa toiminnot **Varmuuskopioi tietokanta**, **Palauta tietokanta** (`.db`-tiedosto) ja **Nollaa tietokanta**, joka poistaa kaikki asetukset.

Source: https://docs.uavmatrix.com/fi/reference/settings/
