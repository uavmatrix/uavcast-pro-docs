# Rješavanje problema

> Riješite probleme bez videa, bez MAVLink heartbeata, s modemom i VPN-om, greške licence i uparivanje s Fleet Managerom. Krenite od onoga što vidite i slijedite provjere.

Krenite od simptoma. Svaka stranica u nastavku navodi moguće uzroke, redom kojim se javljaju na terenu, i numerirane provjere s točnim nazivima iz sučelja UAVcast-Pro i Fleet Managera.

> **Prvo provjerite nadzornu ploču**
>
> Otvorite stranicu **Nadzorna ploča** u UAVcast-Pro. Kartica statusa u jednom retku sažima stanje drona (**Svi sustavi rade normalno** ili broj problema i upozorenja) i ima po jedan redak za **Kontroler leta**, **Zemaljska stanica**, **Mobilna mreža**, **VPN**, **RTK korekcije**, **Video** i **Napajanje**. Prvi crveni redak obično je mjesto na kojem treba početi.

![Nadzorna ploča UAVcast-Pro s karticom statusa koja pokazuje 2 problema: GPS bez fiksa i VPN nije povezan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Nadzorna ploča → kartica statusa. Redovi s problemom postaju crveni i broje se u oznaci problema, ovdje GPS (bez fiksa) i VPN (nije povezan).*

## Prema simptomu

| Što vidite | Vjerojatni uzrok | Idite na |
| --- | --- | --- |
| Telemetrija radi, ali je područje videa u programu QGroundControl ili Mission Planner crno | **Omogući video** je isključen za tu zemaljsku stanicu, kriva IP adresa ili vatrozid | [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/) |
| Video se zamrzava, sivo se razmazuje ili kasni sekundama | Bitrate je prevelik za vezu ili su ključni kadrovi predaleko jedan od drugog | [Isprekidan ili kasni video](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/) |
| Stranica Kontroler leta pokazuje **Nema heartbeata**, **Čeka se uređaj** ili **Otkrivanje brzine (baud)** | Kabel, ožičenje, port ili brzina prijenosa | [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro prikazuje kontroler leta kao **Povezano**, a zemaljska stanica čeka vezu | Telemetrija se ne šalje zemaljskoj stanici ili zemaljska stanica ne sluša | [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/) |
| **Nema dostupnih kamera** u izborniku **Odaberi kameru** | Nedostaje sustav za CSI kameru, traka kabela ili USB kamera nije vidljiva | [Kamera nije otkrivena](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/) |
| **Neispravan ključ licence**, **Dosegnut je najveći broj aktivacija** ili **Aktivacija licence nije uspjela** | Kriv ključ, nema slobodnog mjesta za uređaj ili nema interneta | [Licenca se ne aktivira](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/) |
| Modem pokazuje signal i operatera, ali se ništa ne učitava | APN, prioritet mreže ili podaci na SIM-u | [Modem spojen, bez interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/) |
| Preglednik ne može doći do `http://<device-ip>/` nakon instalacije | Kriva adresa, usluga ne radi ili je port promijenjen | [Web sučelje se ne otvara](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/) |
| Instalacijski program staje s greškom | 32-bitni OS, nema interneta ili premalo prostora na disku | [Instalacija ne uspijeva](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/) |
| ZeroTier ili Tailscale javlja da je povezan, ali ne možete pingati ni otvoriti drona | Član nije ovlašten, kriva mreža ili zemaljska stanica nije na VPN-u | [VPN je povezan, ali se do drona ne može doći](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/) |
| Status NTRIP-a nije **Prijenos korekcija** ili fiks nikad ne dođe do **RTK fiks** | Postavke poslužitelja, GGA ili prijemnik koji ne može raditi RTK | [RTK korekcije ne stižu](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/) |
| **Prenizak napon - upotrijebite jače napajanje** ili **Usporeno (toplina ili napajanje)** | Slabo napajanje ili kabel, pregrijavanje | [Podnapon i usporavanje](https://docs.uavmatrix.com/hr/troubleshooting/undervoltage-and-throttling/) |
| Dron je **Izvan mreže** u Fleet Manageru | Dron nema interneta, MQTT port je blokiran ili treba ponovno uparivanje | [Dron je izvan mreže u Fleet Manageru](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/) |
| **Neispravan kod za uparivanje**, **Ovaj je kod za uparivanje istekao** ili **Nijedan član ove organizacije nije vlasnik licence** | Kod je krivo upisan ili prestar, ili licencu posjeduje netko izvan organizacije | [Kod za uparivanje nije valjan ili je istekao](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/) |

## Još uvijek ne radi?

1. [Prikupite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/). Preuzimanje uključuje datoteku `diagnostics.txt` sa snimkom vaših postavki i hardvera, pa podrška neće morati tražiti te podatke.
2. Pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s verzijom UAVcast-Pro, hardverom koji koristite i opisom onoga što ste već isprobali. Možete i pitati na [UAVmatrix Discordu](https://discord.gg/xwqMTXh).

Kratke odgovore na česta pitanja potražite u [FAQ-u](https://docs.uavmatrix.com/hr/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/hr/troubleshooting/
