# Živé vysílání

> Kde najdete klíč streamu na YouTube, kam ho vložit v MavCraft GCS a jak spustit živé vysílání s HUD přes video. Také Twitch, Facebook, libovolný server RTMP a SRT.

**Živé vysílání** posílá video z dronu s vykresleným HUD přímo z MavCraftu na YouTube, Twitch, Facebook, na váš vlastní server nebo na přijímač vysílání. OBS ani jiný program nepotřebujete.

Na pravém okraji otevřete kartu **Video** a v ní sekci **Živé vysílání**.

## Vysílání na YouTube

Od YouTube potřebujete jednu věc: svůj **klíč streamu**. Říká YouTube, ke kterému kanálu video patří.

### 1. Zkopírujte klíč streamu

*Ilustrace YouTube Studio: 1 tlačítko Vytvořit vpravo nahoře s položkou Zahájit živé vysílání v nabídce, 2 Stream v nabídce vlevo, 3 pole Klíč streamu s tlačítkem Kopírovat vedle něj.*

*Ilustrace Kde je klíč streamu v YouTube Studiu.*

1. V MavCraftu klikněte v sekci Živé vysílání na **Otevřít YouTube Studio** a přihlaste se ke svému kanálu.
2. Vpravo nahoře klikněte na **Vytvořit** a potom na **Zahájit živé vysílání**.
3. V nabídce vlevo klikněte na **Stream**. Poprvé klikněte na **Vytvořit stream** a zadejte název.
4. Vedle **Klíč streamu** klikněte na **Kopírovat**.

URL streamu na této stránce nepotřebujete. MavCraft už zná adresu YouTube a posílá video šifrovaně.

