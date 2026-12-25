# Podpora a FleetBot

> Získejte pomoc přímo v aplikaci Fleet Manager: zeptejte se asistenta FleetBot, otevřete tiket podpory se snímkem obrazovky, sledujte jeho stav a zkontrolujte stav systému.

Pomoc je na každé stránce aplikace Fleet Manager na jedno kliknutí: kulaté tlačítko podpory vpravo dole otevře panel se dvěma záložkami, **FleetBot** a **Tiket**.

## Zeptejte se FleetBota

**FleetBot** je asistent s umělou inteligencí, který zná stránky a funkce aplikace Fleet Manager. Zeptejte se ho například „Jak připojím druhou pozemní stanici?“ a odpoví odkazy na správnou stránku.

![Panel podpory na záložce FleetBot s otázkou a odpovědí s odkazem na stránku Síť](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Panel podpory, záložka FleetBot, odpovídá na to, jak přidat přiřazení streamu, s odkazem na Síť → Přiřazení streamů.*

- Napište otázku do pole **Zeptejte se FleetBota...** a odešlete ji.
- Jeden rozhovor má až 20 zpráv, každá až 2 000 znaků. Když dosáhnete limitu, začněte nový rozhovor.
- FleetBot se může mýlit, zvlášť u čísel. Pokud se rozchází s touto dokumentací, platí dokumentace.

> **Co FleetBot vidí**
>
> FleetBot dostane jen to, co napíšete do chatu, ne data vašich dronů. Zprávy se posílají do AI modelu Claude od společnosti Anthropic, který vygeneruje odpověď. Nevkládejte ověřovací klíče, hesla ani licenční klíče.

## Otevření tiketu podpory

1. Otevřete panel podpory a vyberte záložku **Tiket**.
2. Vyberte **Kategorie**: **Hlášení chyby**, **Návrh funkce**, **Obecný dotaz** nebo **Otázka**.
3. Zadejte **Předmět** (5 až 200 znaků) a **Zpráva** (20 až 5 000 znaků). Napište, o který dron jde, co jste udělali a co jste čekali.
4. Volitelně přidejte snímek obrazovky. **Pořídit** zachytí obrazovku přes prohlížeč (okno vyberete vy), **Nahrát** připojí obrazový soubor do 5 MB.
5. Vyberte **Odeslat tiket**.

![Panel podpory na záložce Tiket s poli kategorie, předmětu, zprávy a snímku obrazovky](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Záložka Tiket vyplněná jako Hlášení chyby o dronu, který uvízl na PÁROVÁNÍ, s tlačítky Pořídit a Nahrát pro volitelný snímek obrazovky.*

Dostanete číslo tiketu, například `SUP-7KQ2XA`. Fleet Manager také zaznamená stránku, na které jste byli, a váš prohlížeč, aby podpora mohla problém zopakovat.

> **U problémů s dronem přiložte logy**
>
> U problémů na straně dronu nejvíc pomohou logy. Tiket přijme jen obrázek, proto pošlete e-mailem na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** balík logů UAVcast-Pro (soubor ZIP, viz [Sběr logů](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/)) nebo soubor **Stáhnout logy** z části **Logy** dronu. Do předmětu uveďte číslo tiketu (například `SUP-7KQ2XA`).

## Sledování tiketů

**Nastavení → Podpora** vypisuje vaše tikety se stavem: **Otevřený**, **Řeší se**, **Vyřešeno** nebo **Uzavřený**. Otevřete jeden a uvidíte podrobnosti a připojený snímek. Až bude váš problém vyřešen, vyberte **Zavřít tiket**. Tiket tam můžete také vytvořit tlačítkem **Vytvořit tiket podpory**.

## Skrytí tlačítka podpory

Vyberte ikonu skrytí (**Skrýt bublinu podpory**) v záhlaví panelu, nebo vypněte přepínač **Bublina chatu podpory** v **Nastavení → Podpora**. Zapnete ho zpět na stejném místě. Tikety můžete vždy otevřít v **Nastavení → Podpora**.

## Další způsoby pomoci

- **Stav systému:** **Systém → Stav** ukazuje aktivní a minulé incidenty. Když najednou přejde do offline hodně dronů, nejdřív to zkontrolujte. Viz [Stavové indikátory a upozornění](https://docs.uavmatrix.com/cs/fleet-manager/alerts-and-status/#status-page).
- **E-mail:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Komunita:** [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/cs/fleet-manager/support/
