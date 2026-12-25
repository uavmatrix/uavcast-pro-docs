# Párovací kód je neplatný nebo vypršel

> Oprava chyb Neplatný párovací kód, Platnost tohoto párovacího kódu vypršela a Licenci nevlastní žádný člen této organizace při párování dronu s aplikací Fleet Manager.

Zadali jste kód z UAVcast-Pro do průvodce **Spárovat zařízení** v aplikaci Fleet Manager a ten byl odmítnut.

Párování funguje jedním směrem: **UAVcast-Pro zobrazí kód, vy ho napíšete do aplikace Fleet Manager**. Kód má 8 číslic a platí 5 minut.

![Průvodce Spárovat dron v aplikaci Fleet Manager s chybovým oznámením Platnost tohoto párovacího kódu vypršela](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Aplikace Fleet Manager odmítá kód: chyba se zobrazí jako oznámení na kroku Párovací kód, zde Platnost tohoto párovacího kódu vypršela.*

| Chyba v aplikaci Fleet Manager | Příčina | Oprava |
| --- | --- | --- |
| **Párovací kód musí mít 8 číslic** / **Zadejte platný 8místný kód** | Málo číslic, nebo písmena | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-1) |
| **Neplatný párovací kód** | Překlep, nebo kód, který nikdy neexistoval | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-1) |
| **Platnost tohoto párovacího kódu vypršela** | Uplynulo víc než 5 minut | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-2) |
| **Tento párovací kód už byl použit** | Kód byl použit jednou | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-2) |
| **Licenci nevlastní žádný člen této organizace** | Licence dronu patří účtu mimo organizaci | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-3) |
| **Neplatný licenční klíč** / **Platnost licence vypršela** / **Peníze za licenci byly vráceny** | Licence dronu není v obchodě platná | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-4) |
| **Tento dron je už spárován s organizací** | Dron je spárován s jinou organizací | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/#check-5) |
| **Příliš mnoho pokusů. Počkejte minutu a zkuste to znovu.** | Limit počtu pokusů po opakovaných pokusech | Počkejte minutu |

## Kontrola 1: Napište aktuální kód

1. V UAVcast-Pro přejděte na **Správa flotily** a stiskněte **Připojit k Fleet Manager**.
2. Zkopírujte 8 číslic zobrazených pod **Párovací kód**.
3. V aplikaci Fleet Manager přejděte na **Flotila → Spárovat zařízení**, vyberte organizaci a zadejte kód do pole **Zadejte párovací kód**.

## Kontrola 2: Získejte nový kód

Kód platí 5 minut a funguje jen jednou. Když **Platnost vyprší za** dojde na nulu, stiskněte v UAVcast-Pro znovu **Připojit k Fleet Manager** a získejte nový kód. Pokud UAVcast-Pro kód vůbec nedostane, zobrazí *Nelze se připojit k aplikaci Fleet Manager. Zkontrolujte připojení k internetu.* Nejdřív opravte internet dronu.

## Kontrola 3: Licenci vlastní někdo mimo organizaci

Aplikace Fleet Manager přijme jen dron, jehož licenci UAVcast-Pro koupil člen organizace, do které párujete. Shoda se hledá podle e-mailové adresy účtu v obchodě, který licenci vlastní.

Opravte to jedním z těchto způsobů:

- Pozvěte účet, který licenci koupil, do organizace (**Tým**), a pak párujte znovu.
- Párujte do organizace, ve které je vlastník licence členem.
- Pokud jste licenci koupili s jinou svou e-mailovou adresou, požádejte **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, aby tuto adresu přidal jako e-mail licence k vašemu uživateli aplikace Fleet Manager.

Viz [Licence v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).

## Kontrola 4: Licence není platná

Na dronu otevřete **Aplikace → Správa licencí** a zkontrolujte **Stav licence**. Vypršelou nebo vrácenou licenci je nutné prodloužit na [uavmatrix.com](https://uavmatrix.com/). Pokud UAVcast-Pro sám nemá aktivní licenci, nemůže kód vyžádat (*Nebyla nalezena platná licence. Nejdřív aktivujte licenci.*). Viz [Licenci nelze aktivovat](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/).

## Kontrola 5: Už spárován jinde

Dron patří jedné organizaci. Pokud ho chcete přesunout, nejdřív ho odeberte ze staré organizace. Opětovné párování do stejné organizace je povoleno a zachová historii dronu. Viz [Odebrání nebo převod dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/).

## Pořád odmítnuto?

Pošlete přesné znění chyby, název hostitele dronu a název organizace na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Související: [Párování s aplikací Fleet Manager v UAVcast-Pro](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/) · [Spárování prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/
