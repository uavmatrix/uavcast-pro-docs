# Letenje izvan vidnog dometa preko 4G-a

> Letite dronom preko 4G/LTE-a uz UAVcast-Pro, mobilni modem i vlastiti Tailscale ili ZeroTier VPN, s telemetrijom i videom uživo u QGroundControl-u ili Mission Planneru.

Ovaj vodič vodi dron od radnog stola do leta preko mobilne mreže: telemetrija i video uživo u QGroundControl-u ili Mission Planneru, gdje god oba kraja imaju pokrivenost. Preko 4G-a dron nema javnu adresu do koje prijenosno računalo može doći, pa se i dron i prijenosnik pridružuju istom VPN-u, vlastitom Tailscale tailnetu ili ZeroTier mreži, i nijedna strana ne treba javnu IP adresu ni prosljeđivanje portova.

[Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/) prikazuje i upravlja dronom bez ikakvog VPN-a; ovaj vodič služi kad uz to želite i vlastitu zemaljsku stanicu.

**Trajanje:** oko sat vremena. **Trebat će vam:**

- Pomoćno računalo (Raspberry Pi 4 ili 5 ili neka druga [podržana ploča](https://docs.uavmatrix.com/hr/reference/supported-hardware/)) na kojem su [instaliran](https://docs.uavmatrix.com/hr/get-started/installation/) UAVcast-Pro i [aktivirana licenca](https://docs.uavmatrix.com/hr/get-started/license-activation/).
- MAVLink kontroler leta (ArduPilot ili PX4), USB podatkovni kabel ili ožičenje TELEM porta.
- USB 4G/LTE modem i podatkovnu SIM karticu. Na telefonu prvo isključite PIN na SIM kartici, to vam puno olakšava posao.
- Kameru, ako želite video.
- Prijenosno računalo s QGroundControl-om ili Mission Plannerom te [Tailscale klijent](https://tailscale.com/download) ili ZeroTier.
- Vlastiti Tailscale tailnet ili ZeroTier mrežu, s računom na koji se možete prijaviti s uređajima.

> **Pravila za letenje izvan vidne linije**
>
> Letenje izvan vidne linije (BVLOS) u većini zemalja zahtijeva odobrenje. UAVcast-Pro daje vam vezu; operativno odobrenje, procjena rizika i failsafe mehanizmi su vaša odgovornost.

## Kako sve funkcionira zajedno

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Dron šalje MAVLink i H.264 video na VPN adresu vašeg prijenosnika. VPN čini prijenosnik dostupnim preko 4G-a kao da su oba na istoj lokalnoj mreži.

## 1. Povežite kontroler leta

1. Priključite kontroler leta na pomoćno računalo preko USB-a ili ožičite TELEM port (TX→RX, RX→TX, GND→GND) i uključite MAVLink na tom portu (`SERIALx_PROTOCOL = 2` na ArduPilotu, `MAV_x_CONFIG` na PX4).
2. U UAVcast-Pro otvorite **Kontroler leta → Veza**. Pod **Vrsta veze** odaberite **USB** ili **UART / serijski**, a **Port** i **Brzinu prijenosa** ostavite na **Automatski**.
3. Pričekajte da se pojavi status **Povezano** i vozilo pod **Vozilo**. Ako ostane na **Nema heartbeata**, pogledajte [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/).

## 2. Postavite modem

1. Priključite modem i otvorite **Modem**.
2. Postavite **Omogućiti mobilni modem?** na **Da** i odaberite **Vrstu modema**: **HiLink** za modeme koji se ponašaju kao USB mrežni adapter (na primjer Huawei E3372h), a **Tradicionalni (PPP)** za sve ostale.
3. Kod tradicionalnog modema ostavite **Naziv pristupne točke (neobavezno)** praznim. UAVcast-Pro sam pronalazi APN za vašu SIM karticu i pamti ga.
4. Pod **Informacije o modemu** pričekajte operatera i IPv4 adresu.
5. Idite na **Mreže** i odaberite **Prioritet modema (vanjski način)**, da promet izlazi preko modema čak i kad je Wi-Fi u blizini.

Detalji: [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/). Ako se modem spoji, ali ništa ne učitava: [Modem je spojen, ali nema interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).

## 3. Stavite dron na VPN

1. U UAVcast-Pro otvorite postavke **VPN** i postavite **Omogući VPN** na **Da**.
2. Odaberite **Tailscale** ili **ZeroTier** i prijavite dron: za Tailscale koristite **Prijava putem weba → Generiraj URL za prijavu** ili **Auth ključ**; za ZeroTier unesite svoj **ID mreže** i odobrite dron u svom ZeroTier kontroleru.
3. Pričekajte da se pod **Podaci o VPN-u** pojavi **Povezano** s adresom `100.x.y.z` (Tailscale) ili `10.x` (ZeroTier).

Detalji: [Dohvat drona preko 4G-a uz VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/) i [Daljinski pristup uz Tailscale](https://docs.uavmatrix.com/hr/guides/remote-access-tailscale/).

## 4. Stavite prijenosnik na isti VPN

1. Instalirajte Tailscale ili ZeroTier klijent na prijenosnik i pridružite se istom tailnetu ili mreži.
2. Zabilježite VPN adresu prijenosnika: `tailscale ip` (ili aplikacija Tailscale), odnosno adresu ZeroTier adaptera.
3. Provjera: na prijenosniku pokrenite `ping <drone VPN IP>`. Sada možete otvoriti web sučelje drona na `http://<drone VPN IP>/`.

## 5. Pošaljite telemetriju i video na prijenosnik

1. U UAVcast-Pro otvorite **Ground Control Stations** i odaberite **Dodaj odredište**.
2. U polje **Odredišni IP ili host** unesite **VPN** adresu prijenosnika, a ne njegovu Wi-Fi adresu.
3. Postavite portove za telemetriju i video. Zadani su `14550` i `5600`. Uključite **Telemetrija** i **Video**.
4. Na prijenosniku dopustite dolazni UDP na tim portovima u vatrozidu (naredbe u [Nema videa, provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Pokrenite kameru

1. Otvorite **Kamera → Postavke kamere**, postavite **Omogućiti kameru?** na **Da** i u **Odaberi kameru** odaberite kameru.
2. Za LTE počnite s **Razlučivost** 1280×720, **Odaberite FPS** 15–20 i **Bitrate:** oko 1000–1500 kbps.
3. Postavke se spremaju čim ih promijenite. Pritisnite **Pokreni** ako kamera još ne radi.

## 7. Otvorite zemaljsku stanicu

- **QGroundControl** se sam spaja na UDP 14550. Za video postavite **Source** na **UDP h.264 Video Stream** na video portu odredišta u postavkama videa.
- **Mission Planner**: odaberite **UDP**, pritisnite **Connect** i unesite telemetrijski port odredišta. Za video postavite GStreamer izvor kako je opisano na stranici [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/).

## 8. Testirajte na 4G-u prije leta

1. Isključite Wi-Fi na pomoćnom računalu ili odnesite dron od njega tako da je jedini put modem.
2. Provjerite nadzornu ploču: **Mobilna mreža** povezana, **VPN** povezan, **Zemaljska stanica** *Šalje se*, **Video** radi.
3. Pratite vezu 10 minuta na tlu, po mogućnosti na mjestu polijetanja. Tražite zastoje u videu i prekide u telemetriji.
4. Na **Kontroler leta → Veza** provjerite **GCS failsafe informacije**. Ako piše **Upozorenje - GCS failsafe isključen**, uključite GCS failsafe na kontroleru leta (ArduPilot: `FS_GCS_ENABL` za Plane, `FS_GCS_ENABLE` za Copter; PX4: `NAV_DLL_ACT`) i odaberite njegovu radnju, tako da dron sam reagira kad veza padne.

> **Snimajte svaki let**
>
> Uključite **Automatski snimaj kad je armirano** pod **Kamera → Snimke → Postavke**. Dobit ćete video i zapis telemetrije svakog leta za kasniji pregled: [Snimanje letova i pregled](https://docs.uavmatrix.com/hr/guides/recording-flight-review/).

> **UAVnet se ukida**
>
> UAVnet, ZeroTier kontroler koji hostira UAVmatrix, ukida se. Ako vaši dronovi danas koriste UAVnet mrežu, prebacite ih na vlastitu Tailscale ili ZeroTier mrežu kako je opisano gore.

## Sljedeći koraci

- [Slanje telemetrije i videa na više zemaljskih stanica](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/)
- [Dodavanje RTK korekcija iz NTRIP poslužitelja](https://docs.uavmatrix.com/hr/guides/rtk-ntrip-caster/)
- Upravljate li većim brojem dronova? [Uvođenje flote u Fleet Manager](https://docs.uavmatrix.com/hr/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/hr/guides/bvlos-4g/
