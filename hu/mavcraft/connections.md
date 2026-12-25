# Kapcsolatok

> Csatlakozzon a MavCraft GCS-sel USB-n, UDP-n vagy TCP-n, vagy UAVcast-drónhoz 4G vagy 5G hálózaton a Connect ID-jával. Adjon hozzá járműveket, mentsen flottákat, és próbálja ki a demót.

A **Kapcsolatok** panelt a felső sávban lévő kapcsolatjelzőre kattintva nyithatja meg. Itt látja, mihez csatlakozik, és itt csatlakozhat, adhat hozzá járműveket, és próbálhatja ki a demót.

![A Kapcsolatok panel, UDP-kapcsolattal](https://docs.uavmatrix.com/hu/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Kétféle csatlakozás

A **Csatlakozás** szakasznak két füle van:

- **Helyi:** a közelben lévő jármű USB-n, telemetriarádión, Wi-Fi-n vagy a számítógép egyik hálózati portján keresztül.
- **UAVcast 4G/5G:** az interneten bárhol futó, UAVcast-Pro szoftvert használó drón 4G vagy 5G hálózaton, porttovábbítás és VPN nélkül.

## Helyi kapcsolat létrehozása

![A Csatlakozás panel a Helyi fülön: a Jármű keresése gomb, a Csatlakozás indításkor jelölőnégyzet, és a Kézi kapcsolat lehetőségei: Soros, UDP és TCP, figyelési porttal és a Csatlakozás gombbal](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Nyissa meg a **Kapcsolatok** panelt, és maradjon a **Helyi** fülön.

2. Kattintson a **Jármű keresése** gombra. A MavCraft az UDP 14550-es portján, a TCP 5760-as portján, valamint az USB-s autopilótákon és telemetriarádiókon keresi a járművet. Ha ez minden indításkor történjen meg, kapcsolja be a **Csatlakozás indításkor** lehetőséget.

3. Vagy válasszon egy kapcsolatot a **Legutóbbi** listából, vagy nyissa meg a **Kézi kapcsolat** részt, és válassza ki a típust:

   - **Soros:** válassza ki a portot és a baud-sebességet (9600 és 921600 között).
   - **UDP:** a figyelési port (a szokásos a 14550).
   - **TCP:** a gazdagép és a port. A szimulátor a TCP 5760-as porton figyel.

## Csatlakozás UAVcast-drónhoz (4G/5G)

Először a drónon:

![Az UAVcast-Pro Földi állomások oldala: a Közvetlen kapcsolat kapcsoló be van kapcsolva, a Connect ID mezőnél pedig a Másolás gomb látszik](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Az UAVcast-Pro szoftverben nyissa meg a **Földi állomások** oldalt.
2. Kapcsolja be a **Közvetlen kapcsolat** lehetőséget, és másolja ki a drón **Connect ID**-ját. 64 karakter hosszú, és a 0-tól 9-ig terjedő számjegyeket és az a-tól f-ig terjedő betűket használja.

Ezután a MavCraftban:

![A Kapcsolatváltás panel, az UAVcast 4G/5G fül kiválasztva: egy Connect ID mező, egy Név mező, egy inaktív Jármű hozzáadása gomb, és az Ennek a számítógépnek a Connect ID-ja hivatkozás](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Nyissa meg a **Kapcsolatok** panelt, és válassza az **UAVcast 4G/5G** fület.
2. Illessze be a Connect ID-t. Ha szeretné, adjon nevet a drónnak, majd válassza a **Csatlakozás** lehetőséget.
3. A MavCraft a **Jóváhagyásra vár** üzenetet és egy jóváhagyó kódot jelenít meg. Az UAVcast-Pro szoftverben a **Földi állomások › Közvetlen kapcsolat** alatt írja be ezt a kódot a kérésnél, és engedélyezze.

![Az UAVcast-Pro jóváhagyási kérése: a MavCraft csatlakozni szeretne, hat kódmezővel a 6 jegyű kódnak, és a Elutasítás, Csak megtekintés engedélyezése és Engedélyezés gombokkal](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Az engedélyezés után a telemetria és a videó magától elindul. A jelzőn látszik, hogy az útvonal **Közvetlen** vagy **Relé**. Átjátszót csak akkor használ a rendszer, ha a közvetlen útvonal blokkolva van, és a kapcsolat mindkét esetben titkosítva marad.

Ha kódra van szüksége, a számítógép saját Connect ID-ját is lemásolhatja az **Ennek a számítógépnek a Connect ID-ja** lehetőséggel. Csak olyan kérést engedélyezzen, amely a várt kódot mutatja, mert a nevek hamisíthatók.

> **megjegyzés**
>
> A Közvetlen kapcsolat bekapcsolásához a drónon rendszergazdai fiók kell az UAVcast-Pro szoftverben. Olyan drónon, amelyen nincs ilyen fiók, a kapcsolat kikapcsolva marad.

## Jármű hozzáadása

Kattintson a **Jármű hozzáadása** gombra, ha egyszerre több járművet szeretne repülni. A már csatlakoztatott járművek csatlakozva maradnak. Az új jármű saját kapcsolatán magától csatlakozik a flottához: UAVcast fülön egy Connect ID-val, vagy a Helyi fülön UDP-porttal, TCP-címmel vagy USB-porttal.

Minden járműhöz külön kapcsolat kell. Ha két jármű rendszerazonosítója megegyezik, a MavCraft felajánlja, hogy az egyiknek új azonosítót ad, ami újraindítja az adott drón autopilótáját. Ehhez a drónnak előbb lefegyverezve kell lennie.

## Az állapotkártya

![Az állapotkártya csatlakozás közben: a Csatlakozva címke a Lecsatlakozás gombbal, egy mentés gomb és a Jármű hozzáadása gomb, valamint egy UDP-kapcsolat sor a ⋯ menüjével](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

A tetején lévő állapotkártya mutatja, hány kapcsolat van nyitva, és hány jármű van rendben, várakozik vagy elveszett. Minden kapcsolat egy sort kap:

- A **Járművek szűrése** a nevük vagy kapcsolatuk alapján keres járművet.
- A sor **⋯** menüjében vannak a kapcsolat műveletei, például a Connect ID másolása vagy a kapcsolat bezárása.
- **Kattintson duplán** a névre az átnevezéshez.
- Az **Összes lecsatlakoztatása** bezárja az összes kapcsolatot.

## Mentett flották

![A Mentett flották szakasz egy Survey team nevű flottával, három kapcsolattal, és gombokkal: mentés fájlba, törlés, megnyitás, és Flottafájl megnyitása](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-fleets.webp)

A **Mentett flották** egy kapcsolatcsoportot egy néven tart meg, így több járművet is megnyithat egyszerre. Csatlakoztassa a drónjait, majd nyomja meg a **Jármű hozzáadása** melletti mentés gombot. A **Megnyitás** gombra kattintva mindegyikhez újra csatlakozhat, vagy a flottát fájlba mentheti, és egy másik számítógépen megnyithatja.

## Saját pozíció

![A Saját pozíció szakasz: forrás GPS soros/USB-n, soros port, 9600 baud, Még nincs jel, és A pozíció elvesztése után 3 másodperc](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-position.webp)

Megmondja a MavCraftnak, hol **Ön** van. A követő funkcióhoz és az antennakövetőkhöz erre van szükség. Válasszon egy **Forrást**:

- **GPS soros/USB-n:** a számítógéphez csatlakoztatott GPS-vevő.
- **NMEA TCP-n** vagy **UDP**: egy telefonos alkalmazás, amely Wi-Fi-n osztja meg a GPS-adatait.
- **Ez a számítógép helye:** egyszerű, de gyakran csak tíz méteres pontosságú.

Az **A pozíció elvesztése után** azt adja meg, meddig vár a követés új pozícióra, mielőtt a jármű megállna és a helyén maradna.

## Demó

![A Demó szakasz a Kapcsolatok panelen: egy Bemutató mód indítása gomb, és egy gomb, amely további szimulátorokat nyit meg, rövid leírással](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

A **Demó** négy szimulált drónt indít, amelyek magától repülnek egy missziót, videóval, figyelmeztetésekkel és szimulált légiforgalommal. Itt semmi nem érinti a valódi hardvert. Bármikor átveheti az irányítást: válthat módot, élesíthet vagy tölthet fel missziót. Ha valódi járművet csatlakoztat, a demó véget ér.

- A **Bemutató mód indítása** elindítja a négydrónos demót.
- A **További szimulátorok** alatt egyetlen ArduCopter vagy PX4 szimulátort indíthat, 2-tól 20-ig terjedő multikopterből álló rajt, vagy léggömb- vagy rakétarepülést.
- Rajhoz válassza ki a multikopterek számát, a talajon elfoglalt elrendezést (vonal, rács vagy kör) és a köztük lévő távolságot, 3 és 50 m között.

A demó mindenhol jelzi magát, ahol fut. Ugyanonnan állítsa le.

## Haladó

A **Haladó** szakaszban azok a beállítások vannak, amelyeket a legtöbben soha nem változtatnak meg.

### Földi állomás

![A Földi állomás beállításai: MAVLink rendszerazonosító 255, Heartbeat küldése bekapcsolva, Csak megtekintés ezen az eszközön kikapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink rendszerazonosító:** az azonosító, amellyel ez az alkalmazás küld, 1 és 255 között. A 255 a szokásos földi állomás-azonosító. Másikat használjon, ha két földi állomás irányít ugyanazt a járművet.
- **Heartbeat küldése:** jelzi a járműnek, hogy van földi állomás. A [GCS failsafe](https://docs.uavmatrix.com/hu/mavcraft/settings/safety/#gcs-link) ehhez kell.
- **Csak megtekintés ezen az eszközön:** megakadályozza, hogy ez az alkalmazás bármit küldjön, ami megváltoztatja a járművet. Egyszerű UDP- vagy TCP-kapcsolaton ezt csak a MavCraft érvényesíti, a jármű nem.

### MAVLink továbbítás

![A MAVLink továbbítás beállításai: Engedélyezés kikapcsolva, és Gépnév: localhost:14445](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-forwarding.webp)

Mindent továbbküld, amit a jármű küld, egy másik programnak, például a QGroundControlnak vagy saját szkriptnek. A program címét és portját írja be a **Gépnév** mezőbe.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK) beállítása

![A Cursor-on-Target beállításai: Járművek küldése kikapcsolva, cím 239.2.3.1:6969, hívójel UAV, és Megjelenítés baráti egységként](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-cot.webp)

Megjeleníti a járműveit a térképen az ATAK, WinTAK és iTAK alkalmazásban.

1. Kapcsolja be a **Járművek küldése** lehetőséget.
2. Ha a TAK-eszközök ugyanazon a hálózaton vannak, hagyja meg a `239.2.3.1:6969` címet. Ellenkező esetben írja be egy TAK-eszköz címét vagy egy TAK-szerver UDP-bemenetének címét.
3. Válassza ki a **Hívójel** értéket. A jármű azonosítója hozzáfűződik, például UAV-1.

### Telemetriaráták

![A telemetriaráták beállításai: Ráták: Auto, körülbelül 3,7 kB/s a járműtől](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-rates.webp)

Milyen gyakran küldi a jármű az adatait. A legtöbb kapcsolathoz az **Auto** a megfelelő. Lassú rádióhoz válassza az **Egyéni** lehetőséget, és csökkentse a rátákat, amíg a becslés bele nem fér a sávba. Egy 57600 baud-os rádió körülbelül 5 kB/s-ot visz. A **Jármű** lehetőség a járműn beállított rátákat hagyja meg.

### Üzenetek aláírása

![Az Üzenetek aláírása beállításai: jelmondat-mező a Kulcs készítése és a Véletlen kulcs gombokkal, a kulcs, Kulcs küldése a járműre, Kulcs eltávolítása a járműről, Kapcsolataim aláírása, és Aláíratlan üzenetek elfogadása](https://docs.uavmatrix.com/hu/img/mavcraft/settings/link-signing.webp)

Az aláírás bekapcsolásával csak az azonos kulccsal rendelkező földi állomás irányíthatja a járművet.

1. Csatlakozzon olyan kapcsolaton, amelyben megbízik, például USB-n.
2. Írjon be egy jelmondatot, és kattintson a **Kulcs készítése** gombra, vagy kattintson a **Véletlen kulcs** gombra.
3. Kattintson a **Kulcs küldése a járműre** gombra.
4. Kapcsolja be a **Kapcsolataim aláírása** lehetőséget, és csatlakozzon újra.

A Mission Plannerben ugyanaz a jelmondat ugyanazt a kulcsot adja. Őrizzen meg belőle másolatot. Ha elveszíti a kulcsot, csatlakozzon ArduPilot járműhöz USB-n, amely kulcs nélkül is működik, és ott távolítsa el a kulcsot.

Source: https://docs.uavmatrix.com/hu/mavcraft/connections/
