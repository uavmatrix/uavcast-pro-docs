# GStreamer macOS-en

> GStreamer telepítése Macen Homebrew-val vagy a hivatalos csomaggal, az UAVcast-Pro H.264 drónvideó és Opus hang lejátszása a gst-launch-1.0 paranccsal, valamint a macOS tűzfalának engedélyezése.

A GStreamer a Terminálból, ablakban játssza le az UAVcast-Pro videó-adatfolyamát. Használja a videóútvonal teszteléséhez, egy második kamera megnézéséhez a QGroundControl mellett, vagy a hang meghallgatásához. Működik Apple-szilíciumos és Intel-alapú Macen is.

## Mielőtt elkezdi

A drónon adjon hozzá célt a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon ennek a Macnek az IP-címével (**System Settings → Network**; 4G-n a VPN-címet használja), és kapcsolja be a **Videó engedélyezése** beállítást.

## GStreamer telepítése

**Homebrew**

```bash
brew install gstreamer
```

A Homebrew-csomag tartalmazza a base, good, bad, ugly és libav plugin-készleteket, így az `avdec_h264` megvan.

**Hivatalos csomag**

1. Töltse le a macOS-es **runtime** csomagot a [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) oldalról, és telepítse.

2. Adja hozzá a PATH-hoz a Terminálban:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Ellenőrizze a telepítést a `gst-launch-1.0 --version` paranccsal, a H.264-dekódert pedig a `gst-inspect-1.0 avdec_h264` paranccsal (kiírja az elem részleteit; a *No such element or plugin* azt jelenti, hogy hiányzik).

## A videó lejátszása

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Első alkalommal a macOS megkérdezi, hogy a `gst-launch-1.0` fogadhat-e bejövő hálózati kapcsolatokat. Válassza az **Allow** lehetőséget. Egy ablak nyílik meg, amint megérkezik az első kulcskocka; a leállításhoz nyomja meg a **Ctrl+C** billentyűket a Terminálban.

> **Mit kell látnia**
>
> 1. A terminál kiírja: `Setting pipeline to PLAYING ...`, és várja a videót.
> 2. Amikor megérkeznek az első csomagok, a `-v` kapcsoló olyan sorokat ír ki, amelyekben szerepel a `caps = application/x-rtp`.
> 3. Megnyílik a videóablak a kameraképpel.
>
> Ha az 1. lépés után megáll, a videó nem jut el erre a számítógépre: lásd az alábbi hibatáblázatot.

- **2. kamera** a [kettős adatfolyamban](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/): indítsa újra a `port=5601` beállítással.
- **Kisebb késleltetés** jó kapcsolaton: cserélje le az `rtpjitterbuffer` részt erre: `rtpjitterbuffer latency=0`.
- Ha nincs ablak, pedig érkeznek a csomagok, cserélje le az `autovideosink` részt `osxvideosink`-re.

## A hang meghallgatása

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ha a hang **Formátum** beállítása [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

A hanghoz a drón **Kamera** oldalán kapcsolja be a **Hang** és a **Hang küldése a földi állomásoknak** beállítást.

## Hibaelhárítás

| Üzenet vagy tünet | Megoldás |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: futtassa a `brew doctor` parancsot. Hivatalos csomag: adja hozzá a keretrendszer `bin` mappáját a PATH-hoz a fentiek szerint. |
| *no element "avdec_h264"* | Hiányzik a libav plugin. Telepítse újra a Homebrew-val, vagy telepítse a teljes hivatalos runtime-csomagot. |
| Fut, de nincs ablak | Nem érkezik semmi. Ellenőrizze a cél IP-címét, a **Videó engedélyezése** beállítást, és azt, hogy engedélyezte-e a bejövő kapcsolatokat (**System Settings → Network → Firewall → Options**). |
| Kötési hiba indításkor | A QGroundControl vagy egy másik GStreamer már használja a portot. Zárja be. |

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/
