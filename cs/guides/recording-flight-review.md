# Nahrávání letů a jejich vyhodnocení

> Nahrávejte video kamery a telemetrii na dronu automaticky po zbrojení, ukládejte je na USB nebo SSD a přehrávejte video, mapu a údaje o letu na jedné časové ose.

Od verze 6.5.1 zaznamenává UAVcast-Pro přímo na dronu video z kamery a telemetrický log. Stačí jedno kliknutí na letové mapě, nebo se nahrávání spustí automaticky při každém zbrojení. Nahrávání využívá stream, který je už zakódovaný, takže nestojí žádný další výkon CPU a nikdy nepřerušuje živé video do pozemní stanice. Potom přehrávač vyhodnocení letu zobrazí na jedné časové ose video, stopu na mapě, pohled z kokpitu a údaje o letu.

## 1. Výběr místa uložení nahrávek

1. Pokud chcete nahrávat na disk, připojte USB disk nebo SSD. Nahrávky zaplní úložiště rychle a USB SSD je odolnější než SD karta.
2. Otevřete **Kamera → Nahrávky** a záložku **Nastavení**.
3. V části **Umístění úložiště** vyberte disk, nebo **Interní úložiště**. Pokud byl disk připojen až po otevření stránky, stiskněte **Znovu hledat disky**. **Nebo jiná složka** umožňuje zadat cestu a potvrdit ji tlačítkem **Použít tuto složku**.
4. Nastavte **Ponechat volné** (výchozí 2 GB). Nahrávání nikdy nezaplní disk nad tuto hodnotu.

![Záložka Nastavení nahrávek s umístěním úložiště, Ponechat volné, Při nedostatku místa mazat nejstarší nahrávky, Mazat nahrávky starší než a Nahrávat automaticky po zbrojení](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Nahrávky → Nastavení s vybraným Interní úložiště a zapnutým Nahrávat automaticky po zbrojení.*

## 2. Určení, kdy nahrávat

| Nastavení | Výchozí | Co dělá |
| --- | --- | --- |
| **Nahrávat automaticky po zbrojení** | Zapnuto | Spustí se, když se motory zbrojí, a zastaví se, když se odzbrojí. Pokud se během letu spojení přeruší, nahrávání pokračuje. |
| **Nahrávat kameru 1** / **Nahrávat kameru 2** | Zapnuto | Kamera 2 nahrává, jen když je zapnutý dvojitý stream. |
| **Při nedostatku místa mazat nejstarší nahrávky** | Zapnuto | Funguje jako palubní kamera: nahrávání kvůli nedostatku místa nikdy nezastaví. Když je vypnuto, nahrávání se místo toho zastaví. |
| **Mazat nahrávky starší než** | 0 dnů | Hodnota 0 ponechá nahrávky, dokud nebude potřeba místo. |
| **Délka souboru** | 1 min | Nahrávky se ukládají na kusy po 1 až 30 minutách. Kratší kusy po výpadku napájení ztratí méně. |
| **Nahrávat telemetrii** | **Při zbrojení** | **Vždy, když je připojeno** zaznamenává i na zemi a při každém zbrojení, odzbrojení a každou hodinu začne nový soubor. **Vypnuto** nahrává jen video. |

## 3. Nahrávání ručně

Na **Letová mapa** spouštějí a zastavují tlačítka **Nahrávání** každou kameru (**Nahrávat kameru 1**, **Zastavit nahrávání kamery 1**) a telemetrický log. Uživatelé jen pro čtení mohou sledovat, ale nahrávání spustit nemohou.

## 4. Vyhledání letu

Otevřete **Kamera → Nahrávky → Knihovna**. Každý let je uveden se svým videem, náhledem a telemetrií. Nahrávka, která právě běží, má odznak **REC**.

![Knihovna nahrávek s panelem úložiště a dvěma nahranými lety, každý s odznaky CAM 1 a Telemetrie a tlačítkem Přehrát](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Nahrávky → Knihovna se dvěma nahranými lety, každý s videem kamery a telemetrií.*

Z knihovny můžete:

- **Přehrát** let v přehrávači vyhodnocení letu,
- **Stáhnout** videoklipy jako MP4,
- **Smazat** nahrávku: **Smazat jen video**, nebo **Smazat video i telemetrii**.

## 5. Vyhodnocení letu

Přehrávač vyhodnocení letu přehrává video vedle stopy na mapě, pohledu z kokpitu a údajů o letu (**Výška**, **Rychlost**, **Baterie**, **Družice**, **Režim**) na jedné časové ose.

![Přehrávač vyhodnocení letu s oblastí videa, mapou, pohledem z kokpitu a časovou osou s ovládáním přehrávání](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Přehrávač vyhodnocení letu: video, mapa a pohled z kokpitu nad jednou časovou osou.*

- Na časové ose jsou vyznačena zbrojení, odzbrojení a změny režimu letu, takže můžete přeskočit na důležitý okamžik.
- Použijte **Zpět o 10 sekund** a **Vpřed o 10 sekund** a **Rychlost přehrávání** od 0,5× do 4×.
- Se dvěma kamerami přepíná **Změnit rozložení videa** mezi **Obraz v obraze** a **Vedle sebe**. **Zobrazit tuto kameru velkou** je prohodí.
- Pokud nahrávka nemá telemetrii, přehrávač napíše *Pro tento záznam není telemetrický log. Telemetrie se zaznamenává, zatímco je dron zbrojený.*

## Dobré vědět

- Nahrávky se ukládají na dron. Než je **Při nedostatku místa mazat nejstarší nahrávky** smaže, stáhněte si to, co chcete uchovat.
- Karta **Úložiště** na přehledu a souhrn **Úložiště nahrávek** ukazují volné místo.
- Nahrávání pokračuje i s vypnutým **Zapnout živý náhled?**.
- Pokud služba nahrávání přestane odpovídat, stránka napíše *Služba nahrávání neodpovídá.* Restartujte službu kamery v **Kamera → Nastavení kamery** a pokud se to znovu stane, [shromážděte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/cs/guides/recording-flight-review/
