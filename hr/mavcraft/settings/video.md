# Video

> Postavite video drona u MavCraft GCS-u: pronađite kameru ili upišite RTSP, UDP ili MJPEG adresu, stavite HUD preko videa, odaberite dekoder i snimajte na disk.

Kartica **Video** na desnom rubu određuje odakle dolazi video te kako se prikazuje i snima. Za slanje videa gledateljima vidi [Idi uživo](https://docs.uavmatrix.com/hr/mavcraft/settings/go-live/) i [HUD izlaz](https://docs.uavmatrix.com/hr/mavcraft/settings/hud-output/).

## Izvor

![Odjeljak Izvor: polje za adresu s udp://0.0.0.0:5600, gumbi Prikaži i Zaustavi te Stanje: Video isključen](https://docs.uavmatrix.com/hr/img/mavcraft/settings/video-source.webp)

Upišite ili zalijepite adresu svog toka i kliknite **Prikaži**. **Stanje** vam govori što se događa.

Ako ne znate adresu, koristite **Pronađi izvore videa** u sljedećem odjeljku.

```text
udp://0.0.0.0:5600                        H.264 ili H.265 preko RTP-a, poslan na port 5600 na ovom računalu
udp://239.255.0.1:5600                    isto, iz multicast grupe
rtsp://192.168.1.20:8554/main             RTSP kamera ili poslužitelj
rtsp://user:password@192.168.1.20/stream  RTSP kamera s prijavom
http://192.168.1.20:8080/video            MJPEG na web stranici
```

Dron s UAVcast-Pro na [izravnoj vezi](https://docs.uavmatrix.com/hr/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) ne treba adresu. Njegov video se pokreće sam.

## Izvori

![Odjeljak Izvori: Još nema pronađenog videa, gumb Pronađi izvore videa, gumb USB uređaji za snimanje i uključeno Automatski pokreni video](https://docs.uavmatrix.com/hr/img/mavcraft/settings/video-sources.webp)

- **Pronađi izvore videa** traži tokove na mreži i navodi ih. Kliknite jedan da ga prikažete ili ga dodajte kao još jedan tok.
- **USB uređaji za snimanje** navodi web kamere i HDMI sticke za snimanje na ovom računalu, na primjer prijemnik analognih ili digitalnih naočala.
- **Automatski pokreni video** prikazuje prvi tok koji pronađe: na UDP-u 5600 do 5602, preko RTSP-a na vozilu ili onaj koji najavi kamera vozila.

## Prikaz

![Odjeljak Prikaz: HUD preklop Potpuno, Prati aktivno vozilo uključeno, Najviše tokova istovremeno 6, Glavni prikaz Karta, Omjer stranica Auto i glasnoća zvuka videa](https://docs.uavmatrix.com/hr/img/mavcraft/settings/video-display.webp)

- **HUD preklop:** instrumenti preko videa. Odaberite **Potpuno**, **Minimalno** ili **Isključeno**.
- **Prati aktivno vozilo:** kad prijeđete na drugo vozilo, video se prebacuje na njegovu kameru.
- **Najviše tokova istovremeno:** koliko video kartica može raditi zajedno. Smanjite na sporom računalu.
- **Glavni prikaz:** hoće li karta ili video ispuniti prozor. Dvaput kliknite mali da ih zamijenite.
- **Omjer stranica:** ostavite na **Auto** osim ako slika izgleda razvučeno.
- **Glasnoća zvuka videa:** uključite zvuk jednog videa gumbom zvučnika na tom videu.

## Dekodiranje

![Odjeljak Dekodiranje: Dekoder videa Automatski i uključen Način niske latencije](https://docs.uavmatrix.com/hr/img/mavcraft/settings/video-decoding.webp)

- **Dekoder videa:** **Automatski** koristi grafičku karticu kad može, a inače softver. Odaberite drugi samo ako je slika pokvarena ili se zamrzava.
- **Način niske latencije:** preskače kasne sličice za najkraće kašnjenje. Isključite ga za glatkiju sliku uz malo više kašnjenja, na primjer kad samo gledate ili snimate.

## Lokalna pohrana videa

![Odjeljak Lokalna pohrana videa: Format datoteke snimke MP4, Automatski briši spremljene snimke isključeno i Najveća zauzeta pohrana 20 GB](https://docs.uavmatrix.com/hr/img/mavcraft/settings/video-storage.webp)

- **Format datoteke snimke:** MP4 radi svuda i može se reproducirati uz zapise letova. MKV čuva ono što je snimljeno ako se aplikacija ili računalo zaustave usred snimanja. H.265 tokovi uvijek se spremaju kao MKV.
- **Automatski briši spremljene snimke:** kad je ovo uključeno, nova snimka briše najstarije kad je mapa veća od **Najveća zauzeta pohrana**.

Snimanje pokrenite iz izbornika videa desnim klikom.

Video je isključen dok ga ne pokrenete. [Demo](https://docs.uavmatrix.com/hr/mavcraft/connections/#demo) prikazuje simuliranu kameru.

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/video/
