# Video se seče, kasni ili je siv preko 4G-a

> Rešite treperenje, sive mrlje i kašnjenje u videu programa UAVcast-Pro preko LTE-a ili VPN-a: uskladite protok, rezoluciju, FPS i brzinu oporavka prenosa sa vezom.

Slika stiže, ali se seče, zamrzava, pravi sive blokove po ekranu ili kasni nekoliko sekundi. Skoro uvek strim traži više nego što veza može da prenese, ili enkoder šalje ključne kadrove previše retko da bi se oporavio posle izgubljenih paketa.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Sive ili zelene mrlje koje nestanu posle sekunde-dve | Izgubljeni paketi i premalo ključnih kadrova za oporavak | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/#check-2) |
| Glatko na Wi-Fi-ju, seče se ili zamrzava preko LTE-a | Protok je veći od onoga što mobilna veza može da prenese | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/#check-1) |
| Seče se i na lokalnoj mreži | Ograničenje procesora na dronu, ili zemaljska stanica ne može dovoljno brzo da dekodira | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video kasni nekoliko sekundi za dronom | Gledate pregled u pregledaču, ili zemaljska stanica baferuje | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/#check-4) |

## Provera 1: Smanjite protok i rezoluciju

Mobilni uplink je mnogo sporiji od brzine preuzimanja i menja se dok se dron kreće između ćelija. Počnite nisko, pa postepeno povećavajte.

1. Idite na **Kamera → Podešavanja kamere**.
2. Postavite **Rezolucija** na 1280×720 ili manje.
3. Postavite **Izaberite FPS** na 15 ili 20.
4. Pomerite klizač **Protok:** na oko 1000–1500 kbps. `0` znači automatski.
5. Podešavanja se čuvaju čim ih menjate, a kamera ih preuzima.
6. Letite, ili vozite, rutu koja vas zanima. Ako to izdrži, povećavajte po jednu vrednost.

![Kartica Podešavanja kamere sa poljima Rezolucija, Izaberite FPS, Protok i Brzina oporavka prenosa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Podešavanja kamere: Rezolucija, Izaberite FPS, Protok i Brzina oporavka prenosa su vrednosti koje treba podesiti za uplink.*

> **Koliko veza može da prenese?**
>
> **Kontrolna tabla → Saobraćaj na mreži** prikazuje TX brzinu uživo za svaki interfejs. Ako interfejs modema ostaje na istoj granici bez obzira na to koji protok postavite, ta granica je vaš uplink.

## Provera 2: Postavite brži oporavak prenosa

Sive preklope izazivaju izgubljeni paketi. Dekoder može da popravi sliku samo na sledećem ključnom kadru. **Brzina oporavka prenosa** određuje koliko često se ključni kadrovi šalju.

1. U **Kamera → Podešavanja kamere** nađite **Brzina oporavka prenosa**.
2. Pomerite klizač od opcije **Auto** ka opciji **Izuzetno brzo**: manje kadrova između ključnih kadrova brže popravlja sliku, ali troši više propusnog opsega. Ka opciji **Štednja propusnosti** klizač štedi propusni opseg, ali se sporo oporavlja. Napomena ispod klizača (na primer *Pogodno za VPN/WiFi*) kaže kome odgovara svaki položaj.
3. Sačuvajte i uporedite. Ako je veza jako spora, kombinujte brži oporavak sa nižim protokom (provera 1).

Na opciji **Automatski**, UAVcast-Pro šalje jedan ključni kadar u sekundi (po jedan na svakih *fps* kadrova, ili na svakih 30 kadrova kad je fps na opciji Automatski).

## Provera 3: Proverite opterećenje procesora

UAVcast-Pro enkodira H.264 softverski. Na Raspberry Pi Zero 2 W, ili kad dve kamere šalju istovremeno, procesor može da ostane bez resursa.

1. Otvorite **Kamera → Podešavanja kamere** i pogledajte karticu **Opterećenje sistema**.
2. Ako piše **CPU je blizu granice. Smanjite rezoluciju ili protok.**, upravo to i uradite.
3. Kad je **Dvostruki prenos** uključen, smanjite rezoluciju ili protok jednog strima, ili isključite drugi strim.
4. Proverite **Kontrolna tabla** za **Usporeno (zbog toplote ili napajanja)** pod **Napajanje**. Procesor koji je usporen enkodira sporije. Pogledajte [Nizak napon i usporavanje](https://docs.uavmatrix.com/sr/troubleshooting/undervoltage-and-throttling/).

## Provera 4: Znajte koji strim gledate

**Pregled uživo** u pregledaču i prozor za video na stranici **Mapa leta** idu preko ugrađenog medijskog servera, koji dodaje kašnjenje. Namenjeni su podešavanju, a ne letenju. Strim do zemaljske stanice ide direktno preko UDP-a i ima mnogo manje kašnjenje.

Ako kasni sama zemaljska stanica:

- U programu QGroundControl proverite da je režim niskog kašnjenja uključen u podešavanjima videa.
- U GStreamer pipeline-u koristite `sync=false` na video sink-u, kao u [test komandi](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-5).
- Preko VPN-a proverite da ZeroTier ili Tailscale dopire do drona direktno, a ne preko releja. Tailscale prikazuje relej koji se koristi pod **Relej** na stranici **Virtuelna privatna mreža**.

## Provera 5: Proverite signal mobilne mreže

Idite na stranicu **Modem** i pogledajte **Kvalitet signala** i **Tehnologija** pod **Podaci o modemu**. Slab signal, ili prelazak sa LTE-a na 3G, smanjuje uplink. Pomerite modem dalje od kontrolera leta, ESC-ova i kablova za napajanje, ili koristite modem sa spoljnim antenama.

## Još uvek seče?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) (**Server kamere**, poslednjih 30 minuta) i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** uz model kamere, rezoluciju, fps, protok i vrstu veze na kojoj letite.

Srodno: [Podešavanja kamere](https://docs.uavmatrix.com/sr/uavcast-pro/camera/) · [Mobilni modem](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/
