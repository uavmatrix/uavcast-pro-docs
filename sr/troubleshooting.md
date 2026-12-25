# Rešavanje problema

> Rešite probleme bez videa, bez MAVLink heartbeat-a, sa modemom, VPN-om, licencom i uparivanjem u aplikaciji Fleet Manager. Krenite od simptoma i pratite provere.

Krenite od simptoma. Svaka stranica ispod navodi moguće uzroke, redom kojim se javljaju u praksi, uz numerisane provere sa tačnim nazivima iz interfejsa programa UAVcast-Pro i aplikacije Fleet Manager.

> **Prvo proverite kontrolnu tablu**
>
> Otvorite stranicu **Kontrolna tabla** u programu UAVcast-Pro. Kartica stanja u jednom redu sažima stanje drona (**Svi sistemi rade normalno**, ili broj problema i upozorenja) i ima po jedan red za **Kontroler leta**, **Zemaljska stanica**, **Mobilna mreža**, **VPN**, **RTK korekcije**, **Video** i **Napajanje**. Prvi crveni red je obično mesto za početak.

![Kontrolna tabla programa UAVcast-Pro sa karticom stanja i 2 problema: GPS bez fiksa i VPN nije povezan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Kontrolna tabla → kartica stanja. Redovi sa problemom postaju crveni i broje se u oznaci za probleme, ovde GPS (bez fiksa) i VPN (nije povezan).*

## Pregled simptoma

| Šta vidite | Verovatan uzrok | Idite na |
| --- | --- | --- |
| Telemetrija radi, ali je polje za video u programu QGroundControl ili Mission Planner crno | Opcija **Uključi video** nije uključena za tu zemaljsku stanicu, pogrešna IP adresa ili zaštitni zid | [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/) |
| Video se zamrzava, postaje siv i mutan ili kasni nekoliko sekundi | Protok je prevelik za vezu ili su ključni kadrovi predaleko jedan od drugog | [Video se seče ili kasni](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/) |
| Na stranici **Kontroler leta** piše **Nema heartbeat-a**, **Čeka se uređaj** ili **Traži se brzina (baud)** | Kabl, ožičenje, port ili brzina (baud) | [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro prikazuje kontroler leta kao **Povezano**, a GCS čeka vezu | Telemetrija se ne šalje GCS-u ili GCS ne sluša | [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/) |
| **Nema dostupnih kamera** na listi **Izaberi kameru** | Nedostaje softver za CSI kameru, ravan kabl ili USB kamera nije prepoznata | [Kamera nije prepoznata](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/) |
| **Licencni ključ nije ispravan**, **Dostignut je maksimalan broj aktivacija** ili **Aktivacija licence nije uspela** | Pogrešan ključ, nema slobodnog mesta za uređaj ili nema interneta | [Licenca se ne aktivira](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/) |
| Modem pokazuje signal i mobilnog operatora, ali ništa ne učitava | APN, prioritet mreže ili podaci sa SIM kartice | [Modem je povezan, nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/) |
| Pregledač ne može da otvori `http://<device-ip>/` posle instalacije | Pogrešna adresa, servis nije pokrenut ili je port promenjen | [Veb-interfejs se ne otvara](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/) |
| Instalacioni program staje sa greškom | 32-bitni operativni sistem, nema interneta ili malo mesta na disku | [Instalacija ne uspeva](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/) |
| ZeroTier ili Tailscale javljaju da su povezani, ali ne možete da pingujete dron ili da ga otvorite | Član nije ovlašćen, pogrešna mreža ili GCS nije na VPN-u | [VPN je povezan, ali dron nije dostupan](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP ne javlja **Prenose se korekcije**, ili se rešenje nikad ne pređe u **RTK fiksirano** | Podešavanja NTRIP kastera, GGA ili prijemnik koji ne može RTK | [RTK korekcije ne stižu](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/) |
| **Napon je prenizak - koristite jače napajanje** ili **Usporeno (zbog toplote ili napajanja)** | Slabo napajanje ili kabl, pregrevanje | [Nizak napon i usporavanje](https://docs.uavmatrix.com/sr/troubleshooting/undervoltage-and-throttling/) |
| Dron je **Van mreže** u aplikaciji Fleet Manager | Dron nema interneta, MQTT port je blokiran ili je potrebno ponovno uparivanje | [Dron van mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/) |
| **Neispravan kod za uparivanje**, **Ovaj kod za uparivanje je istekao** ili **Licenca ne pripada nijednom članu ove organizacije** | Kod je pogrešno unet ili prestar, ili licenca pripada nekome van organizacije | [Kod za uparivanje nije ispravan ili je istekao](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/) |

## Još uvek ne radi?

1. [Prikupite fajlove zapisa](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/). Preuzimanje sadrži snimak `diagnostics.txt` sa vašim podešavanjima i hardverom, pa podrška ne mora da ih traži.
2. Pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** uz verziju UAVcast-Pro, hardver koji koristite i šta ste već probali. Možete i da pitate na [UAVmatrix Discord-u](https://discord.gg/xwqMTXh).

Kratki odgovori na česta pitanja su u [FAQ-u](https://docs.uavmatrix.com/sr/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/sr/troubleshooting/
