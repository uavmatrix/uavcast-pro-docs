# Mise

> Kreslete na mapě mise z bodů trasy, vybírejte příkazy MAVLink a rámce výšky, ukládejte mise pro celou organizaci a nahrát je do libovolného online dronu.

**Mise** (v postranním panelu **Správa flotily → Mise**) je plánovač bodů trasy v prohlížeči. Mise se ukládají pro organizaci, takže je může načíst kdokoli z týmu a vlastník nebo správce je může nahrát do libovolného online dronu.

![Plánovač mise s průzkumným vzorem bodů trasy na satelitní mapě](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Plánovač mise ve stylu Satelit s průzkumnou mřížkou z 18 bodů trasy, Vzlet a Návrat na start, a záhlavím s 18 body trasy a celkovou vzdáleností.*

Pozorovatelé mohou otevírat a prohlížet uložené mise. Ukládání, nahrání a mazání vyžadují roli Vlastník nebo Správce.

## Naplánování mise

1. Vyberte **Vytvořit novou** (nebo **Mise → Nová mise**).
2. Kliknutím na mapu přidejte body trasy. Bod přesunete tažením. Při umísťování ukazuje **Další WP** vzdálenost od předchozího bodu (**Předchozí:**) a od domova (**Domov:**).
3. Otevřete šuplík bodů trasy (**n Body trasy**) a upravte každý řádek: **Příkaz**, **Parametry**, **Výška**, **Rámec** a **Poloměr**. Řádky přetažením seřadíte. Řádek **H** je domov.
4. Nastavte **Výchozí:** pro nové body v horní části šuplíku: **Výška** (výchozí 50 m) a **Poloměr WP** (výchozí 30 m).

![Šuplík bodů trasy se sloupci pro příkaz, parametry, souřadnice, výšku, rámec, poloměr a vzdálenost](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Šuplík bodů trasy s řádkem Vzlet, několika řádky Bod trasy, řádkem Změnit rychlost a Návrat na start, rámec nastavený na Relativní.*

### Rámce výšky

| Rámec | Výška se měří od |
| --- | --- |
| **Relativní** (výchozí) | Pozice domova |
| **Absolutní** | Střední hladiny moře |
| **Terén** | Země pod bodem trasy (potřebuje data o terénu v řídicí jednotce) |

### Příkazy

Výběr **Příkaz** lze prohledávat a zobrazuje příkazy mise MAVLink, kterým ArduPilot rozumí, seskupené takto:

- **Navigace:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay a další.
- **Podmínky:** Delay, Change Alt, Distance, Yaw.
- **Příkazy Do:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition a další.

Příkazy s parametry (například doba čekání, počet kroužení, rychlost nebo PWM serva) mají upravitelná pole v části **Parametry**.

Limity: výška 0 až 10 000 m, poloměr 1 až 1 000 m, alespoň jeden bod trasy.

## Uložení

Vyberte **Uložit**, zadejte **Název** (až 100 znaků) a volitelně **Popis**, a potvrďte **Uložit misi**. Záhlaví ukazuje **Neuloženo**, dokud jsou nějaké změny; **Aktualizovat misi** je uloží. Uložené mise otevřete přes **Mise → Uložené mise**.

## Nahrání do dronu

1. Misi uložte. Neuloženou misi nelze nahrát (**Mise není uložená**).
2. Vyberte **Nahrát do dronu**, v části **Vyberte dron** zvolte dron a potvrďte.
3. Počkejte na potvrzení. Pokud dron neodpoví, nahrání po 30 sekundách vyprší.

![Dialog Nahrát misi do dronu se seznamem online dronů](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialog Nahrát misi do dronu s online drony na výběr.*

Abyste s ní letěli, vyberte misi na [ovládacím panelu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/#mission) dronu a vyberte **Spustit**. Pokud se mise v dronu liší od té, kterou jste vybrali, panel nabídne **Nahrát a spustit**.

## Načtení mise z dronu

V části **Mise → Načíst z dronu** vyberte online dron. Jeho aktuální mise se načte do plánovače jako **Mise z *name***. Uložte ji, pokud chcete mít kopii, například před přepsáním.

> **Před letem zkontrolujte misi ve své pozemní stanici**
>
> Fleet Manager nahraje přesně to, co jste naplánovali. Před automatickým letem zkontrolujte misi a failsafe vozidla v QGroundControl nebo Mission Planner, stejně jako u kteréhokoli jiného plánovacího nástroje.

Source: https://docs.uavmatrix.com/cs/fleet-manager/missions/
