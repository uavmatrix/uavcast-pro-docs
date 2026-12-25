# Mission Planner

> Spojite Mission Planner na UAVcast-Pro dron: MAVLink preko UDP 14550, video uživo u HUD-u uz točan GStreamer izvor, Windows vatrozid, druga kamera i česte greške.

Mission Planner prima telemetriju UAVcast-Pro drona preko UDP porta 14550 i prikazuje video uživo u HUD-u preko GStreamer izvora na portu 5600. Telemetrija treba jedan klik; video treba cjevovod zalijepljen jednom, koji Mission Planner pamti.

## Prije početka

- Na dronu odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom ovog PC-a (VPN adresa preko 4G-a), uključeno **Omogući telemetriju**, a za video i **Omogući video**.
- Kamera je uključena za stream na **Kamera → Postavke kamere**.
- Aktualni Mission Planner na Windowsu. IP adresu ovog PC-a pronađite naredbom `ipconfig` u naredbenom retku.

## Spajanje telemetrije

1. U gornjem desnom kutu Mission Plannera odaberite **UDP** u padajućem izborniku za spajanje. Brzina prijenosa (baud) se ignorira.
2. Odaberite **Connect**.
3. Kad vas pita za port za slušanje, zadržite `14550` (ili **Port za telemetriju** koji ste postavili na dronu) i odaberite **OK**.
4. Mission Planner preuzima parametre, a dron se pojavi na karti.

![Mission Planner, prikaz Flight Data spojen preko UDP-a: u gornjem desnom okviru stoje UDP i veza UDP14550-1-QUADRO, a gumb glasi DISCONNECT. HUD prikazuje DISARMED, Unhealthy AHRS i GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Spojeno. U gornjem desnom okviru stoje UDP i veza UDP14550-1-QUADRO, a gumb sada glasi DISCONNECT. Ovo je klupna postava bez GPS-a, pa HUD prikazuje DISARMED, Unhealthy AHRS i GPS: No Fix.*

## Prikaz videa u HUD-u

1. Desnom tipkom miša kliknite HUD (umjetni horizont) i odaberite **Video → Set GStreamer Source**.

2. Zalijepite ovaj cjevovod i odaberite **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video zamijeni pozadinu HUD-a unutar nekoliko sekundi. Podaci o letu ostaju iznad njega.

*Ilustracija programa Mission Planner: izbornik desnim klikom na HUD-u s istaknutim Video i stavkom podizbornika Set GStreamer Source.*

*Ilustracija Mission Planner, pojednostavljeno. (1) Desni klik na HUD, (2) Video, (3) Set GStreamer Source, zatim zalijepite cjevovod.*

Mission Planner za HUD koristi vlastitu kopiju GStreamera, pa vam za ovo ne treba zasebna instalacija iz [GStreamera na Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/). Ako Mission Planner ponudi preuzimanje GStreamera, dopustite mu.

Držite kraj cjevovoda točno kako je prikazan: Mission Planner treba `video/x-raw,format=BGRA ! appsink name=outsink` da nacrta sliku. Mijenjajte samo port.

### Niža latencija

`rtpjitterbuffer` glatko obrađuje pakete koji kasne, uz cijenu od oko 200 ms kašnjenja. Na dobroj vezi možete ga smanjiti:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Na slaboj 4G vezi zadržite zadani jitter buffer; slika se manje raspada.

## Dopuštanje programa Mission Planner kroz Windows vatrozid

Windows pita prvi put kad Mission Planner sluša na mreži. Dopustite ga za **Private** i **Public** mreže. ZeroTier ili Tailscale adapter često je označen kao **Public**, pa ako označite samo Private, blokirate VPN.

Ako ste odbili upit, otvorite portove u administratorskom PowerShellu:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Druga kamera (dvostruki stream)

Uz uključen [dvostruki stream](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/), kamera 2 ide na **Video port (kamera 2)**, zadano `5601`. HUD programa Mission Planner prikazuje jedan izvor. Ili prebacite izvor HUD-a na port 5601 kad vam treba kamera 2, ili gledajte kameru 2 u zasebnom GStreamer prozoru: pogledajte [GStreamer na Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/).

Zvuk (Video port + 2) Mission Planner ignorira. Reproducirajte ga pomoću GStreamera.

## Česti problemi

| Simptom | Uzrok i rješenje |
| --- | --- |
| Spaja se na Wi-Fi-ju, a preko 4G-a ništa | Odredište koristi LAN IP. Upišite VPN IP ovog PC-a. |
| *No heartbeat packets received* | Dron ne šalje na ovaj PC: pogrešna IP adresa, **Omogući telemetriju** isključeno ili vatrozid blokira UDP 14550. |
| Telemetrija radi, HUD ostaje crn | **Omogući video** je isključeno za ovo odredište, kamera nije pokrenuta ili je UDP 5600 blokiran. Testirajte s [GStreamerom na Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video se smrzava ili se razlijeva u sivo | Gubitak paketa. Smanjite bitrate na dronu i postavite **Brzina oporavka toka** na 15–30 sličica. |
| Video prestane kad se otvori drugi program | Samo jedan program može slušati na UDP portu. Zatvorite GStreamer prozor ili QGroundControl koji također koristi 5600. |

Više provjera: [Nema videa u programu QGroundControl ili Mission Planner](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/) i [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/
