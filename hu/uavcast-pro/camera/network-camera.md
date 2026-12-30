# Hálózati (IP) kamerák

> Adjon hozzá RTSP-s IP-kamerát vagy gimbalt, például SIYI, ViewPro, Hikvision, Dahua vagy Axis típust, az UAVcast-Pro szoftverhez, és küldje a H.264 vagy H.265 videót a földi állomásokra átkódolás nélkül.

A hálózati kamera olyan IP-kamera vagy gimbal, amely RTSP-vel, Etherneten keresztül küldi a videót: SIYI és ViewPro gimbalok, hőkamerák, valamint Hikvision, Dahua, Axis és más gyártók biztonsági kamerái. Az UAVcast-Pro ezt a videót úgy kezeli és küldi tovább, mint bármelyik másik kamerát: a földi állomások listájára, a közvetlen kapcsolaton át, az élő előnézethez és a rögzítőhöz. Egyedül is működik, [RC-csatornás kameraváltással és kettős adatfolyammal](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/) együtt, és USB- vagy CSI-kamera mellett is.

A H.264 és H.265 videót a drón változtatás nélkül továbbítja. Nem dekódolja és nem kódolja újra, ezért alig növeli a késleltetést, és alig terheli a processzort.

A hálózati kamerákhoz az UAVcast-Pro v6.6.7-es vagy újabb verziója kell.

## A kamera csatlakoztatása

Csatlakoztassa a kamerát a drón Ethernet-portjához, vagy ahhoz a switchhez, amelyhez a drón is csatlakozik. A drónnak és a kamerának ugyanabba az IP-tartományba eső címe kell legyen. Ha a kamerának statikus IP-címe van, például a `192.168.144.25` címet használó SIYI gimbalnak, a drón Ethernet-portját ugyanebbe a tartományba kell állítani, például `192.168.144.20` címre.

A NetworkManagert használó kártyán (Raspberry Pi OS és a legtöbb más rendszeren) egyszer, SSH-n keresztül állítsa be:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Az első parancs listázza a kapcsolatok neveit. A másik két parancsban az `eth0` vagy `end0` interfészhez tartozó nevet használja.

> **Csak a kamerához használt Ethernet-port esetén**
>
> Ezek a parancsok fix címet adnak az Ethernet-portnak, átjáró nélkül. Ha ezen a porton keresztül éri el most a drónt vagy az internetet, ez a kapcsolat megszakad. Ha az internethez 4G-modemet vagy Wi-Fi-t használ, semmi más nem változik.

Ellenőrizze a `ping 192.168.144.25` paranccsal, hogy a drón eléri-e a kamerát.

## Kamera hozzáadása

1. Nyissa meg a **Kamera → Kamerabeállítások** oldalt.
2. Kattintson a **CAM 1** helyre, vagy a második kamerához a **Kamera hozzáadása** gombra, és válassza a **Hálózati kamera (RTSP)…** lehetőséget.
3. A **Kameramodell** mezőben válassza ki a kamerát. Ez kitölti a **Kamera címe** mezőt. IP-kamera esetén cserélje le a `CAMERA-IP` részt a kamera IP-címére. Ha a kamerája nincs a listában, írja be az RTSP-címet a kézikönyvéből.
4. Ha a kamera bejelentkezést kér, írja be a **Felhasználónév** és a **Jelszó** mezőt.
5. Kattintson a **Kapcsolat tesztelése** gombra. Néhány másodperc múlva megjelenik az **A kamera válaszol** üzenet a formátummal, a mérettel és a képkockasebességgel, vagy az, hogy mi a hiba és mit érdemes ellenőrizni.
6. Kattintson a **Kamera hozzáadása** gombra.

