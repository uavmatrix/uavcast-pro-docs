# Pozvěte svůj tým

> Pozvěte piloty, operátory a zákazníky do své organizace Fleet Manageru e-mailem, měňte role, rušte pozvánky a převádějte vlastnictví.

Každý člověk se přihlašuje vlastním účtem UAVmatrix a v organizaci má roli: **Správce** nebo **Pozorovatel** (existuje přesně jeden **Vlastník**). Fleet Manager neomezuje počet členů a členové nespotřebovávají licence. Přesně to, co smí každá role, najdete v [Rolích a oprávněních](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/).

Vše se děje na stránce **Tým** (nadpis stránky **Správa týmu**). Vlastníci a správci mohou členy spravovat. Pozorovatelé vidí jen seznam členů.

![Stránka Správa týmu s výpisem členů organizace, jejich rolemi a čekajícími pozvánkami](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Správa týmu u provozovatele s 13 členy: jeden Vlastník, čtyři Správci a osm Pozorovatelů.*

## Pozvání člena

1. Na stránce **Tým** vyberte **Pozvat člena**.
2. V dialogu **Pozvat člena týmu** zadejte jeho **E-mailovou adresu**, vyberte **Organizaci** (pokud spravujete více organizací) a **Roli**: **Správce** nebo **Pozorovatel**.
3. Vyberte **Odeslat pozvánku**.

![Dialog Pozvat člena týmu s polem pro e-mail, organizaci a roli](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialog Pozvat člena týmu s rolí nastavenou na Pozorovatel pro kontakt u zákazníka.*

Fleet Manager pošle e-mailem odkaz s pozvánkou. Pozvánka je uvedena v **Čekající pozvánky**, dokud není přijata, a platí **7 dní**. Na e-mail, který už má čekající pozvánku, nelze poslat druhou: nejprve starou zrušte.

> **Pozvěte e-mailem, kterým byly koupeny licence**
>
> Pokud tato osoba vlastní licence UAVcast-Pro pro drony, které chcete spárovat, pozvěte stejný e-mail, který použila v obchodě UAVmatrix. Fleet Manager přiřazuje vlastníky licencí členům podle e-mailu. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).

## Přijetí pozvánky

Pozvaný otevře odkaz z e-mailu. Stránka pozvánky ukazuje organizaci, **Pozvánka odeslána na** a **Vaše role** s krátkým popisem.

- Pokud jste již přihlášeni: vyberte **Přijmout pozvánku**.
- Pokud nejste přihlášeni: vyberte **Přihlásit se** pod nadpisem **Pro přijetí pozvánky se přihlaste**. Noví uživatelé vyberou **Vytvořit účet**, které otevře registraci UAVmatrix s předvyplněným e-mailem, a poté se vrátí k pozvánce.

![Stránka pozvánky s názvem organizace, pozvaným e-mailem, popisem role a tlačítkem Přijmout pozvánku](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Stránka pozvánky, jak ji vidí pozvaný: Vaše role Pozorovatel, Pouze pro čtení: přístup k dronům a datům flotily, a tlačítko Přijmout pozvánku.*

Pokud stránka hlásí **Platnost pozvánky vypršela**, **Pozvánka už byla použita** nebo **Už jste členem**, požádejte vlastníka nebo správce o novou pozvánku, nebo se jen přihlaste.

## Změna role člena

Otevřete nabídku vedle člena a vyberte **Změnit roli → Správce** nebo **Pozorovatel**. Změna platí okamžitě; člen možná bude muset stránku znovu načíst, aby ji uviděl. Správci mohou měnit role jiným správcům. Roli vlastníka nikdo nezmění: místo toho [převeďte vlastnictví](https://docs.uavmatrix.com/cs/fleet-manager/team/#transfer-ownership).

![Nabídka člena s položkami Změnit roli, Převést vlastnictví a Odebrat člena](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Nabídka člena otevřená vlastníkem, s položkami Změnit roli, Převést vlastnictví a Odebrat člena.*

## Odebrání člena nebo zrušení pozvánky

- **Odebrání člena:** otevřete nabídku člena a vyberte **Odebrat člena**. Přístup ztratí hned. Vlastníka odebrat nelze.
- **Zrušení pozvánky:** v části **Čekající pozvánky** vyberte **Odvolat**. Odkaz přestane fungovat.

> **Bez potvrzení**
>
> **Odebrat člena** a **Převést vlastnictví** se provedou hned po výběru. Před kliknutím zkontrolujte jméno.

Odebráním člena se drony nedotknete. Pokud ale tato osoba vlastní licence dronů, které chcete později spárovat, jejich párování selže, dokud nebude znovu členem.

## Převod vlastnictví

Může to udělat jen Vlastník. Otevřete nabídku člena, který má převzít vedení, a vyberte **Převést vlastnictví**. Tento člen se stane **Vlastníkem** a vy se stanete **Správcem**.

Použijte to, když člověk, který organizaci založil, odchází, nebo před smazáním účtu UAVmatrix: Fleet Manager neumožní smazat účet, který ještě vlastní organizaci.

## Práce se zákazníky a partnery

Uživatel může být členem libovolného počtu organizací, s jinou rolí v každé. Typická uspořádání:

- **Poskytovatel služeb:** vaši zaměstnanci jsou správci ve vaší organizaci. Každý zákazník dostane roli Pozorovatel, aby mohl sledovat své lety živě na mapě.
- **Subdodavatel:** partner pozve vašeho pilota jako správce do své organizace. Váš pilot přepíná mezi oběma organizacemi pomocí přepínače organizací.

Source: https://docs.uavmatrix.com/cs/fleet-manager/team/
