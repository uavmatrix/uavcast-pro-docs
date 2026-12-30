# Síťové kamery (IP)

> Přidejte k UAVcast-Pro RTSP IP kameru nebo gimbal, například SIYI, ViewPro, Hikvision, Dahua nebo Axis, a posílejte jejich video H.264 nebo H.265 do pozemních stanic bez překódování.

Síťová kamera je IP kamera nebo gimbal, který posílá video přes Ethernet pomocí RTSP: gimbaly SIYI a ViewPro, termokamery a bezpečnostní kamery od Hikvision, Dahua, Axis a dalších. UAVcast-Pro toto video převezme a posílá ho dál jako jakoukoli jinou kameru: do seznamu vašich pozemních stanic, přes přímé spojení, do živého náhledu a do rekordéru. Funguje samostatně, [s přepínáním RC a dvojitým streamem](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/), nebo vedle kamery USB či CSI.

Video H.264 a H.265 se předává beze změny. Dron ho nedekóduje ani nekóduje, takže přidává téměř žádné zpoždění a téměř nezatěžuje CPU.

Síťové kamery vyžadují UAVcast-Pro v6.6.7 nebo novější.

## Připojte kameru

Připojte kameru k portu Ethernet dronu, nebo do switche, ke kterému je připojen i dron. Dron a kamera musí mít adresy ve stejném rozsahu. Kamera s pevnou IP adresou, například gimbal SIYI na `192.168.144.25`, potřebuje, aby port Ethernet dronu měl adresu z tohoto rozsahu, například `192.168.144.20`.

Na desce s NetworkManagerem (Raspberry Pi OS a většina ostatních systémů) to nastavte jednou přes SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

První příkaz vypíše názvy spojení. V dalších dvou použijte název spojení, které patří k `eth0` nebo `end0`.

> **Jen pro port Ethernet, který slouží kameře**
>
> Tyto příkazy dají portu Ethernet pevnou adresu bez brány. Pokud se dnes k dronu nebo k internetu připojujete přes tento port, toto spojení ztratíte. Pokud je pro internet 4G modem nebo Wi-Fi, nic jiného se nezmění.

Ověřte, že je kamera z dronu dostupná příkazem `ping 192.168.144.25`.

## Přidejte kameru

1. Přejděte na **Kamera → Nastavení kamery**.
2. Klikněte na slot **KAM 1** nebo na **Přidat kameru** pro druhou kameru a vyberte **Síťová kamera (RTSP)…**.
3. Vyberte kameru v poli **Model kamery**. To vyplní pole **Adresa kamery**. U IP kamery nahraďte `CAMERA-IP` IP adresou kamery. Pokud vaše kamera v seznamu není, zadejte RTSP adresu z jejího návodu.
4. Pokud kamera vyžaduje přihlášení, zadejte **Uživatelské jméno** a **Heslo**.
5. Zvolte **Otestovat připojení**. Po několika sekundách uvidíte **Kamera odpovídá** s formátem, velikostí a snímkovou frekvencí, nebo to, co je špatně a co zkontrolovat.
6. Zvolte **Přidat kameru**.

