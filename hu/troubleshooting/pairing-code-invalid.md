# Érvénytelen vagy lejárt Fleet Manager-párosítási kód

> Javítás UAV Fleet Manager-párosításkor előforduló hibákra: Érvénytelen párosítási kód, Ez a párosítási kód lejárt és A licenc a szervezet egyik tagjának sem a tulajdona.

Az UAVcast-Pro-ban látható kódot a Fleet Manager **Eszköz párosítása** varázslójában adta meg, és a kódot elutasították.

A párosítás egy irányban működik: az UAVcast-Pro megjeleníti a kódot, a kódot pedig a Fleet Managerbe kell beírni. A kód 8 számjegyű, és 5 percig érvényes.

![Fleet Manager UAV-párosító varázslója hibaüzenettel: Ez a párosítási kód lejárt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*A Fleet Manager elutasít egy kódot: a hiba a Párosítási kód lépésnél, felugró üzenetként jelenik meg, itt: Ez a párosítási kód lejárt.*

| Hiba a Fleet Managerben | Ok | Javítás |
| --- | --- | --- |
| **A párosítási kódnak 8 számjegyből kell állnia** / **Adjon meg egy érvényes, 8 számjegyű kódot** | Túl kevés számjegy, vagy betűk | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-1) |
| **Érvénytelen párosítási kód** | Elgépelés, vagy olyan kód, amely sosem létezett | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-1) |
| **Ez a párosítási kód lejárt** | Több mint 5 perc telt el | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-2) |
| **Ezt a párosítási kódot már felhasználták** | A kódot már egyszer felhasználták | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-2) |
| **A licenc a szervezet egyik tagjának sem a tulajdona** | A drón licence olyan fiókhoz tartozik, amely nem a szervezet tagja | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-3) |
| **Érvénytelen licenckulcs** / **A licenc lejárt** / **A licenc árát visszatérítették** | A drón licence nem érvényes a boltban | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-4) |
| **Ez az UAV már párosítva van egy szervezettel** | Másik szervezethez van párosítva | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/#check-5) |
| **Túl sok próbálkozás. Várjon egy percet, és próbálja újra.** | Ismételt próbálkozás után korlátozás lép életbe | Várjon egy percet |

## 1. ellenőrzés: Írja be az aktuális kódot

1. Az UAVcast-Pro szoftverben nyissa meg a **Flottakezelés** részt, és nyomja meg a **Csatlakozás a Fleet Managerhez** gombot.
2. Másolja ki a **Párosítási kód** alatt látható 8 számjegyet.
3. A Fleet Managerben lépjen a **Flotta → Eszköz párosítása** menübe, válassza ki a szervezetet, és írja be a kódot az **Adja meg a párosítási kódot** mezőbe.

## 2. ellenőrzés: Kérjen friss kódot

A kód 5 percig érvényes, és csak egyszer használható. Ha a **Lejár** visszaszámláló eléri a nullát, nyomja meg újra a **Csatlakozás a Fleet Managerhez** gombot az UAVcast-Pro-ban egy új kódért. Ha az UAVcast-Pro egyáltalán nem tud kódot kérni, ez az üzenet jelenik meg: *Unable to connect to Fleet Manager. Please check your internet connection.* Ilyenkor a drón internetét kell előbb rendbe tenni.

## 3. ellenőrzés: A licencet a szervezeten kívüli valaki birtokolja

A Fleet Manager csak olyan drónt fogad el, amelynek UAVcast-Pro licencét annak a szervezetnek az egyik tagja vásárolta, amelybe párosít. Az egyezés a licencet birtokló bolti fiók e-mail-címe alapján történik.

Javítsa ezek egyikével:

- Hívja meg a szervezetbe a licencet vásárló fiókot (**Csapat**), majd párosítson újra.
- Olyan szervezetbe párosítson, ahol a licenctulajdonos tag.
- Ha a licencet más e-mail-címmel vásárolták, kérje meg a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** ügyfélszolgálatot, hogy a Fleet Manager-felhasználójához licenc-e-mail-címként adja hozzá azt a címet.

Lásd: [Licencek a Fleet Managerben](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).

## 4. ellenőrzés: A licenc nem érvényes

Nyissa meg a drónon az **Alkalmazás → Licenckezelő** részt, és nézze meg a **Licenc állapota** mezőt. A lejárt vagy visszatérített licencet a [uavmatrix.com](https://uavmatrix.com/) oldalon kell megújítani. Ha az UAVcast-Pro-nak nincs aktív licence, nem tud kódot kérni (*No valid license found. Please activate your license first.*): lásd [A licenc nem aktiválódik](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/).

## 5. ellenőrzés: Már másik szervezethez van párosítva

Egy UAV egyetlen szervezethez tartozhat. Az áthelyezéshez előbb távolítsa el a régi szervezetből. Ugyanabba a szervezetbe való újrapárosítás megengedett, és megtartja az UAV előzményeit. Lásd: [UAV eltávolítása vagy áthelyezése](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/).

## Még mindig elutasítják?

Küldje el a pontos hibaszöveget, az UAV gépnevét és a szervezet nevét a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre.

Kapcsolódó: [Fleet Manager-párosítás az UAVcast-Pro-ban](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/) · [Az első UAV párosítása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/
