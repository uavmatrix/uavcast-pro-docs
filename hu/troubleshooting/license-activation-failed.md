# Az UAVcast-Pro licenc nem aktiválódik

> Az Érvénytelen licenckulcs, az Elérte a maximális aktiválások számát és A licenc aktiválása nem sikerült hibák javítása az UAVcast-Pro-ban: a kulcs, az internet, a szabad helyek és a cserélt hardver.

Adja meg a kulcsot az **Alkalmazás → Licenckezelő** menüpontban, nyomja meg az **Ellenőrzés** gombot, és hiba jelenik meg az **A licenc aktiválása sikerült** üzenet helyett. Amíg nincs aktív licenc ezen az eszközön, minden oldal visszairányít az **Alkalmazás** oldalra.

> A drón aktiválásához UAVcast-Pro licenc kell. Vásároljon egyet az UAVmatrix áruházban.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

![Alkalmazás oldal Licenckezelő résszel: licenckulcs mező, a Licenc részletei és az Aktivált eszközök táblázat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Alkalmazás → Licenckezelő egy aktivált eszközön: a Licenc részletei és az Aktivált eszközök táblázat, ahol ez az eszköz Jelenlegi jelöléssel szerepel.*

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Érvénytelen licenckulcs, vagy érvénytelen licenckulcs-formátum | Elgépelés, extra szóközök, vagy másik termék kulcsa | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/#check-1) |
| Elérte a maximális aktiválások számát | A kulcs összes eszközhelye foglalt | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/#check-2) |
| Korábban működött, új SD-kártya vagy új kártya után újra kéri | Az eszköz újnak számít | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/#check-3) |
| A licenc aktiválása nem sikerült, vagy nem történik semmi | Nincs internet, vagy hibás idő az eszközön | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/#check-4) |
| Nem lehet csatlakozni a licencszolgáltatáshoz | Az UAVcast-Pro háttérszolgáltatása nem fut | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/#check-5) |
| Licenc állapota: Lejárt | Egy időkorlátos licenc lejárt | [6. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/#check-6) |

## 1. ellenőrzés: Maga a kulcs

1. Másolja ki a kulcsot a rendelési e-mailből vagy a [uavmatrix.com](https://uavmatrix.com/) oldalon lévő fiókjából, és illessze be a **Licenckulcs** mezőbe. A kézzel begépelt kulcs a leggyakoribb hibaforrás.
2. Ügyeljen rá, hogy a kulcs előtt és után ne legyen szóköz.
3. Nyomja meg az **Ellenőrzés** gombot.

## 2. ellenőrzés: Szabadítson fel egy eszközhelyet

Minden licenc meghatározott számú eszközt enged (**Engedélyezett eszközök**). Ha a **Fennmaradó eszközök** értéke 0, az aktiválás ezzel hibázik: **Elérte a maximális aktiválások számát. Előbb deaktiválja a licencet egy másik eszközön, vagy frissítse a licencét.**

1. Bármelyik olyan eszközön, ahol a licenc aktív, nyissa meg az **Alkalmazás → Licenckezelő → Aktivált eszközök** részt.
2. Keresse meg azt az eszközt, amelyet már nem használ, és nyomja meg a **Regisztráció törlése** gombot. A hely azonnal felszabadul.
3. Aktiválja az új eszközt.

Ha egyik aktivált eszközhöz sem fér hozzá, írjon a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a licenckulccsal, és felszabadítanak egy helyet. További helyekhez vásároljon további eszközöket a licenchez a [uavmatrix.com](https://uavmatrix.com/) oldalon.

## 3. ellenőrzés: Cserélte az SD-kártyát vagy a kártyát

A licenc a hardverhez kötődik, beleértve a tárolóeszközt is. Az új SD-kártya, az új SSD vagy az új kártya újnak számít, és új helyet foglal. Nyomja meg a **Regisztráció törlése** gombot a régi bejegyzésnél, az **Aktivált eszközök** részben, mielőtt vagy miután áthelyezi az eszközt, a 2. ellenőrzés szerint. Az **A licenc már aktiválva van ezen az eszközön** üzenet nem hiba: a kulcs már aktív volt itt.

## 4. ellenőrzés: Internet-hozzáférés és idő

Az aktiválás HTTPS-en (443-as port) keresztül kapcsolódik az UAVmatrix licencszerveréhez, ezért az eszköznek abban a pillanatban működő internetre van szüksége.

1. Az eszközön futtassa a `curl -I https://uavmatrix.com` parancsot. HTTP-válasznak kell érkeznie, nem időtúllépésnek.
2. Ha mobilmodemen van, ellenőrizze, hogy van-e rajta valódi internet: [Van modem, de nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/).
3. Ellenőrizze az időt a `date` paranccsal. A rossz órájú eszköz nem tud HTTPS-kapcsolatot nyitni. Az valós idejű óra nélküli kártyák a rendszerindítás után az internetről állítják be az időt, ezért indítás után várjon egy percet, és próbálja újra.

## 5. ellenőrzés: A licencszolgáltatás nem érhető el

Ez az üzenet azt jelenti, hogy a webes felület nem éri el az UAVcast-Pro saját háttérszolgáltatását, nem az internetet. Indítsa újra a szolgáltatást, és próbálja újra:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Ha nem marad **active (running)** állapotban, [gyűjtse össze a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a **Licenckezelő** legyen kiválasztva.

## 6. ellenőrzés: Lejárt licenc

A licenc részletei között látható a **Licenc állapota:** és a **Lejárati dátum:**. A lejárt licencet a [uavmatrix.com](https://uavmatrix.com/) oldalon kell megújítani.

> **64 bites operációs rendszer**
>
> Az UAVcast-Pro v6 csak 64 bites operációs rendszeren fut. Ha eddig eljutott, az operációs rendszer rendben van; 32 bites rendszeren a telepítő már a *No installation candidate* üzenetnél leáll.

## Még mindig nem sikerül?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a **Licenckezelő** legyen kiválasztva. Tartalmazzák a licencszervertől kapott válaszkódot, például a `code 550` kódot, ha nincs szabad hely. Küldje el őket a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a kulcs első és utolsó négy karakterével együtt.

A Fleet Managert használja? Attól, hogy a licenc rendben aktiválódik, a párosításnál még elutasítható lehet. Lásd: [Érvénytelen vagy lejárt párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/).

Kapcsolódó: [A licenc aktiválása](https://docs.uavmatrix.com/hu/get-started/license-activation/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/