> **Poprvé na tomto kanálu?**
>
> YouTube může zapnutí živého vysílání trvat **až 24 hodin** a kanál musí být ověřený. Udělejte to den předem, než to budete potřebovat. Viz [Začínáme s živým vysíláním](https://support.google.com/youtube/answer/2474026) v nápovědě YouTube.

### 2. Vložte ho do MavCraftu a spusťte vysílání

![Sekce Živé vysílání s pěti očíslovanými značkami: Vysílat na nastaveno na YouTube, pole Klíč streamu vyplněné tečkami, Odeslat nastaveno na Video + HUD, datový tok a oranžové tlačítko Zahájit živé vysílání](https://docs.uavmatrix.com/cs/img/mavcraft/settings/golive-youtube.webp)

1. Nastavte **Vysílat na** na **YouTube**.
2. Vložte klíč do pole **Klíč streamu** a stiskněte **Enter**. Uloží se do klíčenky tohoto počítače, takže to stačí udělat jen jednou.
3. Vyberte, co se má **Odeslat**. Nejobvyklejší je **Video + HUD**.
4. Velikost a datový tok nechte pro první pokus tak, jak jsou. Viz [Kvalita obrazu](https://docs.uavmatrix.com/cs/mavcraft/settings/go-live/#quality).
5. Klikněte na **Zahájit živé vysílání**.

### 3. Ověřte, že vysíláte

![Spodek sekce Živé vysílání během vysílání: tlačítko Zastavit vysílání a řádek s červenou tečkou, Živě, 1280×720, 30 fps, 4,1 Mbit/s, GPU enkodér, zvuk zapnutý](https://docs.uavmatrix.com/cs/img/mavcraft/settings/golive-live.webp)

Řádek pod tlačítkem ukazuje **Živě**, když YouTube video přijal. Trvá to několik sekund.

Červený čip **LIVE** s časem vysílání zůstává v horní liště na každé stránce, takže nikdy nezapomenete, že vysílání běží. Kliknutím na něj se vrátíte k těmto nastavením.

![Čip LIVE s časem vysílání v horní liště](data:image/webp;base64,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)

YouTube Studio ukáže obraz o několik sekund později. Pokud je u vašeho streamu vypnuté **automatické spuštění**, stiskněte také v YouTube Studiu **Zahájit živé vysílání**.

Až skončíte, klikněte v MavCraftu na **Zastavit vysílání**.

> **Nejdřív zkuste v soukromí**
>
> Před zkouškou nastavte stream v YouTube Studiu na **Soukromé** nebo **Nevypsané**. Diváci vidí všechno, co ukazuje HUD.

> **Klíč streamu držte v tajnosti**
>
> Kdokoli, kdo má váš klíč, může vysílat na váš kanál. MavCraft uložený klíč nikdy nezobrazuje a nikdy se nezapisuje do nastavení ani do logů. Pokud se klíč prozradil, například na snímku obrazovky, klikněte vedle něj v YouTube Studiu na **Obnovit** a nový klíč vložte do MavCraftu.

## Twitch, Facebook a další servery RTMP

![Sekce Živé vysílání s Vysílat na nastaveno na RTMP, adresou serveru začínající na rtmps://live.example.com/app a klíčem streamu zobrazeným jako tečky](https://docs.uavmatrix.com/cs/img/mavcraft/settings/golive-rtmp.webp)

1. Nastavte **Vysílat na** na **RTMP**.
2. Napište adresu **Server** z tabulky níže.
3. Vložte **Klíč streamu** a stiskněte **Enter**.
4. Klikněte na **Zahájit živé vysílání**.

Pokud jste dostali jednu dlouhou adresu, na jejímž konci je klíč, vložte ji celou do pole **Server**. MavCraft klíč přesune do jeho vlastního pole.

| Služba | Server | Kde najdete klíč |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **URL serveru** zobrazená vedle klíče | Live Producer › Streaming software |
| Vimeo, Wowza a další | Adresa RTMP nebo RTMPS v nastavení události | Stejná stránka |
| Váš vlastní server MediaMTX nebo nginx-rtmp | `rtmp://192.168.1.10/live` | Libovolný název, například `drone` |

Když služba nabízí adresu začínající na `rtmps://`, zvolte ji. Video je pak na cestě šifrované.

## SRT, pro řídicí středisko nebo vysílatele

SRT posílá ztracená videodata znovu, proto si s horší sítí poradí lépe než RTMP. Použijte ho, když to přijímač vyžaduje.

![Sekce Živé vysílání s Vysílat na nastaveno na SRT: server 203.0.113.5:9000, ID streamu a přístupová fráze zobrazené tečkami a latence 200 ms](https://docs.uavmatrix.com/cs/img/mavcraft/settings/golive-srt.webp)

1. Nastavte **Vysílat na** na **SRT**.
2. Do pole **Server** napište adresu a port přijímače, například `203.0.113.5:9000`.
3. Vyplňte **Stream ID** a **Přístupovou frázi**, pokud jste je dostali. Přístupová fráze má 10 až 79 znaků a šifruje stream.
4. Nastavte **Latence**. Použijte zhruba čtyřnásobek doby odezvy (round-trip) k přijímači, u špatné sítě víc. Dobrý začátek je 200 ms.
5. Klikněte na **Zahájit živé vysílání**.

Do pole **Server** můžete vložit i celou adresu SRT. MavCraft z ní doplní ostatní pole:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Pro zkoušku s [MediaMTX](https://mediamtx.org/) ve vaší vlastní síti použijte server `192.168.1.10:8890` a ID streamu `publish:drone`. Pak v prohlížeči otevřete `http://192.168.1.10:8888/drone` a sledujte.

## Kvalita obrazu

| Vaše připojení k internetu | Velikost | Snímková frekvence | Datový tok |
| --- | --- | --- | --- |
| Slabé 4G, asi 3 Mbit/s nahoru | 480p | 25 | 1500 kbit/s |
| Běžné 4G nebo 5G, 6 Mbit/s nahoru nebo víc | 720p | 30 | 4000 kbit/s (výchozí) |
| Rychlé, 12 Mbit/s nahoru nebo víc | 1080p | 30 | 8000 kbit/s |

Jsou to dobré výchozí hodnoty. Rychlost odesílání by měla být zhruba jeden a půl násobek datového toku, protože připojení nikdy není stálé. YouTube má vlastní seznam [doporučených datových toků](https://support.google.com/youtube/answer/2853702).

- **Odeslat:** **Video + HUD** vykreslí přístroje na video. **Pouze HUD** odešle přístroje bez obrazu z kamery. **Pouze video** předá stream kamery tak, jak je, což spotřebuje téměř žádný výkon procesoru.
- **HUD:** **Plné** nebo **Minimální** přístroje ve streamu. Váš vlastní displej tím nezmění.
- **Zvuk:** odešle zvuk hlavního videa, i když máte vlastní reproduktory vypnuté. Během živého vysílání ho můžete přepínat.

Ostatní nastavení jsou během vysílání uzamčená. Chcete-li je změnit, zastavte stream.

## Když to nefunguje

| Zpráva | Co dělat |
| --- | --- |
| **Čekání na video** | Hlavní video ještě nehraje. Spusťte ho v [Video › Zdroj](https://docs.uavmatrix.com/cs/mavcraft/settings/video/#source). |
| **Server odmítl stream. Zkontrolujte klíč streamu** | Zkopírujte klíč znovu. Ujistěte se, že je to klíč pro tento kanál a že nebyl obnoven. |
| **Server stále ukončuje spojení** | Klíč je špatný, nebo na kanálu ještě není zapnuté živé vysílání. |
| **Název serveru nebyl nalezen** nebo **Server nelze kontaktovat** | Zkontrolujte adresu serveru a připojení tohoto počítače k internetu. Některé firemní sítě blokují port 1935 (RTMP). Zkuste adresu `rtmps://`. |
| **Internetové připojení nestíhá** | Snižte nejdřív **Datový tok**, pak **Velikost**. |
| **Tento počítač nestíhá vykreslovat stream dost rychle** | Snižte **Velikost** nebo **Snímkovou frekvenci**, nebo použijte **Pouze video**. |
| **Přijímač neodpovídá** (SRT) | Zkontrolujte adresu a to, že přijímač běží a naslouchá na tomto UDP portu. |
| **Špatná přístupová fráze, nebo ji používá jen jedna strana** (SRT) | Zadejte na obou stranách stejnou přístupovou frázi, nebo ji nechte prázdnou na obou. |
| **Znovu se připojuje** | Spojení se ztratilo. MavCraft se o obnovení pokouší sám dál. |

Když vysíláte [ukázku](https://docs.uavmatrix.com/cs/mavcraft/connections/#demo), HUD má razítko **DEMO**, aby ho nikdo nebral za skutečný let.

Chcete-li místo toho poslat obraz do programu ve vaší síti, viz [Výstup HUD](https://docs.uavmatrix.com/cs/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/go-live/
