# Nastavenie organizácie

> Prihláste sa do Fleet Manager cez účet UAVmatrix, vytvorte organizáciu, do ktorej patria vaše drony a tím, a prepínajte, premenujte alebo odstráňte ju.

Všetko vo Fleet Manager patrí organizácii: drony, misie, sieť VPN, priradenia streamov a členovia tímu. Vytvorte ju skôr, než spárujete prvý dron.

## Prihlásenie

Fleet Manager nemá vlastné heslo. Prihlasuje vás cez váš účet UAVmatrix, ten istý, ktorý používate na [uavmatrix.com](https://uavmatrix.com/) na nákup a správu licencií UAVcast-Pro.

1. Prejdite na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) a vyberte **Prihlásiť sa** (alebo **Začať**).
2. Prihláste sa na stránke UAVmatrix, na ktorú vás presmeruje. Ak ešte účet nemáte, vytvorte ho tam.
3. Vrátite sa na **Nástenku** vo Fleet Manageri.

> **Prihláste sa e-mailom, ktorý vlastní vaše licencie**
>
> Fleet Manager prijme dron iba vtedy, keď jeho licenciu UAVcast-Pro vlastní člen organizácie, párovaný podľa e-mailu. Ak sa prihlásite účtom, ktorým ste licencie kúpili, neskôr vám ušetrí žiadosť o podporu. Pozri [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).

Údaje profilu (meno, e-mail, heslo) spravujete vo svojom účte UAVmatrix, nie vo Fleet Manageri. **Nastavenia → Profil** na to odkazuje.

## Vytvorenie organizácie

1. Otvorte prepínač organizácií v hornej časti bočného panela a vyberte **Vytvoriť organizáciu**. Ak zatiaľ nemáte žiadnu organizáciu, stránky ako **Flotila** a **Sieť** zobrazia **Zatiaľ žiadna organizácia** s tlačidlom **Vytvoriť organizáciu**.
2. Zadajte **Názov organizácie** (2 až 50 znakov), napríklad názov firmy alebo „Prieskumná prevádzka sever“. Ak chcete, pridajte **Popis (voliteľné)**.
3. Vyberte **Vytvoriť**.

![Dialóg Vytvoriť organizáciu s poľami Názov organizácie a Popis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialóg Vytvoriť organizáciu vyplnený názvom firmy, napríklad Nordic Aerial Survey AS.*

Stanete sa **Vlastníkom** organizácie. Fleet Manager na pozadí vytvorí aj súkromnú sieť VPN pre organizáciu. Zostane vypnutá, kým ju [nezapnete](https://docs.uavmatrix.com/sk/fleet-manager/network/).

> **Jedna organizácia na vlastníka**
>
> Každý používateľ môže vytvoriť (vlastniť) jednu organizáciu. Ak skúsite vytvoriť druhú, Fleet Manager odpovie **Už vlastníte organizáciu**. Môžete však byť správcom alebo pozorovateľom v ľubovoľnom počte ďalších organizácií, napríklad u zákazníka alebo partnera.

## Prepínanie medzi organizáciami

Ak patríte do viacerých organizácií, prepínač v hornej časti bočného panela ich vypíše v časti **Organizácie**. Organizácia, ktorú vyberiete, určuje, čo zobrazujú **Flotila**, **Mapa flotily**, **Misie**, **Sieť** a nástenka. Fleet Manager si vašu voľbu zapamätá v tomto prehliadači.

![Otvorený prepínač organizácií v bočnom paneli so zoznamom dvoch organizácií](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Otvorený prepínač organizácií so zoznamom Nordwind Aerial Services a Nordwind R&D Sandbox.*

## Premenovanie alebo odstránenie organizácie

Otvorte **Nastavenia → Organizácie**. Karta vypíše organizácie, v ktorých ste Vlastník alebo Správca.

- **Premenovanie alebo zmena popisu:** Vlastník alebo Správca. Upravte **Názov** alebo **Popis** a vyberte **Uložiť zmeny**.
- **Odstránenie:** iba Vlastník. Vyberte **Odstrániť organizáciu** a potvrďte. Tým sa odstránia všetky drony, ich história telemetrie, misie, priradenia streamov a členstvá v tíme. Nedá sa to vrátiť späť.

![Karta Organizácie v Nastaveniach s názvom, popisom a tlačidlom Odstrániť organizáciu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Nastavenia → Organizácie pre vlastníka s tlačidlami Uložiť zmeny a Odstrániť organizáciu.*

> **Pred odstránením organizácie odpárujte drony**
>
> Odstránenie organizácie dronom nič nepovie. Budú sa pokúšať znova pripojiť, kým na každom nevyberiete **Odpojiť od flotily** v UAVcast-Pro. Odstráňte drony najprv zo stránky UAV (pozri [Odstránenie alebo prevod dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/)), aby ich Fleet Manager odpároval za vás.

Ak chcete organizáciu odovzdať niekomu inému, [preneste vlastníctvo](https://docs.uavmatrix.com/sk/fleet-manager/team/#transfer-ownership).

## Ďalšie kroky

- [Pridajte prvý dron](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/)
- [Pozvite tím](https://docs.uavmatrix.com/sk/fleet-manager/team/)

Source: https://docs.uavmatrix.com/sk/fleet-manager/set-up-organization/
