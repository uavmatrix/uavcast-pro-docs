# Mreže

> Pogledajte svako mrežno sučelje na dronu i odaberite hoće li promet nositi Wi-Fi ili 4G/LTE modem, tako da veza ostane na mobilnoj mreži kad letite izvan dometa Wi-Fi-ja.

Stranica Mreže prikazuje svako mrežno sučelje na dronu (Ethernet, Wi-Fi, modem, VPN) i koje je zadana ruta. Ovdje također birate hoće li se, kad su oba spojena, prije koristiti Wi-Fi ili mobilni modem. Otvorite **Mreže** u bočnoj traci.

![Stranica Mreže s karticama sažetka, prioritetom mreže postavljenim na Automatski i tablicom sučelja s eth0 i wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Mreže s aktivnim Automatski (zadano sustava) i Wi-Fi kao zadanom rutom.*

## Odabir prioriteta mreže

Kad su Wi-Fi i modem oba spojeni, Linux šalje promet kroz onaj s najnižom metrikom rute. **Prioritet mreže** postavlja te metrike umjesto vas:

| Opcija | Koristite je kad | Učinak |
| --- | --- | --- |
| **Prioritet WiFi-ja (unutarnji način)** | Na klupi ili kod kuće, da uštedite mobilne podatke. | Metrika Wi-Fi-ja 100, metrika modema 600. |
| **Prioritet modema (vanjski način)** | Prije svakog leta preko mobilne mreže. | Metrika modema 100, metrika Wi-Fi-ja 600. |
| **Automatski (zadano sustava)** | Ne želite da UAVcast-Pro išta mijenja. | Vlastite metrike NetworkManagera. |

> **Prebacite na Prioritet modema prije polijetanja**
>
> Ako dron poleti s prioritetom Wi-Fi-ja, veza ostaje na Wi-Fi-ju dok Wi-Fi ne nestane, pa se tek u zraku mora prebaciti na modem. To uzrokuje prekid telemetrije i videa. Na zemlji odaberite **Prioritet modema (vanjski način)**.

Promjena se primjenjuje na aktivne veze bez njihovog ponovnog pokretanja (*Primjenjuju se promjene...*).

> **Koje se veze mijenjaju**
>
> Metrika Wi-Fi-ja postavlja se na NetworkManager vezu nazvanu `preconfigured`, što je naziv koji Raspberry Pi Imager daje Wi-Fi-ju koji unesete pri upisivanju. Wi-Fi postavljen drugačije zadržava vlastitu metriku, a Ethernet se nikad ne mijenja.

## Podaci o sučeljima

Kartice sažetka prikazuju **Aktivna sučelja**, **Zadani pristupnik** (i sučelje kroz koje ide) te **Ukupno sučelja**. **Mrežna sučelja** navodi svako sučelje s **Naziv**, **IP adresa**, **Pristupnik**, **Stanje** (**Aktivno**, **Neaktivno**, **VPN**), **Brzina**, **Vrsta** i označava koje je **Zadano**.

Uobičajeni nazivi sučelja:

| Naziv | Što je |
| --- | --- |
| `eth0`, `end0` | Žičani Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Tradicionalni modem |
| `usb0`, `eth1` | HiLink modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/networks/
