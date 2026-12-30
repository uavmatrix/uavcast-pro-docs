# Fleet Manager

> Az UAVmatrix Fleet Manager az összes UAVcast-Pro drónt egyetlen élő térképen követi, távoli vezérléssel, földi állomás-kapcsolatokkal és csapatszerepkörökkel.

Az UAVmatrix Fleet Manager egy webes alkalmazás a [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) címen, amellyel sok drónt lehet egy helyről kezelni. Minden olyan drón, amelyen fut az UAVcast-Pro, párosítható a szervezetéhez. Ezután élő térképen látja, megnyithatja a terminálját, parancsokat küldhet neki, missziókat tölthet fel, és a videóját és telemetriáját a pilótái által használt földi állomásokra irányíthatja.

![Fleet Manager vezérlőpult statisztikai kártyákkal, az UAV-állapotlistával és a legutóbbi tevékenységekkel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Vezérlőpult: statisztikai kártyák, az UAV-állapotlista és a legutóbbi tevékenységek több csapattagtól.*

## Mit lehet vele csinálni

[Első drón hozzáadásaPárosítson egy UAVcast-Pro drónt 8 számjegyű kóddal körülbelül két perc alatt.](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/)[Flotta élő követéseMinden drón egy térképen, állapotgyűrűkkel, 5 perces nyomvonallal és követési móddal.](https://docs.uavmatrix.com/hu/fleet-manager/map/)[Drónok távoli vezérléseRepülési módok, élesítés és lefegyverzés, missziók és repülés előtti kalibrálás a böngészőből.](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/)[Földi állomás csatlakoztatásaRepülés MavCraftból a drón közvetlen kapcsolatán, vagy QGroundControlból és Mission Plannerből a saját VPN-en keresztül.](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/)[Csapat meghívásaTulajdonos, Admin és Megfigyelő szerepkörök szervezetenként.](https://docs.uavmatrix.com/hu/fleet-manager/team/)[Missziók tervezéseÚtpontok rajzolása, missziók mentése a szervezetnek, és feltöltés bármely drónra.](https://docs.uavmatrix.com/hu/fleet-manager/missions/)

## Hogyan épül fel

A Fleet Manager soha nem kommunikál közvetlenül a repülésvezérlővel. Ezt a drón társszámítógépén futó UAVcast-Pro végzi, amely egyetlen titkosított kapcsolatot tart fenn a Fleet Managerrel:

1. **Párosítás.** Az UAVcast-Pro párosítási kódot kér a Fleet Managertől. Ezt a kódot Ön írja be a Fleet Managerbe. Ezután a Fleet Manager a drónnak saját kliens-tanúsítványt ad.
2. **Vezérlőcsatorna.** A drón TLS-en keresztül, a **8883**-as porton csatlakozik a Fleet Manager MQTT-brókeréhez, ezzel a tanúsítvánnyal hitelesítve. A telemetria, a heartbeat-üzenetek, a parancsok, a terminálmunkamenetek és az UAVcast-Pro webes felületének távoli elérése mind ezen a kapcsolaton keresztül érkeznek. NAT-on és mobilhálózaton is működik, mert a drón mindig kifelé csatlakozik.
3. **Földi irányítószoftver (opcionális).** Ha a drónt a saját számítógépén futó szoftverből is szeretné repülni, a MavCraft a drón közvetlen kapcsolatán (Direct link), a QGroundControl és a Mission Planner pedig a drón saját VPN-jén csatlakozik. A Fleet Manager ehhez egyiket sem igényli a drón megjelenítéséhez és vezérléséhez. Lásd: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).

## Fogalmak

| Fogalom | Mit jelent a Fleet Managerben |
| --- | --- |
| **Szervezet** | A cége vagy csapata. A drónok, a missziók és a tagok egy szervezethez tartoznak. Mindenki egy szervezet tulajdonosa lehet, és tetszőleges számú másik szervezet tagja lehet. |
| **UAV** | Drón (vagy rover, hajó vagy más jármű), amelyen UAVcast-Pro fut, egyszerre csak egy szervezethez párosítva. A Fleet Manager egy eszközazonosítóval ismeri fel, amelyet az UAVcast-Pro a társszámítógép processzorának sorozatszámából és a rendszerlemezéből képez, így az újraindítások és a hálózatváltások után is megőrzi az azonosságát. |
| **Párosítás** | Egy UAV összekötése egy szervezettel az UAVcast-Pro által mutatott 8 számjegyű kóddal. A kód 5 percig érvényes. |
| **Földi állomás (GCS)** | Laptop vagy számítógép, amelyen a MavCraft, a QGroundControl, a Mission Planner vagy hasonló szoftver fut, és amely a drón videóját és telemetriáját fogadja. Lásd: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/). |
| **Connect ID** | A drón közvetlen kapcsolatát azonosító kód. MavCraftba illesztve VPN nélkül repülhet vele a drónnal. |
| **Szerepkörök** | **Tulajdonos**, **Admin** vagy **Megfigyelő**, szervezetenként beállítva. A megfigyelők nézhetnek; az adminok és a tulajdonos párosíthatnak, vezérelhetnek és beállíthatnak. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/). |
| **Licencek és helyek** | Minden párosított UAV-hoz aktív UAVcast-Pro licenc kell, amelynek a tulajdonosa a szervezet egyik tagja. A csapattagok nem foglalnak helyet. Lásd: [Licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/). |
| **Állapot és riasztások** | Online, offline, NINCS MAVLINK és GPS-figyelmeztetések a térképen és a flottalistában, valamint a rendszerüzenetek. Lásd: [Állapotjelzők és értesítések](https://docs.uavmatrix.com/hu/fleet-manager/alerts-and-status/). |

## Mire van szüksége

A Fleet Manager benne van az UAVcast-Pro licencében: nincs külön előfizetés és nincs extra helyfoglalás.

> A Fleet Manager az UAVcast-Pro licenccel jár. Minden párosított drónhoz egy licenc kell.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

- Egy UAVmatrix-fiók (ugyanaz, amellyel a [uavmatrix.com](https://uavmatrix.com/) oldalon licenceket vásárol).
- Legalább egy társszámítógép, amelyre telepítve van az UAVcast-Pro, és aktiválva a licence. Lásd: [Telepítés](https://docs.uavmatrix.com/hu/get-started/installation/) és [Licenc aktiválása](https://docs.uavmatrix.com/hu/get-started/license-activation/).
- Internetkapcsolat a dróntól, a kimenő HTTPS (443) és a TCP **8883** porttal.

## Első lépések

1. [Szervezet beállítása](https://docs.uavmatrix.com/hu/fleet-manager/set-up-organization/)
2. [Első drón hozzáadása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/)
3. [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/)
4. [Csapat meghívása](https://docs.uavmatrix.com/hu/fleet-manager/team/)

Source: https://docs.uavmatrix.com/hu/fleet-manager/
