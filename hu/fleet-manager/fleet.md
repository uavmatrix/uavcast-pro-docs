# Flotta

> A Flotta oldal a szervezet minden UAV-ját listázza élő állapottal, akkumulátorral és utolsó jelentkezéssel. Itt párosíthat drónokat és nyithat meg vezérlőket.

A **Flotta** (oldalsáv: **Flottakezelés → Flotta**) listázza a kiválasztott szervezet összes UAV-ját. Élőben frissül, ezért nyitva hagyhatja falra szerelt kijelzőn a [térkép](https://docs.uavmatrix.com/hu/fleet-manager/map/) mellett.

![Flotta oldal UAV-kártyákkal rácsban, ONLINE és OFFLINE állapottal, akkumulátorral és utoljára látva adattal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*A Flotta oldal 46 UAV-val: ONLINE kártyák akkumulátorszinttel, és elhalványított OFFLINE kártyák Utoljára látva időpontokkal.*

## UAV-kártyák

A fejlécben a **UAV-k (n)** felirat látható. Minden kártya mutatja:

- **Név** és állapotjelvény: **ONLINE**, **OFFLINE** vagy **PÁROSÍTÁS**.
- **Akku** százalékban. 50 % alatt sárgára, 20 % alatt pirosra vált.
- **Utoljára látva**, relatív időben. Az offline kártyák elhalványulnak.
- **Újrapárosítás szükséges**, ha a drónt újra párosítani kell (lásd: [Drón újrapárosítása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Egy drón offline állapotúnak számít, ha 20 másodpercig nem érkezik üzenet az UAVcast-Pro szoftvertől, amely 5 másodpercenként küld heartbeat-üzenetet.

Minden kártyán két gomb található:

- A **Műveletek** gomb megnyitja a [vezérlőpanelt](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/): repülési módok, élesítés és lefegyverzés, missziók.
- A **Részletek** gomb megnyitja az [UAV oldalát](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/): élő telemetria, terminál, naplók, rendszerműveletek, átnevezés és eltávolítás.

## Gombok az oldalon

- Az **Eszköz párosítása** gomb elindítja a [párosító varázslót](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/). Csak tulajdonosok és adminok használhatják.
- A **Frissítés** gomb újratölti a listát.
- **Több eszközre van szüksége?** → **Csomagok megtekintése** megnyitja az UAVmatrix áruházat, ahol további UAVcast-Pro licenceket vásárolhat. Lásd: [Licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).

## Újrapárosítást jelző sáv

Ha egy vagy több drón régebbi kapcsolati tanúsítványt használ, az oldal tetején lévő sáv ezt írja: **n UAV újrapárosítása szükséges**. Minden felsorolt drónt egyszer párosítson újra; a neve és az előzményei megmaradnak. Lásd: [Drón újrapárosítása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Flotta oldal újrapárosítási sávval és Újrapárosítás szükséges jelvényekkel két kártyán](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*A Flotta oldal a „2 UAV újrapárosítása szükséges” sávval, és a két érintett kártyán az Újrapárosítás szükséges jelvénnyel.*

## Tippek nagy flották kezeléséhez

- **Nevezze el a drónokat a térképhez.** A nevek megjelennek a térképcímkéken és a hozzárendelési listákban. A lajstromszám vagy a szerep (pl. „Inspection-07”) jobb, mint az alapértelmezett gépnév. Az UAV oldaláról nevezze át.
- **Adjon minden drónnak saját színt.** A Fleet Manager automatikusan 24 színű palettából oszt ki színeket. Rögzített színt a vezérlőpanelen állíthat be (**Térképszín módosítása**), azoknak a drónoknak, amelyeket a csapatának egy pillantásra fel kell ismernie.
- **Ügyfelek elkülönítésére használjon szervezeteket.** A drónok pontosan egy szervezethez tartoznak. Ha több ügyfélnek dolgozik, akiknek csak a saját drónjaikat kell látniuk, adjon minden ügyfélnek saját szervezetet.

Source: https://docs.uavmatrix.com/hu/fleet-manager/fleet/
