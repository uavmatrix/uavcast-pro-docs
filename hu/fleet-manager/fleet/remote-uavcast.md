# UAVcast-Pro távoli megnyitása

> Érje el a drón UAVcast-Pro beállításait bárhonnan a Fleet Managerben: a beépített proxyn át VPN nélkül, vagy közvetlenül a szervezet VPN-jén.

A drón UAVcast-Pro beállításait (kamera, modem, földi állomások stb.) úgy is módosíthatja, hogy nincs a drónnal azonos hálózaton. Az [UAV oldalán](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/) az **UAVcast alkalmazás** kártyán két gomb található:

| Gomb | Kapcsolódás módja | Mire való |
| --- | --- | --- |
| **Megnyitás proxyn át** | A Fleet Manager titkosított kapcsolatán keresztül a drónig. Bármely online drónnál működik, VPN nem szükséges. | Beállítások módosítása és alapvető kezelés. |
| **Megnyitás VPN-en át** | Közvetlenül megnyitja a `http://<drone VPN address>` címet. Csak akkor látható, ha a drón a szervezet VPN-jén van, és a számítógépének is ezen a VPN-en kell lennie. | Mindent, beleértve az élő repülési térképet és a telemetriát. |

A proxy a tulajdonosok és adminok számára érhető el. A Fleet Manager a megfigyelők elől elzárja, ezzel az üzenettel: **Hozzáférés megtagadva. Az UAVcast távolról csak adminisztrátorok érhetik el.**

## Megnyitás proxyn át

1. Az UAV oldalán válassza a **Megnyitás proxyn át** gombot.
2. Olvassa el a **UAVcast távoli elérése proxyn keresztül** párbeszédablakot, majd válassza a **Folytatás** gombot.
3. Az UAVcast-Pro új lapon nyílik meg, az **Alkalmazás** oldalon. Jelentkezzen be a drón UAVcast-Pro felhasználójával: a proxy nem továbbítja a Fleet Manager bejelentkezését. (Ha a drónon még nincs UAVcast-Pro-felhasználó, bejelentkezés nélkül nyílik meg.)

![UAVcast távoli elérése proxyn keresztül párbeszédablak a nem elérhető funkciók listájával](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*UAVcast távoli elérése proxyn keresztül párbeszédablak, amely felsorolja a nem elérhető WebSocket-funkciókat: az élő telemetriát, a MAVLink-kapcsolat állapotát és a repülési térképet.*

A proxy a szokásos oldalkéréseket továbbítja, az élő kapcsolatokat nem. **A WebSocket-funkciók nem érhetők el** azt jelenti, hogy ezek nem működnek rajta keresztül:

- az élő telemetria és a valós idejű frissítések
- a MAVLink-kapcsolat állapota
- a repülési térkép

Minden kérésnek 30 másodperce van a befejezésre. Lassú kapcsolaton a nagy oldalak időtúllépéssel megszakadhatnak: **A kérés időtúllépés miatt megszakadt. Lehet, hogy az UAVcast nem érhető el.** Ha a drón offline, a következő üzenetet kapja: **A drón offline. Az UAVcast felülete nem érhető el.**

> **Legyen óvatos a hálózati beállításokkal a proxyn keresztül**
>
> A proxy a drón saját internetkapcsolatán fut. Ha módosítja a modemet, a hálózati prioritást vagy a VPN-beállításokat, és a drón elveszíti az internetet, a proxy vele együtt kiesik, és a javításhoz helyi hozzáférés kell.

## Megnyitás VPN-en át

Csatlakoztassa a számítógépét a szervezet VPN-jéhez ugyanúgy, mint egy földi állomást (lásd: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/)). Ezután a **Megnyitás VPN-en át** gomb közvetlenül megnyitja a drón felületét, minden élő funkcióval. Minden olyan feladathoz ez a jobb választás, amely a beállítások módosításánál többet igényel.

Source: https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-uavcast/
