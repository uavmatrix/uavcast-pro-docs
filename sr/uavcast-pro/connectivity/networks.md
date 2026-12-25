# Mreže

> Pogledajte svaki mrežni interfejs na dronu i izaberite da li Wi-Fi ili 4G/LTE modem nosi saobraćaj, da veza ostane na mobilnoj mreži kada izletite van dometa Wi-Fi-ja.

Stranica Mreže prikazuje svaki mrežni interfejs na dronu (Ethernet, Wi-Fi, modem, VPN) i koji je podrazumevani put. Tu birate da li će Wi-Fi ili mobilni modem imati prednost kada su oba povezana. Otvorite **Mreže** u bočnoj traci.

![Stranica Mreže sa karticama sa sažetkom, Prioritet mreže postavljen na Automatski i tabelom interfejsa sa eth0 i wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Mreže sa aktivnim Automatski (podrazumevano sistemsko) i Wi-Fi-jem kao podrazumevanim putem.*

## Izbor prioriteta mreže

Kada su i Wi-Fi i modem povezani, Linux šalje saobraćaj preko onog sa najmanjom metrikom rute. **Prioritet mreže** postavlja te metrike umesto vas:

| Opcija | Koristite kada | Efekat |
| --- | --- | --- |
| **Prioritet WiFi mreže (režim u zatvorenom)** | Na radnom stolu ili kod kuće, da štedite mobilni internet. | Metrika Wi-Fi-ja 100, metrika modema 600. |
| **Prioritet modema (režim na otvorenom)** | Pre svakog leta preko mobilne mreže. | Metrika modema 100, metrika Wi-Fi-ja 600. |
| **Automatski (podrazumevano sistemsko)** | Ne želite da UAVcast-Pro išta menja. | Sopstvene metrike programa NetworkManager. |

> **Pre poletanja prebacite na prioritet modema**
>
> Ako dron poleti sa prioritetom Wi-Fi-ja, veza ostaje na Wi-Fi-ju dok se Wi-Fi ne izgubi, pa mora da pređe na modem u vazduhu. To izaziva prekid telemetrije i videa. **Prioritet modema (režim na otvorenom)** izaberite na tlu.

Promena se primenjuje na aktivne veze bez njihovog ponovnog pokretanja (*Primenjuju se promene...*).

> **Koje veze se menjaju**
>
> Metrika Wi-Fi-ja postavlja se na NetworkManager vezu pod nazivom `preconfigured`. To je ime koje Raspberry Pi Imager dodeli Wi-Fi-ju koji unesete pri upisu sistema. Wi-Fi podešen na neki drugi način zadržava svoju metriku, a Ethernet se nikada ne menja.

## Informacije o interfejsima

Kartice sa sažetkom prikazuju **Aktivni interfejsi**, **Podrazumevani mrežni prolaz** (i interfejs kroz koji ide) i **Ukupno interfejsa**. **Mrežni interfejsi** prikazuju svaki interfejs sa **Naziv**, **IP adresa**, **Mrežni prolaz**, **Status** (**Aktivno**, **Neaktivan**, **VPN**), **Brzina**, **Vrsta** i to koji je **Podrazumevani**.

Uobičajeni nazivi interfejsa:

| Naziv | Šta je |
| --- | --- |
| `eth0`, `end0` | Žičani Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Tradicionalni modem |
| `usb0`, `eth1` | HiLink modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/networks/
