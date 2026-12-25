# Mission Planner

> Povežite Mission Planner sa UAVcast-Pro dronom: MAVLink preko UDP 14550, video uživo H.264 u HUD-u uz tačan GStreamer izvor, Windows zaštitni zid, druga kamera i česte greške.

Mission Planner prima telemetriju iz UAVcast-Pro preko UDP porta 14550, a video uživo prikazuje u svom HUD-u preko GStreamer izvora na portu 5600. Telemetrija zahteva jedan klik, a video zahteva pipeline nalepljen jednom, koji Mission Planner pamti.

## Pre početka

- Na dronu odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom ovog računara (VPN adresa preko 4G-a), uz **Uključi telemetriju**, a za video i **Uključi video**.
- Kamera je pokrenuta na **Kamera → Podešavanja kamere**.
- Aktuelna verzija Mission Planner-a na Windows-u. IP adresu ovog računara pronađite sa `ipconfig` u Command Prompt-u.

## Povezivanje telemetrije

1. U gornjem desnom uglu Mission Planner-a izaberite **UDP** u padajućem meniju za vezu. Brzina prenosa se ignoriše.
2. Izaberite **Connect**.
3. Kada zatraži port za slušanje, ostavite `14550` (ili **Port telemetrije** koji ste podesili na dronu) i izaberite **OK**.
4. Mission Planner preuzima parametre, a dron se pojavi na mapi.

![Mission Planner, prikaz Flight Data povezan preko UDP-a: kutija za vezu u gornjem desnom uglu pokazuje UDP, vezu UDP14550-1-QUADRO i dugme DISCONNECT; HUD prikazuje DISARMED, Unhealthy AHRS i GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Povezano. U kutiji u gornjem desnom uglu piše UDP i veza UDP14550-1-QUADRO, a dugme sada glasi DISCONNECT. Ovo je probno podešavanje bez GPS-a, zato HUD prikazuje DISARMED, Unhealthy AHRS i GPS: No Fix.*

## Prikaz videa u HUD-u

1. Desnim klikom kliknite na HUD (veštački horizont) i izaberite **Video → Set GStreamer Source**.

2. Nalepite ovaj pipeline i izaberite **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video zameni pozadinu HUD-a za nekoliko sekundi. Podaci o letu ostaju iznad njega.

*Ilustracija Mission Planner-a: meni desnim klikom na HUD sa istaknutom stavkom Video i podstavkom Set GStreamer Source.*

*Ilustracija Mission Planner, pojednostavljeno. (1) Desni klik na HUD, (2) Video, (3) Set GStreamer Source, pa nalepite pipeline.*

Mission Planner za HUD koristi sopstvenu kopiju GStreamer-a, pa vam za ovo nije potrebna posebna instalacija sa [GStreamer na Windows-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/). Ako Mission Planner ponudi da preuzme GStreamer, prihvatite.

Kraj pipeline-a ostavite tačno kao što je prikazan: Mission Planner-u treba `video/x-raw,format=BGRA ! appsink name=outsink` da bi iscrtao sliku. Menjajte samo port.

### Manje kašnjenje

`rtpjitterbuffer` glatko obrađuje pakete koji stignu kasno, uz cenu od oko 200 ms kašnjenja. Na dobroj vezi ga možete smanjiti:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Na slaboj 4G vezi zadržite podrazumevani jitter buffer; slika se manje lomi.

## Dozvolite Mission Planner-u kroz Windows zaštitni zid

Windows pita prvi put kada Mission Planner sluša na mreži. Dozvolite ga na **Private** i **Public** mrežama. ZeroTier ili Tailscale adapter se često klasifikuje kao **Public**, pa ako štiklirate samo Private, blokirate VPN.

Ako ste odbili upit, otvorite portove u PowerShell-u kao administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Druga kamera (dvostruki prenos)

Uz [dvostruki prenos](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/) uključen, kamera 2 ide na **Video port (kamera 2)**, podrazumevano `5601`. HUD u Mission Planner-u prikazuje jedan izvor. Ili prebacite izvor HUD-a na port 5601 kada vam treba kamera 2, ili gledajte kameru 2 u zasebnom GStreamer prozoru: pogledajte [GStreamer na Windows-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/).

Mission Planner ignoriše zvuk (Video port + 2). Pustite ga preko GStreamer-a.

## Česti problemi

| Simptom | Uzrok i rešenje |
| --- | --- |
| Povezuje se preko Wi-Fi-ja, a preko 4G-a ništa | Odredište koristi LAN IP adresu. Upotrebite VPN IP adresu ovog računara. |
| *No heartbeat packets received* | Dron ne šalje na ovaj računar: pogrešna IP adresa, **Uključi telemetriju** isključeno ili zaštitni zid blokira UDP 14550. |
| Telemetrija radi, HUD ostaje crn | **Uključi video** je isključeno za ovo odredište, kamera ne radi ili je UDP 5600 blokiran. Testirajte sa [GStreamer na Windows-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video se zamrzava ili se slika razliva u sivo | Gubitak paketa. Smanjite protok na dronu i postavite **Brzina oporavka prenosa** na 15–30 kadrova. |
| Video stane kada se otvori drugi program | Samo jedan program može da sluša UDP port. Zatvorite GStreamer prozor ili QGroundControl koji takođe koristi 5600. |

Još provera: [Nema videa u QGroundControl-u ili Mission Planner-u](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/) i [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/
