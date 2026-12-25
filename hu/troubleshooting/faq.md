# Gyakran ismételt kérdések

> Rövid válaszok az UAVcast-Pro hardverről, LTE-modemekről, földi állomásokról, portokról, internet nélküli használatról, licencelésről, frissítésekről, felvételről és a Fleet Manager-párosításról.

## Hardver és beállítás

### Szükségem van LTE-modemre?

Nem. Az UAVcast-Pro bármilyen IP-kapcsolaton működik: 4G/LTE, Wi-Fi vagy Ethernet. A modem teszi lehetővé, hogy a Wi-Fi hatótávolságán túl is repüljön. Sok pilóta Wi-Fi-n teszteli a rendszert, és repülés előtt a **Hálózatok → Hálózati prioritás → Modem elsőbbsége (kültéri mód)** beállítással vált a modemre.

### Mely számítógépeken futhat az UAVcast-Pro?

Bármely 64 bites Linux-kártya vagy PC arm64 vagy amd64 architektúrán, amelyen Raspberry Pi OS, Debian vagy Ubuntu fut: Raspberry Pi Zero 2 W, 3, 4 és 5, NVIDIA Jetson, Orange Pi és x86 mini PC-k. Videóhoz a Raspberry Pi 4 vagy 5 a jó választás. Lásd: [Támogatott hardver](https://docs.uavmatrix.com/hu/reference/supported-hardware/).

### Mely repülésvezérlők támogatottak?

Bármely repülésvezérlő, amely USB-n vagy TELEM porton keresztül MAVLinket beszél: ArduPilot (Copter, Plane, Rover, VTOL és a többi járműtípus) és PX4, a Pixhawk- és Cube-családba tartozó kártyákon, Matek-kártyákon és hasonlókon. A telemetria, a videó és a földi állomásokra irányított adatforgalom mindegyikkel működik. A repülésimód-gombok a Repülési térképen és a Fleet Managerben az ArduPilot módneveit használják; PX4 esetén a módokat a földi állomásról váltsa.

### Csatlakozhatok a repülésvezérlő USB-portján keresztül?

Igen, és ez a legegyszerűbb megoldás: csatlakoztassa, és hagyja a **Port** beállítást **Automatikus** értéken. Adatot is továbbító, rövid kábelt használjon. Ha nem találja meg, lásd: [Nincs MAVLink-heartbeat a repülésvezérlőtől](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/).

## Földi állomások és hálózat

### Mely földi állomások működnek?

Bármely szoftver, amely UDP-n keresztül fogadja a MAVLinket, így a QGroundControl, a Mission Planner és a MAVProxy is. A videó H.264 formátumban megy RTP/UDP-n, amelyet a QGroundControl és a Mission Planner közvetlenül le tud játszani. A GStreamer és a VLC is működik: lásd [Földi állomások és videó](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/).

### Nézheti több földi állomás egyszerre?

Igen. Gépenként vegyen fel egy célt a **Földi állomások** alatt, mindegyiknek saját kapcsolóval a videóhoz és a telemetriához. Csak figyelésre szánt állomásnál kapcsolja be a **Csak olvasható** beállítást. Lásd: [Adatfolyam több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/).

### Mely portokat használja az UAVcast-Pro?

Alapértelmezés szerint a telemetria az UDP **14550**, a videó pedig az UDP **5600** portra megy minden földi állomáson. A második kamera a videóport + 1, a hang a videóport + 2 portot használja. A webes felület a **80**-as porton érhető el. A teljes lista itt található: [Portok és protokollok](https://docs.uavmatrix.com/hu/reference/ports-and-protocols/).

### Kell porttovábbítás a routeren?

Nem. 4G-n a drónt és a földi állomást ugyanarra a VPN-re kell tenni: a Fleet Manager VPN-jére (a licenc tartalmazza), vagy a saját Tailscale- vagy ZeroTier-hálózatra. A drón a telemetriát és a videót a földi állomás VPN-címére küldi. Lásd: [Repülés a látótávolságon túl 4G-n](https://docs.uavmatrix.com/hu/guides/bvlos-4g/).

### Még csatlakozhatok TCP 5760-on keresztül?

Nem. A v6.5.0 óta a TCP 5760 zárva van, így csak a hozzáadott földi állomások kapnak adatot. Vegye fel a számítógépét célként, és UDP-t használjon.

### Működik internet nélkül?

Igen. A repülésvezérlő-kapcsolat, a telemetria és a videó bekapcsoláskor internet nélkül indul, így a helyi Wi-Fi-hálózat vagy rádiós kapcsolat is működik. A licenc aktiválásához egyszer internet kell. Utána a kapcsolat elvesztése miatt sikertelen licencellenőrzés nem tiltja le az eszközt.

## Licenc és fiók

> A drón aktiválásához UAVcast-Pro licenc kell. Vásároljon egyet az UAVmatrix áruházban.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

### Nem aktiválódik a licencem. Mit tegyek?

Lásd: [A licenc nem aktiválódik](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/). A leggyakoribb okok: elgépelt kulcs, nincs szabad eszközhely, vagy az eszköznek nincs internete.

### Mi történik, ha lejár a licencem?

Az UAVcast-Pro zárolt: a webes felület csak az **Alkalmazás** oldalt nyitja meg, a telemetria, a videó és a többi szolgáltatás pedig leáll, amíg meg nem újítja a licencet. A lejárati dátum előtt újítsa meg a boltban, majd a drónon ellenőrizze a kulcsot. Lásd: [Mi történik, amikor lejár a licenc](https://docs.uavmatrix.com/hu/get-started/license-activation/#when-a-license-expires).

### A licencem tartalmazza a Fleet Managert?

Igen. A Fleet Manager a VPN-jével együtt benne van az UAVcast-Pro licencében, külön díj nélkül.

### Lecseréltem az SD-kártyát. Kell új licenc?

Nem, de az eszköz újnak számít, és foglal egy helyet. Nyomja meg a régi bejegyzésnél a **Regisztráció törlése** gombot, ezt az **Alkalmazás → Licenckezelő → Aktivált eszközök** alatt találja.

### A Fleet Manager külön termék?

A Fleet Manager a UAVmatrix webes irányítópultja több drón kezeléséhez, a [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) címen. Az UAVcast-Pro licencébe bele van foglalva. A uavmatrix.com-fiókjával jelentkezik be. Minden párosított drónhoz olyan aktív UAVcast-Pro licenc kell, amelynek tulajdonosa a szervezet egyik tagja. Lásd: [Fleet Manager](https://docs.uavmatrix.com/hu/fleet-manager/).

### Hogyan párosítok drónt a Fleet Managerrel?

Az UAVcast-Pro szoftverben nyissa meg a **Flottakezelés** részt, és nyomja meg a **Csatlakozás a Fleet Managerhez** gombot. Öt percen belül írja be a 8 számjegyű kódot a Fleet Managerben, a **Flotta → Eszköz párosítása** alatt. Lásd: [Az első UAV párosítása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/), és ha nem sikerül, [Érvénytelen vagy lejárt párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/).

## Frissítések és adatok

### Hogyan frissítem az UAVcast-Pro-t?

Nyissa meg az **Alkalmazás → Alkalmazás frissítése** menüpontot, válasszon verziót itt: **Válassza ki a frissítés verzióját**, majd nyomja meg a **Frissítés most** gombot. Ha a kártyán **Újraindítás függőben** látszik, nyomja meg az **Újraindítás most** gombot. A telepítőt újra is futtathatja.

### Importálhatom a beállításokat a v4 vagy v5 verzióból?

Nem. A v6 új adatbázist használ, ezért tiszta telepítés után újra be kell állítani. A v6-on belül az **Alkalmazás → Adatbázis → Adatbázis biztonsági mentése** és az **Adatbázis visszaállítása** gombokkal vihetők át a beállítások a telepítések között.

### Tud az UAVcast-Pro videót rögzíteni?

Igen, a v6.5.1-től. A Repülési térképről indítva rögzíti az 1. és a 2. kamerát, vagy automatikusan, amíg a drón élesítve van, a telemetriai naplóval együtt. Lásd: [Repülések rögzítése és visszanézése](https://docs.uavmatrix.com/hu/guides/recording-flight-review/).

### Hol tárolja az UAVcast-Pro a fájljait?

A `/opt/uavcast-pro` mappában: az `uavcast.db` adatbázis, a `logs/`, a `recordings/` és a `missions/` mappa. Lásd: [Szolgáltatások és fájlok](https://docs.uavmatrix.com/hu/reference/services-and-files/).

### Elfelejtettem az admin jelszót

A webes felületen nincs jelszó-visszaállítás. Másik admin a **Felhasználók** alatt törölheti a felhasználóját, majd újra létrehozhatja. Ha csak egy admin volt, a helyreállítás nem önkiszolgáló: írjon a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre, és adja meg az [Az elfelejtett admin-jelszó](https://docs.uavmatrix.com/hu/uavcast-pro/users/#forgot-the-admin-password) oldalon felsorolt adatokat.

### Hol kaphatok segítséget?

Gyűjtse össze a naplókat a [Naplók gyűjtése a támogatáshoz](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) oldalon leírtak szerint, és küldjön e-mailt a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre, vagy kérdezzen az [UAVmatrix Discord-szerveren](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/hu/troubleshooting/faq/
