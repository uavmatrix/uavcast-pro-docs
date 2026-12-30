# Fleet Manager GYIK

> Válaszok a gyakori Fleet Manager-kérdésekre: drónlimitek, licencek, VPN, földi állomások, ArduPilot és PX4, adatmegőrzés és drónok átvitele.

### Mire van szükség a Fleet Manager használatához?

Egy UAVmatrix-fiókra, valamint olyan drónokra, amelyeken fut az UAVcast-Pro, aktivált licenccel. Minden drón licencének a szervezet egyik tagja a tulajdonosa. Lásd: [Licencek és helyek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).

### Kerül többletköltségbe a Fleet Manager?

Nem. A Fleet Manager benne van az UAVcast-Pro licencében. Nincs külön előfizetés, a csapattagok pedig ingyen használják.

### Hány drónt kezelhetek?

Maga a Fleet Manager nem szab korlátot. Minden drónnak saját UAVcast-Pro licencaktiválásra van szüksége, így a drónok száma a birtokolt licencektől és eszközhelyektől függ.

### Kell licenc a csapattagoknak?

Nem. Annyi adminisztrátort és megfigyelőt hívhat meg, amennyire szüksége van. Lásd: [Csapat meghívása](https://docs.uavmatrix.com/hu/fleet-manager/team/).

### Milyen szerepkörök vannak?

**Tulajdonos**, **Admin** és **Megfigyelő**. Nincs „Tag” szerepkör. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/).

### Honnan származik a párosítási kód?

A drónról. Az UAVcast-Pro szoftverben nyissa meg a **Flottakezelés → Csatlakozás a Fleet Managerhez** menüpontot. Megjelenik egy 8 számjegyű kód, amely 5 percig érvényes. Ezt a Fleet Managerben, a **Flotta → Eszköz párosítása** menüpontban írja be. Lásd: [Első drón hozzáadása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/).

### Működik a Fleet Manager 4G/LTE-n?

Igen. A drón kifelé csatlakozik a Fleet Managerhez a TCP 8883-as porton, így nyilvános IP-cím nélkül, a mobilszolgáltatói NAT mögött is működik. A mobilszolgáltató nem blokkolhatja a 8883-as portot.

### Szükségem van VPN-re?

Nem. A Fleet Manager már nem működtet saját VPN-t. A drónokat a saját, titkosított kapcsolatukon keresztül jeleníti meg a térképen, és vezérli őket, előzetes beállítás nélkül. MavCraftból a drón közvetlen kapcsolatán (Direct link) keresztül lehet repülni, ehhez nincs szükség VPN-re. Csak a QGroundControlnak és a Mission Plannernek kell hálózati kapcsolat a drónhoz, ehhez a drón saját Tailscale- vagy ZeroTier-VPN-jét használja. Lásd: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).

### Egy földi állomás fogadhat több drónt is?

Igen. MavCraftban minden drónt a Connect ID-jával csatlakoztasson. QGroundControl vagy Mission Planner esetén a saját VPN-jén keresztül az UAVcast-Pro szoftverben minden drónhoz adjon hozzá célállomást, mindegyiknek saját portokkal. Lásd: [MAVLink és videó továbbítása több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/).

### Használhatom a saját ZeroTier- vagy Tailscale-hálózatomat?

Igen. Állítsa be a Tailscale- vagy ZeroTier-hálózatot az UAVcast-Pro szoftverben, a Fleet Manager pedig nem nyúl hozzá. A párosításnak már nincs VPN-lépése, és a Fleet Manager már nem működtet saját VPN-t, ezért a saját hálózata az, amelyen a QGroundControl vagy a Mission Planner eléri a drónt.

### Működik ArduPilot és PX4 rendszerrel?

A Fleet Manager bármely MAVLink-repülésvezérlővel működik, amellyel az UAVcast-Pro kommunikál, legyen az ArduPilot vagy PX4. Az élő térkép, a telemetria, az állapot és a terminál ugyanúgy működnek. A repülési módok vezérléséhez az ArduPilot módjait használja a Copter, a Plane, a Rover és a Sub típusokhoz, a misszióparancsok listája pedig az ArduPilot elnevezéseit követi. Ezért PX4 esetén a repülési módokat és a missziókat a földi állomáson módosítsa, illetve tervezze meg.

### Repülhetek drónnal csak a Fleet Managerből?

A Fleet Manager tud módot váltani, élesíteni, valamint missziókat elindítani, szüneteltetni vagy leállítani. Kézi botkormányzásra nem alkalmas. Mindig legyen pilóta a földi állomásnál vagy az RC-adónál, aki irányít, és tartsa be a helyi előírásokat.

### Meddig őrződik meg a repülési előzmény?

Alapértelmezés szerint legfeljebb 1 év. A tulajdonosok és az adminisztrátorok ezt 7, 14, 30, 60 vagy 90 napra, illetve 6 hónapra csökkenthetik. Lásd: [Repülési előzmények](https://docs.uavmatrix.com/hu/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Exportálhatom a repülési naplókat?

Egyelőre nem. A Fleet Manager lejátssza a repüléseket a térképen, de fájlokat nem exportál, és nem tárolja a `.tlog` fájlokat, a DataFlash-naplókat vagy a videókat.

### A Fleet Manager küld riasztást e-mailben?

Egyelőre nem. Az állapot élőben látszik a térképen, a flottalistában és a drónok oldalain. Lásd: [Állapotjelzők és értesítések](https://docs.uavmatrix.com/hu/fleet-manager/alerts-and-status/).

### Mi történik, ha a drón elveszíti a kapcsolatot?

20 másodperc adat nélkül **OFFLINE** állapotba kerül, és amikor a kapcsolata újra elérhető lesz, magától újracsatlakozik. A repülésvezérlő saját failsafe-funkciói döntik el, mit tesz a gép. A Fleet Manager kapcsolatvesztéskor nem ad ki parancsot.

### Hogyan vihetek át egy drónt másik szervezetbe?

Távolítsa el a jelenlegi szervezetből (ezzel ott törlődik a drón előzménye), majd párosítsa az új szervezetbe. Lásd: [Drón eltávolítása vagy átadása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/).

### Más e-mail-címmel vásároltam licenceket. Mit tegyek?

Hívja meg a szervezetbe azt az e-mail-címet, vagy kérje meg az ügyfélszolgálatot, hogy adja hozzá a fiókjához további licenc-e-mail-címként. Lásd: [Más e-mail-címmel vásárolt licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/#licenses-bought-with-another-email).

### Van mobilalkalmazás?

Van egy telefonra optimalizált [Egyszerű nézet](https://docs.uavmatrix.com/hu/fleet-manager/lite-view/) a böngészőben.

### Biztonságban vannak az adataim?

Minden drónnak saját TLS-kliens-tanúsítványa van, a drón a saját, titkosított kapcsolatán keresztül kommunikál a Fleet Managerrel, a szerepköröket pedig a szerver kényszeríti ki. Lásd: [Biztonság és adatvédelem](https://docs.uavmatrix.com/hu/fleet-manager/security/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/faq/
