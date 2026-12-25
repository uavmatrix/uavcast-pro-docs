# A drón Offline állapotú a Fleet Managerben

> A párosított UAV Offline vagy Újrapárosítás szükséges állapotú a Fleet Managerben? Ellenőrizze a drón internetét, a 8883-as kimenő portot, az UAVcast-Pro Flottakezelés részét és a licencet.

Az UAV párosítva van, de a Fleet Manager **Offline** állapotot mutat (szürkén a flottatérképen), a telemetriája befagyott, vagy **Újrapárosítás szükséges** jelvény látszik rajta.

A Fleet Manager akkor jelöli offline-nak az UAV-t, ha 20 másodperce nem érkezett tőle üzenet. A drón titkosított MQTT-kapcsolaton keresztül beszél a Fleet Managerrel, a saját internetkapcsolatán.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Offline, és az UAVcast-Pro Flottakezelés része Nincs kapcsolat állapotot mutat | A drónnak nincs internete, vagy a 8883-as port blokkolva van | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Újrapárosítás szükséges jelvény, vagy a This UAV must be re-paired üzenet | A drón régi tanúsítványt használ | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline közvetlenül az UAVcast-Pro újratelepítése vagy visszaállítása után | A párosítás a drónon törlődött | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, de nincs pozíció vagy akkumulátor-adat | A repülésvezérlő nincs összekötve az UAVcast-Pro-val | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/#check-4) |

## 1. ellenőrzés: A drón kapcsolata a Fleet Managerrel

1. Az UAVcast-Pro szoftverben, a drónon nyissa meg a **Flottakezelés** részt. A **Fleet-kapcsolat** mezőben látszik, hogy **Csatlakozva** vagy **Nincs kapcsolat** állapotban van-e, az **Utoljára csatlakozva** mezőben pedig az utolsó csatlakozás ideje.
2. Ha **Nincs kapcsolat** állapotban van, ellenőrizze, hogy a drónnak van-e internete: nézze meg a **Műszerfal** **Mobilhálózat** sorát, vagy futtassa a `curl -I https://fleet-manager.uavmatrix.com` parancsot az eszközön. Előbb javítsa meg a kapcsolatot a [Van modem, de nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/) oldal szerint.
3. A drónnak tudnia kell **kimenő TCP-kapcsolatot nyitni a 8883-as portra** (MQTT TLS-en keresztül). Egyes céges hálózatok, a nyilvános Wi-Fi és néhány IoT SIM-csomag csak webes portokat enged át. Próbáljon másik hálózatot, vagy kérje meg a szolgáltatót, hogy nyissa meg a 8883-as portot.
4. Ellenőrizze az eszköz dátumát és idejét a `date` paranccsal. A kapcsolat tanúsítványokat használ, amelyek rossz órájú eszközön nem működnek.
5. Győződjön meg róla, hogy a drón licence még aktív (**Alkalmazás → Licenckezelő**).

## 2. ellenőrzés: Újrapárosítás szükséges

A Fleet Manager megváltoztatta, hogyan csatlakoznak a drónok, ezért a korábban párosított UAV-ket egyszer újra kell párosítani. Semmi nem vész el: az UAV megtartja a nevét és az előzményeit, így a Fleet Managerben nem kell eltávolítani.

1. Az UAVcast-Pro szoftverben, a drónon nyissa meg a **Flottakezelés** részt, nyomja meg a **Lecsatlakozás a Fleetről** gombot, majd erősítse meg.
2. Nyomja meg a **Csatlakozás a Fleet Managerhez** gombot. Megjelenik egy 8 számjegyű **Párosítási kód** visszaszámlálóval.
3. A Fleet Managerben lépjen a **Flotta → Eszköz párosítása** menübe, válassza ki a szervezetet, és írja be a kódot.

## 3. ellenőrzés: A drón elvesztette a párosítását

Az adatbázis alaphelyzetbe állításával járó újratelepítés, az **Adatbázis alaphelyzetbe állítása** gomb vagy a **Lecsatlakozás a Fleetről** gomb eltávolítja a párosítást a drónon, így a drón nem küld többé adatot. Párosítsa újra a 2. ellenőrzés szerint. Ha ugyanabba a szervezetbe párosít, a rendszer a meglévő UAV-bejegyzést használja újra.

## 4. ellenőrzés: Online, de nincs telemetria

A pozíciót, az akkumulátort és a repülési módot a repülésvezérlő szolgáltatja. Ha az UAV online, de ezek a mezők üresek, az UAVcast-Pro nem éri el a repülésvezérlőt: lásd [Nincs MAVLink-heartbeat a repülésvezérlőtől](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/).

## Még mindig offline?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) a drónról, az **Összes napló** kiválasztásával, és küldje el a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre az UAV nevével és a szervezettel együtt. További Fleet Manager-problémákat a [Fleet Manager hibaelhárítása](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/) oldal ismertet.

Kapcsolódó: [Fleet Manager-párosítás az UAVcast-Pro-ban](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/
