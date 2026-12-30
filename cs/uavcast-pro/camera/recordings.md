# Nahrávky a zpětná kontrola letu

> Nahrávejte video kamery a telemetrii MAVLink přímo na dronu pomocí UAVcast-Pro, automaticky po armování, na SD kartu nebo USB SSD, a kontrolujte lety s videem, mapou a daty.

UAVcast-Pro nahrává každý let přímo na dronu: video kamery a log telemetrie MAVLink (`.tlog`). Nahrávání používá už zakódovaný stream, takže nestojí žádné CPU navíc a nikdy nepřeruší živé video na vaší pozemní stanici. Protože se soubory zapisují na dronu, máte video v plné kvalitě i tehdy, když mobilní spojení vypadne. Nahrávání se spustí automaticky po armování, nebo ručně z letové mapy. Vyžaduje verzi 6.5.1 nebo novější.

Otevřete **Kamera → Nahrávky**. Má dvě záložky: **Knihovna** a **Nastavení**.

![Knihovna nahrávek s pruhem úložiště a dvěma zaznamenanými lety s délkami a štítky CAM 1 a Telemetrie](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Nahrávky → Knihovna se dvěma zaznamenanými lety.*

## Automatické nahrávání po armování

Ve výchozím nastavení je zapnuto. Nahrávání začne, když se motory armují, a skončí, když se odarmují. Pokud spojení během letu vypadne, nahrávání pokračuje.

Než na to spolehnete:

- Zkontrolujte volné místo v **Úložiště nahrávek** na letové mapě nebo v **Nastavení**.
- Nahrávání nepotřebuje **Zapnout živý náhled?**. Když je nahrávání zapnuté, kamera drží kopii streamu ve vestavěném mediálním serveru, i když je náhled vypnutý.

## Ruční nahrávání

Horní lišta letové mapy má skupinu **Nahrávání**: **KAM 1** (a **KAM 2** při dvojitém streamu) pro spuštění a zastavení videa a **Telemetrie** pro spuštění a zastavení logu telemetrie. Červená tečka ukazuje, co se nahrává. Uživatelé jen pro čtení nemohou nahrávání spustit.

## Nastavení úložiště

Otevřete **Kamera → Nahrávky → Nastavení**.

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Umístění úložiště** | **Interní úložiště** | Interní úložiště, nalezený USB disk nebo SSD, **Nebo jiná složka** | Připojte disk a vyberte **Znovu hledat disky**, aby se zobrazil. Interní úložiště je `/opt/uavcast-pro/recordings/video`. |
| **Ponechat volné** | `2` GB | 0,5–1000 GB | Nahrávání nikdy nezaplní disk nad tuto hranici. Systém potřebuje místo taky. |
| **Při nedostatku místa mazat nejstarší nahrávky** | Zapnuto | Zapnuto, vypnuto | Jako kamera do auta: nahrávání nikdy nekončí kvůli nedostatku místa. Vypnuto: místo toho se nahrávání zastaví. |
| **Mazat nahrávky starší než** | `0` dnů | 0–3650 dnů | `0` ponechá nahrávky, dokud nebude potřeba místo. |
| **Nahrávat automaticky po zbrojení** | Zapnuto | Zapnuto, vypnuto |  |
| **Nahrávat kameru 1** | Zapnuto | Zapnuto, vypnuto | Platí pro automatické nahrávání. |
| **Nahrávat kameru 2** | Zapnuto | Zapnuto, vypnuto | Jen při zapnutém dvojitém streamu. |
| **Délka souboru** | `1` min | 1–30 min | Video se ukládá v částech této délky. Kratší části se po výpadku napájení ztratí méně. |
| **Nahrávat telemetrii** | **Při zbrojení** | **Při zbrojení**, **Vždy, když je připojeno**, **Vypnuto** | `.tlog` zobrazený vedle videa. **Vždy** zapisuje log i na zemi a začne nový soubor při každém armování, odarmování a každou hodinu. |

![Nastavení nahrávání s vybraným Interním úložištěm, 2 GB volných, mazáním nejstarších nahrávek zapnutým a automatickým nahráváním po armování](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Vybrané interní úložiště s automatickým nahráváním po armování.*

> **Nahrávání na USB SSD**
>
> USB 3 SSD je pro průběžné video rychlejší a výrazně odolnější než microSD karta. Připojte ho, vyberte **Znovu hledat disky** a potom ho zvolte v **Umístění úložiště**.

## Soubory a formáty

- Video se zapisuje jako fragmentované segmenty MP4, které zůstanou přehratelné, když se během letu přeruší napájení. Stažené soubory jsou MP4.
- Telemetrie je standardní MAVLink `.tlog`, který čte Mission Planner, MAVExplorer, UAV Log Viewer a [Flight Analytics](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/flight-analytics/).
- Nahrávka v knihovně je jeden záznam, pokud na sebe její soubory navazují a mezi nimi není mezera delší než 15 sekund.

## Zpětná kontrola letu

Vyberte u nahrávky **Přehrát**, otevřete **Zpětnou kontrolu letu**: video, stopu na mapě, pohled z kokpitu a letová data na jedné časové ose.

- Časová osa označuje **Armováno**, **Odzbrojeno** a změny letového režimu.
- **Zpět o 10 sekund**, **Přehrát**/**Pozastavit**, **Vpřed o 10 sekund** a **Rychlost přehrávání** (0,5× až 4×).
- Při dvou kamerách přepíná **Změnit rozložení videa** mezi **Obraz v obraze** a **Vedle sebe**. **Zobrazit tuto kameru velkou** je prohodí.
- Panel dat ukazuje v aktuálním okamžiku **Výšku**, **Rychlost**, **Baterii**, **Družice** a **Režim**.
- **Stáhnout** uloží záznam jako MP4.

![Přehrávač zpětné kontroly letu s oblastí videa, stopou na mapě, pohledem z kokpitu a časovou osou s ovládáním přehrávání](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Zpětná kontrola letu: video, mapa, kokpit a telemetrie na jedné časové ose.*

Pokud přehrávač hlásí *Pro tuto nahrávku není žádný log telemetrie*, telemetrie se v tu chvíli nenahrávala. Ve výchozím nastavení se zapisuje jen při armování.

## Mazání nahrávek

U nahrávky vyberte **Smazat**. Pokud má log telemetrie, zvolíte **Smazat jen video**, nebo **Smazat video i telemetrii**. Smazání je trvalé. Nahrávka, která ještě běží, musí být nejprve zastavena.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/
