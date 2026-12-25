# GStreamer Windows-on

> GStreamer telepítése Windows-on (MSVC 64-bit, Complete), hozzáadása a PATH-hoz, és az UAVcast-Pro H.264 videó és Opus hang lejátszása a gst-launch-1.0 paranccsal PowerShellben vagy cmd-ben. Tűzfal és hibaelhárítás.

A GStreamer saját ablakban játssza le az UAVcast-Pro videó-adatfolyamát, földi állomásprogram nélkül. Használja annak ellenőrzésére, hogy a videó eljut-e a PC-re, egy második kamera megnézésére a Mission Planner vagy a QGroundControl mellett, vagy a hangsáv meghallgatására. A beállítás körülbelül öt percet vesz igénybe.

## Mielőtt elkezdi

A drónon adjon hozzá célt a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon ennek a PC-nek az IP-címével (`ipconfig` mutatja; 4G-n a VPN-címet használja), és kapcsolja be a **Videó engedélyezése** beállítást.

## 1. lépés: a GStreamer telepítése

1. Nyissa meg a [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) oldalt, és töltse le a Windows-os **runtime** telepítőt az **MSVC 64-bit** változatban (nem a fejlesztői telepítőt, és nem a MinGW-t).
2. Futtassa, és a telepítés típusának kérdésénél válassza a **Complete** lehetőséget.
3. Jegyezze fel a telepítési mappát. Az újabb telepítők a `C:\Program Files\gstreamer\1.0\msvc_x86_64` mappába, a régebbiek a `C:\gstreamer\1.0\msvc_x86_64` mappába telepítenek.

> **Complete, nem Typical**
>
> A **Typical** telepítés nem tartalmazza a H.264-dekódert (`avdec_h264`). Ekkor az alábbi parancs hibázik: *no element "avdec_h264"*. Futtassa újra a telepítőt, és válassza a **Complete** lehetőséget.

## 2. lépés: a GStreamer hozzáadása a PATH-hoz

Hogy a `gst-launch-1.0` parancsot bármelyik mappából futtathassa, adja hozzá a `bin` mappát a felhasználói PATH-hoz. PowerShellben (rendszergazdai jogra nincs szükség), a telepítési mappájával:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Zárja be, majd nyissa meg újra a terminált, és ellenőrizze:

```powershell
gst-launch-1.0 --version
```

Vagy használja a Windows beállításait: a Windows keresőjében keresse az **Edit environment variables for your account** kifejezést, válassza a **Path** → **Edit** → **New** lehetőséget, és illessze be a `bin` mappát.

## 3. lépés: a videó lejátszása

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ne törölje az egyes idézőjeleket a `caps=…` körül: enélkül a PowerShell a vesszőknél szétdarabolja az értéket.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Egy ablak nyílik meg, amint megérkezik az első kulcskocka. Zárja be, vagy a terminálban nyomja meg a **Ctrl+C** billentyűket a leálláshoz.

> **Mit kell látnia**
>
> 1. A terminál kiírja: `Setting pipeline to PLAYING ...`, és várja a videót.
> 2. Amikor megérkeznek az első csomagok, a `-v` kapcsoló olyan sorokat ír ki, amelyekben szerepel a `caps = application/x-rtp`.
> 3. Megnyílik a videóablak a kameraképpel.
>
> Ha az 1. lépés után megáll, a videó nem jut el erre a számítógépre: lásd az alábbi hibatáblázatot.

A [kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/) 2. kamerájához futtassa ugyanezt a parancsot egy második terminálban a `port=5601` beállítással.

### Kisebb késleltetésű változat

Jó kapcsolat esetén csökkentse a jitter-puffer késleltetését:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

4G-n tartsa meg az alapértelmezett jitter-puffert (az első parancs); az elkésett csomagokat elrejti.

### Dupla kattintásos parancsikon

Mentse ezt `uavcast-video.cmd` néven az asztalra, és kattintson rá duplán:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Ha a GStreamer nincs a PATH-ban, adja hozzá második sorként ezt: `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`.

## A hang meghallgatása

Kapcsolja be a **Hang** és a **Hang küldése a földi állomásoknak** beállítást a drón **Kamera** oldalán. A hang a Videóport + 2 porton érkezik:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ha a hang **Formátum** beállítása [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Engedélyezés a tűzfalon

Az első alkalommal, amikor a `gst-launch-1.0` figyelni kezd, a Windows megkérdezi, engedélyezi-e. Jelölje be a **Private** és a **Public** lehetőséget (a VPN-adapterek gyakran Public típusúak). Ha ehelyett a portokat bármely programnak szeretné megnyitni, rendszergazdai PowerShellben:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Hibaelhárítás

| Üzenet vagy tünet | Megoldás |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | A GStreamer nincs a PATH-ban. Végezze el a 2. lépést, és nyisson új terminált, vagy futtassa a `bin` mappából. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical telepítés. Telepítse újra a **Complete** lehetőséggel. |
| *no element "rtph264depay"* vagy *"udpsrc"* | Ugyanaz az ok: a plugin-készletek nem települtek. Telepítse újra a **Complete** lehetőséggel. |
| Fut, de nem nyílik ablak | Nem érkezik semmi. Ellenőrizze a drónon a cél IP-címet (4G-n a VPN-címet), a **Videó engedélyezése** beállítást, a kamerát és a tűzfalat. A `-v` kapcsolóval, amint megérkeznek a csomagok, megjelenik egy `caps = application/x-rtp` tartalmú sor. |
| *Could not get/set settings from/on resource* vagy kötési hiba | Egy másik program (Mission Planner, QGroundControl, egy második GStreamer) már figyeli a portot. Zárja be. |
| A kép szürkén szétkenődik vagy megfagy | Csomagvesztés. Csökkentse a bitrátát a drónon, és állítsa az **Adatfolyam-helyreállítási sebesség** értékét 15–30 képkockára. |
| *erroneous pipeline: could not parse caps* PowerShellben | A `caps=…` körüli idézőjelek hiányoznak, vagy szóközökkel együtt dupla idézőjelek vannak. Használja pontosan a bemutatott PowerShell-parancsot. |

Linux vagy Mac? Lásd: [GStreamer Linux-on](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/) vagy [GStreamer macOS-en](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/
