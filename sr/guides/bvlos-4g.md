# Letenje van vidokruga preko 4G-a

> Letenje drona preko 4G/LTE-a sa UAVcast-Pro, mobilnim modemom i Fleet Manager VPN-om, uz telemetriju i video uživo u QGroundControl-u ili Mission Planner-u.

Ovaj vodič vodi dron od radne klupe do leta preko mobilne mreže: telemetrija i video uživo u QGroundControl-u ili Mission Planner-u, gde god oba kraja imaju pokrivenost. Koristi VPN koji dolazi uz [Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/), koji je uključen u vašu licencu za UAVcast-Pro, pa ni jedna strana ne treba javnu IP adresu ni prosleđivanje portova.

**Vreme:** oko sat vremena. **Potrebno vam je:**

- Prateći računar (Raspberry Pi 4 ili 5, ili druga [podržana ploča](https://docs.uavmatrix.com/sr/reference/supported-hardware/)) na kojem je UAVcast-Pro [instaliran](https://docs.uavmatrix.com/sr/get-started/installation/) i [licenca aktivirana](https://docs.uavmatrix.com/sr/get-started/license-activation/).
- Kontroler leta sa MAVLink-om (ArduPilot ili PX4), USB kabl za podatke ili TELEM ožičenje.
- USB 4G/LTE modem i SIM kartica za prenos podataka. Pre svega isključite PIN na SIM kartici u telefonu, to vam štedi muke.
- Kamera, ako želite video.
- Laptop sa QGroundControl-om ili Mission Planner-om i [Tailscale klijent](https://tailscale.com/download).
- [Organizacija u Fleet Manager-u](https://docs.uavmatrix.com/sr/fleet-manager/set-up-organization/) u kojoj ste Vlasnik ili Administrator.

> **Pravila za letenje van vidne linije (BVLOS)**
>
> Letenje van vidne linije (BVLOS) u većini zemalja zahteva odobrenje. UAVcast-Pro vam daje vezu; operativno odobrenje, procena rizika i failsafe mehanizmi su vaša odgovornost.

## Kako se sve uklapa

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetry and video on the ports of the stream binding
```

Dron šalje MAVLink i H.264 video na VPN adresu vašeg laptopa. VPN čini laptop dostupnim preko 4G-a kao da su oba uređaja na istoj lokalnoj mreži.

> **Želite da koristite sopstveni VPN?**
>
> Možete koristiti sopstvenu ZeroTier mrežu ili Tailscale tailnet umesto Fleet Manager-a: pogledajte [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/) i [Daljinski pristup preko Tailscale-a](https://docs.uavmatrix.com/sr/guides/remote-access-tailscale/). Koraci 1, 2 i 7 do 9 ispod ostaju isti.

## 1. Povežite kontroler leta

1. Priključite kontroler leta na prateći računar preko USB-a ili povežite TELEM port (TX→RX, RX→TX, GND→GND) i uključite MAVLink na tom portu (`SERIALx_PROTOCOL = 2` na ArduPilot-u, `MAV_x_CONFIG` na PX4).
2. U UAVcast-Pro otvorite **Kontroler leta → Veza**. Pod **Tip veze** izaberite **USB** ili **UART / serijski**, a **Port** i **Brzina (baud)** ostavite na **Automatski**.
3. Sačekajte status **Povezano** i vozilo pod **Vozilo**. Ako ostane na **Nema heartbeat-a**, pogledajte [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/).

## 2. Podesite modem

1. Priključite modem i otvorite **Modem**.
2. Postavite **Uključiti mobilni modem?** na **Da** i izaberite **Vrsta modema**: **HiLink** za modeme koji rade kao USB mrežni adapter (na primer Huawei E3372h), **Tradicionalni (PPP)** za ostale.
3. Za tradicionalni modem ostavite polje **Naziv pristupne tačke (APN, neobavezno)** prazno. UAVcast-Pro pronalazi APN za vašu SIM karticu i pamti ga.
4. Pod **Podaci o modemu** sačekajte operatera i IPv4 adresu.
5. Idite na **Mreže** i izaberite **Prioritet modema (režim na otvorenom)**, tako da saobraćaj ide preko modema i kad ima Wi-Fi mreže u blizini.

Detalji: [Mobilni modem](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/). Ako se modem povezuje, ali ništa ne učitava: [Modem je povezan, ali nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/).

## 3. Uključite VPN u Fleet Manager-u

U Fleet Manager-u otvorite stranicu **Mreža**. Ako se prikaže **Uključi VPN mrežu**, izaberite je. Ovo pravi privatnu mrežu vaše organizacije. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/sr/fleet-manager/network/).

## 4. Upari dron i stavi ga na VPN

1. U UAVcast-Pro idite na **Upravljanje → Upravljanje flotom** i izaberite **Poveži se sa Fleet Manager-om**. Zapišite 8-cifreni kod.
2. U Fleet Manager-u idite na **Flota → Upari uređaj**, unesite kod i potvrdite uređaj.
3. Na koraku **VPN veza** ostavite **Uključi VPN za ovaj dron** štiklirano i izaberite **Završi uparivanje**.
4. Dron se pojavljuje pod **Mreža → Povezani uređaji** sa tipom **UAV** i adresom `100.x.y.z`.

Ceo postupak: [Dodajte prvi dron u Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).

## 5. Stavite laptop na VPN

1. Instalirajte Tailscale na laptop. Nije vam potreban Tailscale nalog: Fleet Manager pokreće sopstveni VPN server.
2. U Fleet Manager-u, na **Mreža → Uređaji**, kopirajte **Komanda za povezivanje GCS-a** pod **Poveži uređaj** i pokrenite je na laptopu kao administrator (`sudo` na macOS-u i Linux-u).
3. Laptop se pojavljuje u **Povezani uređaji**. U koloni **Vrsta** izaberite **Podesi**, izaberite **Zemaljska kontrolna stanica (GCS)** i izaberite **Završi podešavanje**.
4. Provera: `ping <drone VPN IP>` sa laptopa. Sada možete da otvorite veb-interfejs drona na `http://<drone VPN IP>/`.

Detalji i snimci ekrana: [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

## 6. Pošaljite telemetriju i video na laptop

1. U Fleet Manager-u idite na **Mreža → Dodele strimova** i izaberite **Dodaj dodelu**.
2. Izaberite dron i laptop, zatim izaberite **Napravi dodelu**. Fleet Manager šalje odredište dronu; ono se pojavljuje na stranici **Zemaljske stanice** na dronu, sa ikonicom oblaka.
3. Pročitajte portove za video i telemetriju u koloni **Portovi**. Za prvi dron na laptopu to su podrazumevani portovi, `5600` i `14550`.
4. Na laptopu dozvolite dolazni UDP na tim portovima u zaštitnom zidu (komande su u [Nema videa, provera 3](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Pokrenite kameru

1. Otvorite **Kamera → Podešavanja kamere**, postavite **Uključiti kameru?** na **Da** i izaberite kameru pod **Izaberi kameru**.
2. Za LTE počnite sa **Rezolucija** 1280×720, **Izaberite FPS** 15–20 i **Protok:** oko 1000–1500 kbps.
3. Podešavanja se čuvaju čim ih promenite. Pritisnite **Pokreni** ako kamera još ne radi.

## 8. Otvorite zemaljsku stanicu

- **QGroundControl** se sam povezuje na UDP 14550. Za video postavite **Source** na **UDP h.264 Video Stream** na video portu iz dodele, u video podešavanjima.
- **Mission Planner**: izaberite **UDP**, pritisnite **Connect**, unesite telemetrijski port iz dodele. Za video postavite GStreamer izvor kako je opisano na stranici [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/).

## 9. Testirajte na 4G-u pre leta

1. Isključite Wi-Fi na pratećem računaru ili odnesite dron dalje od njega, tako da jedini put bude modem.
2. Proverite kontrolnu tablu: **Mobilna mreža** povezana, **VPN** povezan, **Zemaljska stanica** *Šalje se*, **Video** radi.
3. Pratite vezu 10 minuta na zemlji, po mogućnosti na mestu za poletanje. Tražite zamrzavanja videa i praznine u telemetriji.
4. U **Kontroler leta → Veza** proverite **Informacije o GCS failsafe-u**. Ako piše **Upozorenje - failsafe isključen**, uključite GCS failsafe na kontroleru leta (ArduPilot: `FS_GCS_ENABL` na Plane-u, `FS_GCS_ENABLE` na Copter-u; PX4: `NAV_DLL_ACT`) i izaberite njegovu radnju, tako da dron sam reaguje kad veza pukne.

> **Snimajte svaki let**
>
> Uključite **Snimaj automatski kad je armovano** pod **Kamera → Snimci → Podešavanja**. Dobijate video i telemetrijski zapis svakog leta za kasniji pregled: [Snimajte letove i pregledajte ih](https://docs.uavmatrix.com/sr/guides/recording-flight-review/).

> **UAVnet se ukida**
>
> UAVnet, UAVmatrix-ov hostovani ZeroTier kontroler, ukida se u korist Fleet Manager-a. Ako vaši dronovi danas koriste UAVnet mrežu, prebacite ih na Fleet Manager VPN kako je opisano iznad.

## Sledeći koraci

- [Prenos na više zemaljskih stanica](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/)
- [Dodajte RTK korekcije sa NTRIP kastera](https://docs.uavmatrix.com/sr/guides/rtk-ntrip-caster/)
- Upravljate sa više dronova? [Uvođenje flote u Fleet Manager](https://docs.uavmatrix.com/sr/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/sr/guides/bvlos-4g/
