# Licence a místa

> Jak licence UAVcast-Pro a místa pro zařízení určují, které drony můžete v aplikaci Fleet Manager spárovat, a jak použít licence koupené s jiným e-mailem.

Fleet Manager je součástí vaší licence UAVcast-Pro. Nemá vlastní předplatné, místa ani tarify. Co můžete spárovat, určují vaše licence UAVcast-Pro z [UAVmatrix Store](https://uavmatrix.com/):

- **Drony:** každý spárovaný dron běží s UAVcast-Pro s aktivovanou licencí. Každá aktivace využije jedno z **Místa pro zařízení** licence v obchodě („Využito 2 z 5 míst pro zařízení“). Potřebujete víc dronů? Kupte další licence nebo místa. **Flotila → Potřebujete více zařízení? → Zobrazit tarify** vás přenese do obchodu.
- **Členové týmu:** zdarma. Fleet Manager nijak neomezuje počet pozvaných lidí a členové nepotřebují vlastní licenci.

> Aplikace Fleet Manager je součástí licence UAVcast-Pro. Každý spárovaný dron potřebuje jednu licenci.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

## Co Fleet Manager kontroluje při párování

Když zadáte párovací kód, Fleet Manager vyhledá licenci aktivovanou na tom dronu a zkontroluje, že:

1. licence existuje, je aktivní, není expirovaná a nebyla vrácena, a
2. její **e-mail vlastníka** (účet v obchodě, který ji koupil) patří **členovi organizace**, do které párujete, v libovolné roli.

Pokud obojí platí, dron se spáruje. Fleet Manager kontroluje znovu pokaždé, když se dron páruje znovu.

| Hlášení v průvodci párováním | Význam |
| --- | --- |
| **Licenci nevlastní žádný člen této organizace** | Licence patří účtu v obchodě, jehož e-mail tady není členem. |
| **Platnost licence vypršela** | Datum vypršení platnosti licence už uplynulo. |
| **Peníze za licenci byly vráceny** | Licence byla vrácena. |
| **Neplatný licenční klíč** | Obchod licenci na dronu nezná. Zkontrolujte aktivaci v UAVcast-Pro. |

Licence se kontroluje už o krok dříve, když UAVcast-Pro žádá o párovací kód. Pokud místo kódu zobrazí **Neplatná nebo neaktivní licence**, licence vypršela, byla vrácena, nebo není propojená s účtem v obchodě.

Problémy s aktivací na samotném dronu řeší [Aktivace licence](https://docs.uavmatrix.com/cs/get-started/license-activation/) a [Licenci nelze aktivovat](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/).

## Kdo má licence vlastnit

Fleet Manager páruje podle e-mailu, proto si předem určete, kdo nakupuje:

- **Nejjednodušší:** vlastník organizace kupuje všechny licence s e-mailem, kterým se přihlašuje do Fleet Manager.
- **Více kupujících:** počítají se licence libovolného člena, včetně pozorovatelů. Kolega, který nakupuje, může být pozorovatel.
- **Drony ve vlastnictví zákazníka:** pokud licence koupil zákazník, pozvěte e-mail zákazníka z obchodu do vaší organizace (stačí role Pozorovatel).

## Licence koupené s jiným e-mailem

Častý případ: licence se koupily s `purchasing@company.com`, ale pilot se do Fleet Manager přihlašuje jako `anna@company.com`. Párování selže s hlášením **Licenci nevlastní žádný člen této organizace**.

Problém můžete vyřešit dvěma způsoby:

1. **Pozvěte nákupní e-mail** do organizace. Tento účet se musí jednou přihlásit, aby pozvánku přijal.
2. **Požádejte podporu UAVmatrix, aby na váš účet přidala licenční e-mail.** Podpora může uživateli aplikace Fleet Manager přidat jeden nebo více dalších e-mailů. Licence vlastněné kterýmkoli z těchto e-mailů se pak při párování počítají tomuto uživateli, ve všech organizacích, jejichž je členem.

Požádat o to můžete tiketem z bubliny podpory (kategorie **Obecný dotaz**) nebo e-mailem na [support@uavmatrix.com](mailto:support@uavmatrix.com) z adresy, kterou používáte k přihlášení. Uveďte další e-mail(y), se kterými byly licence koupeny. Viz [Podpora](https://docs.uavmatrix.com/cs/fleet-manager/support/).

Dobré vědět:

- E-maily se porovnávají bez ohledu na velká a malá písmena.
- Každý další e-mail může patřit jen jednomu uživateli aplikace Fleet Manager.
- Tyto e-maily může přidat nebo odebrat jen podpora UAVmatrix. Ve vašem vlastním nastavení se nezobrazují.
- Licence zůstávají v původním účtu v obchodě. Mění se jen to, koho Fleet Manager při párování počítá jako vlastníka.

## Přesun licencí mezi drony

Licence se aktivuje pro každé zařízení v systému UAVcast-Pro, ne v aplikaci Fleet Manager. Chcete-li ji přesunout, uvolněte místo pro zařízení v UAVcast-Pro nebo v obchodě, aktivujte ji na novém dronu a potom [spárujte nový dron](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/). Viz [Výměna palubního počítače](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/cs/fleet-manager/licenses/
