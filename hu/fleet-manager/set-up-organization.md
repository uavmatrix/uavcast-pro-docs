# Szervezet beállítása

> Jelentkezzen be a Fleet Managerbe az UAVmatrix-fiókjával, hozza létre a drónokat és a csapatot összefogó szervezetet, majd váltson, nevezze át vagy törölje.

A Fleet Managerben minden egy szervezethez tartozik: a drónok, a missziók, a VPN-hálózat, az adatfolyam-hozzárendelések és a csapattagok. Hozzon létre egyet, mielőtt az első drónt párosítja.

## Bejelentkezés

A Fleet Managernek nincs külön jelszava. Az UAVmatrix-fiókjával jelentkezhet be, ugyanazzal a fiókkal, amellyel a [uavmatrix.com](https://uavmatrix.com/) oldalon UAVcast-Pro licenceket vásárol és kezel.

1. Nyissa meg a [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) oldalt, és válassza a **Bejelentkezés** (vagy a **Kezdés**) gombot.
2. Jelentkezzen be az UAVmatrix oldalon, ahová átirányítják. Ha még nincs fiókja, ott hozzon létre egyet.
3. Visszatér a Fleet Manager **Vezérlőpult** oldalára.

> **Azzal az e-mail-címmel jelentkezzen be, amelyhez a licencei tartoznak**
>
> A Fleet Manager csak akkor fogad el egy drónt, ha annak UAVcast-Pro licencét a szervezet egyik tagja birtokolja, e-mail-cím alapján. Ha ugyanazzal a fiókkal jelentkezik be, amellyel a licenceket vásárolta, később nem kell ügyfélszolgálati kérést küldenie. Lásd: [Licencek és helyek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).

A profil adatait (név, e-mail-cím, jelszó) az UAVmatrix-fiókjában kezeli, nem a Fleetben. A **Beállítások → Profil** oldalról oda lehet ugrani.

## Szervezet létrehozása

1. Nyissa meg az oldalsáv tetején lévő szervezetváltót, és válassza a **Szervezet létrehozása** lehetőséget. Ha még nincs szervezete, az olyan oldalakon, mint a **Flotta** és a **Hálózat**, a **Még nincs szervezet** üzenet és a **Create Organization** gomb jelenik meg.
2. Adjon meg egy **Szervezet neve** mezőt (2 és 50 karakter között), például a cége nevét vagy „Survey Operations North”-t. Ha szeretné, töltse ki a **Leírás (nem kötelező)** mezőt is.
3. Válassza a **Létrehozás** gombot.

![Szervezet létrehozása párbeszédpanel a Szervezet neve és a Leírás mezőkkel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Szervezet létrehozása párbeszédpanel, kitöltve egy cégnévvel, például Nordic Aerial Survey AS.*

Ön lesz a szervezet **Tulajdonosa**. A Fleet Manager a háttérben a szervezetnek privát VPN-hálózatot is létrehoz. Ez kikapcsolva marad, amíg [engedélyezi a VPN-t](https://docs.uavmatrix.com/hu/fleet-manager/network/).

> **Tulajdonosonként egy szervezet**
>
> Minden felhasználó egy szervezetet hozhat létre (és lehet annak tulajdonosa). Ha másodikat próbál létrehozni, a Fleet Manager ezt válaszolja: **Már birtokol egy szervezetet**. Ettől még bármennyi más szervezetben lehet admin vagy megfigyelő, például egy ügyfélnél vagy partnernél.

## Váltás szervezetek között

Ha több szervezet tagja, az oldalsáv tetején lévő váltó a **Szervezetek** alatt listázza őket. A kiválasztott szervezet határozza meg, mit mutat a **Flotta**, a **Flottatérkép**, a **Missziók**, a **Hálózat** és a vezérlőpult. A Fleet Manager megjegyzi a választását ebben a böngészőben.

![Az oldalsáv szervezetváltója nyitva, két szervezettel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*A szervezetváltó nyitva, két szervezet látszik: Nordwind Aerial Services és Nordwind R&D Sandbox.*

## Szervezet átnevezése vagy törlése

Lépjen a **Beállítások → Szervezetek** menüpontra. A fül azokat a szervezeteket sorolja fel, ahol Ön tulajdonos vagy admin.

- **Átnevezés vagy a leírás módosítása:** tulajdonos vagy admin. Szerkessze a **Név** vagy a **Leírás** mezőt, majd válassza a **Módosítások mentése** gombot.
- **Törlés:** csak tulajdonos. Válassza a **Szervezet törlése** gombot, majd erősítse meg. Ez törli az összes drónt, azok telemetriatörténetét, a missziókat, az adatfolyam-hozzárendeléseket és a csapattagságokat. Ez a művelet nem vonható vissza.

![Beállítások, Szervezetek fül a névvel, leírással és a Szervezet törlése gombbal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Beállítások → Szervezetek a tulajdonosnak, a Módosítások mentése és a Szervezet törlése gombokkal.*

> **Párosítsa le a drónokat, mielőtt törli a szervezetet**
>
> A szervezet törlése nem szól a drónoknak. Azok addig próbálnak újracsatlakozni, amíg mindegyiken az UAVcast-Pro szoftverben nem választja a **Lecsatlakozás a Fleetről** lehetőséget. Előbb távolítsa el a drónokat az UAV-oldalukról (lásd: [Drón eltávolítása vagy átadása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/)), hogy a Fleet Manager le tudja választani őket.

Ha inkább másnak adná át a szervezetet, [adja át a tulajdonjogot](https://docs.uavmatrix.com/hu/fleet-manager/team/#transfer-ownership).

## További lépések

- [Első drón hozzáadása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/)
- [Csapat meghívása](https://docs.uavmatrix.com/hu/fleet-manager/team/)

Source: https://docs.uavmatrix.com/hu/fleet-manager/set-up-organization/
