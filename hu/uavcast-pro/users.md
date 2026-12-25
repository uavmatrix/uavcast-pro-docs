# Felhasználók és hozzáférés

> Védje az UAVcast-Pro webfelületét rendszergazdai bejelentkezéssel, adjon hozzá csak olvasható felhasználókat, akik telemetriát és videót nézhetnek, de a drónt nem irányíthatják, és módosítsa vagy állítsa vissza a jelszavakat.

Friss UAVcast-Pro telepítésnél nincs felhasználó és nincs bejelentkezés: bárki, aki meg tudja nyitni a webfelületet, teljes rendszergazdai jogot kap. Egy rendszergazdai felhasználó hozzáadásával bekapcsolja a bejelentkezést. Ezután hozzáadhat **Csak olvasható** felhasználókat megfigyelőknek, ügyfeleknek vagy hasznos teher kezelőinek, akik mindent láthatnak, de semmit sem módosíthatnak. Nyissa meg a **Kezelés → Felhasználók** menüpontot.

![Felhasználók oldal az Új felhasználó hozzáadása párbeszédablakkal, a felhasználónév, a jelszó, a jelszó megerősítése és a szerepkör mezőkkel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Kezelés → Felhasználók az Új felhasználó hozzáadása párbeszédablakkal megnyitva.*

## A bejelentkezés bekapcsolása

1. Nyissa meg a **Felhasználók** oldalt, és kattintson a **Felhasználó hozzáadása** gombra.
2. Töltse ki a **Felhasználónév** mezőt (legalább 3 karakter), a **Jelszó** mezőt (legalább 6 karakter) és a **Jelszó megerősítése** mezőt.
3. Kattintson a **Felhasználó létrehozása** gombra. Az első felhasználó mindig **Rendszergazda** lesz (*Az első felhasználónak rendszergazdának kell lennie*).

Ettől kezdve minden látogató bejelentkező oldalt kap. A bejelentkezés 7 napig marad érvényben az adott böngészőben, vagy amíg az oldalsáv alján lévő felhasználói menüben a **Kijelentkezés** gombra nem kattint.

> **A webfelület sima HTTP-t használ**
>
> A bejelentkezések és a beállítások titkosítatlanul utaznak. Ez rendben van a saját helyi hálózaton vagy egy [VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/) belül, de soha ne továbbítsa a webfelület portját az internet felé.

## Szerepkörök

| Képes… | **Rendszergazda** | **Csak olvasható** |
| --- | --- | --- |
| Megtekinteni a Műszerfalat, az Adatfolyamokat, a Repülésvezérlőt, a Repülési térképet, a Földi állomásokat és a Kamera oldalakat | Igen | Igen |
| Élő videót és telemetriát nézni, műszerfalakat és felvételeket megtekinteni | Igen | Igen |
| Bármilyen beállítást módosítani | Igen | Nem |
| Élesíteni, lefegyverezni, módot váltani, missziókat indítani vagy törölni | Igen | Nem |
| Felvételt indítani vagy leállítani | Igen | Nem |
| Megnyitni a Modem, a Virtuális magánhálózat, a Dinamikus DNS, a Hálózatok, a Flottakezelés, a Felhasználók és az Alkalmazás oldalt | Igen | Nem (rejtve) |

Csak olvasható felhasználót nem hozhat létre, amíg nincs rendszergazda: *Előbb hozzon létre rendszergazdai felhasználót, és csak utána adjon hozzá csak olvasható felhasználókat.*

A csak olvasható webes felhasználók nem azonosak a földi állomás célpontjának **Csak olvasható** kapcsolójával, amely a földi állomásprogramok parancsait blokkolja. Lásd: [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/).

## Jelszó módosítása

Kattintson a **Jelszó módosítása** gombra, töltse ki a **Jelenlegi jelszó** és az **Új jelszó** mezőt (az új jelszót kétszer), majd kattintson a **Jelszó frissítése** gombra. A jelszavak bcrypt-kivonatként tárolódnak.

## Felhasználó törlése

Kattintson a **Törlés** gombra a felhasználó sorában, majd erősítse meg.

- A saját fiókját nem törölheti, amíg más felhasználók is léteznek.
- Az **utolsó** felhasználó törlése ismét kikapcsolja a bejelentkezést: *A törlés után az alkalmazás hitelesítés nélkül lesz elérhető, amíg nem hoz létre új felhasználót.*

## Elfelejtett rendszergazdai jelszó

Nincs visszaállító link, mert a drónnak nincs e-mail-címe, és a jelszó visszaállítása nem önkiszolgáló.

- Ha másik rendszergazda be tud jelentkezni, ő törölheti a felhasználóját a **Felhasználók** részben, és újra létrehozhatja.
- Ha senki rendszergazdai szereppel nem tud bejelentkezni, forduljon a támogatáshoz a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címen. Adja meg a licenckulcsát (vagy azt az e-mail-címet, amellyel vásárolta), az eszköz gépnevét vagy nevét, ahogy az **Alkalmazás → Licenckezelő → Aktivált eszközök** alatt látszik, az UAVcast-Pro verzióját, és hogy elérhető-e az eszköz SSH-n keresztül.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/users/
