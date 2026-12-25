# Două camere: comutare pe canal RC și flux dublu

> Conectați două camere la UAVcast-Pro și comutați între ele din emițătorul RC sau transmiteți ambele simultan către QGroundControl sau Mission Planner, pe porturi UDP separate.

UAVcast-Pro lucrează cu două camere, de exemplu o cameră FPV orientată înainte și o cameră orientată în jos sau de gimbal. Le puteți folosi în două moduri:

- **Comutare**: un singur flux, iar camera care îl alimentează se alege din interfața web sau de pe un canal RC al emițătorului. Folosește lățimea de bandă și CPU-ul unui singur flux.
- **Flux dublu**: ambele camere transmit în același timp, fiecare pe propriul port UDP, fiecare cu propria rezoluție, FPS și rată de biți. Folosește de două ori lățimea de bandă și CPU-ul.

Combinații suportate: CSI + USB, două camere USB sau două camere CSI, pe plăci cu doi conectori de cameră (Raspberry Pi 5, plăcile de montaj pentru Compute Module).

## Adăugarea celei de-a doua camere

1. Mergeți la **Cameră → Setări cameră**. Asigurați-vă că **CAM 1** are o cameră.
2. Selectați **Adaugă cameră** lângă CAM 1 și alegeți a doua cameră. Ea apare în slotul **CAM 2**.
3. Faceți clic pe un slot ca să faceți activă camera respectivă (*Apasă pentru a trece la Camera 2*).

În modul de comutare, ambele camere folosesc rezoluția și rata de cadre ale Camerei 1 (*Se vor folosi rezoluția și FPS-ul de la Camera 1*). Dacă Camera 2 nu suportă dimensiunea respectivă, folosește rezoluția ei nativă și este scalată, cu excepția cazului în care activați **Potrivește rezoluția Camerei 1** pentru o cameră care o suportă.

## Comutarea camerelor din emițătorul RC

**Comutare pe canal RC** apare când sunt setate două camere și flux dublu este oprit.

1. Pe emițător, atribuiți un comutator cu două poziții unui canal liber, de exemplu canalul 7. Verificați în Mission Planner sau la **Harta de zbor → Radio** dacă acel canal se mișcă între aproximativ 1000 și 2000 µs.
2. Sub **Comutare pe canal RC**, activați **Activează comutarea camerei pe canal RC**.
3. Alegeți **Canal RC**.
4. Mutați comutatorul și urmăriți **PWM curent**. Sub 1500 selectează Camera 1, peste 1500 selectează Camera 2.

![Panoul camerei, cu CAM 1 ocupat și un slot gol Adaugă cameră pentru a doua cameră](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Sloturile camerei: CAM 1 în uz și Adaugă cameră pentru a doua cameră. Comutare pe canal RC apare după ce ambele sloturi sunt ocupate și flux dublu este oprit.*

Cât timp comutarea RC este pornită, un clic pe un slot de cameră nu face nimic: controlul este la emițător. Opriți comutarea RC ca să alegeți manual camerele.

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Activează comutarea camerei pe canal RC** | Oprit | Pornit, oprit |  |
| **Canal RC** | Canalul 7 | Canalele 1–18 | Citit din intrarea RC a controlerului de zbor. |
| Punct de comutare | 1500 µs | fix | PWM < 1500 = Camera 1, PWM > 1500 = Camera 2. |

## Transmiterea ambelor camere simultan (flux dublu)

1. Cu două camere setate, activați **Flux dublu** din pagina Cameră. Insigna arată **Ambele în direct**.
2. Sub **Setări pentru fiecare cameră**, setați rezoluția, FPS-ul și rata de biți pentru fiecare cameră.
3. În [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/), fiecare destinație are acum **Port video (Camera 2)**. Lăsați-l gol ca să folosiți Port video + 1 (`5601`) sau introduceți alt port. Dacă mai multe destinații sunt pe același calculator, distanțați porturile video cu 3 (`5600`, `5603` …), ca Camera 2 și sunetul să nu ajungă pe portul altei destinații.
4. Configurați pe stația de sol un al doilea receptor video pentru acel port.

Camera 1 merge la **Port video** al fiecărei stații de sol (implicit `5600`), iar Camera 2 la **Port video (Camera 2)** (implicit `5601`).

QGroundControl afișează un singur flux video pe rând. Ca să urmăriți Camera 2, rulați un al doilea receptor, de exemplu o a doua instanță QGroundControl pe portul 5601, Mission Planner cu o sursă GStreamer pe 5601 sau direct GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Urmăriți CPU-ul și legătura**
>
> Două fluxuri dublează încărcarea de codificare și lățimea de bandă. Urmăriți **Încărcarea sistemului** (*CPU-ul este aproape de limită. Reduce rezoluția sau rata de biți a unui flux ori oprește al doilea flux.*) și mențineți rata de biți combinată bine sub uplink-ul mobil. O împărțire obișnuită este 1280x720 la 1500 kbps pentru camera principală și 854x480 la 600 kbps pentru a doua.

Harta de zbor afișează o fereastră video pentru fiecare flux activ. Înregistrările pot include ambele camere: vezi **Înregistrează camera 2** din [Înregistrări](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/).

## Depanare

- **A doua cameră lipsește din listă**: două camere CSI au nevoie de o placă cu două porturi de cameră. Pe un Raspberry Pi, reporniți după instalarea UAVcast-Pro: programul de instalare mărește pool-ul de memorie pentru cameră (CMA), ca două camere să poată rula împreună.
- **Imaginea Camerei 2 este întinsă**: în modul de comutare, Camera 2 este scalată la rezoluția Camerei 1. Folosiți camere cu același raport de aspect sau activați **Potrivește rezoluția Camerei 1**.
- **Comutatorul nu face nimic**: verificați **PWM curent**. *Fără semnal* înseamnă că nu se primește intrarea RC pe acel canal de la controlerul de zbor.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/
