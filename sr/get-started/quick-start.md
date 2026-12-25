# Brzi start

> Povežite MAVLink kontroler leta sa UAVcast-Pro i dobijte telemetriju i video uživo u programu Mission Planner ili QGroundControl, prvo u lokalnoj mreži, a zatim preko 4G/LTE.

Ovaj vodič vodi dron sa instaliranim UAVcast-Pro do telemetrije i videa uživo u programu Mission Planner ili QGroundControl. Prvo radite u lokalnoj mreži, gde ima manje stvari koje mogu da pođu po zlu, pa tek onda prelazite na 4G/LTE. Lokalni deo traje oko 10 minuta.

## Pre početka

- UAVcast-Pro je instaliran i uređaj je ponovo pokrenut. Pogledajte [Instalacija](https://docs.uavmatrix.com/sr/get-started/installation/).
- Vaš licencni ključ. Pogledajte [Licenciranje i aktivacija](https://docs.uavmatrix.com/sr/get-started/license-activation/).
- Kontroler leta je povezan sa pratećim računarom preko USB-a ili TELEM porta i ima napajanje.
- Kamera je povezana (opciono).
- Laptop sa programom Mission Planner ili QGroundControl na **istoj mreži** kao dron. Zapišite IP adresu laptopa (`ipconfig` na Windows, `ip a` na Linux, **System Settings → Network** na macOS).

## 1. Aktivirajte licencu

> Za aktivaciju drona potrebna vam je licenca za UAVcast-Pro. Kupite je u UAVmatrix prodavnici.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

1. Otvorite `http://<drone-ip>` u pregledaču. Otvara se **Aplikacija**.
2. Nalepite ključ u polje **Unesite licencni ključ** i izaberite **Potvrdi**.

Bočna traka se otključava. Sada idite na **Korisnici**, izaberite **Dodaj korisnika** i napravite administratorski nalog, da veb-interfejs ne bude otvoren svakome na mreži.

## 2. Povežite kontroler leta

1. Idite na **Kontroler leta → Veza**.
2. Ispod **Tip veze** izaberite **USB** ili **UART / serijski**, u skladu sa ožičenjem.
3. Ostavite **Port** i **Brzina (baud)** na **Automatski**.
4. Ako u panelu statusa piše **Veza zaustavljena**, izaberite **Poveži**.
5. Sačekajte da stanje pređe na **Povezano**. **MAVLink podaci** se popune tipom letelice, režimom leta, GPS-om i baterijom, a gornja traka prikazuje **FC povezan**.

![Stranica Kontroler leta → Veza sa stanjem Povezano preko USB-a, proverom veze sa četiri uspešna koraka i MAVLink inspektorom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Kontroler leta → Veza sa radnom USB vezom.*

Zaglavili ste na **Čeka se uređaj**, **Traži se brzina (baud)** ili **Nema heartbeat-a**? Izaberite **Automatsko otkrivanje** i pročitajte panel **Provera veze**: on navodi prvu stvar koja nije u redu. Više u [Kontroler leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/).

## 3. Pošaljite telemetriju i video na laptop

1. Idite na **Zemaljske stanice**. Već postoji jedna prazna kartica odredišta.
2. Unesite **Naziv**, na primer `Laptop`.
3. U polju **Odredišna IP adresa ili host** unesite IPv4 adresu laptopa, na primer `192.168.1.20`, i pritisnite Enter. Zelena potvrda znači da je sačuvano.
4. Ostavite **Port telemetrije** na `14550` i **Video port** na `5600`.
5. Uključite opciju **Uključi telemetriju**.
6. Uključite opciju **Uključi video** ako imate kameru.

Polja se čuvaju čim izađete iz njih. Nema dugmeta **Sačuvaj**.

## 4. Pokrenite kameru

Preskočite ovaj korak ako nemate kameru.

1. Idite na **Kamera → Podešavanja kamere**.
2. Postavite **Uključiti kameru?** na **Da**.
3. Kliknite slot **CAM 1** i izaberite kameru, na primer *Raspberry Pi Camera - imx708 (CSI)* ili vašu USB web kameru.
4. U delu **Podešavanja kamere** izaberite **Rezolucija**. Počnite sa `1280x720` ili najbližom veličinom koju kamera nudi.
5. Ostavite **Izaberite FPS** na **Auto**, a **Protok** na `0` (auto).
6. U delu **Podešavanja strima** štiklirajte **Uključiti pregled uživo?** i izaberite **Pokreni**. **Pregled uživo** prikazuje sliku.

## 5. Otvorite zemaljsku stanicu

**QGroundControl**

QGroundControl po podrazumevanom podešavanju sluša UDP 14550, pa se dron sam pojavi za nekoliko sekundi.

Za video: kliknite na ikonu **Q** → **Application Settings** → **Video** (u starijim verzijama, odeljak **Video** unutar **General**). Postavite **Source** na **UDP h.264 Video Stream** i ostavite podrazumevani UDP port `5600`. Video se prikazuje na ekranu leta (Fly view).

**Mission Planner**

U gornjem desnom uglu izaberite **UDP**, kliknite **Connect** i prihvatite port `14550`.

![Mission Planner, prikaz Flight Data povezan preko UDP-a: u gornjem desnom okviru veze vide se UDP, veza UDP14550-1-QUADRO i dugme DISCONNECT; HUD prikazuje DISARMED, Unhealthy AHRS i GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner povezan preko UDP 14550: okvir za vezu (gore desno) prikazuje vezu i dugme DISCONNECT. Ovo je probna postavka bez GPS-a, pa HUD prikazuje Unhealthy AHRS i GPS: No Fix.*

Za video: desnim klikom na HUD izaberite **Video** → **Set GStreamer Source** i nalepite:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Potpuna uputstva sa slikama i rešenjima: [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/android/), a GStreamer na [Windows](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/) ili [macOS](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/).

> **Zaštitni zid**
>
> Windows blokira dolazni UDP, osim ako program nije tražio izuzetak. Ako telemetrija ili video ne stižu, dozvolite programu Mission Planner ili QGroundControl da prolazi kroz zaštitni zid za **privatne i javne** mreže, ili otvorite UDP 14550 i 5600.

Sada imate telemetriju i video u lokalnoj mreži. Red **Zemaljska stanica** na kontrolnoj tabli glasi *Šalje · … paketa/s*.

## 6. Letite preko 4G/LTE

Preko mobilne mreže dron nema adresu do koje laptop može da dođe, pa se oba uređaja priključuju na isti VPN. Fleet Manager VPN je uključen u vašu licencu.

1. Priključite modem. Na stranici **Modem** postavite **Vrsta modema** na **HiLink** ili **Tradicionalni (PPP)**. Ostavite **Naziv pristupne tačke (APN, neobavezno)** prazno: UAVcast-Pro sam pronalazi APN. Pogledajte [Mobilni modem](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/).
2. Prijavite se u [Fleet Manager](https://fleet-manager.uavmatrix.com/), otvorite **Mreža** i izaberite **Uključi VPN mrežu** ako još nije uključeno.
3. Uparite dron: u programu UAVcast-Pro idite na **Upravljanje → Upravljanje flotom → Povezivanje sa Fleet Manager-om**, zatim u aplikaciji Fleet Manager pod **Flota → Upari uređaj** unesite kod. Ostavite **Uključi VPN za ovaj dron** označeno.
4. Stavite laptop na VPN: instalirajte Tailscale i pokrenite **Komanda za povezivanje GCS-a** sa stranice **Mreža** u aplikaciji Fleet Manager, zatim laptop označite kao **Zemaljska kontrolna stanica (GCS)**.
5. Na **Mreža → Dodele strimova** dodajte vezu od drona do laptopa. Fleet Manager šalje odredište dronu, a kolona **Portovi** pokazuje na kojim portovima da slušate.
6. Na stranici **Mreže** izaberite **Prioritet modema (režim na otvorenom)** da saobraćaj ide preko modema kada Wi-Fi otkaže.

Potpuno uputstvo: [Letenje van vidnog polja preko 4G-a](https://docs.uavmatrix.com/sr/guides/bvlos-4g/). Već koristite sopstvenu Tailscale ili ZeroTier mrežu? Umesto toga priključite dron i laptop na nju i za odredište koristite VPN IP adresu laptopa. Pogledajte [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/).

> **Postavite GCS failsafe pre leta preko LTE-a**
>
> Mobilne veze prekidaju. Proverite da kontroler leta ima podešen GCS failsafe (`FS_GCS_ENABLE` na ArduPilot-u, `NAV_DLL_ACT` na PX4). Gornja traka prikazuje **GCS failsafe je uključen** ili **GCS failsafe je isključen**.

## Sledeći koraci

- [Dve kamere, RC prebacivanje i dvostruki prenos](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/)
- [Snimajte svaki let na dronu](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/)
- [RTK korekcije preko 4G-a sa NTRIP-om](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/)
- [Uparivanje drona sa aplikacijom Fleet Manager](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/sr/get-started/quick-start/
