# Szerepkörök és jogosultságok

> A Fleet Manager tulajdonos, admin és megfigyelő szerepköreinek pontos jogosultsági mátrixa: párosítás, repülési parancsok, terminál, missziók, VPN és csapat.

A Fleet Managerben három szerepkör van, szervezetenként beállítva. Valaki lehet admin az egyik szervezetben, és megfigyelő a másikban.

| Szerepkör | Röviden |
| --- | --- |
| **Tulajdonos** | Minden, amit egy admin megtehet, plusz a szervezet törlése és a tulajdonjog átadása. Szervezetenként pontosan egy van: aki létrehozta, vagy akire a tulajdonjogot átadták. |
| **Admin** | Üzemelteti a flottát: párosítja és eltávolítja a drónokat, parancsokat küld, megnyitja a terminált, missziókat tervez és tölt fel, kezeli a VPN-t és az adatfolyam-hozzárendeléseket, és kezeli a csapatot. |
| **Megfigyelő** | Csak olvasható. Látja az irányítópultot, a flottát, az élő térképet, a repülési előzményeket, a missziókat, a hálózatot és a csapatot, de nem módosíthat és nem adhat ki parancsot. |

Az új tagokat adminként vagy megfigyelőként hívják meg. A tulajdonosi szerepkör csak a [Tulajdonjog átadása](https://docs.uavmatrix.com/hu/fleet-manager/team/#transfer-ownership) lehetőséggel kerülhet másik személyhez.

## Jogosultsági mátrix

A mátrix a Fleet Manager szerveroldalon érvényesített jogosultsági szabályaiból származik, így egy elrejtett gomb sosem az egyetlen akadály.

| Művelet | Tulajdonos | Admin | Megfigyelő |
| --- | --- | --- | --- |
| **Flotta és drónok** |  |  |  |
| Irányítópult, flottalista, UAV-oldalak és élő térkép megtekintése | ✓ | ✓ | ✓ |
| Repülési előzmények visszajátszásának megtekintése | ✓ | ✓ | ✓ |
| Elnevezett repülések mentése, átnevezése és törlése | ✓ | ✓ | – |
| Drón párosítása (**Eszköz párosítása**) | ✓ | ✓ | – |
| Drón átnevezése, térképszínének módosítása | ✓ | ✓ | – |
| Drón eltávolítása | ✓ | ✓ | – |
| **Parancsok** |  |  |  |
| Repülési mód, RTL, Loiter és Kör módosítása | ✓ | ✓ | – |
| Élesítés, lefegyverzés, kényszerített élesítés | ✓ | ✓ | – |
| Repülés előtti kalibráció | ✓ | ✓ | – |
| Missziók indítása, leállítása és beolvasása a drónon | ✓ | ✓ | – |
| A társszámítógép újraindítása vagy leállítása | ✓ | ✓ | – |
| SSH-**Terminál** az UAV oldalán | ✓ | ✓ | – |
| **Megnyitás proxyn át** (az UAVcast-Pro webes felülete a Fleet Manageren keresztül) | ✓ | ✓ | – |
| **Missziók** |  |  |  |
| Mentett missziók megtekintése | ✓ | ✓ | ✓ |
| Missziók létrehozása, szerkesztése és törlése | ✓ | ✓ | – |
| **Feltöltés a drónra** | ✓ | ✓ | – |
| **Hálózat és VPN** |  |  |  |
| A Hálózat oldal, az eszközök és az adatfolyam-hozzárendelések megtekintése | ✓ | ✓ | ✓ |
| A VPN hitelesítési kulcs és a **GCS csatlakozási parancs** megtekintése | ✓ | ✓ | – |
| VPN engedélyezése, hitelesítési kulcsok generálása, **Küldés a drónra** | ✓ | ✓ | – |
| VPN-eszközök átnevezése, típusának módosítása vagy eltávolítása | ✓ | ✓ | – |
| Adatfolyam-hozzárendelések hozzáadása, szüneteltetése vagy eltávolítása | ✓ | ✓ | – |
| A VPN-hálózat törlése | ✓ | ✓ | – |
| **Csapat** |  |  |  |
| Tagok és szerepkörök megtekintése | ✓ | ✓ | ✓ |
| Tagok meghívása (adminként vagy megfigyelőként) | ✓ | ✓ | – |
| Tag szerepkörének módosítása (a tulajdonosét kivéve) | ✓ | ✓ | – |
| Tagok eltávolítása (a tulajdonost kivéve), meghívók visszavonása | ✓ | ✓ | – |
| Tulajdonjog átadása | ✓ | – | – |
| **Szervezet és beállítások** |  |  |  |
| A szervezet átnevezése, leírásának szerkesztése | ✓ | ✓ | – |
| A telemetria megőrzési idejének módosítása, az előzmények törlése | ✓ | ✓ | – |
| A szervezet törlése | ✓ | – | – |
| **Mindenki** |  |  |  |
| A FleetBot használata, saját támogatási hibajegyek létrehozása és lezárása | ✓ | ✓ | ✓ |
| Saját profil szerkesztése (az UAVmatrix-fiókban) | ✓ | ✓ | ✓ |

> **Az adminok más adminokat is kezelhetnek**
>
> Egy admin új adminokat hívhat meg, másik admint megfigyelői szintre sorolhat vissza, és más adminokat eltávolíthat. Az admin szerepkört csak olyan személynek adja, akiben megbízik az egész flottát illetően. A tulajdonos az egyetlen tag, akit egy admin nem módosíthat.

> **Mit lát a megfigyelő**
>
> A megfigyelők ugyanazokat az oldalakat látják, a vezérlőelemek nélkül. Az UAV vezérlőpanel megfigyelőnek megmutatja az élő állapotot és a naplókat, de repülési mód-, misszió- és élesítő gombok, valamint Terminál fül nincs. A **Hálózat** oldalon a megfigyelők nem látják a VPN hitelesítési kulcsát: *Csak a tulajdonosok és adminok láthatják a VPN hitelesítési kulcsát.* A Fleet Manager minden parancsot a szerveren is ellenőriz, így egy megfigyelő más úton sem küldhet parancsot.

## Szerepkörök kiválasztása üzleti flottához

| Személy | Javasolt szerepkör |
| --- | --- |
| Flotta- vagy üzemeltetési vezető | Tulajdonos (egy személy) |
| Pilóták, technikusok, az új drónokat párosító személy | Admin |
| Ügyfelek, akik élőben követik a munkájukat, a vezetőség, az auditorok | Megfigyelő |
| Alvállalkozók, akiknek repülniük kell a drónjaival | Admin, a munka végén eltávolítva |

## Nem szerepkör: szuperadmin

Az UAVmatrix munkatársainak külön támogatási szerepkörük van az összes szervezetben. Ezt támogatási feladatokhoz használják, például [további licenc-e-mail-címek hozzáadásához](https://docs.uavmatrix.com/hu/fleet-manager/licenses/#licenses-bought-with-another-email) egy fiókhoz. Ez nem része az Ön szervezetének, és nem rendelhető hozzá.

Source: https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/
