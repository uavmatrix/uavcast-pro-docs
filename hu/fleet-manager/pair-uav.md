# Első drón hozzáadása

> Párosítson egy UAVcast-Pro drónt a Fleet Manager szervezetével 8 számjegyű párosítási kóddal, válassza ki a VPN-hozzáférést, és lássa élőben a flottatérképen.

A párosítás egy UAVcast-Pro szoftvert futtató drónt köt a szervezetéhez. Párosítás után a drón tanúsítvány-hitelesítésű kapcsolatot tart fenn a Fleet Managerrel, és újraindítás vagy hálózatváltás után magától újracsatlakozik. Minden drónt egyszer kell párosítani, ez körülbelül két percet vesz igénybe.

Két böngészőfülön dolgozik: a drón UAVcast-Pro webes felületén és a Fleet Managerben. Tartsa nyitva mindkettőt.

## Mielőtt elkezdi

- **Telepített UAVcast-Pro aktivált licenccel.** Az UAVcast-Pro licenc nélkül nem indítja el a párosítást, és ezt jeleníti meg: **Nem található érvényes licenc. Először aktiválja a licencét.** Lásd: [Licenc aktiválása](https://docs.uavmatrix.com/hu/get-started/license-activation/).
- **A licenc a szervezet egyik tagjáé.** A Fleet Manager összeveti a licenc tulajdonosának e-mail-címét az UAVmatrix áruházban a tagjai e-mail-címeivel. Lásd: [Licencek és helyek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).
- **Tulajdonos vagy admin szerepkör** a szervezetben. A megfigyelők nem látják az **Eszköz párosítása** gombot. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/).
- **Internetkapcsolat a drónon** Etherneten, Wi-Fi-n vagy mobilmodemen keresztül, a kimenő HTTPS (TCP 443) és a TCP **8883** porttal. A 8883-as port viszi a titkosított MQTT-kapcsolatot a Fleet Managerhez.
- **Aktuális UAVcast-Pro 6 kiadás.** A párosítás az UAVcast-Pro szoftverben a **Kezelés → Flottakezelés** menüpontból indul. A Fleet Managerből történő élesítéshez, lefegyverzéshez és repülés előtti kalibráláshoz az UAVcast-Pro 6.3.0_rc13 vagy újabb verzió kell. A Fleet Manager verziójelvénnyel jelöli a régebbi drónokat.

## A drón párosítása

