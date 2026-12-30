# Daljinsko otvaranje UAVcast-Pro

> Pristupite podešavanjima UAVcast-Pro na dronu sa bilo kog mesta preko ugrađenog proksija aplikacije Fleet Manager, bez VPN-a i bez prosleđivanja portova.

Podešavanja UAVcast-Pro na dronu (kameru, modem, zemaljske stanice i tako dalje) možete menjati bez potrebe da budete na istoj mreži kao dron. Na [stranici drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/), kartica **UAVcast aplikacija** ima dugme **Open via Proxy**, koje dolazi do drona preko šifrovane veze aplikacije Fleet Manager, za svaki dron na mreži, bez VPN-a. Koristite ga za promene podešavanja i osnovno upravljanje.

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

Source: https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-uavcast/
