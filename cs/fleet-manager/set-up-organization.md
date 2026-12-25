# Nastavení organizace

> Přihlaste se do aplikace Fleet Manager účtem UAVmatrix, vytvořte organizaci, do které patří vaše drony a tým, a přepínejte ji, přejmenujte nebo smažte.

Všechno v aplikaci Fleet Manager patří k organizaci: drony, mise, síť VPN, přiřazení streamů a členové týmu. Vytvořte ji, než spárujete první dron.

## Přihlášení

Aplikace Fleet Manager nemá vlastní heslo. Přihlásí vás vaším účtem UAVmatrix, tím samým, kterým na [uavmatrix.com](https://uavmatrix.com/) kupujete a spravujete licence UAVcast-Pro.

1. Otevřete [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) a vyberte **Přihlásit se** (nebo **Začít**).
2. Přihlaste se na stránce UAVmatrix, na kterou budete přesměrováni. Pokud účet ještě nemáte, vytvořte si ho tam.
3. Vrátíte se na **Nástěnku** aplikace Fleet Manager.

> **Přihlaste se e-mailem, který vlastní vaše licence**
>
> Fleet Manager přijme dron jen tehdy, když jeho licenci UAVcast-Pro vlastní člen organizace, což se páruje podle e-mailu. Pokud se přihlásíte účtem, kterým jste licence koupili, ušetříte si později žádost na podporu. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).

Údaje profilu (jméno, e-mail, heslo) spravujete ve svém účtu UAVmatrix, ne v aplikaci Fleet Manager. **Nastavení → Profil** na něj odkazuje.

## Vytvoření organizace

1. Otevřete přepínač organizací nahoře v postranním panelu a vyberte **Vytvořit organizaci**. Pokud zatím žádnou organizaci nemáte, stránky jako **Flotila** a **Síť** zobrazí také **Zatím žádná organizace** s tlačítkem **Vytvořit organizaci**.
2. Zadejte **Název organizace** (2 až 50 znaků), například název vaší firmy nebo „Survey Operations North“. Pokud chcete, přidejte **Popis (nepovinné)**.
3. Vyberte **Vytvořit**.

![Dialog Vytvořit organizaci s poli Název organizace a Popis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialog Vytvořit organizaci vyplněný názvem firmy, například Nordic Aerial Survey AS.*

Stanete se **Vlastníkem** organizace. Fleet Manager na pozadí vytvoří také soukromou síť VPN pro organizaci. Zůstane vypnutá, dokud [nezapnete VPN](https://docs.uavmatrix.com/cs/fleet-manager/network/).

> **Jedna organizace na vlastníka**
>
> Každý uživatel může vytvořit (vlastnit) jednu organizaci. Pokud se pokusíte vytvořit druhou, Fleet Manager odpoví **Už vlastníte organizaci**. Správcem nebo pozorovatelem můžete být v libovolném počtu dalších organizací, například u zákazníka nebo partnera.

## Přepínání mezi organizacemi

Pokud jste členem víc organizací, přepínač nahoře v postranním panelu je vypíše v části **Organizace**. Podle vybrané organizace se zobrazí obsah stránek **Flotila**, **Mapa flotily**, **Mise**, **Síť** a nástěnky. Fleet Manager vaši volbu v tomto prohlížeči pamatuje.

![Otevřený přepínač organizací v postranním panelu se dvěma organizacemi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Přepínač organizací otevřený, zobrazuje Nordwind Aerial Services a Nordwind R&D Sandbox.*

## Přejmenování nebo smazání organizace

Přejděte na **Nastavení → Organizace**. Záložka vypisuje organizace, ve kterých jste vlastník nebo správce.

- **Přejmenování nebo změna popisu:** vlastník nebo správce. Upravte **Název** nebo **Popis** a vyberte **Uložit změny**.
- **Smazání:** jen vlastník. Vyberte **Smazat organizaci** a potvrďte. Tím se odeberou všechny drony, jejich historie telemetrie, mise, přiřazení streamů a členství v týmu. Nelze to vrátit zpět.

![Záložka Nastavení → Organizace s názvem, popisem a tlačítkem Smazat organizaci](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Nastavení → Organizace pro vlastníka, s tlačítky Uložit změny a Smazat organizaci.*

> **Před smazáním organizace odpárujte drony**
>
> Smazání organizace drony nijak neinformuje. Budou se dál pokoušet připojit, dokud na každém v UAVcast-Pro nevyberete **Odpojit od Fleet**. Nejdřív odeberte drony z jejich stránky dronu (viz [Odebrání nebo přesun dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/)), aby je Fleet Manager odpároval za vás.

Pokud chcete organizaci předat jinému člověku, [převeďte vlastnictví](https://docs.uavmatrix.com/cs/fleet-manager/team/#transfer-ownership).

## Další kroky

- [Přidání prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/)
- [Pozvání týmu](https://docs.uavmatrix.com/cs/fleet-manager/team/)

Source: https://docs.uavmatrix.com/cs/fleet-manager/set-up-organization/