1. **Kérjen párosítási kódot az UAVcast-Pro szoftverben.** Nyissa meg a drón webes felületét. Az oldalsávban a **Kezelés** alatt válassza a **Flottakezelés** pontot, majd a **Csatlakozás a Fleet Managerhez** gombot. Az UAVcast-Pro megjeleníti a 8 számjegyű **Párosítási kódot**, az **Lejár** visszaszámlálót és a **Várakozás a Manager párosítás-megerősítésére...** üzenetet.

   ![UAVcast-Pro Csatlakozás a Fleet Managerhez kártya a Csatlakozás a Fleet Managerhez gombbal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Flottakezelés párosítás előtt. A Csatlakozás a Fleet Managerhez gomb kiválasztása után megjelenik a 8 számjegyű kód, a Lejár visszaszámláló és a Várakozás a Manager párosítás-megerősítésére... üzenet.*

   > **A kód 5 percig érvényes**
   >
   > Ha a visszaszámláló lejár, mielőtt beírná a kódot, válassza újra a **Csatlakozás a Fleet Managerhez** gombot. Mindig a képernyőn most látható kódot írja be: az UAVcast-Pro csak a legújabb kódra vár.

2. **Nyissa meg a Fleet Managerben az Eszköz párosítása lehetőséget.** Lépjen a **Flottára**, és válassza az **Eszköz párosítása** gombot. Megnyílik az **UAV párosítása** varázsló.

3. **Válassza ki a szervezetet.** A **Szervezet** lépésnél válassza ki azt a szervezetet, amelyhez a drónnak tartoznia kell, és válassza a **Folytatás** gombot. A lista csak azokat a szervezeteket mutatja, ahol Ön tulajdonos vagy admin. Ha csak egy van, a Fleet Manager kiválasztja, és kihagyja ezt a lépést.

4. **Adja meg a kódot.** A **Párosítási kód** lépésnél írja be a 8 számjegyet, és válassza a **Folytatás** gombot. A Fleet Manager megkeresi a kódot, és az **Eszköz megerősítése** lépésre lép.

   ![UAV párosítása varázsló a Párosítási kód lépésnél, beírt 8 számjegyű kóddal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotta → Eszköz párosítása, Párosítási kód lépés, a folyamatjelzőn a Szervezet lépés már kész.*

5. **Erősítse meg az eszközt.** Ellenőrizze az UAVcast-Pro által küldött adatokat: **Név**, **Gépnév**, **OS**, **Architektúra** és **UAVcast-verzió**. Győződjön meg róla, hogy egyeznek az Ön előtt álló drónnal, majd válassza a **Párosítás befejezése** gombot. Ha a szervezetnél engedélyezve van a VPN, a gomb **Folytatás** feliratú, és a következő lépés a VPN.

   ![Eszköz megerősítése lépés a név, gépnév, OS, architektúra és UAVcast-verzió adatokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Eszköz megerősítése lépés: ellenőrizze, hogy a név, a gépnév, az OS, az architektúra és az UAVcast-verzió egyezik az Ön előtt álló drónnal.*

6. **Válassza ki a VPN-hozzáférést (csak ha a VPN engedélyezve van).** A **VPN-kapcsolat** lépés akkor jelenik meg, ha a szervezetnél [engedélyezve van a VPN](https://docs.uavmatrix.com/hu/fleet-manager/network/). VPN-nel a szervezet hálózatán lévő földi állomások közvetlenül, 4G-n, Wi-Fi-n vagy műholdas kapcsolaton keresztül, porttovábbítás nélkül kapják meg a drón videóját és telemetriáját.

   - A **VPN engedélyezése ennél az UAV-nál** jelölőnégyzet alapból be van jelölve. Az UAVcast-Pro a párosítás után azonnal csatlakozik a szervezet VPN-jéhez.
   - Ha a drón már egy Tailscale-hálózaton van, a Fleet Manager megjeleníti a **Meglévő VPN-kapcsolat észlelve** üzenetet, az adott hálózat szerverével és IP-címével. A jelölőnégyzet szövege **A meglévő VPN lecserélése a Fleet Manager hálózatára** lesz, és nincs bejelölve. Csak akkor jelölje be, ha azt szeretné, hogy a drón hagyja el jelenlegi hálózatát.

   Válassza a **Párosítás befejezése** gombot.

   ![VPN-kapcsolat lépés a VPN engedélyezése ennél az UAV-nál jelölőnégyzettel, bejelölve](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *VPN-kapcsolat lépés a három előnnyel felsorolva, és a bejelölt VPN engedélyezése ennél az UAV-nál jelölőnégyzettel.*

   > **A VPN cseréje megszakíthatja az SSH-munkamenetet**
   >
   > Ha egy meglévő Tailscale-kapcsolatot cserél le, és a drónhoz jelenleg használt SSH- vagy böngészőmunkamenet ezen fut, az a munkamenet megszakad. Mielőtt folytatja, csatlakozzon a drónhoz a helyi hálózaton, vagy utána használja annak új VPN-címét.

7. **Nevezze el a drónt.** Megjelenik a **A párosítás kész!** üzenet és az **UAV neve** mező. Adjon olyan nevet, amelyet a csapata felismer a térképen, például a gép lajstromjelét vagy a „Survey-14”-et, majd válassza a **Mentés** gombot. A név szinkronizálódik az UAVcast-Pro szoftverrel, amikor a drón online lesz. A drón oldalának megnyitásához válassza az **UAV megtekintése** gombot.

   ![A párosítás kész képernyő az UAV neve mezővel és az UAV megtekintése gombbal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *A párosítás kész! képernyő az UAV neve mezővel, amelyet a drón lajstromjelére módosítottak.*

Eközben az UAVcast-Pro, amely 5 másodpercenként ellenőriz, megkapja a drón tanúsítványát és kapcsolatbeállításait (és a VPN-kulcsot, ha VPN-t választott). A Flottakezelés oldala **Csatlakozva** állapotra vált.

## A kapcsolat ellenőrzése

A drón néhány másodpercen belül megjelenik a **Flotta** és a **Flottatérkép** oldalon. A jelvénye a következőt mutatja:

| Jelvény | Jelentés |
| --- | --- |
| **PÁROSÍTÁS** | A Fleet Manager kiadta a tanúsítványt, és a drón első heartbeat-üzenetére vár. |
| **ONLINE** | A drón csatlakozik. Az UAVcast-Pro 5 másodpercenként küld heartbeat-üzenetet. |
| **OFFLINE** | 20 másodpercig nem érkezett adat. A kártya mutatja, mikor látták utoljára a drónt. |

Ha a jelvény **PÁROSÍTÁS** állapotban marad, vagy **OFFLINE** lesz, a drónról ellenőrizze, hogy eléri-e a Fleet Managert a 8883-as porton:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

A `succeeded!` szóval végződő sor azt jelenti, hogy a port nyitott. Minden más esetben tűzfalra vagy olyan mobilszolgáltatóra gyanakodhat, amely blokkolja a portot. Lásd: [Drón offline állapot a Fleet Managerben](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/).

## Videó és telemetria küldése földi állomásra

A párosítás nem indít el adatfolyamot. A QGroundControlból vagy a Mission Plannerből való repüléshez [csatlakoztassa a földi állomást](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/) a VPN-hez, és adjon hozzá egy [adatfolyam-hozzárendelést](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/). A Fleet Manager minden hozzárendelésnek saját portblokkot ad (videó, hely a 2. kamerának és a hangnak, valamint telemetria), így egyszerre több drón is küldhet adatfolyamot egy földi állomásra. Az első drón az alapértelmezett 5600 és 14550 portot használja. A többiekét a hozzárendelés **Portok** oszlopából olvassa le.

## Ha a párosítás nem sikerül

| Üzenet | Ok és megoldás |
| --- | --- |
| **Érvénytelen párosítási kód** | Nincs ilyen kód. Ellenőrizze a számjegyeket, vagy kérjen új kódot az UAVcast-Pro szoftverben. |
| **Ez a párosítási kód lejárt** | Több mint 5 perc telt el. Válassza újra a **Csatlakozás a Fleet Managerhez** gombot az UAVcast-Pro szoftverben. |
| **Ezt a párosítási kódot már felhasználták** | A kódot már felhasználta Ön vagy egy munkatárs. Újrapárosítás előtt nézze meg a drónt a **Flotta** oldalon. |
| **A licenc a szervezet egyik tagjának sem a tulajdona** | A drónon lévő licenc olyan e-mail-címhez tartozik, amely nem tag. Hívja meg az illetőt, vagy kérje meg az ügyfélszolgálatot, hogy adja hozzá az e-mail-címet a fiókjához. Lásd: [Licencek és helyek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **A licenc lejárt** / **A licenc árát visszatérítették** | A drónon lévő licenc már nem aktív. Hosszabbítsa meg, vagy aktiváljon egy másik licencet az UAVcast-Pro szoftverben. |
| **Ez az UAV már párosítva van egy szervezettel** | A drón másik szervezethez tartozik. Előbb onnan el kell távolítani. Lásd: [Drón eltávolítása vagy átadása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/). |
| **Túl sok próbálkozás. Várjon egy percet, és próbálja újra.** | Egy percen belül több mint 10 kódellenőrzés vagy 5 párosítási kísérlet történt. Várjon egy percet. |

További okok és ellenőrzések: [Érvénytelen vagy lejárt párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/).

## Ugyanazon drón újrapárosítása

Ha a drónt ugyanabba a **szervezetbe** párosítja újra, megmarad a neve, a telemetriatörténete és az adatfolyam-hozzárendelései, csak a tanúsítványa újul meg. Erre akkor van szükség, ha az UAVcast-Pro szoftverben a **Lecsatlakozás a Fleetről** lehetőséget választotta, vagy ha a Fleet Manager megjeleníti az **Újrapárosítás szükséges** jelzést. Lásd: [A drón újrapárosítása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/
