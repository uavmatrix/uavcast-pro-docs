# Opětovné spárování, odebrání nebo převod dronu

> Znovu spárujte dron, když to Fleet Manager vyžaduje, odeberte ho z organizace, přesuňte do jiné nebo vyměňte jeho palubní počítač.

Dron patří vždy jedné organizaci. Tato stránka popisuje tři věci, které děláte s existujícím dronem: znovu ho spárovat, odebrat a přesunout jinam.

## Opětovné spárování dronu

Opětovné spárování obnoví certifikát připojení dronu. Dron si ve Fleet Manageru ponechá svůj záznam: jméno, historii telemetrie, uložené lety a přiřazení streamů zůstanou beze změny.

Potřebujete ho, když:

- Fleet Manager u dronu zobrazí **Nutné nové párování**, nebo na jeho stránce banner **Tento dron je nutné znovu spárovat**. Fleet Manager přešel na novější a přísnější certifikát, ale tento dron má stále starý.
- Někdo v UAVcast-Pro zvolil **Odpojit od Fleet**.

![Stránka dronu s bannerem Tento dron je nutné znovu spárovat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Stránka dronu s bannerem Tento dron je nutné znovu spárovat, který vysvětluje kroky Odpojit od Fleet a Připojit k Fleet Manager.*

1. V rozhraní UAVcast-Pro na dronu otevřete **Správa flotily** a vyberte **Odpojit od Fleet**. Potvrďte **Odpojit od Fleet?** Pokud stránka už zobrazuje **Připojit k Fleet Manager**, tento krok přeskočte.
2. Vyberte **Připojit k Fleet Manager** a získejte nový osmimístný kód.
3. Ve Fleet Manageru přejděte na **Flotila → Spárovat zařízení**, vyberte **stejnou organizaci** a zadejte kód. Postupujte podle průvodce jako v [Přidání prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

Nejprve dron ve Fleet Manageru neodebírejte. Odebráním smažete jeho historii, opětovné spárování ji zachová.

## Odebrání dronu

Použijte, když dron vyřazujete, prodáváte nebo přesouváte do jiné organizace. Pouze vlastníci a správci.

1. Otevřete [stránku dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/) a vyberte **Odebrat**.
2. Potvrďte **Smazat dron**.

Pokud je dron online, Fleet Manager nejprve řekne UAVcast-Pro, aby zrušil párování, a až 5 sekund čeká na odpověď. UAVcast-Pro potom znovu zobrazí **Připojit k Fleet Manager** a opustí VPN organizace.

Pokud je dron offline nebo neodpovídá, nabídne **UAVcast neodpovídá**, zda pokračovat. **Přesto smazat** ho odebere jen z Fleet Manageru. Až se k dronu příště dostanete, vyberte v UAVcast-Pro sami **Odpojit od Fleet**. Dokud to neuděláte, dron si bude myslet, že je spárovaný.

![Dialog Smazat dron s varováním, že telemetrie a historie příkazů budou odstraněny](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialog Smazat dron pro vyřazený dron, s varováním, že veškerá telemetrie a historie příkazů budou trvale odstraněny.*

### Co odebrání smaže

| Smaže se | Zůstane |
| --- | --- |
| Záznam dronu a jeho název | Záznamy v **Nedávná aktivita** |
| Veškerá uložená telemetrie a historie letů, včetně uložených letů | Uložené mise (patří organizaci) |
| Historie příkazů a přiřazení streamů | Licence UAVcast-Pro, která na dronu zůstane aktivovaná |
| VPN zařízení dronu |  |

> **Tuto akci nelze vrátit zpět**
>
> Před odebráním dronu neexistuje žádný export jeho historie letů. Pokud ji potřebujete, nejprve ji přehrajte nebo si uložte data, která chcete mít, z [Historie letů](https://docs.uavmatrix.com/cs/fleet-manager/map/flight-history/).

## Přesun dronu do jiné organizace

Fleet Manager nemá tlačítko pro převod jednotlivého dronu, protože historie zůstává u organizace, která ji zaznamenala. Dron přesunete takto:

1. V současné organizaci [odeberte dron](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Jeho historie tam bude smazána.
2. Ověřte, že licenci UAVcast-Pro na dron vlastní člen nové organizace. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).
3. V nové organizaci [spárujte dron](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

Pokud se pokusíte spárovat dron, který ještě patří jiné organizaci, Fleet Manager se zastaví s hlášením **Tento dron je už spárován s organizací**. Uvolnit ho může jen vlastník nebo správce té organizace.

Pokud chcete předat **celou flotilu** i s historií (například při prodeji firmy), ponechte organizaci a místo toho [převeďte vlastnictví](https://docs.uavmatrix.com/cs/fleet-manager/team/#transfer-ownership) na nového vlastníka.

## Výměna palubního počítače

Fleet Manager pozná dron podle ID zařízení, které UAVcast-Pro vypočítá z sériového čísla CPU palubního počítače a z jeho bootovacího disku (SD karta nebo SSD). Nový palubní počítač, nebo nová SD karta či SSD ve stejném počítači se objeví jako **nový** dron. Přeinstalace UAVcast-Pro na stejné desce a disku zachová stejné ID zařízení.

1. Starý dron ve Fleet Manageru odeberte, nebo ho ponechte, dokud už nepotřebujete jeho historii.
2. Nainstalujte UAVcast-Pro na nový počítač a aktivujte licenci. Viz [Aktivace licence](https://docs.uavmatrix.com/cs/get-started/license-activation/).
3. Spárujte ho jako nový dron a znovu vytvořte jeho přiřazení streamů.

Source: https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/
