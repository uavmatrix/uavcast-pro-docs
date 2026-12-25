# Letenje izvan vidnog dometa preko 4G-a

> Letite dronom preko 4G/LTE-a uz UAVcast-Pro, mobilni modem i Fleet Manager VPN, s telemetrijom i videom uživo u aplikaciji QGroundControl ili Mission Planner.

Ovaj vodič vodi dron od radnog stola do leta preko mobilne mreže: telemetrija i video uživo u aplikaciji QGroundControl ili Mission Planner, gdje god oba kraja imaju mobilnu pokrivenost. Koristi se VPN-om koji dolazi uz [Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/), a on je uključen u vašu UAVcast-Pro licencu, pa ni jedna strana ne treba javnu IP adresu ni prosljeđivanje portova.

**Trajanje:** oko sat vremena. **Trebat će vam:**

- Pomoćno računalo (Raspberry Pi 4 ili 5 ili neka druga [podržana ploča](https://docs.uavmatrix.com/hr/reference/supported-hardware/)) na kojem su [instaliran](https://docs.uavmatrix.com/hr/get-started/installation/) UAVcast-Pro i [aktivirana licenca](https://docs.uavmatrix.com/hr/get-started/license-activation/).
- MAVLink kontroler leta (ArduPilot ili PX4), USB podatkovni kabel ili ožičenje za TELEM port.
- USB 4G/LTE modem i podatkovnu SIM karticu. Na telefonu prvo isključite PIN na SIM kartici, to vam puno olakšava posao.
- Kameru, ako želite video.
- Prijenosno računalo s aplikacijom QGroundControl ili Mission Planner te [Tailscale klijent](https://tailscale.com/download).
- [Organizacija u aplikaciji Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/set-up-organization/) u kojoj ste vlasnik ili administrator.

> **Pravila za letenje izvan vidne linije**
>
> Letenje izvan vidne linije (BVLOS) u većini zemalja zahtijeva odobrenje. UAVcast-Pro daje vam vezu; operativno odobrenje, procjena rizika i failsafe mehanizmi su vaša odgovornost.

## Kako sve funkcionira zajedno

```text
Kontroler leta    ──USB/UART── UAVcast-Pro ──4G──► internet ──► prijenosnik
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetrija i video na portovima dodjele streama
```

Dron šalje MAVLink i H.264 video na VPN adresu vašeg prijenosnika. VPN čini prijenosnik dostupnim preko 4G-a kao da su oboje na istoj lokalnoj mreži.

> **Želite koristiti vlastiti VPN?**
>
> Umjesto Fleet Manager VPN-a možete koristiti vlastitu ZeroTier mrežu ili Tailscale tailnet: pogledajte [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/) i [Daljinski pristup uz Tailscale](https://docs.uavmatrix.com/hr/guides/remote-access-tailscale/). Koraci 1, 2 i 7 do 9 u nastavku ostaju isti.

## Povezivanje kontrolera leta

1. Priključite kontroler leta na pomoćno računalo preko USB-a ili ožičite TELEM port (TX→RX, RX→TX, GND→GND) i uključite MAVLink na tom portu (`SERIALx_PROTOCOL = 2` na ArduPilotu, `MAV_x_CONFIG` na PX4).
2. U UAVcast-Pro otvorite **Kontroler leta → Veza**. Pod **Vrsta veze** odaberite **USB** ili **UART / serijski**, a **Port** i **Brzinu prijenosa** ostavite na **Automatski**.
3. Pričekajte da se pojavi status **Povezano** i vozilo pod **Vozilo**. Ako ostane na **Nema heartbeata**, pogledajte [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/).

## Postavljanje modema

1. Priključite modem i otvorite **Modem**.
2. Postavite **Omogućiti mobilni modem?** na **Da** i odaberite **Vrstu modema**: **HiLink** za modeme koji se ponašaju kao USB mrežni adapter (na primjer Huawei E3372h), a **Tradicionalni (PPP)** za sve ostale.
3. Kod tradicionalnog modema ostavite **Naziv pristupne točke (neobavezno)** praznim. UAVcast-Pro sam pronalazi APN za vašu SIM karticu i pamti ga.
4. Pod **Informacije o modemu** pričekajte operatera i IPv4 adresu.
5. Idite na **Mreže** i odaberite **Prioritet modema (vanjski način)**, da promet izlazi preko modema čak i kad je Wi-Fi u blizini.

Detalji: [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/). Ako se modem spoji, ali ništa ne učitava: [Modem je spojen, ali nema interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).

## Uključivanje VPN-a u aplikaciji Fleet Manager

U aplikaciji Fleet Manager otvorite **Mreža**. Ako se pojavi gumb **Uključite VPN mrežu**, odaberite ga. Time se stvara privatna mreža vaše organizacije. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/hr/fleet-manager/network/).

## Uparivanje drona i stavljanje na VPN

1. U UAVcast-Pro idite na **Upravljanje → Upravljanje flotom** i odaberite **Povežite se s Fleet Managerom**. Zapišite 8-znamenkasti kod.
2. U aplikaciji Fleet Manager idite na **Flota → Upari uređaj**, unesite kod i potvrdite uređaj.
3. Na koraku **VPN veza** ostavite označeno **Uključi VPN za ovaj dron** i odaberite **Dovrši uparivanje**.
4. Dron se pojavljuje pod **Mreža → Spojeni uređaji** s tipom **UAV** i adresom `100.x.y.z`.

Cijeli postupak: [Uparivanje prvog UAV-a s aplikacijom Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).

## Spajanje prijenosnika na VPN

1. Instalirajte Tailscale na prijenosnik. Ne treba vam Tailscale račun: Fleet Manager ima vlastiti VPN poslužitelj.
2. U aplikaciji Fleet Manager, na **Mreža → Uređaji**, kopirajte **Naredba za spajanje GCS-a** pod **Spoji uređaj** i pokrenite je na prijenosniku kao administrator (`sudo` na macOS-u i Linuxu).
3. Prijenosnik se pojavljuje pod **Spojeni uređaji**. U stupcu **Vrsta** odaberite **Konfiguriraj**, odaberite **Zemaljska kontrolna stanica (GCS)** i odaberite **Dovrši postavljanje**.
4. Provjera: pokrenite `ping <drone VPN IP>` na prijenosniku. Sada možete otvoriti web sučelje drona na `http://<drone VPN IP>/`.

Detalji i snimke zaslona: [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

## Slanje telemetrije i videa na prijenosnik

1. U aplikaciji Fleet Manager idite na **Mreža → Dodjele streamova** i odaberite **Dodaj dodjelu**.
2. Odaberite dron i prijenosnik, zatim odaberite **Stvori dodjelu**. Fleet Manager šalje odredište dronu; ono se pojavljuje na stranici drona **Zemaljske stanice** s ikonom oblaka.
3. Vrata za video i telemetriju pročitajte u stupcu **Portovi** kod dodjele. Za prvi dron na prijenosniku to su zadani `5600` i `14550`.
4. Na prijenosniku dopustite dolazni UDP na tim portovima u vatrozidu (naredbe su u [Nema videa, provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-3)).

## Pokretanje kamere

1. Otvorite **Kamera → Postavke kamere**, postavite **Omogućiti kameru?** na **Da** i u **Odaberi kameru** odaberite kameru.
2. Za LTE počnite s **Razlučivost** 1280×720, **Odaberite FPS** 15–20 i **Bitrate:** oko 1000–1500 kbps.
3. Postavke se spremaju čim ih promijenite. Pritisnite **Pokreni** ako kamera još ne radi.

## Otvaranje zemaljske stanice

- **QGroundControl** se sam spaja na UDP 14550. Za video u postavkama videa postavite **Source** na **UDP h.264 Video Stream** s video portom dodjele.
- **Mission Planner**: odaberite **UDP**, pritisnite **Connect** i unesite telemetrijski port dodjele. Za video postavite GStreamer izvor kako je opisano na stranici [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/).

## Testiranje na 4G-u prije leta

1. Isključite Wi-Fi na pomoćnom računalu ili odnesite dron od njega tako da je jedini put modem.
2. Provjerite nadzornu ploču: **Mobilna mreža** povezana, **VPN** povezan, **Zemaljska stanica** *Šalje se*, **Video** radi.
3. Pratite vezu 10 minuta na tlu, po mogućnosti na mjestu polijetanja. Tražite zastoje u videu i prekide u telemetriji.
4. Na **Kontroler leta → Veza** provjerite **GCS failsafe informacije**. Ako piše **Upozorenje - GCS failsafe isključen**, uključite GCS failsafe na kontroleru leta (ArduPilot: `FS_GCS_ENABL` za Plane, `FS_GCS_ENABLE` za Copter; PX4: `NAV_DLL_ACT`) i odaberite njegovu radnju, tako da dron sam reagira kad veza padne.

> **Snimajte svaki let**
>
> Uključite **Automatski snimaj kad je armirano** pod **Kamera → Snimke → Postavke**. Dobit ćete video i zapis telemetrije svakog leta za kasniji pregled: [Snimanje letova i pregled](https://docs.uavmatrix.com/hr/guides/recording-flight-review/).

> **UAVnet se ukida**
>
> UAVnet, ZeroTier kontroler koji hostira UAVmatrix, ukida se u korist aplikacije Fleet Manager. Ako vaši dronovi danas koriste UAVnet mrežu, prebacite ih na Fleet Manager VPN kako je opisano gore.

## Sljedeći koraci

- [Slanje telemetrije i videa na više zemaljskih stanica](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/)
- [Dodavanje RTK korekcija iz NTRIP poslužitelja](https://docs.uavmatrix.com/hr/guides/rtk-ntrip-caster/)
- Upravljate li većim brojem dronova? [Uvođenje flote dronova u aplikaciju Fleet Manager](https://docs.uavmatrix.com/hr/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/hr/guides/bvlos-4g/
