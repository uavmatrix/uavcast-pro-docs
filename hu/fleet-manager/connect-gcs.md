# Földi állomás csatlakoztatása

> Csatlakoztassa a QGroundControl vagy Mission Planner laptopot a szervezet VPN-jéhez egyetlen Tailscale-paranccsal, és kezdjen el drónvideót és telemetriát fogadni.

A földi állomás (GCS) az a laptop vagy számítógép, amelyen a pilóta a QGroundControlt, a Mission Plannert vagy hasonló szoftvert futtatja. Ahhoz, hogy a drón videóját és telemetriáját a Fleet Manageren keresztül fogadja, a földi állomás csatlakozik a szervezet privát VPN-jéhez. Ezután az [adatfolyam-hozzárendelésekkel](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/) döntheti el, mely drónok küldjenek adatfolyamot neki.

Egy földi állomás csatlakoztatása körülbelül öt percet vesz igénybe.

## Mielőtt elkezdi

- **Tulajdonos vagy admin szerepkör.** A Megfigyelők látják a **Hálózat** oldalt, de nem látják a hitelesítési kulcsot és a csatlakozási parancsot, nem engedélyezhetnek VPN-t, és nem állíthatnak be eszközöket. Számukra ez jelenik meg: *Kérje meg a szervezet egyik tulajdonosát vagy adminisztrátorát, hogy csatlakoztasson új eszközt a VPN-hez.*
- **A VPN engedélyezve van** a szervezetnél. Ha a **Hálózat** oldalon a **VPN-hálózat engedélyezése** gomb látszik, előbb ezt válassza ki. Lásd: [Hálózat és VPN](https://docs.uavmatrix.com/hu/fleet-manager/network/).
- **Rendszergazdai jogosultság a földi állomás** számítógépén, a Tailscale telepítéséhez és egy parancs futtatásához.
- Legalább egy drón [párosítva](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/), és csatlakoztatva a VPN-hez.

> **A Fleet Manager saját VPN-szervert üzemeltet**
>
> A szervezet hálózata a Tailscale kliensét használja, de a Fleet Manager saját vezérlőszerverét, nem egy tailscale.com-fiókot. Nincs szükség Tailscale-regisztrációra. Ha a számítógép már másik Tailscale-hálózaton van, az alábbi parancs átviszi a szervezet hálózatára.

## A földi állomás csatlakoztatása a VPN-hez

1. **Telepítse a Tailscale-t** a földi állomáson a [tailscale.com/download](https://tailscale.com/download) oldalról (Windows, macOS vagy Linux).

2. **Másolja ki a csatlakozási parancsot.** A Fleet Managerben nyissa meg a **Hálózat** oldalt, maradjon az **Eszközök** fülön, és keresse meg az **Eszköz csatlakoztatása** részt. A **GCS csatlakozási parancs** alatt másolja ki a parancsot. Ez így néz ki:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Eszköz csatlakoztatása kártya a csak GCS-számítógépre vonatkozó figyelmeztetéssel és a tailscale up paranccsal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Hálózat → Eszközök → Eszköz csatlakoztatása, a csak GCS-számítógépre vonatkozó figyelmeztetéssel és a parancs melletti másolás gombbal (a hitelesítési kulcs elmosva).*

   > **Csak a földi állomáson**
   >
   > Ne illessze be ezt a parancsot az UAVcast-Pro szoftverbe, és ne futtassa a drónon. A drónok a párosítás során, vagy az ugyanezen az oldalon található **Küldés a drónra** gombbal csatlakoznak a VPN-hez.

3. **Futtassa a parancsot rendszergazdaként.**

   - Windows: nyissa meg a **Terminál** vagy a **PowerShell** alkalmazást a **Futtatás rendszergazdaként** lehetőséggel, és illessze be a parancsot.
   - macOS és Linux: illessze be egy terminálba, a parancs elé írva a `sudo` szót.

   Ha a parancs hiba nélkül lefut, a számítógép már a hálózaton van. A `tailscale status` parancs kilistázza a drónokat és a többi eszközt, amelyeket lát.

4. **Keresse meg a számítógépet a Csatlakoztatott eszközök között.** Visszatérve a Fleet Managerbe, a számítógép a **Csatlakoztatott eszközök** között jelenik meg a gépnevével és a `100.x.y.z` címmel. Ha néhány másodpercen belül nem látszik, válassza a **Szinkronizálás** gombot. Az új eszköz típusa **Ismeretlen**, és egy sáv jelzi, hány eszközt kell még beállítani.

5. **Jelölje meg földi állomásként.** A **Típus** oszlopban válassza a **Beállítás** lehetőséget. Jelölje ki a **Földi irányítóállomás (GCS)** lehetőséget, majd válassza a **Folytatás** gombot, végül a **Beállítás befejezése** gombot.

   ![Eszközbeállító varázsló: Milyen típusú eszköz ez? A földi irányítóállomás van kiválasztva](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Beállítás párbeszédpanel: Milyen típusú eszköz ez? A Földi irányítóállomás (GCS) van kiválasztva egy ops-laptop-03 nevű laptopnál.*

A számítógép mostantól a **GCS** jelvényt kapja, és megjelenik a **Földi állomás** listában, amikor adatfolyam-hozzárendelést ad hozzá.

> **A földi állomásokat személy vagy beosztás szerint nevezze el**
>
> Az eszköz műveletmenüjében (a **⋯** gomb) használja az **Átnevezés** lehetőséget, és adjon neki olyan nevet, mint „Terepi laptop – Észak csapat”. Nagy flottában sokkal könnyebb átlátni a hozzárendelési listákat.

## Drón fogadásának megkezdése

1. Nyissa meg a **Hálózat → Adatfolyam-hozzárendelések** menüpontot, és válassza a **Hozzárendelés hozzáadása** lehetőséget.

2. Válassza ki a **Drónt** és a **Földi állomást**, majd a **Hozzárendelés létrehozása** gombot. A drónnak online állapotban kell lennie.

3. Olvassa le a portokat a **Portok** oszlopból, például `5600 / 14550`.

4. A földi irányítószoftverben figyeljen ezekre a portokra:

   - **QGroundControl:** a 14550-es UDP-porton érkező telemetria automatikusan csatlakozik. A videóhoz nyissa meg az **Application Settings → Video** menüt (régebbi verziókban a **General** alatt), állítsa a **Source** beállítást **UDP h.264 Video Stream** értékre, az UDP-portot pedig a hozzárendelés videoportjára (az újabb verziókban az **UDP URL** `0.0.0.0:<port>`). További drónokhoz minden hozzárendelés telemetriaportjára adjon UDP-kapcsolatot az **Application Settings** menüben, a **Comm Links** alatt.
   - **Mission Planner:** a kapcsolódási legördülő listában válassza az **UDP** lehetőséget, majd a **Connect** gombot, és adja meg a telemetriaportot.

Részletek, többek között arról, hogyan fogadjon több drónt egy földi állomáson: [Adatfolyam-hozzárendelések](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/) és [Adatfolyam több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/).

## A hitelesítési kulcs

A parancs a szervezet hálózatához tartozó, újrafelhasználható kulcsot tartalmaz. 90 napig érvényes, és tetszőleges számú földi állomáson használható. A tulajdonosok és az adminisztrátorok a frissítés gombot választhatják ki az **Eszköz csatlakoztatása** kártyán, ha új kulcsot szeretnének létrehozni. A már csatlakozott földi állomások kapcsolata megmarad. Ha a kártyán a **Nincs elérhető érvényes hitelesítési kulcs. Eszközök csatlakoztatásához hozzon létre új kulcsot.** üzenet látszik, a kulcs lejárt. Hozzon létre újat.

## Földi állomás eltávolítása

A **Hálózat → Eszközök** oldalon nyissa meg az eszköz műveletmenüjét, és válassza az **Eszköz eltávolítása** lehetőséget. Ez kiveszi a VPN-ből, és törli a hozzá tartozó adatfolyam-hozzárendeléseket. Ha később újra csatlakoztatni szeretné, futtassa újra a csatlakozási parancsot.

## Hibaelhárítás

- **A parancs hibát ad vagy időtúllépés történik:** ellenőrizze, hogy a számítógép eléri-e a `https://vpn-connect.uavmatrix.com` címet, és hogy a kulcs nem járt-e le.
- **A földi állomás csatlakozott, de nincs telemetria vagy videó:** ellenőrizze, hogy van-e hozzárendelés, hogy a **Videó** és a **Telemetria** be van-e kapcsolva, és hogy a földi irányítószoftver figyel-e a hozzárendelés portjain. A Windows tűzfala gyakran blokkolja az újonnan telepített alkalmazások bejövő UDP-forgalmát. Lásd: [Nincs telemetria a földi irányítóállomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/) és [Nincs videó a földi irányítóállomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/).
- **Nem érhető el a drón a VPN-en keresztül:** lásd: [A VPN csatlakozott, de a drón nem érhető el](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/
