# Video

> Podesite video drona u MavCraft GCS-u: pronađite kameru ili upišite RTSP, UDP ili MJPEG adresu, postavite HUD preko videa, izaberite dekoder i snimajte na disk.

Kartica **Video** na desnoj ivici određuje odakle dolazi video, kako se prikazuje i kako se snima. Da biste ga poslali gledaocima, pogledajte [Idi uživo](https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/) i [Izlaz HUD-a](https://docs.uavmatrix.com/sr/mavcraft/settings/hud-output/).

## Izvor

![Odeljak Izvor: polje za adresu sa udp://0.0.0.0:5600, dugmad Prikaži i Zaustavi, i Stanje: Video isključen](https://docs.uavmatrix.com/sr/img/mavcraft/settings/video-source.webp)

Upišite ili nalepite adresu svog strima i kliknite **Prikaži**. **Stanje** vam kaže šta se dešava.

Ako ne znate adresu, koristite **Pronađi izvore videa** u sledećem odeljku.

```text
udp://0.0.0.0:5600                        H.264 ili H.265 preko RTP-a, šalje se na port 5600 na ovom računaru
udp://239.255.0.1:5600                    isto, iz multicast grupe
rtsp://192.168.1.20:8554/main             RTSP kamera ili server
rtsp://user:password@192.168.1.20/stream  RTSP kamera sa prijavom
http://192.168.1.20:8080/video            MJPEG na veb-stranici
```

Dron sa UAVcast-Pro na [direktnoj vezi](https://docs.uavmatrix.com/sr/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) ne treba adresa. Njegov video kreće sam.

## Izvori

![Odeljak Izvori: još nema pronađenog videa, dugme Pronađi izvore videa, dugme USB uređaji za hvatanje i uključeno Pokreni video automatski](https://docs.uavmatrix.com/sr/img/mavcraft/settings/video-sources.webp)

- **Pronađi izvore videa** traži strimove na mreži i prikazuje ih u spisku. Kliknite jedan da ga prikažete ili ga dodajte kao još jedan strim.
- **USB uređaji za hvatanje** prikazuju web kamere i HDMI stikove za hvatanje na ovom računaru, na primer prijemnik za analogne ili digitalne naočare.
- **Pokreni video automatski** prikazuje prvi strim koji pronađe: na UDP-u 5600 do 5602, preko RTSP-a na vozilu ili onaj koji najavi kamera vozila.

## Prikaz

![Odeljak Prikaz: HUD preklop Potpuno, Prati aktivno vozilo uključeno, Najviše tokova istovremeno 6, Glavni prikaz Mapa, Odnos stranica Auto i jačina zvuka videa](https://docs.uavmatrix.com/sr/img/mavcraft/settings/video-display.webp)

- **HUD preklop:** instrumenti preko videa. Izaberite **Potpuno**, **Minimalno** ili **Isključeno**.
- **Prati aktivno vozilo:** kad pređete na drugo vozilo, video prelazi na njegovu kameru.
- **Najviše tokova istovremeno:** koliko video kartica može da radi zajedno. Smanjite na sporom računaru.
- **Glavni prikaz:** da li mapa ili video ispunjava prozor. Dvostruki klik na mali prikaz ih menja.
- **Odnos stranica:** ostavite na **Auto**, osim ako slika izgleda razvučeno.
- **Jačina zvuka videa:** uključite zvuk jednog videa dugmetom zvučnika na tom videu.

## Dekodiranje

![Odeljak Dekodiranje: Dekoder videa Automatski i Režim niskog kašnjenja uključen](https://docs.uavmatrix.com/sr/img/mavcraft/settings/video-decoding.webp)

- **Dekoder videa:** **Automatski** koristi grafičku karticu kad može, a inače softver. Izaberite drugi samo ako je slika pokvarena ili se zamrzava.
- **Režim niskog kašnjenja:** preskače kasne kadrove za najkraće kašnjenje. Isključite ga za glatkiju sliku sa malo više kašnjenja, na primer kad samo gledate ili snimate.

## Lokalno skladište videa

![Odeljak Lokalno skladište videa: format snimka MP4, automatsko brisanje sačuvanih snimaka isključeno i najveća upotreba skladišta 20 GB](https://docs.uavmatrix.com/sr/img/mavcraft/settings/video-storage.webp)

- **Format snimka:** MP4 radi svuda i može da se reprodukuje sa zapisima leta. MKV čuva ono što je snimljeno ako se aplikacija ili računar zaustave usred snimanja. H.265 strimovi se uvek čuvaju kao MKV.
- **Automatski briši sačuvane snimke:** kad je ovo uključeno, novi snimak briše najstarije kad fascikla postane veća od **Najveće upotrebe skladišta**.

Snimanje pokrenite iz desnog klik menija videa.

Video je isključen dok ga ne pokrenete. [Demo](https://docs.uavmatrix.com/sr/mavcraft/connections/#demo) prikazuje simuliranu kameru.

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/video/
