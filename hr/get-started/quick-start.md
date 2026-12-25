# Brzi početak

> Spojite MAVLink kontroler leta na UAVcast-Pro i dobijete telemetriju i video uživo u Mission Planneru ili QGroundControlu, prvo na lokalnoj mreži, zatim preko 4G/LTE-a.

Ovaj vodič vodi dron s instaliranim UAVcast-Pro do telemetrije i videa uživo u Mission Planneru ili QGroundControlu. Prvo radite na lokalnoj mreži, gdje je manje stvari koje mogu poći po zlu, a zatim prelazite na 4G/LTE. Lokalni dio traje oko 10 minuta.

## Prije početka

- UAVcast-Pro instaliran i uređaj ponovno pokrenut. Vidi [Instalacija](https://docs.uavmatrix.com/hr/get-started/installation/).
- Vaš ključ licence. Vidi [Licenciranje i aktivacija](https://docs.uavmatrix.com/hr/get-started/license-activation/).
- Kontroler leta spojen na pomoćno računalo preko USB-a ili TELEM porta i napajan.
- Kamera spojena (neobavezno).
- Prijenosno računalo s Mission Plannerom ili QGroundControlom na **istoj mreži** kao dron. Zapišite IP adresu prijenosnog računala (`ipconfig` na Windowsu, `ip a` na Linuxu, **Postavke sustava → Mreža** na macOS-u).

## 1. Aktivirajte licencu

> Za aktivaciju drona treba vam licenca UAVcast-Pro. Kupite je u trgovini UAVmatrix.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

1. Otvorite `http://<drone-ip>` u pregledniku. Otvara se stranica **Aplikacija**.
2. Zalijepite ključ u polje **Unesite licencni ključ** i odaberite **Provjeri**.

Bočna traka se otključava. Zatim idite na **Korisnici**, odaberite **Dodaj korisnika** i stvorite administratorski račun kako web sučelje ne bi bilo otvoreno svakome u mreži.

## 2. Spojite kontroler leta

1. Idite na **Kontroler leta → Veza**.
2. Pod **Vrsta veze** odaberite **USB** ili **UART / serijski**, prema ožičenju.
3. Ostavite **Port** i **Brzina prijenosa** na **Automatski**.
4. Ako u statusnom panelu piše **Veza zaustavljena**, odaberite **Spoji**.
5. Pričekajte da stanje prijeđe u **Povezano**. **MAVLink informacije** popunit će se vrstom letjelice, načinom leta, GPS-om i baterijom, a gornja traka prikazat će **FC povezan**.

![Stranica Veza kontrolera leta s prikazom Povezano preko USB-a, provjerom veze s četiri uspješna koraka i MAVLink inspektorom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Kontroler leta → Veza s radnom USB vezom.*

Zapeli ste na **Čeka se uređaj**, **Otkrivanje brzine (baud)** ili **Nema heartbeata**? Odaberite **Automatsko otkrivanje** i pročitajte panel **Provjera veze**: u njemu se navodi prva stvar koja nije u redu. Više u [Kontroler leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/).

## 3. Pošaljite telemetriju i video na prijenosno računalo

1. Idite na **Zemaljske stanice**. Već postoji jedna prazna kartica odredišta.
2. Upišite **Naziv**, na primjer `Laptop`.
3. U **Odredišni IP ili host** upišite IPv4 adresu prijenosnog računala, na primjer `192.168.1.20`, i pritisnite Enter. Zelena kvačica znači da je spremljeno.
4. Ostavite **Port za telemetriju** na `14550`, a **Video port** na `5600`.
5. Uključite **Omogući telemetriju**.
6. Uključite **Omogući video** ako imate kameru.

Polja se spremaju čim izađete iz njih. Gumba za spremanje nema.

## 4. Pokrenite kameru

Preskočite ovaj korak ako nemate kameru.

1. Idite na **Kamera → Postavke kamere**.
2. Postavite **Omogućiti kameru?** na **Da**.
3. Kliknite **KAMERA 1** i odaberite kameru, na primjer *Raspberry Pi Camera - imx708 (CSI)* ili svoju USB web kameru.
4. Pod **Postavke kamere** odaberite **Razlučivost**. Počnite s `1280x720` ili najbližom veličinom koju kamera nudi.
5. Ostavite **Odaberite FPS** na **Auto**, a **Bitni protok** na `0` (auto).
6. Pod **Postavke toka** označite **Omogućiti pregled uživo?** i odaberite **Pokreni**. **Pregled uživo** prikazuje sliku.

## 5. Otvorite zemaljsku stanicu

**QGroundControl**

QGroundControl prema zadanim postavkama sluša UDP 14550, pa se dron pojavi sam unutar nekoliko sekundi.

Za video: kliknite ikonu **Q** → **Application Settings** → **Video** (u starijim verzijama odjeljak **Video** unutar **General**). Postavite **Source** na **UDP h.264 Video Stream** i ostavite zadani UDP port `5600`. Video se prikazuje u prikazu Fly.

**Mission Planner**

U gornjem desnom kutu odaberite **UDP**, odaberite **Connect** i prihvatite port `14550`.

![Mission Planner, prikaz Flight Data spojen preko UDP-a: u gornjem desnom okviru veze stoje UDP, veza UDP14550-1-QUADRO i gumb DISCONNECT, a HUD prikazuje DISARMED, Unhealthy AHRS i GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner spojen preko UDP-a 14550: okvir veze (gore desno) prikazuje vezu i gumb DISCONNECT. Ispitna postava na stolu bez GPS-a, pa HUD zato prikazuje Unhealthy AHRS i GPS: No Fix.*

Za video: desnom tipkom miša kliknite HUD → **Video** → **Set GStreamer Source** i zalijepite:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Potpune upute sa snimkama zaslona i rješenjima problema: [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/android/), a GStreamer na [Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/) ili [macOS-u](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows vatrozid**
>
> Windows blokira dolazni UDP osim ako aplikacija nije zatražila iznimku. Ako telemetrija ili video ne stižu, dopustite Mission Planneru ili QGroundControlu prolaz kroz vatrozid za **privatne i javne** mreže ili otvorite UDP 14550 i 5600.

Sada imate telemetriju i video na lokalnoj mreži. Redak **Zemaljska stanica** na nadzornoj ploči glasi *Slanje · … paketa/s*.

## 6. Letite preko 4G/LTE-a

Preko mobilne mreže dron nema adresu do koje prijenosno računalo može doći, zato se oba spoje na isti VPN. Fleet Manager VPN uključen je u vašu licencu.

1. Priključite modem. U **Modem** postavite **Vrsta modema** na **HiLink** ili **Tradicionalni (PPP)**. **Naziv pristupne točke (neobavezno)** ostavite prazan: UAVcast-Pro sam pronalazi APN. Vidi [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/).
2. Prijavite se u [Fleet Manager](https://fleet-manager.uavmatrix.com/), otvorite **Mreža** i odaberite **Uključite VPN mrežu** ako još nije uključena.
3. Uparite dron: u UAVcast-Pro idite na **Upravljanje → Upravljanje flotom → Povežite se s Fleet Managerom**, zatim u Fleet Manageru upišite kod za uparivanje pod **Flota → Upari uređaj**. Ostavite označeno **Uključi VPN za ovaj dron**.
4. Stavite prijenosno računalo na VPN: instalirajte Tailscale i pokrenite naredbu **Naredba za spajanje GCS-a** sa stranice **Mreža** u Fleet Manageru, zatim prijenosno računalo označite kao **Zemaljska kontrolna stanica (GCS)**.
5. Na stranici **Mreža → Dodjele streamova** dodajte dodjelu od drona do prijenosnog računala. Fleet Manager šalje odredište dronu, a stupac **Portovi** pokazuje na kojim portovima treba slušati.
6. Na stranici **Mreže** odaberite **Prioritet modema (vanjski način)** kako bi promet išao preko modema kad Wi-Fi ispadne.

Potpuna uputa: [Let izvan vidnog dosega preko 4G-a](https://docs.uavmatrix.com/hr/guides/bvlos-4g/). Već imate vlastitu mrežu Tailscale ili ZeroTier? Umjesto toga pridružite dron i prijenosno računalo njoj i kao odredište upotrijebite VPN IP adresu prijenosnog računala. Vidi [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/).

> **Prije leta preko LTE-a postavite GCS failsafe**
>
> Mobilne veze znaju ispasti. Provjerite je li na kontroleru leta podešen GCS failsafe (`FS_GCS_ENABLE` na ArduPilotu, `NAV_DLL_ACT` na PX4). Gornja traka prikazuje **GCS failsafe je uključen** ili **GCS failsafe je isključen**.

## Sljedeći koraci

- [Dvije kamere, prebacivanje RC-om i dvostruki tok](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/)
- [Snimajte svaki let na dronu](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/)
- [RTK korekcije preko 4G-a s NTRIP-om](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/)
- [Uparivanje drona s Fleet Managerom](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/hr/get-started/quick-start/
