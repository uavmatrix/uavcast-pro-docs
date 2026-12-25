# Alkalmazásbeállítások, naplók és mentések

> Az UAVcast-Pro webportjának és nyelvének módosítása, naplók letöltése a támogatáshoz hibakeresési móddal, valamint az adatbázis mentése, visszaállítása vagy alaphelyzetbe állítása az Alkalmazás oldalon.

Az **Alkalmazás** oldalon található minden, ami magával az UAVcast-Pro szoftverrel kapcsolatos: a licenc, a frissítések, a felület beállításai, a naplók letöltése és a beállítási adatbázis. Csak rendszergazdák látják, és ez az egyetlen oldal, amely a készülék licencelése előtt is működik. Nyissa meg a **Kezelés → Alkalmazás** menüpontot.

![Alkalmazás oldal: a bal oldalon a Licenckezelő és az Alkalmazás frissítése, a jobb oldalon a Beállítások, a Naplózás és az Adatbázis kártya](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Kezelés → Alkalmazás.*

| Kártya | Leírás |
| --- | --- |
| **Licenckezelő** | [Licencelés és aktiválás](https://docs.uavmatrix.com/hu/get-started/license-activation/) |
| **Alkalmazás frissítése** | [Az UAVcast-Pro frissítése](https://docs.uavmatrix.com/hu/get-started/updating/) |
| **Beállítások**, **Naplózás**, **Adatbázis** | Ez az oldal |

## Beállítások

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Körbevezetés** |  |  | Újraindítja a felület vezetett körbevezetését. |
| **Sötét téma** | Be | Be, ki | Böngészőnként mentődik. Ugyanez elérhető a felső sáv témaváltójával is. |
| **Szerver port** | `80` | 1–65535 | A webfelület portja. Lásd alább. |
| **Nyelv** | A böngésző nyelve, különben angol | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Megtalálható az oldalsáv alján lévő felhasználói menüben is. |

### A webfelület portjának módosítása

1. Írja be az új portot a **Szerver port** mezőbe.
2. Kattintson a **Küldés és a szerver újraindítása** gombra. Egy párbeszédablak megjeleníti az **Új URL**-t, például `http://192.168.1.50:8080`.
3. Várjon néhány másodpercet, majd nyissa meg az új URL-t.

A régi címre mutató könyvjelzők és hivatkozások nem működnek tovább. A megváltoztatott portnál a következő figyelmeztetés jelenik meg: *A szerver portja megváltozott az alapértelmezett 80-as portról.* A 6.5.3-as verziótól kezdve a frissítés megtartja a portot; a korábbi verziók 80-ra állították vissza.

## Naplózás

Az UAVcast-Pro minden szolgáltatáshoz külön naplót vezet. Hiba esetén töltse le őket, és küldje el a támogatásnak.

1. Kapcsolja be a **Hibakeresési mód** opciót, hogy részletesebb napló készüljön. Idézze elő a problémát.
2. A **Letöltendő naplók kiválasztása** mezőben hagyja meg az **Összes napló** lehetőséget, vagy válasszon ki egy szolgáltatást.
3. Az **Időtartomány kiválasztása** mezőben válasszon olyan időszakot, amely lefedi a problémát (**Utolsó 10 perc** és **Minden idő** között).
4. Kattintson a **Letöltés** gombra. Egy zip-fájlt kap.
5. Küldje el e-mailben a [support@uavmatrix.com](mailto:support@uavmatrix.com) címre, rövid leírással arról, mi történt. Ezután kapcsolja ki újra a **Hibakeresési mód** opciót.

A letöltés tartalmaz egy `diagnostics.txt` pillanatképet (beállítások, soros portok, tápellátási és USB-események), amely gyorsítja a támogatást.

| Napló | Mit fed le |
| --- | --- |
| **Mavlink Manager**, **Mavlink Publisher** | A repülésvezérlő kapcsolata, útválasztás a földi állomásokhoz |
| **Camera Server**, **Camera Detector** | Videópipeline, kameraészlelés |
| **Modem Manager**, **Modem Detector** | A modem kapcsolata, APN-próbálkozások |
| **VPN Manager** | ZeroTier és Tailscale |
| **NTRIP Client** | RTK-korrekciók |
| **DNS Manager** | Dinamikus DNS frissítések |
| **License Manager** | Aktiválás és a 4 óránkénti licencellenőrzés |
| **Application Updater**, **Application Installer** | Frissítések és telepítések |
| **Backend API Server** | A belső API |

Az **Összes napló törlése** gomb minden naplófájlt töröl. Ez nem vonható vissza, ezért ha tiszta naplót szeretne a probléma előidézése előtt, a törlést előbb végezze el. A drónon a naplók a `/opt/uavcast-pro/logs` mappában találhatók.

Minden oldalon van egy **Műveleti naplók** konzol is, amely az adott oldal szolgáltatásának élő naplóját mutatja.

## Adatbázis

Minden beállítás (a földi állomások, a repülésvezérlő, a kamera, a modem, a VPN, az NTRIP, a felhasználók, a műszerfalak, az injektorok és a licencadatok) egyetlen SQLite-adatbázisban található: `/opt/uavcast-pro/uavcast.db`.

| Művelet | Mit csinál |
| --- | --- |
| **Adatbázis biztonsági mentése** | Letölti az adatbázist `uavcast_backup.db` néven. |
| **Adatbázis visszaállítása** | Feltölt egy `.db` mentést, és lecseréli a jelenlegi beállításokat, beleértve a felhasználókat is. |
| **Adatbázis alaphelyzetbe állítása** | Alaphelyzetbe állítja a földi állomások, a repülésvezérlő, a kamera, a VPN és a Dinamikus DNS beállításait. A felhasználók, a licenc, a modem, az NTRIP, a felvételi beállítások, a műszerfalak, az injektorok és a Fleet Manager-párosítás megmarad. Nem vonható vissza. |

Mentéseket használjon arra, hogy a változtatások előtt megőrizze a jól működő konfigurációt, vagy hogy egy második drónt ugyanúgy állítson be. Visszaállítás után indítsa újra az eszközt, hogy minden szolgáltatás a visszaállított beállításokkal induljon.

> **Visszaállítás másik hardveren**
>
> Az adatbázisban lévő licencadatok ahhoz az eszközhöz kötődnek, ahonnan származnak. Ha másik Raspberry Pi-n vagy SD-kártyán állítja vissza a mentést, aktiválja a licencet az új eszközön. A visszaállítás a felhasználókat és a jelszavaikat is átveszi a mentésből.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/application-settings/
