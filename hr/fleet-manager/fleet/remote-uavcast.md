# Otvaranje UAVcast-Pro na daljinu

> Pristupite postavkama UAVcast-Pro na dronu s bilo kojeg mjesta, preko proxyja aplikacije Fleet Manager bez VPN-a ili izravno preko VPN-a vaše organizacije.

Postavke UAVcast-Pro na dronu (kameru, modem, zemaljske stanice i sl.) možete mijenjati bez spajanja na istu mrežu kao dron. Na [stranici drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/) kartica **Aplikacija UAVcast** ima dva gumba:

| Gumb | Kako se spaja | Za što služi |
| --- | --- | --- |
| **Otvori preko proxyja** | Preko šifrirane veze aplikacije Fleet Manager do drona. Radi za svaki dron na mreži, bez VPN-a. | Promjene postavki i osnovno upravljanje. |
| **Otvori preko VPN-a** | Izravno otvara `http://<drone VPN address>`. Prikazuje se samo kad je dron na VPN-u vaše organizacije, a i vaše računalo mora biti na tom VPN-u. | Sve, uključujući kartu leta uživo i telemetriju. |

Proxy je namijenjen vlasnicima i administratorima. Fleet Manager ga odbija za promatrače uz poruku **Pristup odbijen. Na daljinu UAVcastu mogu pristupiti samo administratori.**

## Otvaranje preko proxyja

1. Na stranici drona odaberite **Otvori preko proxyja**.
2. Pročitajte dijalog **Udaljeni pristup UAVcastu preko proxyja** i odaberite **Nastavi**.
3. UAVcast-Pro se otvara u novoj kartici na stranici **Aplikacija**. Prijavite se korisničkim računom UAVcast-Pro na dronu: proxy ne prosljeđuje vašu prijavu u Fleet Manager. (Dron koji još nema korisnike UAVcast-Pro otvara se bez prijave.)

![Dijalog Udaljeni pristup UAVcastu preko proxyja s popisom značajki koje nisu dostupne](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dijalog Udaljeni pristup UAVcastu preko proxyja, na kojem piše WebSocket značajke nisu dostupne: telemetrija uživo, status MAVLink veze i karta leta.*

Proxy prenosi obične zahtjeve za stranicama, a ne veze uživo. **WebSocket značajke nisu dostupne** znači da ovo ne radi kroz proxy:

- telemetrija uživo i ažuriranja u stvarnom vremenu
- status MAVLink veze
- karta leta

Svaki zahtjev ima 30 sekundi da se dovrši. Na sporoj vezi velike stranice mogu isteći uz poruku **Zahtjev je istekao. UAVcast možda nije dostupan.** Ako je dron izvan mreže, vidjet ćete **Dron je izvan mreže. Sučelje UAVcasta nije dostupno.**

> **Budite oprezni s mrežnim postavkama preko proxyja**
>
> Proxy radi preko vlastite internetske veze drona. Ako promijenite postavke modema, prioriteta mreže ili VPN-a i dron izgubi internet, proxy nestaje s njim i za popravak će vam trebati lokalni pristup.

## Otvaranje preko VPN-a

Računalo spojite na VPN organizacije na isti način kao zemaljsku stanicu (vidi [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/)). Zatim **Otvori preko VPN-a** izravno otvara sučelje drona sa svim značajkama uživo. Bolji je izbor za sve što ide dalje od promjene postavke.

Source: https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-uavcast/
