# Licencek és helyek

> Hogyan döntik el az UAVcast-Pro licencek és az eszközhelyek, mely drónokat párosíthat a Fleet Managerben, és hogyan használhat más e-mail-címmel vásárolt licenceket.

A Fleet Manager benne van az UAVcast-Pro licencében. Nincs saját előfizetése, helyfoglalása vagy csomagja. Azt, hogy mit párosíthat, az [UAVmatrix áruházból](https://uavmatrix.com/) származó UAVcast-Pro licencei határozzák meg:

- **Drónok:** minden párosított drónon aktivált licenccel futó UAVcast-Pro van. Minden aktiválás a licenc egyik **eszközhelyét** foglalja el az áruházban („2 / 5 eszközhely használatban”). Több drónra van szüksége? Vásároljon több licencet vagy helyet. A **Flotta → Több eszközre van szüksége? → Csomagok megtekintése** menüpont az áruházba visz.
- **Csapattagok:** ingyenesek. A Fleet Manager nem korlátozza, hány embert hívhat meg, és a tagoknak nincs szükségük saját licencre.

> A Fleet Manager az UAVcast-Pro licenccel jár. Minden párosított drónhoz egy licenc kell.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

## Mit ellenőriz a Fleet Manager párosításkor

Amikor párosítási kódot ad meg, a Fleet Manager megkeresi a drónon aktivált licencet, és ellenőrzi, hogy:

1. a licenc létezik, aktív, nem járt le és nem lett visszatérítve, és
2. a **tulajdonos e-mail-címe** (a vásárló áruházi fiókja) bármely szerepkörben a párosítani kívánt szervezet **egyik tagjához** tartozik.

Ha mindkettő igaz, a drón párosítva lesz. A Fleet Manager minden újrapárosításkor újra ellenőriz.

| Üzenet a párosítási varázslóban | Jelentés |
| --- | --- |
| **A licenc a szervezet egyik tagjának sem a tulajdona** | A licenc olyan áruházi fiókhoz tartozik, amelynek e-mail-címe itt nem tag. |
| **A licenc lejárt** | A licenc lejárati dátuma elmúlt. |
| **A licenc árát visszatérítették** | A licenc vásárlási árát visszatérítették. |
| **Érvénytelen licenckulcs** | Az áruház nem ismeri a drónon lévő licencet. Ellenőrizze az aktiválást az UAVcast-Pro szoftverben. |

A licencet már egy lépéssel korábban is ellenőrzi a rendszer, amikor az UAVcast-Pro párosítási kódot kér. Ha az UAVcast-Pro kód helyett az **Érvénytelen vagy inaktív licenc** üzenetet mutatja, akkor a licenc lejárt, visszatérítették, vagy nincs áruházi fiókhoz kapcsolva.

A drón aktiválási problémáihoz lásd: [Licenc aktiválása](https://docs.uavmatrix.com/hu/get-started/license-activation/) és [A licenc nem aktiválódik](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/).

## Kié legyen a licenc

A Fleet Manager e-mail-cím alapján párosít, ezért tervezze meg, ki vásárol:

- **A legegyszerűbb:** a szervezet tulajdonosa minden licencet azzal az e-mail-címmel vásárol meg, amellyel a Fleet Managerbe bejelentkezik.
- **Több vásárló:** bármely tag licencei számítanak, a megfigyelőkét is. Az a munkatárs, aki vásárol, lehet megfigyelő.
- **Ügyfél tulajdonában lévő drónok:** ha az ügyfél vásárolta a licenceket, hívja meg a szervezetbe az ügyfél áruházi e-mail-címét (megfigyelő szerepkör is elég).

## Más e-mail-címmel vásárolt licencek

Gyakori eset: a licenceket a `purchasing@company.com` címmel vásárolták, de a pilóta az `anna@company.com` címmel jelentkezik be a Fleet Managerbe. A párosítás ezzel hibázik: **A licenc a szervezet egyik tagjának sem a tulajdona**.

Két módon lehet ezt orvosolni:

1. **Hívja meg a vásárló e-mail-címét** a szervezetbe. Ennek a fióknak egyszer be kell jelentkeznie, hogy elfogadja a meghívást.
2. **Kérje meg az UAVmatrix ügyfélszolgálatát, hogy adjon hozzá licenc-e-mail-címet** a fiókjához. Az ügyfélszolgálat egy vagy több további e-mail-címet adhat egy Fleet Manager-felhasználóhoz. Ezután az ezek bármelyikéhez tartozó licencek a párosításkor az adott felhasználó licencének számítanak, minden szervezetében, amelynek tagja.

A kéréshez nyisson jegyet a támogatási gombon keresztül (kategória: **Általános megkeresés**), vagy írjon az [support@uavmatrix.com](mailto:support@uavmatrix.com) címre abból az e-mail-címből, amellyel bejelentkezett, és sorolja fel a többi e-mail-címet, amellyel a licenceket vásárolták. Lásd: [Támogatás](https://docs.uavmatrix.com/hu/fleet-manager/support/).

Érdemes tudni:

- Az e-mail-címek kis- és nagybetűtől függetlenül egyeznek.
- Minden további e-mail-cím csak egy Fleet Manager-felhasználóhoz tartozhat.
- Ezeket az e-mail-címeket csak az UAVmatrix ügyfélszolgálata tudja hozzáadni vagy eltávolítani. A saját beállításaiban nem jelennek meg.
- A licencek az eredeti áruházi fiókban maradnak. Ez csak azt változtatja meg, hogy a párosításkor a Fleet Manager kit tekint tulajdonosnak.

## Licencek áthelyezése drónok között

A licencet az UAVcast-Pro szoftverben, eszközönként aktiválják, nem a Fleet Managerben. Áthelyezéshez szabadítsa fel az eszközhelyet az UAVcast-Pro szoftverben vagy az áruházban, aktiválja az új drónon, majd [párosítsa az új drónt](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/). Lásd: [A társszámítógép cseréje](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/hu/fleet-manager/licenses/