![Hálózati kamera párbeszédablak a kamera címével, a felhasználónévvel, a mentett jelszóval és a sikeres kapcsolatteszttel: H.264, 1280×720 és 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*A sikeres teszt megmutatja, mit küld a kamera. Ennek a kamerának a H.264 videóját a drón változtatás nélkül továbbítja.*

A folyam magától indul. Minden hálózati kamerának saját sora van a kamera-helyek alatt: a címmel, az állapottal és azzal, amit küld. A **Szerkesztés** gomb újra megnyitja a beállításokat.

![Két hálózati kamera, Gimbal kamera és Hőkamera, mindkettő Élő állapotban, címmel, formátummal, mérettel és képkockasebességgel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Két hálózati kamera kettős adatfolyamban. A zöld pont és az Élő felirat azt jelenti, hogy a kamera küld.*

### Kameracímek

A **Kameramodell** ismeri ezeket a címeket. Sok kamerának van teljes méretű fő adatfolyama és egy kisebb alsó adatfolyama. 4G-n az alsó adatfolyam gyakran a jobb választás.

| Kamera | Cím |
| --- | --- |
| SIYI A8 mini, ZR10 és más típusok | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (hőkamera), `/video2` (nappali kamera) |
| ViewPro (T sorozat) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (alsó adatfolyam: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (alsó adatfolyam: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (alsó adatfolyam: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Ezek a gyártók alapértelmezett címei. A megváltoztatott beállításokkal vagy más firmware-rel rendelkező kamera más címet használhat: ezt a kamera kézikönyve vagy a beállítások oldala tartalmazza.

## Továbbítás változtatás nélkül vagy újrakódolás

A **Videó** alatt válassza ki, mit tegyen a drón a kamera videójával:

| Választás | Mi történik | Mikor használja |
| --- | --- | --- |
| **Továbbítás változtatás nélkül** (alapértelmezett) | A videó pontosan úgy jut el a földi állomásokra, ahogy a kamera küldi. A legkisebb a késleltetés, és alig terheli a processzort. | Szinte mindig. A méretet, a képkockasebességet és a bitrátát magában a kamerában állítsa be. |
| **Újrakódolás a drónon** | A drón dekódolja a videót, és H.264-re kódolja újra a **Felbontás**, a **Képkockasebesség** és a **Bitráta** beállításokkal, amelyeket a Kamera oldalon választott. A képet tükrözheti vagy elforgathatja. Processzort használ, és kis késleltetést ad. | A kamera bitrátája túl magas a kapcsolatához, és a kamerában nem tudja csökkenteni, vagy a földi állomás nem játssza le a H.265-öt. |

Amíg a kamera képe változtatás nélkül megy tovább, a Kamera oldalon el vannak rejtve a **Felbontás**, **Képkockasebesség** és **Bitráta** beállítások, valamint a tükrözés és a forgatás beállításai, mert a drón nem módosítja a képet. Ezek a(z) **Újrakódolás a drónon** kiválasztása után jelennek meg újra.

A drón két esetben mindig újrakódolja a videót:

- A kamera MJPEG-et küld. Ilyenkor a drón H.264-re kódolja. Ha a kamera tud H.264-et vagy H.265-öt küldeni, válassza ezt a kamerában, hogy spóroljon a processzorral.
- Két kamera [RC-csatornás kameraváltással](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/). A kameraváltáshoz egy közös képre van szükség. Kettős adatfolyamban a drón minden kamerát változtatás nélkül továbbít.

### H.265-ös kamerák

A drón a H.265-öt H.265-ként továbbítja, ezért a vevőnek ezt várnia kell:

- **MavCraft GCS**: H.264-et és H.265-öt is lejátszik ugyanazon a porton. Nincs teendő.
- **QGroundControl**: állítsa a **Source** mezőt **UDP h.265 Video Stream** értékre a **UDP h.264 Video Stream** helyett. Lásd: [QGroundControl](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: kattintson jobb gombbal a HUD-ra, válassza a **Video → Set GStreamer Source** lehetőséget, és írja be ezt a pipeline-t. Lásd: [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Egyes böngészők nem tudják lejátszani a H.265-öt. Ilyenkor az élő előnézet fekete marad, és a Kamera oldal ezt jelzi. A földi állomások ettől még megkapják a videót. A H.265-ös kamera felvételei H.265-fájlok: ha a böngészője nem nyitja meg őket, játssza le a VLC-ben.

## További beállítások

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Név** | Üres | Szabad szöveg | A kamera-helyen és az előnézetben jelenik meg, például *Gimbal kamera* néven. |
| **Kapcsolat** | **Automatikus (UDP, majd TCP)** | Automatikus, **UDP (legkisebb késleltetés)**, **TCP (nincs elveszett csomag)** | Ahogyan a drón megkapja a videót a kamerától. Válassza a TCP-t, ha a kép szakad a kamera és a drón között. |
| **Puffer** | **Nincs (legkisebb késleltetés)** | Nincs, 100 ms, 300 ms, 1000 ms | Kisimítja az akadozó kamerát. Ennyivel nő a késleltetés. |

## Ha a kamera nem válaszol

A drón vár a hálózati kamerára, nem áll le. Induláskor azonnal elindítja az adatfolyamot, amint a kamera válaszol, és ha a kamera repülés közben leáll a küldéssel, magától újracsatlakozik. Kettős adatfolyamban és RC-csatornás kameraváltásnál a másik kamera közben tovább küld. A kamera sora mutatja az okot:

| Üzenet | Mit ellenőrizzen |
| --- | --- |
| **Nincs válasz innen:** a kamera címe | A kábelt, a kamera tápellátását, és hogy a drónnak ugyanabba a tartományba eső címe van-e, mint a kamerának. Lásd: [A kamera csatlakoztatása](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **A kamera elutasította a bejelentkezést** | A felhasználónevet és a jelszót. |
| **A kamera válaszol, de ezen a címen nincs videó** | Az IP-cím utáni címrészt. Ez kameramodellenként más. |
| **A kamera válaszolt, de nem érkezett videó időben** | Próbálja újra. Ha ismétlődik, állítsa a **Kapcsolat** mezőt TCP-re. |
| **A kamera olyan videóformátumot küld, amely nem használható** | Állítsa a kamerát H.264-re vagy H.265-re a saját beállításaiban. |
| **A kamera leállt a küldéssel** | A kábelt és a kamera tápellátását. |

## Jelszó

A kamera jelszavát csak a drón tárolja. Soha nem küldi vissza a böngészőnek, és soha nem kerül a naplókba, ezért utólag nem olvasható ki a webes felületen. A módosításhoz nyissa meg a **Szerkesztés** gombot, és írja be az újat. Az üres mező megtartja a mentett jelszót, az **Eltávolítás** gomb pedig törli.

## Korlátok

- A hálózati kamera hangját nem továbbítja a rendszer. Hanghoz csatlakoztasson mikrofont a drónhoz: lásd [Hang](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/).
- A kamerákat nem keresi meg automatikusan a rendszer. Ön adja meg a címet, vagy kiválasztja a kameramodellt.
- Csak RTSP-kamerák. Egyéb adatfolyamot küldő kamerához használja az [egyéni pipeline-t](https://docs.uavmatrix.com/hu/uavcast-pro/camera/custom-pipeline/).

## Kapcsolódó oldalak

- [Kamerabeállítások](https://docs.uavmatrix.com/hu/uavcast-pro/camera/)
- [Két kamera: RC-csatornás kameraváltás és kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/)
- [Felvételek és repülés-visszanézés](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/)
- [Hibaelhárítás: nincs videó a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/
