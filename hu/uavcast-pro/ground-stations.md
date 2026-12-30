# Földi állomások

> Adjon hozzá célokat az UAVcast-Pro szoftverben a MAVLink-telemetria (UDP 14550) és a H.264-videó (UDP 5600) küldéséhez a Mission Planner, a QGroundControl vagy több PC felé.

A cél megadja, hová küldje az UAVcast-Pro a telemetriát és a videót. Mindegyik egy IP-címből, egy telemetriaportból és egy videóportból áll. Az UAVcast-Pro egyszerre küld minden engedélyezett célnak UDP-n, így az egyik laptopon futó Mission Planner és a tableten futó QGroundControl is fogadhatja a drónt. Nyissa meg az oldalsávon a **Földi állomások** oldalt.

![Földi állomás oldal két célkártyával és a Cél hozzáadása gombbal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Két célkártya: egy letiltott, üres és egy engedélyezett cél, telemetria és videó bekapcsolva.*

## Cél hozzáadása

1. Válassza a **Cél hozzáadása** gombot. Megjelenik egy új kártya. (Friss telepítésnél már van egy üres kártya.)
2. Írja be a **Név** mezőbe például a `Pilot laptop` nevet.
3. Írja be a földi állomás számítógépének IPv4-címét a **Cél IP-címe vagy gépneve** mezőbe, és nyomja meg az Entert. A zöld pipa azt jelzi, hogy mentve van.
4. Ellenőrizze a **Telemetriaport** (alapértelmezés `14550`) és a **Videóport** (alapértelmezés `5600`) értékét. Használja azokat a portokat, amelyeken a földi állomás figyel.
5. Kapcsolja be a **Telemetria engedélyezése** beállítást, és ha videót is szeretne, a **Videó engedélyezése** beállítást is.

Minden mező akkor mentődik, amikor megnyomja az Entert, vagy elhagyja a mezőt. Mentés gomb nincs. A telemetria-útvonal néhány másodpercen belül észleli a változást.

> **IPv4-címet használjon, ne gazdanevet**
>
> A **Cél IP-címe vagy gépneve** címke ellenére az UAVcast-Pro csak IPv4-címet fogad el, például a `192.168.1.20` vagy egy VPN-cím, mint a `10.147.17.5`. A gazdaneveket a rendszer elutasítja: *Adjon meg érvényes IPv4-címet, például 192.168.1.10.*

## Melyik IP-címet használja

| A földi állomás helye | Mit használjon |
| --- | --- |
| Ugyanazon Wi-Fi vagy Ethernet-hálózaton, mint a drón | A földi állomás LAN-címét, például `192.168.1.20`. |
| Bárhol, 4G/LTE-n | A földi állomás **VPN**-címét (a saját ZeroTier- vagy Tailscale-hálózat). Lásd: [VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/). |
| Több számítógép | Számítógépenként egy cél. |

## Célbeállítások

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Végpont engedélyezése** | Be | Be, ki | Főkapcsoló. Kikapcsolva leáll a telemetria, a videó és a hang erre a célra, de a beállításai megmaradnak. |
| **Név** | üres | legfeljebb 49 karakter | A kártyán és az irányítópulton látható. |
| **Cél IP-címe vagy gépneve** | üres | IPv4-cím | Kötelező kitölteni, mielőtt bekapcsolja a telemetriát vagy a videót. |
| **Telemetriaport** | `14550` | 1–65535 | Az UDP-port, amelyen a földi állomás a MAVLinkre figyel. |
| **Videóport** | `5600` | 1–65535 | UDP-port a H.264 RTP-videóhoz (1. kamera). |
| **Videóport (2. kamera)** | üres = Videóport + 1 | 1–65535 | Csak akkor látszik, ha a [kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/) be van kapcsolva. |
| **Videó engedélyezése** | Ki | Be, ki | Ide küldi a kameraadatfolyamot. |
| **Telemetria engedélyezése** | Ki | Be, ki | Ide küldi a MAVLinket, és vissza is fogad parancsokat tőle. |
| **Csak olvasható** | Ki | Be, ki | Szükséges hozzá a **Telemetria engedélyezése**. A földi állomás fogadja a telemetriát, de nem változtathat semmit a járművön: parancsokat, élesítést, módváltást, paraméter- és misszióírást, RC-felülírást és kézi vezérlést nem küldhet. Ez az UAVcast-Pro 6.5.3-tól érvényes; a korábbi verziókon a Csak olvasható nem blokkolja a paraméterírást. |

A hang, ha a **Hang küldése a földi állomásoknak** beállítást bekapcsolja a Kamera oldalon, minden olyan célra megy, amely videót fogad, a **Videóport + 2** porton (például `5602`). Lásd: [Hang](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/).

Így minden cél három videóoldali portot foglal el: a **Videóport**-ot, a + 1-et (2. kamera) és a + 2-t (hang). Ha két cél ugyanarra a számítógépre mutat, a videóportjaikat 3-mal távolítsa el egymástól, például `5600` és `5603`. Lásd: [Két állomás egy számítógépen](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## A fogadó oldal beállítása

Válassza ki a földön használt programot. Minden oldalon megtalálja a pontos beállításokat, a tűzfal-lépést és a gyakori hibák javítását.

| Földi állomás | Telemetria | Videó | Oldal |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer-forrás az 5600-as porton | [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, magától csatlakozik | UDP h.264 az 5600-as porton | [QGroundControl](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android-tablet vagy -telefon | QGroundControl, UDP 14550 | UDP h.264 az 5600-as porton | [Android](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/android/) |
| GStreamer Windows-on | – | `gst-launch-1.0` az 5600-as porton | [GStreamer Windows-on](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer Linux-on | – | `gst-launch-1.0` az 5600-as porton | [GStreamer Linux-on](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer macOS-en | – | `gst-launch-1.0` az 5600-as porton | [GStreamer macOS-en](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, vagy RTSP lekérése a drónról | – | SDP-fájl, vagy RTSP a 8554-es porton | [VLC és RTSP](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Amit a drón küld

| Adatfolyam | Formátum | Port a földi állomáson |
| --- | --- | --- |
| Telemetria | MAVLink UDP-n | **Telemetriaport** (alapértelmezés: `14550`) |
| 1. kamera videója | H.264 RTP-ben, payload-típus 96, UDP-n | **Videóport** (alapértelmezés: `5600`) |
| 2. kamera videója (kettős adatfolyam) | H.264 RTP-ben, payload-típus 96, UDP-n | **Videóport (2. kamera)** (alapértelmezés: Videóport + 1, `5601`) |
| Hang (opcionális) | Opus RTP-ben, payload-típus 97, 48 kHz, UDP-n. [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac) esetén: payload-típus 98 | Videóport + 2 (`5602`) |

A drón minden adatfolyamot a célra küld. A földi állomáshoz nem kell kapcsolódni a drónhoz, de a földi állomás tűzfalának engednie kell a bejövő UDP-csomagokat.

## Több földi állomás

Számítógépenként adjon hozzá egy célt. Ha két földi állomás fut **ugyanazon** a számítógépen (például a QGroundControl és egy naplózó eszköz), adjon nekik különböző telemetriaportot, például `14550`-et és `14551`-et, és állítsa be az egyes alkalmazásokat a saját portjukra.

Megfigyelőknek, hasznos teher kezelőinek vagy egy második képernyőnek használja a **Csak olvasható** beállítást: mindent látnak, de nem tudják vezérelni a járművet.

## Közvetlen kapcsolat jóváhagyása a Fleet Managerből

Ha a drón párosítva van a Fleet Managerrel, a MavCraft földi állomás a drón közvetlen kapcsolatán (Direct link) is elérheti. A jóváhagyásra váró kérés ezen az oldalon jelenik meg a **Direct link** alatt: válassza az **Allow** gombot, majd erősítse meg a 6 számjegyű kódot. Lásd: [Földi állomás csatlakoztatása a Fleet Managerhez](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).

## Az adatforgalom ellenőrzése

- Az [Irányítópult](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/) **Földi állomás** sora ezt mutatja: *Küldés · 16 csomag/mp* vagy *Küldés 2 célra · … csomag/mp*.
- **Repülésvezérlő → Kapcsolat → Kapcsolat-ellenőrzés** listázza az egyes célokat a csomagsebességükkel.
- *1 beállítva · várakozás a repülésvezérlőre* azt jelenti, hogy a cél rendben van, de a repülésvezérlőtől még nem érkezik telemetria.

Csak olvasási jogosultsággal rendelkező felhasználók látják ezt az oldalt, de nem módosíthatják.

## Hibaelhárítás

- [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/)
- [Nincs videó a QGroundControlban vagy a Mission Plannerben](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/
