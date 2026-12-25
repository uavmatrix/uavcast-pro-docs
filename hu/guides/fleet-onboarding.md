# Flotta bevezetése a Fleet Managerrel

> Tervezze meg a licenceket, majd nevezze el, párosítsa és csatlakoztassa a 20+ UAVcast-Pro drónt az UAVmatrix Fleet Managerhez, csapatszerepekkel, a szervezeti VPN-nel és adatfolyam-hozzárendelésekkel.

Ez az útmutató végigvezeti, hogyan vihet be egy mondjuk 20 drónból álló flottát az [UAVmatrix Fleet Managerbe](https://docs.uavmatrix.com/hu/fleet-manager/) egy lépésben: licencek, elnevezés, párosítás, a szervezeti VPN, és a földi állomások drónokhoz kötése. Feltételezi, hogy minden drónon már fut az UAVcast-Pro, a repülésvezérlő csatlakoztatva van, és van internet-hozzáférés.

## 1. A licencek megtervezése

Két szabály dönti el, hogy párosítható-e egy drón:

- **Minden drónhoz kell egy aktív UAVcast-Pro licenc** az eszközön. Egy licenc több drónra is elég lehet: az **Engedélyezett eszközök** száma adja meg a helyek számát. 20 drónhoz összesen 20 eszközhely kell, egy vagy több licencen elosztva.
- **A licencnek a szervezet egyik tagjának kell a tulajdonában lennie**, akihez párosítja. A Fleet Manager összeveti a licencet megvásároló áruházi fiók e-mail-címét a tagok e-mail-címeivel. Ha a vásárlás másik fiókon történt, hívja meg azt a fiókot a szervezetbe, vagy kérje meg az ügyfélszolgálatot, hogy vegye fel a vásárló e-mail-címét a felhasználójához.

Ezt a párosítás napja előtt ellenőrizze: a drón párosítását elutasítja a rendszer, ha a licenc egy kívülállóé, és megjelenik a **A licenc a szervezet egyik tagjának sem a tulajdona** üzenet.

## 2. A szervezet és a csapat beállítása

1. Jelentkezzen be a [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) oldalra az uavmatrix.com-fiókjával, és hozza létre a szervezetet. Lásd: [Szervezet beállítása](https://docs.uavmatrix.com/hu/fleet-manager/set-up-organization/).
2. A **Csapat** alatt hívja meg az embereit. A tulajdonosok és az adminok párosíthatnak, vezérelhetnek és eltávolíthatnak drónokat; a megtekintők csak megtekinthetnek. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/).
3. Ha sok drónja van, ossza el a párosítás munkáját két-három admin között. Felhasználónként percenként 5 párosítás lehetséges; a korlát megakadályozza a találgatásos próbálkozásokat, és lassítja azt is, ha egy ember egymás után 20 drónt párosít.

## 3. Minden drón elnevezése párosítás előtt

Az UAVcast-Pro szoftverben megadott név lesz a drón neve a Fleet Managerben. Állapodjon meg egy elnevezési mintában, például `SURVEY-01` … `SURVEY-20`, és a drónvázakat ennek megfelelően jelölje meg.

Minden drónon nyissa meg az UAVcast-Pro → **Flottakezelés** menüt, és töltse ki az **Eszköz neve** mezőt. Név nélkül a drón a gépnevével jelenik meg. Később a Fleet Managerben át is nevezheti.

## 4. Minden drón párosítása

Ismételje meg minden drónnal. Két böngészőablakkal egymás mellett (a drón UAVcast-Pro és a Fleet Manager felülete), egy párosítás nagyjából egy percet vesz igénybe.

1. Az UAVcast-Pro szoftverben nyissa meg a **Flottakezelés** menüt, és nyomja meg a **Csatlakozás a Fleet Managerhez** gombot. Megjelenik egy 8 jegyű **Párosítási kód**. Öt perc után lejár.
2. A Fleet Managerben lépjen a **Flotta → Eszköz párosítása** menübe.
3. Kattintson a **Szervezet kiválasztása** gombra, majd az **Adja meg a párosítási kódot** gombra.
4. **Eszköz megerősítése**: ellenőrizze a nevet, a gépnevet, az architektúrát és az UAVcast-verziót, hogy a helyes drónt párosítsa.
5. **VPN-kapcsolat**: jelölje be a **VPN engedélyezése ennél az UAV-nál** lehetőséget, ha a földi állomásoknak a szervezet VPN-jén keresztül kell elérniük a drónt. Ha a drón már Tailscale-t használ, az **A meglévő VPN lecserélése a Fleet Manager hálózatára** lehetőség a szervezet hálózatára helyezi át.
6. **Párosítás befejezése**. Az UAVcast-Pro szoftverben a **Fleet-kapcsolat** értéke **Csatlakozva** lesz.

![Fleet Manager párosító varázsló az Eszköz megerősítése lépésnél, az UAV nevével, gépnevével, architektúrájával és az UAVcast-verzióval](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotta → Eszköz párosítása, az Eszköz megerősítése lépés.*

Hibák és jelentésük: [Érvénytelen vagy lejárt párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/). A teljes varázsló leírása: [Az első UAV párosítása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/).

## 5. A flotta ellenőrzése

Nyissa meg a **Flotta** menüt. Minden drónnak az online drónok között kell szerepelnie. A **Flottatérképen** minden drón a GPS-pozícióján jelenik meg, amint a repülésvezérlője GPS-jelet kap. Az, amelyik **Offline** állapotot mutat, 20 másodperce nem jelentkezett: lásd: [A drón offline a Fleet Managerben](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/).

## 6. A földi állomások csatlakoztatása

1. Lépjen a **Hálózat** menübe, és nyomja meg a **VPN-hálózat engedélyezése** gombot, ha a szervezet VPN-je még nincs bekapcsolva.
2. Nyomja meg az **Eszköz csatlakoztatása** gombot, válassza a **Földi irányítóállomás (GCS)** lehetőséget, és másolja ki a **GCS csatlakozási parancs** feliratú parancsot. Futtassa terminálban **a földi állomás laptopján**, ahol a Tailscale telepítve van. Ne illessze be az UAVcast-Pro szoftverbe.
3. A laptop a csatlakozás után a **Földi állomások** alatt jelenik meg.
4. Az **Adatfolyam-hozzárendelések** alatt nyomja meg az **Adatfolyam-hozzárendelés hozzáadása** gombot, és kösse minden drónt ahhoz a földi állomáshoz, amelyiknek az adatokat kell fogadnia. A drónnak online-nak kell lennie, mert a Fleet Manager oda küldi a célt.
5. Minden hozzárendelés a földi állomáson saját portblokkot kap: az első drón az alapértelmezetteket használja, 5600 (videó) és 14550 (telemetria), minden további drón a következő szabad blokkot kapja. Állítsa be a földi állomás szoftverét a minden hozzárendelésnél látható portokkal.

![A Fleet Manager Hálózat oldala, az adatfolyam-hozzárendelésekkel, amelyek több drónt kötnek egy földi állomáshoz, automatikusan kiosztott portokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Hálózat → Adatfolyam-hozzárendelések: minden hozzárendelés mutatja a földi állomását, valamint a videó- és telemetriaportjait.*

Részletek: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/) és [Adatfolyam-hozzárendelések](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/).

> **Kettős adatfolyam és hang**
>
> Minden hozzárendelés saját portblokkot kap a földi állomáson, a videóportja után helyet hagyva a drón második kamerájának és hangjának, így több drón is használhat egy földi állomást.

## 7. Napi használat

- **Újrapárosítás szükséges**: ha a Fleet Manager ezt a jelvényt mutatja, egyszer párosítsa újra a drónt az UAVcast-Pro szoftverből. Megtartja a nevét és az előzményeit. Lásd: [UAV eltávolítása vagy átadása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/).
- **Ha a drón SD-kártyáját vagy áramköri kártyáját cseréli**, ez magában nem szabadít fel eszközhelyet: a régi eszköz regisztrációját szüntesse meg az **Alkalmazás → Licenckezelő → Aktivált eszközök** menüben annál a drónnál, amely ugyanazt a licencet használja, majd párosítsa az újat.
- **Távoli munka egy drónon**: a Fleet Manager **UAV részletei** oldalán van terminál, naplók és műveletek, például újraindítás. Lásd: [UAV részletei](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/hu/guides/fleet-onboarding/
