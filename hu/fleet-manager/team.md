# Csapat meghívása

> Hívjon meg pilótákat, üzemeltetőket és ügyfeleket a Fleet Manager szervezetébe e-mailben, módosítsa a szerepköröket, vonja vissza a meghívókat, és adja át a tulajdonjogot.

Mindenki a saját UAVmatrix-fiókjával jelentkezik be, és szerepkört kap a szervezetben: **Admin** vagy **Megfigyelő** (pontosan egy **Tulajdonos** van). A Fleet Manager nem korlátozza a tagok számát, és a tagok nem használnak fel licenceket. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/), hogy pontosan mit tehet egy-egy szerepkör.

Mindez a **Csapat** oldalon történik (az oldal címe: **Csapatkezelés**). A tulajdonosok és adminok kezelhetik a tagokat. A megfigyelők csak a tagok listáját látják.

![Csapatkezelés oldal a szervezet tagjaival, szerepköreikkel és függőben lévő meghívókkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Csapatkezelés egy üzemeltetőnél, 13 taggal: egy tulajdonos, négy admin és nyolc megfigyelő.*

## Tag meghívása

1. A **Csapat** oldalon válassza a **Tag meghívása** gombot.
2. A **Csapattag meghívása** ablakban adja meg a személy e-mail-címét az **E-mail-cím** mezőben, válassza ki a **Szervezetet** (ha több szervezetet kezel), majd a **Szerepkört**: **Admin** vagy **Megfigyelő**.
3. Válassza a **Meghívó küldése** gombot.

![Csapattag meghívása ablak e-mail-, szervezet- és szerepkörmezővel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Csapattag meghívása ablak a szerepkörrel Megfigyelő értéken egy ügyfélkapcsolathoz.*

A Fleet Manager meghívó-hivatkozást küld e-mailben. A meghívó a **Függőben lévő meghívók** alatt szerepel, amíg el nem fogadják, és **7 nap** után lejár. Ugyanarra az e-mail-címre nem küldhet második meghívót, ha van már függőben lévő: előbb vonja vissza a régit.

> **Azzal az e-mail-címmel hívja meg, amellyel a licenceket vásárolták**
>
> Ha ez a személy olyan UAVcast-Pro licenceket birtokol, amelyekkel párosítani szeretné a drónokat, ugyanazzal az e-mail-címmel hívja meg, amelyet az UAVmatrix áruházban használt. A Fleet Manager e-mail-cím alapján párosítja a licenctulajdonosokat a tagokkal. Lásd: [Licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).

## Meghívó elfogadása

A meghívott személy megnyitja az e-mailben kapott hivatkozást. A meghívó oldalon látható a szervezet, a **A meghívó címzettje** és az **Az Ön szerepköre** a szerepkör rövid leírásával.

- Ha már be van jelentkezve: válassza a **Meghívó elfogadása** gombot.
- Ha nincs bejelentkezve: a **A meghívó elfogadásához jelentkezzen be** alatt válassza a **Bejelentkezés** gombot. Új felhasználóként válassza a **Fiók létrehozása** gombot, amely megnyitja az UAVmatrix regisztrációt, az e-mail-címmel előre kitöltve. Regisztráció után térjen vissza a meghívóhoz.

![Meghívó oldal a szervezet nevével, a meghívott e-mail-címmel, a szerepkör leírásával és a Meghívó elfogadása gombbal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Meghívó oldal a meghívott szemszögéből: Az Ön szerepköre Megfigyelő, csak olvasási hozzáféréssel a drónokhoz és a flottaadatokhoz, és a Meghívó elfogadása gomb.*

Ha az oldalon a **A meghívó lejárt**, **A meghívót már felhasználták** vagy **Már tag** üzenet látható, kérjen új meghívót egy tulajdonostól vagy admintól, vagy egyszerűen jelentkezzen be.

## Tag szerepkörének módosítása

Nyissa meg a tag melletti menüt, és válassza a **Szerepkör módosítása → Admin** vagy a **Megfigyelő** lehetőséget. A módosítás azonnal érvényes; lehet, hogy a tagnak újra kell töltenie az oldalt, hogy lássa. Az adminok más adminok szerepkörét is módosíthatják. A tulajdonos szerepkörét senki sem módosíthatja: helyette [adja át a tulajdonjogot](https://docs.uavmatrix.com/hu/fleet-manager/team/#transfer-ownership).

![Tag műveletmenüje a Szerepkör módosítása, Tulajdonjog átadása és Tag eltávolítása pontokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*A tulajdonos által megnyitott tagmenü: Szerepkör módosítása, Tulajdonjog átadása és Tag eltávolítása.*

## Tag eltávolítása vagy meghívó visszavonása

- **Tag eltávolítása:** nyissa meg a tag menüjét, és válassza a **Tag eltávolítása** gombot. A hozzáférése azonnal megszűnik. A tulajdonos nem távolítható el.
- **Meghívó visszavonása:** a **Függőben lévő meghívók** alatt válassza a **Visszavonás** gombot. A hivatkozás többé nem működik.

> **Nincs megerősítő lépés**
>
> A **Tag eltávolítása** és a **Tulajdonjog átadása** azonnal hatályba lép, amint kiválasztja. Kattintás előtt ellenőrizze a nevet.

Egy tag eltávolítása nem érinti a drónokat. Ha viszont az a személy birtokolja azoknak a drónoknak a licencét, amelyeket később párosítani szeretne, a párosítás sikertelen lesz, amíg újra tag nem lesz.

## Tulajdonjog átadása

Ezt csak a tulajdonos teheti meg. Nyissa meg az átvevő tag menüjét, és válassza a **Tulajdonjog átadása** lehetőséget. Az a tag lesz a **Tulajdonos**, Ön pedig **Admin** lesz.

Akkor használja, ha a szervezetet létrehozó személy távozik, vagy mielőtt törli az UAVmatrix-fiókját: a Fleet Manager nem törli azt a fiókot, amely még szervezet tulajdonosa.

## Munka ügyfelekkel és partnerekkel

Egy felhasználó tagja lehet tetszőleges számú szervezetnek, mindegyikben más szerepkörrel. Tipikus felállások:

- **Szolgáltató:** munkatársai adminok a szervezetében. Minden ügyfél megfigyelői szerepkört kap, hogy élőben követhesse a repüléseit a térképen.
- **Alvállalkozó:** egy partner a pilótáját adminként hívja meg a saját szervezetébe. A pilóta a szervezetváltóval vált a kettő között.

Source: https://docs.uavmatrix.com/hu/fleet-manager/team/
