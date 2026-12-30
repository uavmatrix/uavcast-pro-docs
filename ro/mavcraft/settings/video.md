# Video

> Configurați video-ul dronei în MavCraft GCS: găsiți o cameră sau scrieți o adresă RTSP, UDP sau MJPEG, puneți HUD-ul peste video, alegeți decodorul și înregistrați pe disc.

Fila **Video** din marginea din dreapta stabilește de unde vine video-ul și cum se afișează și se înregistrează. Ca să trimiteți video-ul mai departe spre spectatori, vezi [Transmisia live](https://docs.uavmatrix.com/ro/mavcraft/settings/go-live/) și [Ieșirea HUD](https://docs.uavmatrix.com/ro/mavcraft/settings/hud-output/).

## Sursa

![Secțiunea Sursa: un câmp pentru adresă cu udp://0.0.0.0:5600, butoanele Arată și Oprește și Stare: Video oprit](https://docs.uavmatrix.com/ro/img/mavcraft/settings/video-source.webp)

Scrieți sau lipiți adresa fluxului și faceți clic pe **Arată**. **Stare** vă spune ce se întâmplă.

Dacă nu știți adresa, folosiți **Găsește surse video** din secțiunea următoare.

```text
udp://0.0.0.0:5600                        H.264 sau H.265 peste RTP, trimis pe portul 5600 de pe acest calculator
udp://239.255.0.1:5600                    la fel, dintr-un grup multicast
rtsp://192.168.1.20:8554/main             o cameră sau un server RTSP
rtsp://user:password@192.168.1.20/stream  o cameră RTSP cu autentificare
http://192.168.1.20:8080/video            MJPEG într-o pagină web
```

O dronă cu UAVcast-Pro pe o [legătură directă](https://docs.uavmatrix.com/ro/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) nu are nevoie de nicio adresă. Video-ul ei pornește singur.

## Surse

![Secțiunea Surse: Încă nu s-a găsit niciun video, un buton Găsește surse video, un buton Dispozitive de captură USB și Pornește video automat activat](https://docs.uavmatrix.com/ro/img/mavcraft/settings/video-sources.webp)

- **Găsește surse video** caută fluxuri în rețea și le listează. Faceți clic pe unul ca să-l afișați sau ca să-l adăugați ca alt flux.
- **Dispozitive de captură USB** listează camerele web și stick-urile de captură HDMI de pe acest calculator, de exemplu un receptor pentru ochelari analogici sau digitali.
- **Pornește video automat** afișează primul flux pe care îl găsește: pe UDP 5600 până la 5602, prin RTSP pe vehicul sau anunțat de camera vehiculului.

## Afișare

![Secțiunea Afișare: Suprapunere HUD Complet, Urmărește vehiculul activ pornit, Cele mai multe fluxuri simultan 6, Vedere principală Hartă, Raport de aspect Auto și volumul sunetului video](https://docs.uavmatrix.com/ro/img/mavcraft/settings/video-display.webp)

- **Suprapunere HUD:** instrumentele peste video. Alegeți **Complet**, **Minimal** sau **Oprit**.
- **Urmărește vehiculul activ:** când treceți la alt vehicul, video-ul trece la camera lui.
- **Cele mai multe fluxuri simultan:** câte carduri video pot rula împreună. Scădeți-l pe un calculator lent.
- **Vedere principală:** dacă harta sau video-ul umple fereastra. Faceți dublu clic pe cel mic ca să le inversați.
- **Raport de aspect:** lăsați-l pe **Auto**, dacă imaginea nu pare întinsă.
- **Volumul sunetului video:** porniți sunetul unui video cu butonul cu difuzor de pe acel video.

## Decodare

![Secțiunea Decodare: Decodor video Automat și Mod latență mică pornit](https://docs.uavmatrix.com/ro/img/mavcraft/settings/video-decoding.webp)

- **Decodor video:** **Automat** folosește placa grafică atunci când poate, iar în rest, software. Alegeți alt decodor doar dacă imaginea este stricată sau îngheață.
- **Mod latență mică:** sare peste cadrele întârziate pentru cea mai scurtă întârziere. Opriți-l pentru o imagine mai fluidă, cu puțină întârziere în plus, de exemplu când doar urmăriți sau înregistrați.

## Stocare locală video

![Secțiunea Stocare locală video: Format fișier înregistrare MP4, Șterge automat înregistrările salvate oprit și Spațiu maxim folosit 20 GB](https://docs.uavmatrix.com/ro/img/mavcraft/settings/video-storage.webp)

- **Format fișier înregistrare:** MP4 se redă peste tot și poate fi redat împreună cu jurnalele de zbor. MKV păstrează ce s-a înregistrat dacă aplicația sau calculatorul se oprește pe parcurs. Fluxurile H.265 se salvează mereu ca MKV.
- **Șterge automat înregistrările salvate:** când este pornit, o înregistrare nouă șterge cele mai vechi, odată ce dosarul depășește **Spațiu maxim folosit**.

Porniți o înregistrare din meniul cu clic dreapta al video-ului.

Video-ul este oprit până îl porniți. [Demo-ul](https://docs.uavmatrix.com/ro/mavcraft/connections/#demo) arată o cameră simulată.

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/video/