![Dialog síťové kamery s adresou kamery, uživatelským jménem, uloženým heslem a úspěšným testem připojení, který ukazuje H.264, 1280×720 a 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Úspěšný test ukazuje, co kamera posílá. Video H.264 této kamery se předává beze změny.*

Stream se spustí sám. Každá síťová kamera má vlastní řádek pod sloty kamer s adresou, stavem a tím, co posílá. **Upravit** otevře nastavení znovu.

![Dvě síťové kamery, Gimbal a Thermal, obě Živě, s adresou, formátem, velikostí a snímkovou frekvencí](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dvě síťové kamery v dvojitém streamu. Zelená tečka a Živě znamenají, že kamera posílá.*

### Adresy kamer

**Model kamery** zná tyto adresy. Mnoho kamer má hlavní stream v plné velikosti a menší vedlejší stream. Přes 4G bývá vedlejší stream často lepší volbou.

| Kamera | Adresa |
| --- | --- |
| SIYI A8 mini, ZR10 a další | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termokamera), `/video2` (denní) |
| ViewPro (řada T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (vedlejší stream: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (vedlejší stream: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (vedlejší stream: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Toto jsou výchozí adresy výrobců. Kamera se změněným nastavením nebo jiným firmwarem může mít jinou adresu. Najdete ji v návodu ke kameře nebo na její vlastní stránce nastavení.

## Předání beze změny, nebo nové kódování

V části **Video** vyberete, co dron udělá s videem z kamery:

| Volba | Co se stane | Kdy použít |
| --- | --- | --- |
| **Předání beze změny** (výchozí) | Video jde do pozemních stanic přesně tak, jak ho kamera posílá. Nejnižší zpoždění a téměř žádná zátěž CPU. | Téměř vždy. Velikost, snímkovou frekvenci a datový tok nastavte přímo v kameře. |
| **Nové kódování v dronu** | Dron video dekóduje a znovu zakóduje do H.264 s hodnotami **Rozlišení**, **Snímková frekvence** a **Datový tok** nastavenými na stránce Kamera. Můžete také převrátit nebo otočit obraz. Zatěžuje CPU a přidává trochu zpoždění. | Datový tok kamery je pro vaše spojení příliš vysoký a v kameře ho nelze snížit, nebo pozemní stanice nepřehraje H.265. |

Zatímco je kamera předávána beze změny, skryjí se na stránce Kamera její **Rozlišení**, **Snímková frekvence** a **Datový tok** a také nastavení převrácení a otočení, protože dron obraz nemění. Vrátí se, když zvolíte **Nové kódování v dronu**.

Video se vždy kóduje znovu ve dvou případech:

- Kamera posílá MJPEG. Dron ho pak zakóduje do H.264. Pokud kamera umí H.264 nebo H.265, zvolte ho přímo v kameře a ušetříte CPU.
- Dvě kamery s [přepínáním RC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/). Přepínání potřebuje jeden společný obraz. V dvojitém streamu se každá kamera předává beze změny.

### Kamery H.265

H.265 se předává jako H.265, takže přijímač s ním musí počítat:

- **MavCraft GCS** přehraje H.264 i H.265 na stejném portu. Nic není třeba měnit.
- **QGroundControl**: nastavte **Source** na **UDP h.265 Video Stream** místo **UDP h.264 Video Stream**. Viz [QGroundControl](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: klikněte pravým tlačítkem na HUD, zvolte **Video → Set GStreamer Source** a vložte tuto pipeline. Viz [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Některé prohlížeče H.265 nepřehrají. Živý náhled pak zůstane černý a stránka Kamera to hlásí. Pozemní stanice video dostávají dál. Nahrávky z kamery H.265 jsou soubory H.265: pokud je váš prohlížeč nepřehraje, otevřete je ve VLC.

## Další nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Název** | Prázdné | Libovolný text | Zobrazuje se u slotu kamery a v náhledu, například *Gimbal*. |
| **Připojení** | **Automaticky (nejdřív UDP, pak TCP)** | Automaticky, **UDP (nejmenší zpoždění)**, **TCP (bez ztracených paketů)** | Jak dron od kamery získává video. Zvolte TCP, když se obraz mezi kamerou a dronem trhá. |
| **Vyrovnávací paměť** | **Žádná (nejmenší zpoždění)** | Žádná, 100 ms, 300 ms, 1000 ms | Vyhlazuje trhání obrazu z kamery. Přidává tolik zpoždění. |

## Když kamera neodpovídá

Dron čeká na síťovou kameru a nezastaví se. Po startu spustí stream, jakmile kamera odpoví. Když kamera za letu přestane posílat, připojí se znovu sama. Při dvojitém streamu a přepínání RC mezitím dál vysílá druhá kamera. Řádek kamery ukazuje důvod:

| Zpráva | Co zkontrolovat |
| --- | --- |
| **Žádná odpověď od** adresy kamery | Kabel, napájení kamery a to, zda má dron adresu ve stejném rozsahu jako kamera. Viz [Připojte kameru](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera odmítla přihlášení** | Uživatelské jméno a heslo. |
| **Kamera odpovídá, ale na této adrese není žádné video** | Část adresy za IP adresou. Liší se podle modelu kamery. |
| **Kamera odpověděla, ale video nedorazilo včas** | Zkuste to znovu. Pokud se to opakuje, nastavte **Připojení** na TCP. |
| **Kamera posílá video ve formátu, který nelze použít** | Nastavte kameru na H.264 nebo H.265 v jejím vlastním nastavení. |
| **Kamera přestala posílat** | Kabel a napájení kamery. |

## Heslo

Heslo ke kameře je uloženo jen na dronu. Nikdy se neposílá zpět do prohlížeče a nikdy se nezapisuje do logů, takže ho později nelze přečíst z webového rozhraní. Chcete-li ho změnit, otevřete **Upravit** a zadejte nové. Prázdné pole ponechá uložené heslo a **Odebrat** ho smaže.

## Omezení

- Zvuk ze síťové kamery se nepředává. Pro zvuk přidejte na dron mikrofon: viz [Zvuk](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/).
- Kamery se nehledají automaticky. Zadáte adresu nebo vyberete model kamery.
- Pouze kamery RTSP. Pro kameru, která posílá něco jiného, použijte [vlastní pipeline](https://docs.uavmatrix.com/cs/uavcast-pro/camera/custom-pipeline/).

## Související

- [Nastavení kamery](https://docs.uavmatrix.com/cs/uavcast-pro/camera/)
- [Dvě kamery: přepínání RC a dvojitý stream](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/)
- [Nahrávky a zpětná kontrola letu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/)
- [Řešení problémů: žádné video v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/
