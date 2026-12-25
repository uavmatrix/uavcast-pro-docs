# UAV részletei

> A drón oldala a Fleet Managerben élő telemetriát és a fedélzeti számítógép állapotát mutatja, SSH-terminált és MAVLink-naplót, valamint újraindítást és eltávolítást.

Minden drónnak saját oldala van. Megnyitásához használja a **Részletek** gombot a [Flotta](https://docs.uavmatrix.com/hu/fleet-manager/fleet/) kártyán, az irányítópultról, vagy a párosítás végén lévő **UAV megtekintése** gombot.

A fejlécben a név, az élő állapotjelvény, szükség esetén az **Újrapárosítás szükséges** jelzés, a szervezet, az eszközazonosító (**Azonosító**) és az **Utoljára látva** adat látható. A tulajdonosok és adminok emellett az **Átnevezés** és az **Eltávolítás** gombot is látják.

Az oldalon négy fül található: **Áttekintés**, **Terminál**, **Naplók** és **Műveletek**.

## Áttekintés

Élő adatok, amelyek érkezésük pillanatában jelennek meg a böngészőben.

![UAV részletei, Áttekintés fül az UAVcast alkalmazás kártyával és a MAVLink / Repülésvezérlő kártyával](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Áttekintés fül egy élesített VTOL-ról AUTO módban: UAVcast alkalmazás kártya a CPU-hőm., CPU, Memória és Lemez adatokkal, valamint a MAVLink / Repülésvezérlő kártya akkumulátorral, GPS-sel, magassággal és iránnyal.*

Az **UAVcast alkalmazás** kártya a társszámítógépet írja le: a kapcsolat állapotát (**Csatlakozva**, **Várakozás adatokra...** vagy **Csatlakozás...**), a **Gépnév** és az **Üzemidő** adatokat, a **CPU-hőm.**, a **CPU**, a **Memória** és a **Lemez** kihasználtságát, az UAVcast-Pro szolgáltatásokat és állapotukat, valamint a drón hálózati címeit (LAN és VPN). Itt vannak a gombok is az [UAVcast-Pro távoli megnyitásához](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-uavcast/): a **Megnyitás proxyn át**, és ha a drón a VPN-en van, a **Megnyitás VPN-en át**.

A **MAVLink / Repülésvezérlő** kártya azt mutatja, amit a repülésvezérlő jelez: **ÉLESÍTVE** vagy **LEFEGYVEREZVE** állapotot, a **FAILSAFE** és a **GCS failsafe** jelzéseket, az **Akku** értékét, a **GPS** adatait (műholdak és rögzítés), a **Magasság** és az **Irány** értékét.

> **Forró napokon figyelje a CPU-hőmérsékletet**
>
> A forrón futó Raspberry Pi lelassul, és a videó szenved meg elsőként. Ha a **CPU-hőm.** repülés közben emelkedik, lásd: [Alulfeszültség és throttling](https://docs.uavmatrix.com/hu/troubleshooting/undervoltage-and-throttling/).

### Csatlakoztatott földi állomások

A kártyák alatt a **Csatlakoztatott földi állomások** lista azokat a földi állomásokat mutatja, amelyek a drón adatfolyamait fogadják, a **Videó** és **Telemetria** kapcsolókkal, valamint a **Szünet** / **Folytatás** gombokkal. A **GCS hozzáadása** gomb (csak tulajdonosoknak és adminoknak) egy másik földi állomást rendel a drónhoz. Ez ugyanazt az adatfolyam-hozzárendelést hozza létre, mint a **Hálózat → Adatfolyam-hozzárendelések** menüpontban, a földi állomás következő szabad portjaival, és elküldi az új célt a drónnak. Lásd: [Adatfolyam-hozzárendelések](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/).

## Terminál

Böngészőben futó SSH-munkamenet a társszámítógéphez, a Fleet Manager titkosított kapcsolatán keresztül. Nincs szükség porttovábbításra és VPN-re. Csak tulajdonosok és adminok használhatják. A drónnak online állapotban kell lennie.

A parancshéj megnyitásához válassza a **Csatlakozás** gombot. A gyorsparancs-gombok gyakori ellenőrzéseket futtatnak le Ön helyett: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` és `ps aux`. A **Kapcsolat bontása** gomb lezárja a munkamenetet.

![Terminál fül SSH-munkamenettel, df -h kimenettel és gyorsparancs-gombokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Terminál fül egy terepi drónhoz csatlakozva, a df -h gyorsparancs futtatása után.*

> **Ez élő parancshéj a légi járművön**
>
> A terminál valódi parancshéj a társszámítógépen. Szolgáltatások vagy a hálózat újraindítása, miközben a drón a levegőben van, megszakíthatja a telemetriát és a videót. Földön használja, hacsak nem ismeri pontosan egy parancs hatását.

## Naplók

Élő nézet a drón által a Fleet Managernek küldött telemetriai és heartbeat-üzenetekről, a **Telemetria** és a **Heartbeat** szűrőkkel, az **Automatikus görgetés** kapcsolóval, a **Szünet** gombbal és a törléssel. A **Naplók letöltése** gomb a képernyőn látható tartalmat egy szövegfájlba menti (`mavlink-log-<id>-<time>.txt`), amely hasznos, ha a hibajegy számával e-mailben elküldi a támogatásnak (a hibajegyekhez csak kép csatolható).

Ez élő napló, nem repülési naplók archívuma. A Fleet Manager a telemetriát a [repülési előzményekhez](https://docs.uavmatrix.com/hu/fleet-manager/map/flight-history/) tárolja, de a DataFlash- és `.tlog`-fájlokat nem tárolja és nem exportálja. Ezek a repülésvezérlőn és a földi állomás szoftverében maradnak.

![Naplók fül görgethető telemetria- és heartbeat-bejegyzésekkel, a Telemetria, Heartbeat és Automatikus görgetés kapcsolókkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Naplók fül, amely TELEMETRY és HEARTBEAT bejegyzéseket streamel, a Telemetria, Heartbeat és Automatikus görgetés kapcsolókkal bekapcsolva.*

## Műveletek

A **Rendszerműveletek** részben a **Újraindítás** (a társszámítógép újraindítása) és a **Leállítás** (a társszámítógép kikapcsolása) gomb található. Mindkettőhöz a drónnak online állapotban kell lennie. A megerősítéshez be kell írnia a művelet nevét.

Ezek csak a társszámítógépre hatnak, nem a repülésvezérlőre. A leállítást távolról nem lehet visszavonni: valakinek ki- és visszakapcsolnia kell a drónt.

![Műveletek fül a Rendszerműveletek kártyával és az Újraindítás és Leállítás gombokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Műveletek fül a megnyitott Újraindítás megerősítése párbeszédablakkal, amely a reboot szó beírását kéri.*

## Átnevezés

Válassza az **Átnevezés** gombot, adja meg az új nevet az **UAV szerkesztése** ablakban, majd mentse. A név akkor szinkronizálódik az UAVcast-Pro szoftverrel, amikor a drón online.

## Eltávolítás

Az **Eltávolítás** gomb törli a drónt a szervezetből, és megszünteti a párosítását. Lásd: [Drón újrapárosítása, eltávolítása vagy áthelyezése](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/
