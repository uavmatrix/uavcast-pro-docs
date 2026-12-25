# Párosítás a Fleet Managerrel

> Drón csatlakoztatása a UAVmatrix Fleet Managerhez az UAVcast-Pro szoftverrel: párosítási kód lekérése a dróntól, megadása a Fleet Managerben, a kapcsolat ellenőrzése, átnevezés vagy a párosítás megszüntetése.

A párosítás összeköti az UAVcast-Pro szoftvert futtató drónt a szervezetével a [UAVmatrix Fleet Managerben](https://docs.uavmatrix.com/hu/fleet-manager/), a flotta felhős irányítópultján. Párosítás után a drón tanúsítvánnyal hitelesített, titkosított kapcsolatot tart fenn a Fleet Managerrel, és újraindítás vagy hálózatváltás után magától újracsatlakozik. A párosítást a drónon kezdi, és a Fleet Managerben fejezi be. Körülbelül két percet vesz igénybe.

## Mielőtt elkezdi

- Az UAVcast-Pro **aktivált licenccel** a drónon. Licenc nélkül a párosítás nem indítható (*Nem található érvényes licenc. Először aktiválja a licencet.*).
- Egy **rendszergazda** felhasználó az UAVcast-Pro szoftverben. A **Flottakezelés** menüpont a csak olvasható felhasználók elől rejtve van.
- Fleet Manager-fiók a **Tulajdonos** vagy **Rendszergazda** szerepkörrel a szervezetben. A drón licencének a szervezet egyik tagjához kell tartoznia.
- Internetkapcsolat a drónon, a kimenő TCP **8883** (MQTT TLS-en át) és a HTTPS (443) forgalom engedélyezve.

## A drón párosítása

1. A drón webfelületén nyissa meg a **Kezelés → Flottakezelés** menüpontot.
2. Kattintson a **Csatlakozás a Fleet Managerhez** gombra. A drón kódot kér a Fleet Managertől, majd megjeleníti a **Párosítási kód** mezőt, mellette a **Lejár** visszaszámlálóval, és a *Várakozás a Manager párosítás-megerősítésére...* üzenetet.
3. Egy másik lapon jelentkezzen be a [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) oldalon, és lépjen a **Flotta → Eszköz párosítása** menübe.
4. Adja meg a drón kódját, és ellenőrizze, hogy az eszköz adatai (gépnév, architektúra, UAVcast-Pro verzió) egyeznek a helyszínen lévő drónnal.
5. A Fleet Managerben fejezze be a lépéseket (VPN-választás és név).
6. Visszatérve a drónhoz, az oldal a **Fleet-kapcsolat** kártyára vált, **Csatlakozva** állapottal.

![Csatlakozás a Fleet Managerhez kártya a Csatlakozás a Fleet Managerhez gombbal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Kezelés → Flottakezelés egy még nem párosított drónon. A Csatlakozás a Fleet Managerhez gomb megnyomása után ez a kártya a 8 számjegyű Párosítási kódra és a hozzá tartozó Lejár visszaszámlálóra vált.*

> **A kód 5 percig érvényes**
>
> Ha lejár, mielőtt megadná, kattintson újra a **Csatlakozás a Fleet Managerhez** gombra új kódért.

A Fleet Manager oldalát, beleértve a szervezeteket, a VPN-t és azt, mit kell tenni a drónnal, miután bekerült a flottába, az [Első drón hozzáadása a Fleet Managerhez](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/) oldal tárgyalja.

## Párosítás után

A **Fleet-kapcsolat** kártya a következőket mutatja:

| Mező | Jelentés |
| --- | --- |
| **Csatlakozva** / **Nincs kapcsolat** | Hogy a drón jelenleg kommunikál-e a Fleet Managerrel. |
| **Eszköz neve** | A név, amely a Fleet Managerben látszik. Itt vagy a Fleet Managerben szerkesztheti. *A Fleet Manager kezeli* azt jelenti, hogy a név ott van beállítva. |
| **Gépnév**, **Eszközazonosító** | Ahogy a Fleet Manager azonosítja ezt a drónt. |
| **Manager címe** | A Fleet Manager példány, amelyhez a drón párosítva van. |
| **Utoljára csatlakozva** | Mikor ért el utoljára a drón a Fleet Managerig. |

A Fleet Manager a drónról kapja: az élő telemetriát (pozíció, akkumulátor, GPS, repülési állapot), az UAVcast-Pro rendszerállapotát és a távoli szolgáltatásvezérlést. A Fleet Managerben létrehozott célok, amelyeket az adatfolyam-kötések hoznak létre, a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon felhőikonnal jelennek meg.

A drónt később a szervezete VPN-jéhez a [Virtuális magánhálózat](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/) oldal **Fleet Manager** fülén csatlakoztathatja.

## Párosítás megszüntetése

1. Nyissa meg a **Kezelés → Flottakezelés** menüpontot.
2. Kattintson a **Lecsatlakozás a Fleetről** gombra, majd erősítse meg.

Ez eltávolítja a párosítást és a drón tanúsítványait. A drón újbóli használatához párosítsa újra a Fleet Managerben egy új kóddal. A flottából is távolítsa el a drónt a Fleet Managerben, hogy ne maradjon offline állapotúként a listában.

## Hibaelhárítás

| Tünet | Ellenőrizze |
| --- | --- |
| *Nem található érvényes licenc. Először aktiválja a licencet.* | Aktiválja a licencet az **Alkalmazás** oldalon. Lásd: [Licencelés és aktiválás](https://docs.uavmatrix.com/hu/get-started/license-activation/). |
| A Fleet Manager szerint a licenc nem a szervezet egyik tagjához tartozik | A licencet olyan e-mail-címmel vásárolták, amely nem tagja a szervezetnek. Adja hozzá azt az e-mail-címet a Fleet Managerben (lásd: [Licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/)), vagy hívja meg azt a fiókot a szervezetbe. |
| A kód lejárt | Kattintson újra a **Csatlakozás a Fleet Managerhez** gombra. |
| Párosítva, de az állapot továbbra is **Nincs kapcsolat** | A drón nem éri el a Fleet Managert a TCP 8883-as porton. Egyes hálózatok blokkolják. Ellenőrizze a drón internetkapcsolatát és a tűzfalat. |

További segítség: [Érvénytelen párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/) és [A drón offline a Fleet Managerben](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/
