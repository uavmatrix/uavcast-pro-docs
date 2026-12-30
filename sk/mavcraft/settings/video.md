# Video

> Nastavte video z dronu v MavCraft GCS: nájdite kameru alebo zadajte adresu RTSP, UDP alebo MJPEG, dajte HUD nad video, vyberte dekodér a nahrávajte na disk.

Karta **Video** na pravom okraji určuje, odkiaľ video prichádza, ako sa zobrazuje a nahráva. Ak chcete video poslať ďalej divákom, pozrite si [Vysielať naživo](https://docs.uavmatrix.com/sk/mavcraft/settings/go-live/) a [Výstup HUD](https://docs.uavmatrix.com/sk/mavcraft/settings/hud-output/).

## Zdroj

![Sekcia Zdroj: pole s adresou udp://0.0.0.0:5600, tlačidlá Zobraziť a Zastaviť a Stav: Video vypnuté](https://docs.uavmatrix.com/sk/img/mavcraft/settings/video-source.webp)

Napíšte alebo vložte adresu svojho streamu a kliknite na **Zobraziť**. **Stav** vám povie, čo sa deje.

Ak adresu nepoznáte, použite **Nájsť zdroje videa** v nasledujúcej sekcii.

```text
udp://0.0.0.0:5600                        H.264 alebo H.265 cez RTP, posielané na port 5600 v tomto počítači
udp://239.255.0.1:5600                    to isté, z multicastovej skupiny
rtsp://192.168.1.20:8554/main             kamera alebo server RTSP
rtsp://user:password@192.168.1.20/stream  kamera RTSP s prihlasovacím menom
http://192.168.1.20:8080/video            MJPEG na webovej stránke
```

Dron s UAVcast-Pro na [priamom spojení](https://docs.uavmatrix.com/sk/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) adresu nepotrebuje. Jeho video sa spustí samo.

## Zdroje

![Sekcia Zdroje: Zatiaľ sa nenašlo žiadne video, tlačidlo Nájsť zdroje videa, tlačidlo Zariadenia na záznam z USB a Spustiť video automaticky zapnuté](https://docs.uavmatrix.com/sk/img/mavcraft/settings/video-sources.webp)

- **Nájsť zdroje videa** hľadá streamy v sieti a vypíše ich. Kliknutím na jeden ho zobrazíte, alebo ho pridáte ako ďalší stream.
- **Zariadenia na záznam z USB** vypíše webkamery a HDMI záchytné zariadenia v tomto počítači, napríklad prijímač analógových alebo digitálnych okuliarov.
- **Spustiť video automaticky** zobrazí prvý stream, ktorý nájde: na UDP 5600 až 5602, cez RTSP na vozidle, alebo ten, ktorý ohlási kamera vozidla.

## Zobrazenie

![Sekcia Zobrazenie: Prekrytie HUD Úplný, Sledovať aktívne vozidlo zapnuté, Najviac streamov naraz 6, Hlavný pohľad Mapa, Pomer strán Automaticky a hlasitosť zvuku videa](https://docs.uavmatrix.com/sk/img/mavcraft/settings/video-display.webp)

- **Prekrytie HUD:** prístroje nad videom. Vyberte **Úplný**, **Minimálny** alebo **Vypnuté**.
- **Sledovať aktívne vozidlo:** keď prepnete na iné vozidlo, video sa prepne na jeho kameru.
- **Najviac streamov naraz:** koľko videokariet môže hrať súčasne. Znížte to na pomalom počítači.
- **Hlavný pohľad:** či mapa, alebo video vyplní okno. Dvojitým kliknutím na malé ich prehodíte.
- **Pomer strán:** nechajte na **Automaticky**, pokiaľ obraz nevyzerá natiahnuto.
- **Hlasitosť zvuku videa:** zvuk jedného videa zapnete tlačidlom reproduktora na tom videu.

## Dekódovanie

![Sekcia Dekódovanie: Dekodér videa Automatický a Režim nízkej latencie zapnutý](https://docs.uavmatrix.com/sk/img/mavcraft/settings/video-decoding.webp)

- **Dekodér videa:** **Automatický** použije grafickú kartu, keď môže, a inak softvér. Iný vyberte, iba ak je obraz pokazený alebo zamŕza.
- **Režim nízkej latencie:** preskakuje oneskorené snímky pre najkratšie oneskorenie. Vypnite ho pre plynulejší obraz s trochou väčším oneskorením, napríklad keď iba sledujete alebo nahrávate.

## Lokálne úložisko videa

![Sekcia Lokálne úložisko videa: Formát záznamu MP4, Automaticky mazať uložené nahrávky vypnuté a Maximálne využitie úložiska 20 GB](https://docs.uavmatrix.com/sk/img/mavcraft/settings/video-storage.webp)

- **Formát záznamu:** MP4 sa prehrá všade a dá sa prehrať spolu s letovými záznamami. MKV zachová to, čo sa nahralo, ak sa aplikácia alebo počítač zastaví uprostred. Streamy H.265 sa vždy ukladajú ako MKV.
- **Automaticky mazať uložené nahrávky:** keď je toto zapnuté, nová nahrávka zmaže tie najstaršie, akonáhle je priečinok väčší ako **Maximálne využitie úložiska**.

Nahrávanie spustíte z ponuky videa, ktorá sa otvorí pravým tlačidlom myši.

Video je vypnuté, kým ho nespustíte. [Ukážka](https://docs.uavmatrix.com/sk/mavcraft/connections/#demo) zobrazuje simulovanú kameru.

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/video/
