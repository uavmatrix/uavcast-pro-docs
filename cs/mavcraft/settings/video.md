# Video

> Nastavte video z dronu v MavCraft GCS: najděte kameru nebo zadejte adresu RTSP, UDP nebo MJPEG, zapněte HUD přes video, vyberte dekodér a nahrávejte na disk.

Karta **Video** na pravém okraji nastavuje, odkud video přichází, jak se zobrazuje a nahrává. Jak video posílat divákům, viz [Živé vysílání](https://docs.uavmatrix.com/cs/mavcraft/settings/go-live/) a [Výstup HUD](https://docs.uavmatrix.com/cs/mavcraft/settings/hud-output/).

## Zdroj

![Sekce Zdroj: pole s adresou udp://0.0.0.0:5600, tlačítka Zobrazit a Zastavit a Stav: Video vypnuté](https://docs.uavmatrix.com/cs/img/mavcraft/settings/video-source.webp)

Napište nebo vložte adresu svého streamu a klikněte na **Zobrazit**. **Stav** vám řekne, co se děje.

Pokud adresu neznáte, použijte v další sekci **Najít zdroje videa**.

```text
udp://0.0.0.0:5600                        H.264 nebo H.265 přes RTP, odesílané na port 5600 tohoto počítače
udp://239.255.0.1:5600                    totéž, z multicastové skupiny
rtsp://192.168.1.20:8554/main             kamera nebo server RTSP
rtsp://user:password@192.168.1.20/stream  kamera RTSP s přihlášením
http://192.168.1.20:8080/video            MJPEG na webové stránce
```

Dron s UAVcast-Pro na [přímém spojení](https://docs.uavmatrix.com/cs/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) adresu nepotřebuje. Jeho video se spustí samo.

## Zdroje

![Sekce Zdroje: zatím nenalezeno žádné video, tlačítko Najít zdroje videa, tlačítko Zařízení pro záznam přes USB a zapnuté Spustit video automaticky](https://docs.uavmatrix.com/cs/img/mavcraft/settings/video-sources.webp)

- **Najít zdroje videa** hledá streamy v síti a vypíše je. Kliknutím na jeden ho zobrazíte, nebo ho přidáte jako další stream.
- **Zařízení pro záznam přes USB** vypíše webkamery a záznamové stick HDMI na tomto počítači, například přijímač analogových nebo digitálních FPV brýlí.
- **Spustit video automaticky** zobrazí první stream, který najde: na UDP 5600 až 5602, přes RTSP na vozidle, nebo ohlášený kamerou vozidla.

## Zobrazení

![Sekce Zobrazení: překryv HUD Plné, Sledovat aktivní vozidlo zapnuto, Nejvíce streamů najednou 6, Hlavní zobrazení Mapa, poměr stran Auto a hlasitost zvuku videa](https://docs.uavmatrix.com/cs/img/mavcraft/settings/video-display.webp)

- **Překryv HUD:** přístroje přes video. Vyberte **Plné**, **Minimální** nebo **Vypnuto**.
- **Sledovat aktivní vozidlo:** když přepnete na jiné vozidlo, video přepne na jeho kameru.
- **Nejvíce streamů najednou:** kolik videopanelů může hrát současně. Na pomalém počítači to snižte.
- **Hlavní zobrazení:** jestli okno vyplní mapa, nebo video. Dvojklikem na malé zobrazení je prohodíte.
- **Poměr stran:** nechte na **Auto**, pokud obraz nevypadá roztažený.
- **Hlasitost zvuku videa:** zvuk jednoho videa zapnete tlačítkem reproduktoru na tomto videu.

## Dekódování

![Sekce Dekódování: Dekodér videa Automaticky a Režim nízké latence zapnutý](https://docs.uavmatrix.com/cs/img/mavcraft/settings/video-decoding.webp)

- **Dekodér videa:** **Automaticky** použije grafickou kartu, když může, jinak software. Jiný vyberte, jen když je obraz rozbitý nebo zamrzá.
- **Režim nízké latence:** přeskakuje pozdní snímky pro nejkratší zpoždění. Vypněte ho pro plynulejší obraz s trochou většího zpoždění, například když jen sledujete nebo nahráváte.

## Místní úložiště videa

![Sekce Místní úložiště videa: formát nahrávky MP4, automatické mazání uložených nahrávek vypnuto a maximální využití úložiště 20 GB](https://docs.uavmatrix.com/cs/img/mavcraft/settings/video-storage.webp)

- **Formát souboru nahrávky:** MP4 se přehraje všude a dá se přehrát spolu s letovými logy. MKV uchová, co se nahrálo, i když se aplikace nebo počítač uprostřed zastaví. Streamy H.265 se vždy ukládají jako MKV.
- **Automaticky mazat uložené nahrávky:** když je to zapnuté, nová nahrávka smaže ty nejstarší, jakmile je složka větší než **Maximální využití úložiště**.

Nahrávání spustíte z nabídky videa pravým tlačítkem.

Video je vypnuté, dokud ho nespustíte. [Ukázka](https://docs.uavmatrix.com/cs/mavcraft/connections/#demo) ukazuje simulovanou kameru.

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/video/
