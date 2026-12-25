# Daljinsko otvaranje UAVcast-Pro

> Pristupite podešavanjima UAVcast-Pro na dronu sa bilo kog mesta preko aplikacije Fleet Manager, bilo preko ugrađenog proksija bez VPN-a ili direktno preko VPN-a organizacije.

Podešavanja UAVcast-Pro na dronu (kameru, modem, zemaljske stanice i tako dalje) možete menjati bez potrebe da budete na istoj mreži kao dron. Na [stranici drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/), kartica **UAVcast aplikacija** ima dva dugmeta:

| Dugme | Kako se povezuje | Za šta se koristi |
| --- | --- | --- |
| **Otvori preko proksija** | Preko šifrovane veze aplikacije Fleet Manager sa dronom. Radi za svaki dron na mreži, bez VPN-a. | Promene podešavanja i osnovno upravljanje. |
| **Otvori preko VPN-a** | Otvara `http://<drone VPN address>` direktno. Vidi se samo kada je dron na VPN-u vaše organizacije, a i računar mora da bude na tom VPN-u. | Sve, uključujući mapu leta uživo i telemetriju. |

Proksi je namenjen vlasnicima i administratorima. Fleet Manager ga odbija za posmatrače uz poruku **Pristup je odbijen. Samo administratori mogu daljinski da pristupe UAVcast-u.**

## Otvaranje preko proksija

1. Na stranici drona izaberite **Otvori preko proksija**.
2. Pročitajte dijalog **Daljinski pristup UAVcast-u preko proksija** i izaberite **Nastavi**.
3. UAVcast-Pro se otvara u novoj kartici, na stranici **Aplikacija**. Prijavite se korisničkim nalogom UAVcast-Pro na dronu: proksi ne prosleđuje vaš nalog aplikacije Fleet Manager. (Dron na kome još nema korisnika UAVcast-Pro otvara se bez prijave.)

![Dijalog Daljinski pristup UAVcast-u preko proksija sa spiskom funkcija koje nisu dostupne](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dijalog Daljinski pristup UAVcast-u preko proksija, sa spiskom WebSocket funkcije nisu dostupne: telemetrija uživo, status MAVLink veze i mapa leta.*

Proksi prenosi obične zahteve za stranicama, a ne veze uživo. **WebSocket funkcije nisu dostupne** znači da ovo ne radi preko njega:

- telemetrija uživo i ažuriranja u realnom vremenu
- status MAVLink veze
- mapa leta

Za svaki zahtev ima 30 sekundi da se završi. Na sporoj vezi velike stranice mogu isteći uz poruku **Zahtev je istekao. UAVcast možda nije dostupan.** Ako je dron van mreže, dobićete poruku **Dron je van mreže. Interfejs UAVcast nije dostupan.**

> **Budite oprezni sa mrežnim podešavanjima preko proksija**
>
> Proksi radi preko sopstvene internet veze drona. Ako promenite modem, prioritet mreže ili VPN podešavanja, pa dron izgubi internet, proksi nestaje zajedno sa njim, a za popravku će vam trebati lokalni pristup.

## Otvaranje preko VPN-a

Povežite računar na VPN organizacije na isti način kao zemaljsku stanicu (pogledajte [Povezivanje zemaljske stanice](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/)). Zatim **Otvori preko VPN-a** direktno otvara interfejs drona, sa svim funkcijama uživo. Bolji je izbor za sve što je više od promene podešavanja.

Source: https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-uavcast/
