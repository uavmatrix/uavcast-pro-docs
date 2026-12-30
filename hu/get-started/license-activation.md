# Licenc és aktiválás

> Hogyan vásároljon UAVcast-Pro licencet, hogyan aktiválja egy drónon, hogyan ellenőrizze az eszközhelyeket, hogyan újítsa meg, és hogyan költöztesse át új Raspberry Pi-re vagy SD-kártyára a régi eszköz regisztrációjának törlésével.

Az UAVcast-Pro szoftverhez minden drónon aktivált licenckulcs kell. A licencet az UAVmatrix áruházában vásárolhatja meg, a kulcsot a drónon lévő **Alkalmazás → Licenckezelő** oldalon illessze be, majd válassza az **Ellenőrzés** gombot. Minden licencnek van néhány eszközhelye. Egy drón aktiválása egy helyet foglal el; a regisztráció törlésével a hely felszabadul egy másik drón számára.

> A drón aktiválásához UAVcast-Pro licenc kell. Vásároljon egyet az UAVmatrix áruházban.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

## Licenc vásárlása

A licenceket a [uavmatrix.com/products](https://uavmatrix.com/products/) oldalon árusítjuk. Minden licenc tartalmazza a teljes időszakra szóló frissítéseket és a [Fleet Managert](https://docs.uavmatrix.com/hu/fleet-manager/), beleértve a 4G-n keresztüli drónelérést biztosító VPN-t.

| Csomag | Eszközhelyek | Érvényesség |
| --- | --- | --- |
| Basic | 1 | 1 év |
| Silver | 2 | 1 év |
| Gold | 4 | 2 év |

Az áruház oldalán mindig az aktuális csomagok és árak láthatók. Nincs ingyenes próbalicenc.

A fizetés után visszaigazoló e-mailt kap a **licenckulccsal**, amely öt, négy karakterből álló csoportból áll.

A kulcs az áruházi fiókjában a **Licencek** alatt is megtalálható, az eszközhelyeivel és a lejárati dátumával együtt.

> **A licencidőszak az első aktiválással kezdődik**
>
> Ha ma vásárol licencet, és jövő hónapban aktiválja, az a vásárlás dátuma helyett az aktiválás dátumától számított egy időszak után jár le.

## Licenc aktiválása drónon

A drónnak aktiválás közben internet-hozzáféréssel kell rendelkeznie (Wi-Fi, Ethernet vagy modem).

1. Nyissa meg az UAVcast-Pro webes felületet. A licenc nélküli eszköz mindig az **Alkalmazás** oldalt nyitja meg.
2. A **Licenckezelő** oldalon illessze be a kulcsot a **Licenckulcs megadása** mezőbe.
3. Válassza az **Ellenőrzés** gombot. Megjelenik a *A licenc aktiválása sikerült* üzenet, és az oldalsáv többi része feloldódik.

![UAVcast-Pro Licenckezelő oldala aktív licenccel: a regisztrált név, az engedélyezett és a fennmaradó eszközök, a lejárati dátum és az aktivált eszközök táblázata](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Alkalmazás → Licenckezelő aktiválás után. Az aktuális eszköz az Aktivált eszközök listában Aktuális jelölést kap.*

A **Licenc részletei** részben ezek láthatók:

| Mező | Jelentés |
| --- | --- |
| **Regisztrált név** | Az áruházi fiók, amelyhez a licenc tartozik. |
| **Licenc állapota** | **Aktív**, **Inaktív** vagy **Lejárt**. |
| **Engedélyezett eszközök** | Az összes eszközhely. |
| **Fennmaradó eszközök** | A szabad helyek. |
| **Aktiválás dátuma** / **Lejárati dátum** | Mikor kezdődött és mikor ér véget a licencidőszak. |

Az **Aktivált eszközök** listában a licenchez tartozó összes drón szerepel az **Eszköz neve**, a **Gépnév** és az **Aktiválás dátuma** adataival. Az a drón, amelyen éppen van, **Aktuális** jelölést kap. A **Szerkesztés** gombbal olyan nevet adhat az eszköznek, amelyet könnyen felismer.

### Aktiválási hibák

| Üzenet | Teendő |
| --- | --- |
| *Maximum activations reached. Please deactivate another device first or upgrade your license.* | Minden hely foglalt. [Törölje egy eszköz regisztrációját](https://docs.uavmatrix.com/hu/get-started/license-activation/#unregister-a-device), vagy vásároljon további helyeket. |
| *Invalid license key* | Ellenőrizze az elütéseket és a felesleges szóközöket. Másolja ki a kulcsot az áruházi fiókjából. |
| *License already activated on this device* | Nincs teendő. Ez az eszköz már rendelkezik hellyel (például újratelepítés után, ugyanazon az SD-kártyán). |
| *Network error! Could not fetch license details…* | Az eszköznek nincs internet-hozzáférése. Ellenőrizze a **Hálózatok** menüpontot, és próbálja újra. |

## Hogyan ellenőrződik a licenc

- A drón **4 óránként** ellenőrzi a licencet az UAVmatrix licenckiszolgálóján.
- Ha a kiszolgáló nem érhető el, a drón megtartja az utolsó ismert állapotát. Internet-kapcsolat nélkül is repülhet: offline állapotban semmi nem záródik le.
- Az eszközt a processzor sorozatszáma és a rendszerlemez (SD-kártya vagy SSD) sorozatszáma azonosítja. Ugyanazon a Pi-n és ugyanazon a kártyán történő újratelepítés megtartja az azonosítót és a helyet. Egy új SD-kártya vagy SSD **új eszköznek** számít.
- A drón licencadatai ezzel az azonosítóval vannak titkosítva, ezért ha az [adatbázis-mentést](https://docs.uavmatrix.com/hu/uavcast-pro/application-settings/#database) más hardverre állítja vissza, a licencet újra aktiválni kell.

## Eszköz regisztrációjának törlése

A regisztráció törlésével a hely azonnal felszabadul. A licenc **bármelyik** eszközét törölheti **bármelyik** olyan drónról, ahol a licenc aktív, nem csak azon a drónon, amelyen éppen van.

1. Lépjen az **Alkalmazás → Licenckezelő → Aktivált eszközök** menüpontra.
2. Keresse meg az eszközt, és válassza a **Regisztráció törlése** gombot. Megjelenik a *Device unregistered successfully* üzenet.

Ha azt a drónt törli, amellyel éppen dolgozik, az licenc nélkülivé válik, és a webes felület az **Alkalmazás** oldalra záródik, amíg újra nem aktivál egy kulcsot.

> **A regisztrációt nem lehet törölni az áruházban**
>
> Az áruház megmutatja a regisztrált eszközöket, de nem tudja eltávolítani őket. A regisztrációt az UAVcast-Pro szoftverben törölje a licenc egyik eszközén. Ha a licenc összes eszköze elveszett vagy le lett törölve, írjon a [support@uavmatrix.com](mailto:support@uavmatrix.com) címre a licenckulccsal.

## Áthelyezés új hardverre

Ezt akkor használja, ha lecseréli a Pi-t, kicseréli az SD-kártyát, vagy a tesztpadról a drónra költözik.

1. A **régi** eszközön lépjen az **Alkalmazás → Licenckezelő** oldalra, és a mellette lévő **Regisztráció törlése** gombbal törölje a regisztrációt. Ezt a kártya törlése előtt tegye meg.
2. Telepítse az UAVcast-Pro szoftvert az új hardverre. Lásd: [Telepítés](https://docs.uavmatrix.com/hu/get-started/installation/).
3. Aktiválja ugyanazt a kulcsot az új eszközön.

Ha a régi eszköz már nem működik, törölje a regisztrációját ugyanazon licenc egy másik drónjáról, vagy forduljon a támogatáshoz.

## Megújítás vagy bővítés

Az áruházi fiókjában nyissa meg a licencet, és válassza a **Frissítési lehetőségek** lehetőséget:

- Az **Előfizetés hosszabbítása** újabb időszakot ad hozzá. Ha a licenc még érvényes, az új időszak a jelenlegi lejárati dátumhoz adódik; ha lejárt, a megújítás dátumától kezdődik. A kulcs nem változik.
- Az **Eszközök hozzáadása** további helyeket ad a licenchez. Lejárt licencet előbb meg kell újítani.
- A **Csomagfrissítés** olyan csomagra viszi a licencet, amelyhez több hely tartozik.

A drón a következő, legfeljebb 4 órán belüli ellenőrzéskor átveszi az új lejárati dátumot és a helyeket. Ha azonnal frissíteni szeretné, a **Licenckezelő** oldalon válassza a **Módosítás** gombot, adja meg ugyanazt a kulcsot, és válassza az **Ellenőrzés** gombot.

## Amikor a licenc lejár

> **A lejárt licenc lezárja az UAVcast-Pro szoftvert**
>
> Ha a licenc lejár, az UAVcast-Pro már nem használható egyik drónján sem. A telepített verzión sem fut tovább.

Amikor a licenckiszolgáló lejártként jelenti a licencet, a drón licenc nélkülivé válik: a webes felület csak az **Alkalmazás** oldalt nyitja meg, a telemetria, a videó, az NTRIP és a Dinamikus DNS pedig a szolgáltatásaik következő újraindításakor leáll. A kiesés elkerülése érdekében a lejárati dátum előtt újítsa meg a licencet, majd a drónon ellenőrizze újra a kulcsot (vagy várja meg a következő, legfeljebb 4 órán belüli ellenőrzést), hogy a funkciók feloldódjanak.

## Licencek és a Fleet Manager

A Fleet Manager az UAVcast-Pro licencével együtt jár, és ugyanazt a licencet használja. Drón csak akkor párosítható szervezettel, ha a licenc a szervezet egy tagjának nevén van. Ha a licencet más e-mail-címmel vásárolta, mint amelyikkel a Fleet Managerbe bejelentkezik, adja hozzá azt az e-mail-címet a Fleet Managerben (lásd: [Licencek a Fleet Managerben](https://docs.uavmatrix.com/hu/fleet-manager/licenses/)). Lásd: [Drón párosítása a Fleet Managerrel](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/).

Aktiválási problémák: lásd: [A licenc aktiválása sikertelen](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/hu/get-started/license-activation/
