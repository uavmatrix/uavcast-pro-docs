# Támogatás és FleetBot

> Segítség a Fleet Managerben: kérdezze a FleetBot asszisztenst, nyisson támogatási jegyet képernyőképpel, kövesse az állapotát, és nézze meg a rendszerállapotot.

Segítség egy kattintásra van minden Fleet Manager-oldalon: a jobb alsó sarokban lévő kerek támogatási gomb egy panelt nyit, amelynek két füle van: **FleetBot** és **Jegy**.

## Kérdezzen a FleetBottól

A **FleetBot** egy AI-asszisztens, amely ismeri a Fleet Manager oldalait és funkcióit. Kérdezhet tőle olyasmit, mint „Hogyan csatlakoztatok egy második földi állomást?”, és a válasz a megfelelő oldal linkjeivel érkezik.

![Támogatási panel a FleetBot fülön: egy kérdés és egy válasz, amely a Hálózat oldalra mutató linkkel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Támogatási panel, FleetBot fül: válasz arra, hogyan adhat hozzá adatfolyam-hozzárendelést, a Hálózat → Adatfolyam-hozzárendelések linkjével.*

- Írja be a kérdését a **Kérdezze a FleetBotot...** mezőbe, és küldje el.
- Egy beszélgetés legfeljebb 20 üzenetet tartalmaz, üzenetenként legfeljebb 2000 karakterrel. Ha eléri a korlátot, indítson új beszélgetést.
- A FleetBot tévedhet, különösen a számoknál. Ha ellentmond ennek a dokumentációnak, a dokumentáció az irányadó.

> **Mit lát a FleetBot**
>
> A FleetBot csak azt kapja meg, amit a csevegőbe ír, a drónjai adatait nem. Az üzeneteket az Anthropic Claude AI-modellje kapja meg a válasz generálásához. Ne illessze be a hitelesítési kulcsokat, jelszavakat vagy licenckulcsokat.

## Támogatási jegy nyitása

1. Nyissa meg a támogatási panelt, és válassza a **Jegy** fület.
2. Válasszon egy **Kategóriát**: **Hibabejelentés**, **Funkciókérés**, **Általános megkeresés** vagy **Kérdés**.
3. Adjon meg egy **Tárgyat** (5–200 karakter) és egy **Üzenetet** (20–5000 karakter). Írja le, melyik drónról van szó, mit csinált, és mit várt.
4. Opcionális: csatoljon képernyőképet. A **Rögzítés** a böngészőn keresztül rögzíti a képernyőt (Ön választja ki az ablakot), a **Feltöltés** pedig legfeljebb 5 MB-os képfájlt csatol.
5. Válassza a **Jegy beküldése** gombot.

![Támogatási panel a Jegy fülön: kategória, tárgy, üzenet és képernyőkép mezők](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*A Jegy fül kitöltve hibabejelentésként, egy PÁROSÍTÁS állapotban ragadt drónról, a Rögzítés és a Feltöltés gombokkal az opcionális képernyőképhez.*

Kap egy jegyszámot, például `SUP-7KQ2XA`. A Fleet Manager azt is rögzíti, melyik oldalon járt és melyik böngészőt használta, így a támogatás reprodukálni tudja a hibát.

> **Drónproblémák esetén csatoljon naplókat**
>
> A drónoldali problémák esetén a naplók segítenek a legtöbbet. A jegyhez csak képet lehet csatolni, ezért küldje el e-mailben az UAVcast-Pro naplócsomagot (ZIP-fájl, lásd: [Naplók gyűjtése](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/)) vagy a drón **Naplók** füléről letöltött **Naplók letöltése** fájlt a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre, a tárgyban a jegyszámával (például `SUP-7KQ2XA`).

## Jegyeinek követése

A **Beállítások → Támogatás** oldalon látja a jegyeit az állapotukkal: **Nyitott**, **Folyamatban**, **Megoldva** vagy **Lezárva**. Nyisson meg egyet a részletek és a csatolt képernyőkép megtekintéséhez. Ha a probléma megoldódott, válassza a **Jegy lezárása** gombot. Jegyet ott is létrehozhat a **Támogatási jegy létrehozása** gombbal.

## A támogatási gomb elrejtése

Válassza a panel fejlécében lévő elrejtés ikont (**Támogatási gomb elrejtése**), vagy kapcsolja ki a **Támogatási csevegőgomb** kapcsolót a **Beállítások → Támogatás** oldalon. Ugyanitt vissza is kapcsolhatja. Jegyeket mindig a **Beállítások → Támogatás** oldalról nyithat.

## Egyéb segítségkérési lehetőségek

- **Rendszerállapot:** a **Rendszer → Állapot** oldal mutatja az aktív és a korábbi incidenseket. Ha sok drón egyszerre megy offline, ezt nézze meg elsőként. Lásd: [Állapotjelzők és értesítések](https://docs.uavmatrix.com/hu/fleet-manager/alerts-and-status/#status-page).
- **E-mail:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Közösség:** a [UAVmatrix Discord](https://discord.gg/xwqMTXh) szerver.

Source: https://docs.uavmatrix.com/hu/fleet-manager/support/
