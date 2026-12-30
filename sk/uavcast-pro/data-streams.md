# Dátové toky

> Vytvárajte nástenky Dátové toky v UAVcast-Pro s grafmi, ukazovateľmi a dlaždicami pre ľubovoľné pole MAVLink alebo hodnotu senzora NAMED_VALUE_FLOAT, s prahmi, históriou a importom a exportom JSON.

Dátové toky vám umožňujú vytvoriť si vlastné živé telemetrické nástenky. Pridajte číselné dlaždice, čiarové grafy, ukazovatele, stĺpce a stavové svetlá a každý prepojte s ľubovoľnou hodnotou MAVLink, ktorú posiela riadiaca jednotka letu, alebo so signálom `NAMED_VALUE_FLOAT` zo senzora alebo z [injektora](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/). Nástenky sú uložené na dronu, takže každý, kto otvorí webové rozhranie, vidí rovnaké nástenky. Otvorte **Dátové toky** na bočnom paneli.

Typické použitie: obrazovka operátora nákladu so údajmi zo senzorov, panel spojenia LTE s RSRP a SINR, alebo nástenka batérie a napájania pre dlhé lety.

![Stránka Dátové toky: zatiaľ žiadne dashboardy, s tlačidlom Vytvoriť dashboard](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Dátové toky pred prvým dashboardom: Vytvoriť dashboard vytvorí prvý.*

## Vytvorenie dashboardu

1. Vyberte **Vytvoriť dashboard** (alebo **Nový dashboard**, ak už nejaký máte), zadajte **Názov** a vyberte **Vytvoriť**.
2. Vyberte **Upraviť**, aby ste prešli do režimu úprav, potom **Pridať prvok** a zvoľte typ.
3. Na karte **Zdroj** vyhľadajte signál a vyberte ho. Zelená bodka znamená, že prichádzajú vzorky.
4. Názov, jednotky a desatinné miesta nastavte na karte **Zobrazenie**, limity a farebné prahy na karte **Rozsah** a možnosti grafu na karte **Graf**. Vyberte **Uložiť**.
5. Presúvajte a meňte veľkosť prvkov a potom vyberte **Hotovo**.

Dashboardy môžu vytvárať a upravovať len správcovia. Používatelia iba na čítanie ich môžu zobraziť.

## Typy prvkov

| Typ | Zobrazuje |
| --- | --- |
| **Číselná dlaždica** | Aktuálnu hodnotu vo veľkom s voliteľnou predponou a príponou. |
| **Mini graf** | Malú čiaru trendu pod hodnotou. |
| **Čiarový graf** | Jeden alebo viac signálov v časovom okne. |
| **Ukazovateľ** | Hodnotu na okrúhlej stupnici s farebnými prahmi. |
| **Stĺpcový indikátor** | Hodnotu ako stĺpec medzi minimom a maximom. |
| **Stav** | Farebný stav podľa prahov, napríklad OK / upozornenie / alarm. |
| **Tabuľka pomenovaných hodnôt** | Každý signál `NAMED_VALUE_FLOAT` s údajmi **Hodnota**, **Vek** a **Zdroj**. **Filter** prijme podreťazec alebo `*.glob`. |

Prvok zobrazí **Zastarané**, keď 5 sekúnd neprišla žiadna vzorka, a *Zatiaľ žiadne vzorky*, keď sa signál ešte nevidel.

## Signály

- **Polia MAVLink**: každé číselné pole, ktoré riadiaca jednotka letu posiela (orientácia, VFR HUD, batéria, GPS, domovská poloha, RTK, failsafe, heartbeat a stavové hodnoty), sa zobrazí automaticky, s čitateľnými názvami a jednotkami, ak sú známe.
- **Pomenované hodnoty**: signály `NAMED_VALUE_FLOAT`, zobrazené ako `NAME@sysid:compid`, napríklad `LTE_RSRP@1:194`.

Môžete napísať signál, ktorý ešte neposiela, a stlačiť Enter, aby ste ho pridali. Nástenku tak môžete pripraviť skôr, ako zapojíte senzor. Na vybranom zdroji použite ikonu ceruzky a dajte mu zobrazovaný názov.

## Možnosti grafu

| Možnosť | Hodnoty |
| --- | --- |
| **Okno** | **1 min**, **5 min**, **15 min**, **1 hodina**, alebo **Vlastné (sekundy)** |
| **Krivka** | **Lineárna**, **Hladká (monotónna)**, **Schodová**, **Schodová pred**, **Schodová za**, **Bázická spline** |
| Ďalšie | **Zobraziť legendu**, **Zobraziť mriežku**, **Hrúbka čiary**, **Výplň plochy**, **Zobraziť body údajov**, **Referenčné čiary prahov**, **Popis osi Y** |

## História

UAVcast-Pro si na dronu uchováva krátku históriu každého signálu (až 3600 vzoriek na signál, približne jedna hodina pri 1 Hz), takže grafy sa naplnia hneď, ako otvoríte dashboard, aj po obnovení stránky.

## Zdieľanie dashboardov

- **Exportovať JSON** skopíruje dashboard do schránky.
- **Importovať JSON** vytvorí dashboard z vloženého JSON. Použite ho, ak chcete nástenku skopírovať na iný dron.
- **Duplikovať** a **Premenovať** sú na paneli nástrojov; **Odstrániť** zmaže dashboard aj jeho prvky.
- **Celá obrazovka** skryje zvyšok rozhrania, vhodné pre samostatný monitor.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/data-streams/
