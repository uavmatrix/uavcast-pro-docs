# GStreamer Linux-on

> GStreamer telepítése Ubuntun, Debianon vagy Fedorán, és az UAVcast-Pro H.264 videó és Opus hang lejátszása a gst-launch-1.0 paranccsal, a második kamerával, az alacsony késleltetéssel és az ufw-val együtt.

A GStreamer egyetlen paranccsal ablakban játssza le az UAVcast-Pro videó-adatfolyamát. Használja a videóútvonal teszteléséhez, egy második kamera megnézéséhez vagy a hang meghallgatásához. Bármilyen asztali Linuxon működik, beleértve a földi állomásként használt Raspberry Pi-t is.

## Mielőtt elkezdi

A drónon adjon hozzá célt a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon ennek a számítógépnek az IP-címével (`ip -4 addr`; 4G-n a VPN-címet használja), és kapcsolja be a **Videó engedélyezése** beállítást.

## GStreamer telepítése

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

A `gstreamer1.0-libav` csomag biztosítja a H.264-dekódert (`avdec_h264`). Nélküle az alábbi parancs meghiúsul.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

A Fedora saját tárolói szabadalmi okokból a H.264-támogatás nagy részét kihagyják, ezért az `avdec_h264` ettől még hiányozhat. Ha az alábbi ellenőrzés hibázik, engedélyezze az [RPM Fusion](https://rpmfusion.org/) tárolót, és kövesse a multimédiás útmutatóját a teljes kodektárak beszerzéséhez.

Ellenőrizze, hogy a H.264-dekóder elérhető:

```bash
gst-inspect-1.0 avdec_h264
```

A parancs kiírja az elem részleteit. A *No such element or plugin* üzenet azt jelenti, hogy a dekóder hiányzik.

## A videó lejátszása

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Egy ablak nyílik meg, amint megérkezik az első kulcskocka. A leállításhoz nyomja meg a **Ctrl+C** billentyűket.

> **Mit kell látnia**
>
> 1. A terminál kiírja: `Setting pipeline to PLAYING ...`, és várja a videót.
> 2. Amikor megérkeznek az első csomagok, a `-v` kapcsoló olyan sorokat ír ki, amelyekben szerepel a `caps = application/x-rtp`.
> 3. Megnyílik a videóablak a kameraképpel.
>
> Ha az 1. lépés után megáll, a videó nem jut el erre a számítógépre: lásd az alábbi hibatáblázatot.

- **2. kamera** a [kettős adatfolyamban](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/): indítsa újra a `port=5601` beállítással.
- **Kisebb késleltetés** jó kapcsolaton: cserélje le az `rtpjitterbuffer` részt erre: `rtpjitterbuffer latency=0`. 4G-n maradjon az alapértelmezésnél.

## A hang meghallgatása

Ha a **Hang küldése a földi állomásoknak** be van kapcsolva, a hang a Videóport + 2 porton érkezik:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ha a hang **Formátum** beállítása [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Tűzfal

A legtöbb asztali disztribúció nem blokkolja a bejövő UDP-forgalmat. Ha az `ufw` aktív:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Hibaelhárítás

| Üzenet vagy tünet | Megoldás |
| --- | --- |
| *no element "avdec_h264"* | Telepítse a `gstreamer1.0-libav` csomagot. |
| *no element "rtph264depay"* | Telepítse a `gstreamer1.0-plugins-good` csomagot. |
| Fut, de nincs ablak | Nem érkezik semmi. Ellenőrizze a drónon a cél IP-címét, a **Videó engedélyezése** beállítást és a tűzfalat. A `sudo tcpdump -ni any udp port 5600` parancs megmutatja, eljutnak-e a csomagok a számítógépig. |
| Kötési hiba indításkor | Egy másik program (QGroundControl, egy másik GStreamer) figyeli a portot. Zárja be. |
| Ablak nyílik, a kép szürkén szétkenődik | Csomagvesztés. Csökkentse a bitrátát a drónon, és állítsa az **Adatfolyam-helyreállítási sebesség** értékét 15–30 képkockára. |

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/
